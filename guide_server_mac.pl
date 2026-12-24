#!/usr/bin/perl
# Common UX Guide local server (macOS 용, 설치 없이 macOS 기본 Perl로 실행)
#  guide_server.ps1(윈도우)과 같은 기능 · 같은 파일 형식이다. 기능을 바꾸면 두 파일을 함께 고친다.
#  - 가이드 HTML/이미지 정적 서빙
#  - GET/POST /api/requests : 수정 요청 (workbench/edit_requests.json) {action:add|update|delete}
#  - POST /api/upload?name= : 가이드 · 정의서 만들기 참고 파일(20MB 미만) 임시 저장 → {tmp}. jobs add(kind guide)의 files:[{tmp, name}]
#  - POST /api/attach?ext=  : 수정 요청 첨부 이미지(10MB 미만) 임시 저장 → {tmp}. add의 images:[{tmp, small, name}]로 등록(최대 5장)
#  - POST /api/shots        : Figma 플러그인이 보낸 프레임 캡처 저장
#  - GET/POST /api/setup    : 시작 안내 진행 상태 (~/Library/Application Support/UX_AI_TEST_Workbench/setup.json)
#  - POST /api/setup/launch : Figma · Claude 앱 또는 작업 폴더 열기
#  - GET  /start            : 안내를 끝내지 않았으면 Setup.html, 끝냈으면 가이드로 이동
#  - GET/POST /api/history  : 작업 이력(모든 작업자 공유) {action:add|sync}. 완료된 요청은 자동으로 남는다
#                              .history/entries · shots → 깃 history 브랜치 (workbench/history_sync.sh --loop가 5초마다 확인해 받고 올림)
#  - GET  /api/usage        : 토큰 사용량(모든 작업자 공유, .history/usage). 요청이 「완료」가 되면 workbench/usage.pl이
#                              「진행 중」이 된 시각(startedAt)부터의 사용량을 Claude 대화 기록에서 더해 남긴다
#  - GET/POST /api/prototypes : 프로토타입 목록(이 PC에만, Figma가 바뀐 화면 stale) · 지우기 {action:delete} (prototypes/_trash로 옮김)
#  - GET/POST /api/jobs     : 작업 대기열 · 캡처 받기 · 프레임 목록 만들기 · 새 UX 가이드 만들기 {action:add|take|update}
#  - GET/POST /api/guides   : UX 가이드(공유) 목록 · 이 PC의 파일별 작업 기준 가이드 {action:'apply'} (workbench/guide_apply.json, 공유 안 함) · 가이드 수정 {action:'save'}
#                              .history/guides/{id}/ (meta.json · guide.md · images/) → 작업 이력과 함께 깃 history 브랜치로 공유. 보기: UX_Guide.html?g={id}
#  - POST /api/shutdown   : 서버 종료 (페이지 상단 [서버 종료], Figma AI Run.app은 창이 없으므로)
#  - POST /api/alive · /api/bye : 브라우저 탭 열림(20초마다) · 닫힘 {id}. 열린 탭이 모두 닫히면 3초 뒤 서버를 끈다(묻지 않음)
#                              (종료: 서버 종료 / 아니요: Workbench 다시 열기)
# 실행: perl guide_server_mac.pl [포트]   (기본 8765)
use strict;
use warnings;
use utf8;
use FindBin;
use IO::Socket::INET;
use IO::Select;
use JSON::PP;
use MIME::Base64 qw(decode_base64);
use POSIX qw(strftime);
use Time::Local qw(timegm);
use File::Path qw(make_path);
use Encode qw(decode encode);
use Sys::Hostname;

binmode STDOUT, ':encoding(UTF-8)';
$| = 1;
# 브라우저가 응답을 받는 도중 연결을 끊으면(탭 닫기 · 새로고침) syswrite가 SIGPIPE를 받아 서버가 말없이 꺼졌다.
#  무시하면 syswrite가 오류(EPIPE)를 돌려주고 그 연결만 닫힌다(2026-11-10, 윈도우 서버 끊김과 같은 원인)
$SIG{PIPE} = 'IGNORE';
sub log_err { my ($where, $e) = @_; $e = str($e); $e =~ s/\s+$//; print '  [' . strftime('%Y-%m-%d %H:%M:%S', localtime) . "] 오류($where): $e\n"; }
my $PORT = $ARGV[0] || 8765;
my $ROOT = $FindBin::Bin;
my $REQ_FILE = "$ROOT/workbench/edit_requests.json";
my $JOB_FILE = "$ROOT/workbench/jobs.json";
my $PROJ_ROOT = "$ROOT/projects";
# 기본 프로젝트는 없다. 파일 키를 안 준 요청(예: 플러그인 캡처)은 시작 안내 3단계 작업 링크의 파일로 본다(work_key)
my $HEART_FILE = "$ROOT/workbench/.watcher.json";
my $AGENT_FILE = "$ROOT/workbench/.agent.json";
my $AGENT_STOP = "$ROOT/workbench/.agent_stop";
my $AGENT_RENEW = "$ROOT/workbench/.agent_renew";   # 로그인 · Figma 연결 창을 열면 써서 에이전트가 세션을 새로 띄우게
my $SETUP_DIR = "$ENV{HOME}/Library/Application Support/UX_AI_TEST_Workbench";
my $SETUP_FILE = "$SETUP_DIR/setup.json";
my $JSON = JSON::PP->new->utf8->canonical->pretty;
my $plugin_seen;
# 작업 이력(공유): 한 건 한 파일. 파일 이름의 PC 이름으로 여러 PC 이력이 겹치지 않는다
my $HIST_DIR = "$ROOT/.history";
my $HIST_ENTRIES = "$HIST_DIR/entries";
my $HIST_SHOTS = "$HIST_DIR/shots";
my $HIST_USAGE = "$HIST_DIR/usage";
# 수정 요청 첨부 이미지: 원본은 이 PC에만(workbench/req_images/{요청 ID}_{n}.{ext}), 이력에는 줄인 사본(.history/attach/{PC}_{요청 ID}_{n}.jpg)만 공유
my $ATTACH_DIR = "$ROOT/workbench/req_images";
my $ATTACH_TMP = "$ATTACH_DIR/_tmp";
my $HIST_ATTACH = "$HIST_DIR/attach";
my $ATTACH_MAX = 10 * 1024 * 1024;
# 가이드 · 정의서 만들기 참고 파일(md · 문서 · 이미지 등): 이 PC에만 workbench/job_files/{작업 ID}/ (먼저 _tmp에 올리고 작업을 만들 때 옮긴다)
my $UP_DIR = "$ROOT/workbench/job_files";
my $UP_TMP = "$UP_DIR/_tmp";
my ($UP_MAX, $UP_MAX_N) = (20 * 1024 * 1024, 10);
my %UP_EXT = map { $_ => 1 } qw(md markdown txt csv tsv json html htm pdf docx xlsx pptx png jpg jpeg gif webp);
# UX 가이드(공유): .history/guides/{id}/ (meta.json · guide.md · rev/ · images/)
# 작업 기준 문서는 PC(작업자)마다 따로 고른다: workbench/guide_apply.json {fileKey: {guideId, by, at, docs: {종류: {id, by, at}}}} (공유하지 않음, 종류마다 하나)
my $GUIDE_ROOT = "$HIST_DIR/guides"; our $TEAM = 'cureca'; our $GUIDE_REL = '.history/guides';   # 팀(v0.13.0): 요청마다 set_team_ctx가 그 팀 위치로 바꾼다
my $PROTO_ROOT = "$ROOT/prototypes";   # 프로토타입(이 PC에만): prototypes/{id}/meta.json · index.html · screens/
my $GUIDE_APPLY = "$ROOT/workbench/guide_apply.json";
my $SYNC_STAT = "$ROOT/workbench/.history_sync.json";
my $PC_NAME = decode('UTF-8', hostname()); $PC_NAME =~ s/\.local$//;
(my $PC_SLUG = lc $PC_NAME) =~ s/[^a-z0-9-]/-/g;
my $SYNC_NOW = "$ROOT/workbench/.history_sync_now";
my ($sync_pid, $sync_want, $sync_last) = (0, 0, 0);
my %TYPES = (html => 'text/html; charset=utf-8', png => 'image/png', css => 'text/css; charset=utf-8', js => 'application/javascript; charset=utf-8',
  json => 'application/json; charset=utf-8', md => 'text/plain; charset=utf-8', csv => 'text/plain; charset=utf-8', gs => 'text/plain; charset=utf-8', svg => 'image/svg+xml', jpg => 'image/jpeg', jpeg => 'image/jpeg', gif => 'image/gif', webp => 'image/webp');

# ── 공통 ──
sub now_iso { my $z = strftime('%z', localtime); $z =~ s/(\d\d)(\d\d)$/$1:$2/; return strftime('%Y-%m-%dT%H:%M:%S', localtime) . $z; }
sub parse_iso {
  my ($s) = @_; return undef unless defined $s && $s =~ /^(\d+)-(\d+)-(\d+)T(\d+):(\d+):(\d+)(?:\.\d+)?([+-])(\d\d):(\d\d)$/;
  my $t = timegm($6, $5, $4, $3, $2 - 1, $1); my $off = ($8 * 3600 + $9 * 60) * ($7 eq '+' ? 1 : -1); return $t - $off;
}
sub read_bytes { my ($f) = @_; open(my $h, '<:raw', $f) or return undef; local $/; my $d = <$h>; close $h; return $d; }
sub write_bytes { my ($f, $d) = @_; die "링크라 쓰지 않습니다: $f\n" if -l $f; open(my $h, '>:raw', $f) or die "파일을 쓸 수 없습니다: $f\n"; print $h $d; close $h; }
sub read_json { my ($f) = @_; my $d = read_bytes($f); return undef unless defined $d; $d =~ s/^\xEF\xBB\xBF//; return $JSON->decode($d); }
sub write_json { my ($f, $o) = @_; write_bytes($f, $JSON->encode($o)); }
sub str { my ($v) = @_; return defined $v ? "$v" : ''; }
sub trim { my ($s) = @_; $s = str($s); $s =~ s/^\s+|\s+$//g; return $s; }
sub app_installed { my ($name) = @_; return (-d "/Applications/$name.app" || -d "$ENV{HOME}/Applications/$name.app") ? 1 : 0; }
# 로그인 셸 PATH: Figma AI Run.app으로 켜면 PATH가 짧아(/usr/bin:/bin …) nvm · npm · Homebrew 등으로 깐 claude(와 그것을 돌리는 node)를 못 찾는다
#  사용자의 셸(zsh 등)을 로그인 · 대화형으로 잠깐 띄워(6초 제한) PATH와 `command -v claude`를 받아,
#  이 서버의 PATH에 붙인다(띄우는 에이전트 · 터미널 창도 이 PATH를 물려받는다). 못 찾았으면 1분 뒤 다시 묻는다(그사이 설치했을 수 있다)
my ($shell_at, $shell_claude) = (0, '');
sub load_shell_path {
  return if time - $shell_at < 60; $shell_at = time;
  my $sh = $ENV{SHELL} && -x $ENV{SHELL} ? $ENV{SHELL} : '/bin/zsh';
  # 셸 설정(.zshrc 등)이 멈춰도 서버가 기다리지 않게: 6초 안에 읽은 만큼만 쓰고 셸은 끝낸다
  #  셸 경고(job control 등)는 서버 창에 찍히지 않게 잠깐 오류 출력을 막는다
  open(my $err, '>&', \*STDERR); open(STDERR, '>', '/dev/null');
  my $out = ''; my $pid = open(my $fh, '-|', $sh, '-lic', 'echo __PATH__=$PATH; command -v claude');
  open(STDERR, '>&', $err); return unless $pid;
  my $sel = IO::Select->new($fh); my $end = time + 6;
  while (time < $end && $sel->can_read($end - time)) { my $n = sysread($fh, my $b, 65536); last unless $n; $out .= $b; }
  kill 'KILL', $pid; close $fh;
  my %have = map { $_ => 1 } split(/:/, $ENV{PATH} || '');
  for my $l (split /\n/, $out // '') {
    # 셸 꾸밈 글자(창 제목 등)가 앞에 붙어도 찾는다
    if ($l =~ /__PATH__=(\S*)/) { for my $d (split /:/, $1) { next if $d eq '' || $have{$d}++; $ENV{PATH} .= ":$d"; } next; }
    # 경로 또는 별칭(alias claude='/Users/…/.claude/local/claude')
    $shell_claude = $1 if $l =~ m{(/[^'"\s]*/claude)\b} && -x $1 && !-d $1;
  }
}
# Claude Code 실행 파일: PATH(로그인 셸 PATH 포함)의 claude → 흔한 설치 위치 → Claude 데스크톱 앱에 들어 있는 것(가장 최근 것)
# 이 작업 폴더 안(올린 파일 · 공유로 받은 파일이 있는 곳)의 프로그램은 Claude Code로 쓰지 않는다(보안 점검 6번 F3). 경로는 바이트
sub in_root { my ($p) = @_; require Cwd; (my $d = $p) =~ s{/[^/]*\z}{}; my ($rr, $rd) = (Cwd::realpath($ROOT), Cwd::realpath($d)); return 1 unless defined $rd && defined $rr; return index("$rd/", "$rr/") == 0 ? 1 : 0; }
sub find_claude_code {
  my $home = $ENV{HOME} || '';
  # 시작 안내 7단계에서 직접 넣은 경로(터미널 `which claude` 결과)가 먼저
  my $set = encode(q{UTF-8}, str(eval { read_setup()->{claudePath} }));
  if ($set ne '' && !in_root($set) && -x $set && !-d $set) { (my $d = $set) =~ s{/[^/]+$}{}; $ENV{PATH} .= ":$d" unless index(":$ENV{PATH}:", ":$d:") >= 0; return $set; }
  my @dirs = ('/usr/local/bin', '/opt/homebrew/bin', "$home/.local/bin", "$home/.claude/local", "$home/.claude/bin", "$home/.npm-global/bin",
    "$home/.volta/bin", "$home/.bun/bin", "$home/Library/pnpm", "$home/.yarn/bin");
  # 찾은 폴더는 PATH에도 붙인다(npm으로 깐 claude는 같은 폴더의 node로 돈다)
  my $look = sub { for my $d (split(/:/, $ENV{PATH} || ''), @dirs) { if (-x "$d/claude" && !-d "$d/claude") { $ENV{PATH} .= ":$d" unless index(":$ENV{PATH}:", ":$d:") >= 0; return "$d/claude"; } } return ''; };
  my $hit = $look->(); return $hit if $hit;
  load_shell_path(); return $shell_claude if $shell_claude;
  $hit = $look->(); return $hit if $hit;
  # nvm · asdf · fnm로 깐 node의 전역 npm(가장 최근 것)
  my @n = grep { -x $_ && !-d $_ } map { glob("'$_'") } ("$home/.nvm/versions/node/*/bin/claude", "$home/.asdf/installs/nodejs/*/bin/claude", "$home/.local/share/fnm/node-versions/*/installation/bin/claude");
  if (@n) { @n = sort { (stat $b)[9] <=> (stat $a)[9] } @n; (my $d = $n[0]) =~ s{/claude$}{}; $ENV{PATH} .= ":$d" unless index(":$ENV{PATH}:", ":$d:") >= 0; return $n[0]; }
  # Claude 데스크톱 앱이 넣어 둔 것: 예전 claude-code/{버전}/{해시}/claude, 새 버전(2.1.3xx~) …/{해시}/claude.app/Contents/MacOS/claude
  my @c = grep { -x $_ && !-d $_ } map { glob("'$_'") } (
    "$ENV{HOME}/Library/Application Support/Claude*/claude-code/*/claude",
    "$ENV{HOME}/Library/Application Support/Claude*/claude-code/*/*/claude",
    "$ENV{HOME}/Library/Application Support/Claude*/*/claude-code/*/*/claude",
    "$ENV{HOME}/Library/Application Support/Claude*/claude-code/*/claude.app/Contents/MacOS/claude",
    "$ENV{HOME}/Library/Application Support/Claude*/claude-code/*/*/claude.app/Contents/MacOS/claude",
    "$ENV{HOME}/Library/Application Support/Claude*/*/claude-code/*/*/claude.app/Contents/MacOS/claude");
  @c = sort { (stat $b)[9] <=> (stat $a)[9] } @c;
  return $c[0];
}
sub in_path {
  my ($cmd) = @_;
  for my $d (split(/:/, $ENV{PATH} || ''), '/usr/local/bin', '/opt/homebrew/bin', "$ENV{HOME}/.local/bin", "$ENV{HOME}/.claude/local") { return 1 if -x "$d/$cmd"; }
  return 0;
}

# ── 시작 안내 ──
sub read_setup {
  my $s = eval { read_json($SETUP_FILE) };
  return $s if ref $s eq 'HASH';
  return { done => JSON::PP::false, user => '', figmaUrl => '', checks => {}, updatedAt => '' };
}
sub setup_env {
  my $hb = eval { read_json($HEART_FILE) };
  my $ago = sub { my ($t) = @_; return defined $t ? int(time - $t) : undef; };
  my $wt = ref $hb eq 'HASH' ? parse_iso($hb->{at}) : undef;
  return {
    root => decode('UTF-8', $ROOT), manifest => decode('UTF-8', "$ROOT/figma_plugin/manifest.json"), os => 'mac', computer => hostname(),
    figmaInstalled => app_installed('Figma') ? JSON::PP::true : JSON::PP::false,
    claudeInstalled => app_installed('Claude') ? JSON::PP::true : JSON::PP::false,
    claudeCli => find_claude_code() ? JSON::PP::true : JSON::PP::false,
    # 7단계에 보이는 진단: 찾은 경로 · 찾아본 PATH(직접 넣은 경로가 있으면 그것)
    claudePath => decode(q{UTF-8}, find_claude_code() // q{}), claudeLook => decode(q{UTF-8}, $ENV{PATH} // q{}), claudeSet => str(eval { read_setup()->{claudePath} }),
    pluginSeenSec => $ago->($plugin_seen), watcherSec => $ago->($wt), watcherHost => ref $hb eq 'HASH' ? str($hb->{host}) : '',
    agent => agent_info(),
    # 맥의 /usr/bin/git은 개발자 도구가 있어야 동작한다
    gitInstalled => (system('/usr/bin/xcode-select -p >/dev/null 2>&1') == 0 || in_path('brew')) ? JSON::PP::true : JSON::PP::false,
    winget => JSON::PP::false,
    historySync => (-f $SYNC_STAT ? eval { read_json($SYNC_STAT) } : undef),
    historySyncing => (-f $SYNC_STAT && eval { read_json($SYNC_STAT)->{busy} }) ? JSON::PP::true : JSON::PP::false,
  };
}

# ── 수정 요청 ──
sub requests_post {
  my ($b) = @_;
  write_bytes($REQ_FILE, '{"version":1,"items":[]}') unless -f $REQ_FILE;
  my $r = read_json($REQ_FILE); my $now = now_iso();
  my @items = grep { ref $_ eq 'HASH' } @{ $r->{items} || [] };
  my $act = str($b->{action});
  if ($act eq 'add') {
    my $txt = trim($b->{text}); die "수정 내용을 입력해 주세요.\n" unless length $txt;
    my $n = 1; for my $i (@items) { (my $v = str($i->{id})) =~ s/\D//g; $v = $v eq '' ? 0 : $v + 0; $n = $v + 1 if $v >= $n; }
    my $rid = sprintf('R%03d', $n); my $imgs = save_attach($rid, $b->{images});
    unshift @items, { id => $rid, team => team_in($b->{team}), nodeId => str($b->{nodeId}), frame => str($b->{frame}), page => str($b->{page}),
      fileKey => str($b->{fileKey}), fileName => str($b->{fileName}), editable => ($b->{editable} ? JSON::PP::true : JSON::PP::false), type => str($b->{type}),
      priority => str($b->{priority}), layout => str($b->{layout}), text => $txt, status => '대기', note => '', author => str($b->{by}), updatedBy => str($b->{by}), createdAt => $now, updatedAt => $now };
    $items[0]{images} = $imgs if @$imgs;
    # 화면설계서 작업대기에서 만든 요청: 반영할 반영 대기 줄 [{doc, file, n, cid}] — 완료되면 Claude가 「반영 완료 (날짜)」로
    $items[0]{fixRows} = [ map { { doc => str($_->{doc}), file => str($_->{file}), n => str($_->{n}), cid => str($_->{cid}) } } grep { ref $_ eq 'HASH' } @{ $b->{fixRows} }[0 .. ($#{ $b->{fixRows} } < 199 ? $#{ $b->{fixRows} } : 199)] ] if ref $b->{fixRows} eq 'ARRAY' && @{ $b->{fixRows} };
    hist_from_request($items[0]);
  } elsif ($act eq 'update') {
    my ($hit) = grep { str($_->{id}) eq str($b->{id}) } @items; die "요청을 찾지 못했습니다: " . str($b->{id}) . "\n" unless $hit;
    # 같은 요청을 두 Claude 세션이 함께 처리하지 않게: 이미 「진행 중」이면 다시 「진행 중」으로 바꿀 수 없다(force로만)
    die "이미 진행 중인 요청입니다(다른 Claude 세션이 처리 중): " . str($hit->{id}) . ". 이 요청은 건너뛰세요.\n" if str($b->{status}) eq '진행 중' && str($hit->{status}) eq '진행 중' && !$b->{force};
    # 「진행 중」이 될 때마다 사용량 구간의 시작 시각을 새로 잡는다
    if (str($b->{status}) eq '진행 중' && str($hit->{status}) ne '진행 중') { $hit->{startedAt} = $now; $hit->{frames} = []; }
    # 실제로 고친 프레임(frames:[{nodeId, name}]): 요청 프레임과 다를 수 있다. 완료 때 이 프레임들의 캡처를 이력에 붙인다
    if (exists $b->{frames}) {
      my (@fr, %seen);
      for my $f (grep { ref $_ eq 'HASH' } @{ ref $b->{frames} eq 'ARRAY' ? $b->{frames} : [] }) {
        my $nid = str($f->{nodeId}); next unless $nid =~ /^\d+:\d+$/ && !$seen{$nid}++;
        push @fr, { nodeId => $nid, name => str($f->{name}) }; last if @fr >= 12;
      }
      $hit->{frames} = \@fr;
    }
    # Claude의 질문 · 선택지(ask {q, options:[{label, action?, ids?}], free}): 함께 보내면 그것으로, 상태만 바뀌면 지난 질문은 지운다
    if (exists $b->{ask}) { $hit->{ask} = $b->{ask}; }
    elsif (str($b->{status}) ne '' && str($b->{status}) ne str($hit->{status})) { $hit->{ask} = undef; }
    $hit->{status} = str($b->{status}) if str($b->{status}) ne '';
    $hit->{note} = str($b->{note}) if defined $b->{note};
    $hit->{text} = trim($b->{text}) if defined $b->{text} && trim($b->{text}) ne '';
    $hit->{updatedAt} = $now;
    $hit->{updatedBy} = str($b->{by}) if str($b->{by}) ne '';
    # 완료: Claude가 새로 만든 프레임을 프레임 목록에 더한다(Workbench 메뉴에 바로). 실패해도 요청 처리는 그대로
    eval { add_catalog_frames(str($hit->{fileKey}), str($hit->{page}), $hit->{frames}) } if str($hit->{status}) eq '완료' && ref $hit->{frames} eq 'ARRAY' && @{ $hit->{frames} };
    hist_from_request($hit);
  } elsif ($act eq 'answer') {
    # 사람의 답: Claude 질문(ask)에 고르거나 적은 답을 replies에 쌓고 다시 「대기」로(Claude가 요청 · 답을 함께 읽고 이어서 처리).
    #  resolve면 더 할 일 없이 「완료」(예: 「그대로 두기」). 지난 질문은 replies의 q로 남긴다
    my ($hit) = grep { str($_->{id}) eq str($b->{id}) } @items; die "요청을 찾지 못했습니다: " . str($b->{id}) . "\n" unless $hit;
    my $txt = trim($b->{text}); die "답을 고르거나 입력해 주세요.\n" unless length $txt;
    my $q = ref $hit->{ask} eq 'HASH' ? str($hit->{ask}{q}) : str($hit->{note});
    $hit->{replies} = [ (grep { ref $_ eq 'HASH' } @{ ref $hit->{replies} eq 'ARRAY' ? $hit->{replies} : [] }), { at => $now, by => str($b->{by}), q => $q, text => $txt } ];
    $hit->{ask} = undef;
    if ($b->{resolve}) { $hit->{status} = '완료'; } else { $hit->{status} = '대기'; $hit->{note} = ''; }
    $hit->{updatedAt} = $now;
    $hit->{updatedBy} = str($b->{by}) if str($b->{by}) ne '';
    hist_from_request($hit);
  } elsif ($act eq 'raw' || $act eq 'agentEvent') {
    # 원래 답변 · 감시가 센 일(2026-12-22, node/server/writes.js raw · agentEvent와 같게): 상태 · 변경 시각은 바꾸지 않는다
    my %want = map { str($_) => 1 } grep { str($_) =~ /\AR\d+\z/ } @{ ref $b->{ids} eq 'ARRAY' ? $b->{ids} : [] };
    my @hits = grep { $want{ str($_->{id}) } } @items;
    if ($act eq 'raw') {
      my $txt = trim($b->{text}); die "원래 답변이 비어 있습니다.\n" unless length $txt;
      for my $hit (@hits) {
        my @rw = ((grep { ref $_ eq 'HASH' } @{ ref $hit->{raws} eq 'ARRAY' ? $hit->{raws} : [] }), { at => $now, text => substr($txt, 0, 20000), cut => length($txt) > 20000 ? JSON::PP::true : JSON::PP::false });
        shift @rw while @rw > 5; $hit->{raws} = \@rw; hist_from_request($hit);
      }
    } else {
      my $k = { session => 'sessions', sizeClose => 'sizeCloses', limit => 'limits', error => 'errors' }->{ str($b->{kind}) } or die "kind는 session · sizeClose · limit · error\n";
      for my $hit (@hits) { my $o = ref $hit->{stats} eq 'HASH' ? $hit->{stats} : {}; $hit->{stats} = { map { $_ => ($o->{$_} || 0) + ($_ eq $k ? 1 : 0) } qw(sessions sizeCloses limits errors) }; }
    }
  } elsif ($act eq 'delete') {
    @items = grep { str($_->{id}) ne str($b->{id}) } @items; hist_remove($b->{id});
    unlink glob(quotemeta("$ATTACH_DIR/" . str($b->{id})) . '_*') if str($b->{id}) =~ /^R\d+$/;
  }
  else { die "알 수 없는 action: $act\n"; }
  $r->{items} = \@items; $r->{version} = ($r->{version} || 0) + 1;
  write_json($REQ_FILE, $r);
  start_usage(str($b->{id})) if $act eq 'update' && str($b->{status}) eq '완료';
}

# ── 프로젝트(Figma 파일) 폴더: projects/{fileKey}/project.json · catalog.json · shots/ · shots_meta.json ──
sub key_ok { my ($k) = @_; return defined $k && $k =~ /^[A-Za-z0-9]{10,64}$/; }
sub proj_dir { return "$PROJ_ROOT/$_[0]"; }
sub read_proj { my ($k) = @_; my $p = eval { read_json(proj_dir($k) . '/project.json') }; return ref $p eq 'HASH' ? $p : undef; }
sub save_proj { my ($p) = @_; make_path(proj_dir($p->{key})); write_json(proj_dir($p->{key}) . '/project.json', $p); }
sub ensure_proj {
  my ($k, $link) = @_; my $p = read_proj($k);
  if (!$p) { $p = { key => $k, name => '', link => str($link), editablePageId => '', editablePageName => '', uxGuideLink => '', createdAt => now_iso() }; save_proj($p); }
  elsif (str($link) ne '' && str($p->{link}) eq '') { $p->{link} = $link; save_proj($p); }
  return $p;
}
sub key_of { my ($u) = @_; return str($u) =~ m{figma\.com/(?:design|file|proto)/([A-Za-z0-9]+)} ? $1 : ''; }
sub work_key { return key_of(read_setup()->{figmaUrl}); }
# 작업 링크가 바뀌면 수정 가능 페이지도 바꾼다: 링크의 node-id가 페이지면 그 페이지, 프레임이면 그 프레임이 있는 페이지(프레임 목록 기준)
#  catalog.json은 배열 모양이 바뀌지 않게 글자만 고친다(editable · editablePageId)
#  정했으면 1, 링크에 노드가 없거나 목록에서 그 노드를 찾지 못하면 0
# 요청이 완료되며 알린 고친 프레임(frames) 중 목록에 없는 것(Claude가 새로 만든 프레임)을 그 페이지 프레임 목록 끝에 더한다(Workbench 메뉴에 바로)
#  크기는 캡처 정보(shots_meta)에서, 없으면 0. 페이지는 요청의 page(없으면 수정 가능 페이지)
sub add_catalog_frames {
  my ($k, $page, $frames) = @_;
  my $cf = proj_dir($k) . '/catalog.json'; return 0 unless -f $cf && ref $frames eq 'ARRAY';
  my $cat = eval { read_json($cf) }; return 0 unless ref $cat eq 'HASH' && ref $cat->{pages} eq 'ARRAY';
  my %known; for my $p (@{ $cat->{pages} }) { for my $f (@{ ref $p->{frames} eq 'ARRAY' ? $p->{frames} : [] }) { $known{ str($f->[0]) } = 1 if ref $f eq 'ARRAY'; } }
  my @new = grep { ref $_ eq 'HASH' && str($_->{nodeId}) =~ /^\d+:\d+$/ && !$known{ str($_->{nodeId}) } } @$frames;
  return 0 unless @new;
  my ($pg) = grep { str($page) ne '' && str($_->{name}) eq str($page) && ref $_->{frames} eq 'ARRAY' } @{ $cat->{pages} };
  ($pg) = grep { $_->{editable} && ref $_->{frames} eq 'ARRAY' } @{ $cat->{pages} } unless $pg;
  return 0 unless $pg;
  my $sm = eval { read_json(proj_dir($k) . '/shots_meta.json') } || {};
  for my $f (@new) { my $s = ref $sm->{ str($f->{nodeId}) } eq 'HASH' ? $sm->{ str($f->{nodeId}) } : {}; push @{ $pg->{frames} }, [ str($f->{nodeId}), str($f->{name}) ne '' ? str($f->{name}) : str($f->{nodeId}), int($s->{w} || 0), int($s->{h} || 0), 0, 0 ]; }
  write_json($cf, $cat);
  return scalar @new;
}
sub set_editable_page {
  my ($k, $url) = @_;
  return 0 unless str($url) =~ /[?&]node-id=(\d+)[-:](\d+)/; my $nid = "$1:$2";
  my $cf = proj_dir($k) . '/catalog.json'; return 0 unless -f $cf;
  my $txt = read_bytes($cf); my $cat = eval { $JSON->decode($txt) } or return 0;
  my ($pg) = grep { str($_->{id}) eq $nid } @{ $cat->{pages} || [] };
  ($pg) = grep { my $p = $_; ref $p->{frames} eq 'ARRAY' && grep { ref $_ eq 'ARRAY' && str($_->[0]) eq $nid } @{ $p->{frames} } } @{ $cat->{pages} || [] } unless $pg;
  return 0 unless $pg;
  my $pid = quotemeta($pg->{id});
  $txt =~ s/("editable"\s*:\s*)true/${1}false/g;
  $txt =~ s/("id"\s*:\s*"$pid"(?:(?!"id"\s*:).)*?"editable"\s*:\s*)false/${1}true/s;
  $txt =~ s/("editablePageId"\s*:\s*)"[^"]*"/${1}"$pg->{id}"/;
  write_bytes($cf, $txt);
  my $p = read_proj($k); if ($p) { $p->{editablePageId} = $pg->{id}; $p->{editablePageName} = $pg->{name}; save_proj($p); }
  return 1;
}
# 일정/작업 구글 시트 연결: .history/config/sheet.json(깃으로 모든 PC 공유, 웹으로 내보내지 않음) · 받은 값 사본 workbench/.sheet_cache/
#  Apps Script 웹 앱(tools/google-sheet-bridge.gs)에 curl로 보낸다. 웹 앱은 302로 결과 주소에 보내고 curl -L이 GET으로 따라간다
my $SHEET_CONF = "$HIST_DIR/config/sheet.json";
my $SHEET_CACHE = "$ROOT/workbench/.sheet_cache";
sub sheet_conf { my $c = eval { read_json($SHEET_CONF) }; return ref $c eq 'HASH' ? $c : {}; }
# Azure DevOps 개인 액세스 토큰(PAT): PC마다 각자(설치 폴더 밖, 깃으로 공유하지 않음) {팀 id: 토큰}. 화면에는 있는지만 알려 준다
my $AZ_PAT_FILE = "$SETUP_DIR/azure_pat.json";
sub azpat_read { my $h = eval { read_json($AZ_PAT_FILE) }; return ref $h eq 'HASH' ? $h : {}; }
sub me_name { my $u = current_user(); return $u ? str($u->{name}) : str(read_setup()->{user}); }
sub sheet_call {
  my ($q) = @_; my $cf = sheet_conf();
  die "구글 시트가 아직 연결되지 않았습니다. 일정/작업의 [시트 연결]에서 웹 앱 주소와 비밀값을 넣어 주세요.\n" unless str($cf->{webapp}) ne '' && str($cf->{token}) ne '';
  # 깃으로 온 설정이라 부를 때마다 모양을 본다: 「-」로 시작하면 curl 옵션이 됐다(2026-12-22 보안 점검 5번 F12)
  die "시트 연결 설정의 웹 앱 주소가 구글 Apps Script 주소가 아닙니다.\n" unless str($cf->{webapp}) =~ m{\Ahttps://script\.google\.com/(?:a/macros/[A-Za-z0-9.-]+|macros)/s/[A-Za-z0-9_-]+/exec\z};
  $q->{token} = str($cf->{token});
  make_path($SHEET_CACHE); my $tmp = "$SHEET_CACHE/.req_$$.json";
  write_bytes($tmp, JSON::PP->new->utf8->encode($q));
  open(my $p, '-|', 'curl', '-sS', '-L', '--max-time', '60', '-H', 'Content-Type: application/json; charset=utf-8', '--data-binary', "\@$tmp", '--proto', '=https', '--url', str($cf->{webapp}))
    or do { unlink $tmp; die "curl을 실행하지 못했습니다.\n" };
  binmode $p; local $/; my $txt = <$p>; close $p; my $rc = $?; unlink $tmp;
  die "구글 시트에 닿지 못했습니다(curl " . ($rc >> 8) . ").\n" if $rc;
  $txt = str($txt); $txt =~ s/^\s+|\s+$//g;
  unless ($txt =~ /^\{/) {
    # 구글 오류 페이지: 스크립트 오류 글(예: TypeError … ('Code' 파일, 30행))을 꺼내 보여 준다
    (my $plain = decode('UTF-8', $txt)) =~ s{<(script|style)[^>]*>.*?</\1>}{ }gs;
    if ($plain =~ />\s*([^<>]*(?:Error|Exception|행\))[^<>]*)</) {   # (<title>오류</title>는 건너뜀)
      (my $e = $1) =~ s/^\s+|\s+$//g; $e =~ s/&#39;/'/g; $e =~ s/&quot;/"/g; $e =~ s/&amp;/&/g;
      die "시트 스크립트 오류: $e — tools/google-sheet-bridge.gs 최신본으로 바꾸고 새 버전으로 다시 배포해 주세요.\n";
    }
    die "웹 앱 응답이 JSON이 아닙니다. 배포의 액세스 권한이 「모든 사용자」인지, 웹 앱 주소가 /exec로 끝나는지 확인해 주세요.\n";
  }
  if ($txt =~ /^\{"error"/) { my $e = eval { JSON::PP->new->utf8->decode($txt)->{error} }; die str($e) . "\n"; }
  return $txt;   # UTF-8 바이트 그대로
}
# 회의록(공유): .history/minutes/{id}.md — 머리말 id · date · title · attendees · by · createdAt · updatedBy · updatedAt + 본문(내용)
my $MIN_DIR = "$HIST_DIR/minutes";
sub read_minute {
  my ($f) = @_; my $raw = read_bytes($f); return undef unless defined $raw;
  my $t = decode('UTF-8', $raw); $t =~ s/\r\n/\n/g;
  return undef unless $t =~ s/^---\n(.*?)\n---\n?//s;
  my %o; for (split /\n/, $1) { $o{$1} = do { (my $v = $2) =~ s/^\s+|\s+$//g; $v } if /^([A-Za-z]+):\s?(.*)$/; }
  ($o{id}) = $f =~ m{([^/]+)\.md$} unless $o{id};
  $t =~ s/\s+$//; $o{body} = $t; return \%o;
}
# 각자 작성(메모): .history/minutes/{id}.notes/{작성자 ID}.md — 작성자 ID = 로그인 계정 ID(없으면 PC 이름)
sub note_key { my $u = current_user(); return $u && str($u->{id}) ne '' ? lc(str($u->{id})) : $PC_SLUG; }
sub read_notes {
  my ($id) = @_; my $nd = "$MIN_DIR/$id.notes"; my @l;
  if (opendir(my $d, $nd)) {
    for my $f (sort readdir $d) { next unless $f =~ /^(.+)\.md$/; my $k = $1; my $n = read_minute("$nd/$f") or next;
      push @l, { author => str($n->{author}), authorId => (str($n->{authorId}) ne '' ? str($n->{authorId}) : $k), updatedAt => str($n->{updatedAt}), body => str($n->{body}) }; }
    closedir $d;
  }
  return [ sort { $a->{updatedAt} cmp $b->{updatedAt} } @l ];
}
sub minutes_get {
  my @l; opendir(my $d, $MIN_DIR) or return { items => [], me => note_key() };
  for (sort readdir $d) { next unless /\.md$/; my $m = read_minute("$MIN_DIR/$_"); next unless $m; $m->{notes} = read_notes($m->{id}); push @l, $m; } closedir $d;
  return { items => [ sort { str($b->{date}) cmp str($a->{date}) } @l ], me => note_key() };
}
sub minutes_post {
  my ($b) = @_; my $id = str($b->{id});
  die "잘못된 회의록 ID입니다.\n" if $id ne '' && $id !~ /^m[0-9a-z-]{6,40}$/;
  if (str($b->{action}) eq 'delete') {
    die "회의록을 찾지 못했습니다.\n" unless $id ne '' && -f "$MIN_DIR/$id.md";
    unlink "$MIN_DIR/$id.md"; if (-d "$MIN_DIR/$id.notes") { unlink glob("$MIN_DIR/$id.notes/*"); rmdir "$MIN_DIR/$id.notes"; }
    $sync_want = 1; return { ok => JSON::PP::true };
  }
  if (str($b->{action}) eq 'note') {
    die "회의록을 찾지 못했습니다.\n" unless $id ne '' && -f "$MIN_DIR/$id.md";
    my $nf = "$MIN_DIR/$id.notes/" . note_key() . '.md';
    (my $nb = str($b->{body})) =~ s/\r\n/\n/g; $nb =~ s/\s+$//;
    if ($nb eq '') { unlink $nf; }
    else { make_path("$MIN_DIR/$id.notes"); write_bytes($nf, encode('UTF-8', "---\nauthor: " . me_name() . "\nauthorId: " . note_key() . "\nupdatedAt: " . now_iso() . "\n---\n$nb\n")); }
    $sync_want = 1; return { ok => JSON::PP::true, notes => read_notes($id) };
  }
  die "알 수 없는 작업입니다.\n" unless str($b->{action}) eq 'save';
  (my $date = str($b->{date})) =~ s/^\s+|\s+$//g; $date =~ s/T/ /;
  die "일시를 넣어 주세요(예: 2026-11-03 10:00).\n" unless $date =~ /^\d{4}-\d{2}-\d{2}( \d{2}:\d{2})?$/;
  (my $title = str($b->{title})) =~ s/[\r\n]+/ /g; $title =~ s/^\s+|\s+$//g; die "제목을 넣어 주세요.\n" if $title eq '';
  my $att = join(' / ', grep { $_ ne '' } map { (my $x = $_) =~ s/^\s+|\s+$//g; $x } split /\r?\n/, str($b->{attendees}));
  my $old;
  if ($id eq '') { (my $d8 = $date) =~ s/\D//g; $id = 'm' . substr($d8, 0, 8) . '-' . sprintf('%06x', int(rand(0xffffff))); }
  else { $old = read_minute("$MIN_DIR/$id.md"); }
  my ($me, $now) = (me_name(), now_iso());
  $me = str($b->{by}) if !$main::IS_BROWSER && str($b->{by}) ne '';   # Claude(curl)가 요약 정리할 때 by:'Claude'
  my ($created, $by) = $old ? (str($old->{createdAt}), str($old->{by})) : ($now, $me);
  # summary: 요약 정리한 때(「{시각} · {메모 쓴 사람들}」). 요약이 아닌 저장은 예전 값 그대로
  my $sum = str($b->{summary}) ne '' ? "$now · " . (str($b->{summary}) =~ s/[\r\n]+/ /gr) : $old ? str($old->{summary}) : '';
  (my $body = str($b->{body})) =~ s/\r\n/\n/g; $body =~ s/\s+$//;
  make_path($MIN_DIR);
  write_bytes("$MIN_DIR/$id.md", encode('UTF-8', "---\nid: $id\ndate: $date\ntitle: $title\nattendees: $att\nby: $by\ncreatedAt: $created\nupdatedBy: $me\nupdatedAt: $now\nsummary: $sum\n---\n$body\n"));
  $sync_want = 1;
  return { ok => JSON::PP::true, item => read_minute("$MIN_DIR/$id.md") };
}
sub sheet_query { my ($target, $k) = @_; my ($v) = $target =~ /[?&]$k=([^&]*)/; $v = str($v); $v =~ tr/+/ /; $v =~ s/%([0-9A-Fa-f]{2})/chr(hex($1))/eg; return decode('UTF-8', $v); }
# 프로토타입 목록(이 PC에만): prototypes/{id}/meta.json + Figma가 바뀐 화면(stale)
#  바뀐 화면 = 프로토타입을 맞춘 뒤(syncedAt) Figma에서 고쳐진 프레임(shots_meta editAt, 플러그인이 고친 뒤 올린 캡처) · 완료한 요청(공유 이력)이 실제로 고친 프레임
sub prototypes_get {
  my @list; opendir(my $dh, $PROTO_ROOT) or return { items => [] };
  my @hist;
  if (opendir(my $hh, $HIST_ENTRIES)) { for my $f (grep { /\.json$/ } readdir $hh) { my $e = eval { read_json("$HIST_ENTRIES/$f") }; push @hist, $e if ref $e eq 'HASH' && str($e->{kind}) eq 'request' && str($e->{status}) eq '완료'; } closedir $hh; }
  my %shot;
  for my $id (sort grep { !/^[._]/ && -d "$PROTO_ROOT/$_" } readdir $dh) {
    my $m = eval { read_json("$PROTO_ROOT/$id/meta.json") }; next unless ref $m eq 'HASH';
    my $k = str($m->{fileKey});
    $shot{$k} //= (eval { read_json(proj_dir($k) . '/shots_meta.json') } || {}) if $k ne '';
    my $since = parse_iso($m->{syncedAt}) // 0; my @stale;
    for my $fr (@{ ref $m->{frames} eq 'ARRAY' ? $m->{frames} : [] }) {
      my ($why, $at) = ('', '');
      my $s = $shot{$k} && ref $shot{$k} eq 'HASH' ? $shot{$k}{ str($fr->{nodeId}) } : undef;
      # Figma에서 고쳐진 프레임(플러그인이 고친 뒤 올린 캡처의 editAt)만. 캡처를 다시 받은 것만으로는 바뀐 것이 아니다
      if (ref $s eq 'HASH' && str($s->{editAt}) ne '' && (parse_iso($s->{editAt}) // 0) > $since) { $why = 'Figma에서 고쳐짐'; $at = str($s->{editAt}); }
      # 완료한 요청: 실제로 고친 프레임(frames)이 있으면 그것으로, 없으면 요청 프레임
      my $fid = str($fr->{nodeId});
      my ($h) = grep { my $e = $_; my @fs = ref $e->{frames} eq 'ARRAY' ? grep { ref $_ eq 'HASH' && str($_->{nodeId}) ne '' } @{ $e->{frames} } : ();
        (@fs ? (grep { str($_->{nodeId}) eq $fid } @fs) : str($e->{nodeId}) eq $fid) && str($e->{fileKey}) eq $k && (parse_iso($e->{at}) // 0) > $since } @hist;
      if ($h) { $why = str($h->{by}) . ' ' . str($h->{reqId}) . ' 수정 완료'; $at = str($h->{at}); }
      push @stale, { nodeId => str($fr->{nodeId}), name => str($fr->{name}), why => $why, at => $at } if $why ne '';
    }
    $m->{stale} = \@stale; $m->{dir} = "prototypes/$id";
    push @list, $m;
  }
  closedir $dh;
  return { items => [ sort { str($b->{updatedAt}) cmp str($a->{updatedAt}) } @list ] };
}
# 프로토타입 지우기: 바로 지우지 않고 prototypes/_trash/ 로 옮긴다
sub prototypes_post {
  my ($b) = @_;
  die "알 수 없는 작업입니다.\n" unless str($b->{action}) eq 'delete';
  my $id = str($b->{id}); die "프로토타입을 찾지 못했습니다: $id\n" unless $id =~ /^[A-Za-z0-9_-]{1,64}$/ && -d "$PROTO_ROOT/$id";
  make_path("$PROTO_ROOT/_trash");
  rename("$PROTO_ROOT/$id", "$PROTO_ROOT/_trash/${id}_" . strftime('%Y%m%d-%H%M%S', localtime)) or die "옮기지 못했습니다: $!\n";
  return { ok => JSON::PP::true };
}
# 프로젝트 추가(링크) · 작업 페이지 바꾸기(Workbench 탭 · 「이 페이지를 작업 페이지로」)
#  {action:'add', link} → 그 파일을 프로젝트로 등록(이미 있으면 그대로)
#  {action:'editable', key, pageId} → 작업 링크의 node-id를 그 페이지로 바꾼다 = 수정 가능 페이지가 바뀐다
sub projects_post {
  my ($b, $origin) = @_;
  die "허용되지 않은 요청입니다.\n" if defined $origin && $origin ne '' && $origin ne "http://localhost:$PORT";
  my $act = str($b->{action});
  if ($act eq 'add') {
    my $k = key_of($b->{link}); die "Figma 파일 링크가 아닙니다.\n" unless key_ok($k);
    my $p = ensure_proj($k, str($b->{link}));
    set_editable_page($k, $p->{link}) if str($p->{link}) ne '';
    return { ok => JSON::PP::true, project => read_proj($k) };
  }
  if ($act eq 'editable') {
    my ($k, $pid) = (str($b->{key}), str($b->{pageId}));
    die "잘못된 파일 키입니다.\n" unless key_ok($k);
    die "잘못된 페이지 id입니다.\n" unless $pid =~ /^\d+:\d+$/;
    my $p = ensure_proj($k, ''); (my $nid = $pid) =~ s/:/-/; my $old = str($p->{link}); my $new;
    if ($old =~ m{figma\.com/(?:design|file|proto)/}) {
      ($new = $old) =~ s/#.*$//;
      if ($new =~ /[?&]node-id=/) { $new =~ s/([?&]node-id=)[^&#]*/$1$nid/; }
      else { $new .= ($new =~ /\?/ ? '&' : '?') . "node-id=$nid"; }
    } else { $new = "https://www.figma.com/design/$k/file?node-id=$nid"; }
    # 페이지를 먼저 확인 · 반영하고 성공했을 때만 링크를 저장한다(실패하면 링크 · 수정 가능 페이지 모두 그대로)
    die "프레임 목록에서 그 페이지를 찾지 못했습니다.\n" unless set_editable_page($k, $new);
    $p = read_proj($k); $p->{link} = $new; save_proj($p);
    # 시작 안내의 작업 링크가 이 파일이면 그것도 같이 바꾼다(플러그인 · Workbench 기본 프로젝트가 그 링크를 본다)
    my $s = read_setup();
    if (key_of($s->{figmaUrl}) eq $k) { $s->{figmaUrl} = $new; $s->{updatedAt} = now_iso(); make_path($SETUP_DIR); write_json($SETUP_FILE, $s); }
    return { ok => JSON::PP::true, project => read_proj($k) };
  }
  die "알 수 없는 작업입니다.\n";
}
# 서버를 켤 때: 모든 프로젝트의 수정 가능 페이지를 작업 링크 기준으로 다시 맞춘다
#  (꺼져 있는 동안 플러그인 · 프레임 목록 작업이 옛 링크 기준 값을 남겼을 수 있다)
sub fix_editable_pages {
  opendir(my $dh, $PROJ_ROOT) or return;
  for my $k (grep { key_ok($_) && -d "$PROJ_ROOT/$_" } readdir $dh) { my $p = read_proj($k); set_editable_page($k, $p->{link}) if $p && str($p->{link}) ne ''; }
  closedir $dh;
}

# ── 캡처 {fileKey, nodeId, png(base64, PNG 또는 JPG), w, h, by, name} → projects/{fileKey}/shots ──
sub shots_post {
  my ($b) = @_; my $key = str($b->{fileKey}) || work_key(); die "잘못된 파일 키입니다.\n" unless key_ok($key);
  my $nid = str($b->{nodeId}); die "잘못된 nodeId: $nid\n" unless $nid =~ /^\d+:\d+$/;
  my $img = decode_base64(str($b->{png}));
  my $ext = substr($img, 0, 4) eq "\x89PNG" ? 'png' : substr($img, 0, 2) eq "\xFF\xD8" ? 'jpg' : '';
  die "PNG · JPG 이미지가 아닙니다.\n" unless $ext;
  ensure_proj($key, '');
  my $dir = proj_dir($key) . '/shots'; make_path($dir);
  (my $fn = $nid) =~ s/:/-/;
  for my $x (qw(png jpg)) { unlink "$dir/$fn.$x" if $x ne $ext && -f "$dir/$fn.$x"; }
  write_bytes("$dir/$fn.$ext", $img);
  my $mf = proj_dir($key) . '/shots_meta.json';
  my $meta = (-f $mf) ? read_json($mf) : {};
  # editAt: Figma에서 고쳐 플러그인이 올린 캡처(edit:true)의 시각. 요청받은 캡처 · 자동 캡처 · Claude 캡처는 그대로 둔다(프로토타입 「갱신 필요」가 이것만 본다)
  my $prev = ref $meta->{$nid} eq 'HASH' ? str($meta->{$nid}{editAt}) : '';
  $meta->{$nid} = { at => now_iso(), w => int($b->{w} || 0), h => int($b->{h} || 0), by => str($b->{by}), name => str($b->{name}), ext => $ext, editAt => ($b->{edit} && "$b->{edit}" ne '0' && "$b->{edit}" ne 'false' ? now_iso() : $prev) };
  write_json($mf, $meta);
  return { ok => JSON::PP::true, fileKey => $key, nodeId => $nid, bytes => length($img), ext => $ext };
}

# ── 작업 이력(공유) ──
# 그 프레임의 지금 캡처를 이력용으로 남긴다: 크기는 그대로(원본), PNG는 JPG(품질 85, sips)로 바꿔 용량만 줄인다. 바꾸지 못하면 그대로 복사
sub copy_hist_shot {
  my ($key, $nid, $name) = @_; $key = str($key); return '' if $key eq '';
  return '' unless key_ok($key) && str($nid) =~ /^\d+:\d+$/;
  (my $fn = $nid) =~ s/:/-/; my $src;
  for my $x (qw(png jpg)) { $src = proj_dir($key) . "/shots/$fn.$x" if -f proj_dir($key) . "/shots/$fn.$x"; }
  return '' unless $src;
  make_path($HIST_SHOTS);
  my $dst = "$HIST_SHOTS/$name.jpg";
  if (system('/usr/bin/sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '85', $src, '--out', $dst) != 0 || !-f $dst) {
    my ($ext) = $src =~ /(\.\w+)$/; $dst = "$HIST_SHOTS/$name$ext"; write_bytes($dst, read_bytes($src));
  }
  (my $base = $dst) =~ s{^.*/}{};
  return "shots/$base";
}
sub save_hist_entry { my ($name, $e) = @_; make_path($HIST_ENTRIES); write_json("$HIST_ENTRIES/$name.json", $e); $sync_want = 1; }
# 요청 → 이력 한 건 ({PC}_{요청 ID}). 등록 · 상태 변경(대기 · 진행 중 · 보류 · 완료)마다 덮어쓰고, 삭제하면 지운다
#  캡처는 완료일 때만(완료 직전에 캡처를 갱신하므로) 남긴다
sub hist_shots_rm { my ($name) = @_; unlink glob(quotemeta("$HIST_SHOTS/$name") . '.*'), glob(quotemeta("$HIST_SHOTS/$name") . '-*'); }
sub hist_from_request {
  my ($r) = @_; my $name = $PC_SLUG . '_' . str($r->{id});
  # 캡처: 실제로 고친 프레임(frames)이 있으면 그것들 모두({이름}.jpg, {이름}-2.jpg …), 없으면 요청 프레임 한 장
  my $shot = ''; my @shots; hist_shots_rm($name);
  my @frm = grep { ref $_ eq 'HASH' && str($_->{nodeId}) ne '' } @{ ref $r->{frames} eq 'ARRAY' ? $r->{frames} : [] };
  if (str($r->{status}) eq '완료') {
    my @fr = @frm ? @frm : ({ nodeId => str($r->{nodeId}), name => str($r->{frame}) });
    for my $f (@fr) {
      my $s = copy_hist_shot($r->{fileKey}, $f->{nodeId}, @shots ? $name . '-' . (@shots + 1) : $name);
      push @shots, { file => $s, nodeId => str($f->{nodeId}), frame => str($f->{name}) } if $s;
    }
    $shot = $shots[0]{file} if @shots;
  }
  # 첨부 이미지는 줄인 사본만 이력에 둔다(처음 한 번 복사)
  my @att; my $n = 0;
  for my $a (grep { ref $_ eq 'HASH' } @{ ref $r->{images} eq 'ARRAY' ? $r->{images} : [] }) {
    $n++; my $src = str($a->{small}) ne '' ? "$ROOT/" . str($a->{small}) : ''; next unless $src && -f $src;
    my $dst = "$HIST_ATTACH/${name}_$n.jpg";
    unless (-f $dst) { make_path($HIST_ATTACH); write_bytes($dst, read_bytes($src)); }
    push @att, "attach/${name}_$n.jpg";
  }
  save_hist_entry($name, { id => $name, kind => 'request', team => item_team($r), status => str($r->{status}), at => str($r->{updatedAt}), createdAt => str($r->{createdAt}), by => str($r->{author}), doneBy => str($r->{updatedBy}), pc => $PC_NAME,
    reqId => str($r->{id}), fileKey => str($r->{fileKey}), fileName => str($r->{fileName}), page => str($r->{page}), frame => str($r->{frame}), nodeId => str($r->{nodeId}),
    type => str($r->{type}), layout => str($r->{layout}), text => str($r->{text}), note => str($r->{note}), shot => $shot, shots => \@shots, images => \@att, frames => \@frm,
    ask => (ref $r->{ask} eq 'HASH' ? $r->{ask} : undef), replies => [ grep { ref $_ eq 'HASH' } @{ ref $r->{replies} eq 'ARRAY' ? $r->{replies} : [] } ],
    raws => [ grep { ref $_ eq 'HASH' } @{ ref $r->{raws} eq 'ARRAY' ? $r->{raws} : [] } ] });
}
# 첨부 이미지: 먼저 올린 임시 파일(/api/attach)을 요청 ID 이름으로 옮긴다(최대 5장)
#  원본 workbench/req_images/{id}_{n}.{ext}, 줄인 사본(긴 변 1600 JPG, 브라우저가 만든다) {id}_{n}_s.jpg
sub save_attach {
  my ($id, $list) = @_;
  unlink glob(quotemeta("$ATTACH_DIR/$id") . '_*');   # 지운 요청의 ID를 다시 쓰는 경우
  my @out; my $n = 0;
  for my $a (grep { ref $_ eq 'HASH' } @{ ref $list eq 'ARRAY' ? $list : [] }) {
    last if $n >= 5;
    my ($t, $s) = (str($a->{tmp}), str($a->{small}));
    next unless $t =~ /^[0-9a-f]{32}\.(png|jpg|gif|webp)$/ && -f "$ATTACH_TMP/$t";
    my $ext = $1; $n++;
    my $f = "${id}_$n.$ext"; rename("$ATTACH_TMP/$t", "$ATTACH_DIR/$f") or next;
    my $sf = '';
    if ($s =~ /^[0-9a-f]{32}\.jpg$/ && -f "$ATTACH_TMP/$s") { $sf = "${id}_${n}_s.jpg"; rename("$ATTACH_TMP/$s", "$ATTACH_DIR/$sf") or $sf = ''; }
    push @out, { file => "workbench/req_images/$f", small => $sf ? "workbench/req_images/$sf" : '', name => substr(str($a->{name}), 0, 80), size => -s "$ATTACH_DIR/$f" };
  }
  return \@out;
}
# 참고 파일: 임시 파일(/api/upload)을 workbench/job_files/{작업 ID}/{원래 이름}으로 옮긴다(이름이 겹치면 앞에 번호)
sub save_uploads {
  my ($jid, @list) = @_; my @out; my $dir = "$UP_DIR/$jid"; my $n = 0;
  for my $a (@list) {
    (my $nm = str($a->{name})) =~ s/[\\\/:*?"<>|\x00-\x1f]/_/g; $nm = trim($nm); $nm = str($a->{tmp}) if $nm eq '';
    $nm = substr($nm, -100) if length($nm) > 100;
    # 형식은 저장할 이름으로도 본다(보안 점검 6번 F3)
    my ($ex) = $nm =~ /\.([A-Za-z0-9]+)\z/; if (!$UP_EXT{ lc(str($ex)) }) { my ($te) = str($a->{tmp}) =~ /(\.[a-z0-9]+)\z/; $nm .= str($te); }
    make_path($dir); $n++; $nm = "${n}_$nm" if -e "$dir/" . Encode::encode('UTF-8', $nm);
    my $fs = "$dir/" . Encode::encode('UTF-8', $nm);   # 폴더 경로는 이미 바이트, 이름만 UTF-8로
    rename("$UP_TMP/" . str($a->{tmp}), $fs) or next;
    push @out, { path => "workbench/job_files/$jid/$nm", name => $nm, size => -s $fs };
  }
  return \@out;
}
# 참고 파일 올리기: 본문 = 파일 바이트, ?name=원래 이름(UTF-8 주소 인코딩) → {tmp, name, size}
sub upload_post {
  my ($target, $raw) = @_;
  my ($q) = $target =~ /[?&]name=([^&]*)/; $q = str($q); $q =~ tr/+/ /; $q =~ s/%([0-9A-Fa-f]{2})/chr(hex($1))/eg;
  my $nm = eval { Encode::decode('UTF-8', $q) } // $q;
  my ($ext) = $nm =~ /\.([A-Za-z0-9]+)$/; $ext = lc(str($ext));
  die "올릴 수 없는 파일 형식입니다: $nm (가능: " . join(', ', sort keys %UP_EXT) . ")\n" unless $UP_EXT{$ext};
  die "파일은 하나에 20MB 미만만 올릴 수 있습니다.\n" if !length($raw) || length($raw) >= $UP_MAX;
  make_path($UP_TMP);
  # 작업으로 만들지 않고 남은 임시 파일은 6시간 뒤 지운다
  for my $old (glob(quotemeta($UP_TMP) . '/*')) { unlink $old if -f $old && time - (stat $old)[9] > 6 * 3600; }
  my $tmp = join('', map { sprintf('%04x', int(rand(65536))) } 1 .. 8) . ".$ext";
  write_bytes("$UP_TMP/$tmp", $raw);
  return { tmp => $tmp, name => $nm, size => length($raw) };
}
sub attach_post {
  my ($target, $raw) = @_;
  my ($ext) = $target =~ /[?&]ext=([A-Za-z]+)/; $ext = lc(str($ext)); $ext = 'jpg' if $ext eq 'jpeg';
  die "이미지(PNG · JPG · GIF · WEBP)만 첨부할 수 있습니다.\n" unless $ext =~ /^(png|jpg|gif|webp)$/;
  die "이미지는 한 장에 10MB 미만만 첨부할 수 있습니다.\n" if !length($raw) || length($raw) >= $ATTACH_MAX;
  make_path($ATTACH_TMP);
  # 등록하지 않고 남은 임시 파일은 6시간 뒤 지운다
  for my $old (glob(quotemeta($ATTACH_TMP) . '/*')) { unlink $old if -f $old && time - (stat $old)[9] > 6 * 3600; }
  my $tmp = join('', map { sprintf('%04x', int(rand(65536))) } 1 .. 8) . ".$ext";
  write_bytes("$ATTACH_TMP/$tmp", $raw);
  return { tmp => $tmp };
}
# ── 계정 · 메뉴 권한 ── (윈도우 guide_server.ps1과 같다)
#  계정 = .history/accounts/{id}.json (작업 이력과 함께 깃으로 모든 PC에 공유, 한 계정 한 파일)
#   {id, name, admin(최고관리자 1명), menus:[읽기 메뉴 키], writes:[쓰기 메뉴 키], salt, hash(PBKDF2-SHA256 100000회, base64), iter, active, createdAt, updatedAt, pwAt}
#  메뉴마다 읽기(보기만) · 쓰기(수정 요청 등 바꾸기도). 쓰기는 읽기를 포함한다. 시작 안내는 권한과 상관없이 누구나
#  writes가 없는 예전 계정: 고른 메뉴는 모두 쓰기(UX 문서만 예전 guideEdit이 있을 때)
#  로그인은 PC마다 유지한다: setup.json의 login {id, pwAt}. 계정 파일이 하나도 없으면 로그인 없이 모두 쓴다
my $ACCT_DIR = "$HIST_DIR/accounts";
my @MENUS = (
  { key => 'setup', label => '시작 안내', pages => ['Setup.html'], always => 1 },   # 권한 설정 없이 누구나
  { key => 'plan', label => '일정/작업', pages => ['Work.html'], write => '일정(구글 시트) 칸 수정, 시트 연결 설정' },   # 일정 · 주간 진행 현황 · 화면설계서 작업대기 · 회의록 · 임시 정책 · 논의·결정
  # write: 쓰기 권한으로 할 수 있는 것(계정 관리 화면 설명). 없으면 읽기만 있는 메뉴
  { key => 'guide', label => 'UX 문서', pages => ['Common_UX_Guide.html', 'UX_Guide.html'], write => '새 가이드 · 정의서 만들기, 항목 수정 요청, 연관 항목 찾기 · 반영 요청' },
  { key => 'workbench', label => 'Figma Workbench', pages => ['Figma_Workbench.html'], write => '수정 요청 등록 · 답하기 · 다시 진행, 캡처 · 목록 요청, 프로젝트 추가 · 작업 페이지 바꾸기' },
  { key => 'history', label => '변경 이력', pages => ['Change_History.html'], write => '보류 요청 다시 진행, Claude 질문에 답하기' },
  { key => 'usage', label => '사용량 통계', pages => ['Usage_Stats.html'] },
  { key => 'proto', label => '프로토타입', pages => ['Prototypes.html', 'Prototype.html'], write => '만들기 · 수정 요청, Figma 맞추기, 지우기' },
  { key => 'accounts', label => '계정 관리', pages => ['Accounts.html'], admin => 1 },
);
my @MENU_KEYS = map { $_->{key} } grep { !$_->{admin} && !$_->{always} } @MENUS;   # 계정마다 고르는 메뉴
my @ALWAYS_KEYS = map { $_->{key} } grep { $_->{always} } @MENUS;
sub pw_hash {
  my ($pw, $salt, $iter) = @_; require Digest::SHA; require MIME::Base64;
  my $p = encode('UTF-8', str($pw)); my $u = Digest::SHA::hmac_sha256($salt . pack('N', 1), $p); my $t = $u;
  for (2 .. $iter) { $u = Digest::SHA::hmac_sha256($u, $p); $t ^= $u; }
  return MIME::Base64::encode_base64($t, '');
}
sub new_salt { my $b = ''; if (open(my $r, '<:raw', '/dev/urandom')) { read($r, $b, 16); close $r; } $b = join('', map { chr(int(rand(256))) } 1 .. 16) if length($b) != 16; return $b; }
sub set_pw { my ($a, $pw) = @_; my $s = new_salt(); require MIME::Base64; $a->{salt} = MIME::Base64::encode_base64($s, ''); $a->{iter} = 100000; $a->{hash} = pw_hash($pw, $s, 100000); $a->{pwAt} = now_iso(); }
sub test_pw {
  my ($a, $pw) = @_; return 0 unless ref $a eq 'HASH' && str($a->{salt}) ne '' && str($a->{hash}) ne '';
  my $h = pw_hash($pw, decode_base64($a->{salt}), int($a->{iter} || 100000)); my $x = str($a->{hash});
  return 0 unless length($h) == length($x);
  my $d = 0; $d |= ord(substr($h, $_, 1)) ^ ord(substr($x, $_, 1)) for 0 .. length($h) - 1;   # 끝까지 비교(시간 차가 생기지 않게)
  return $d == 0;
}
sub read_accounts {
  my @l; opendir(my $dh, $ACCT_DIR) or return ();
  for my $f (sort grep { /\.json$/ } readdir $dh) { my $a = eval { read_json("$ACCT_DIR/$f") }; push @l, $a if ref $a eq 'HASH' && str($a->{id}) ne ''; }
  closedir $dh; return @l;
}
sub read_account { my ($id) = @_; return undef unless str($id) =~ /^[A-Za-z0-9._-]{3,32}$/; my $a = eval { read_json("$ACCT_DIR/" . lc($id) . '.json') }; return ref $a eq 'HASH' ? $a : undef; }
sub save_account { my ($a) = @_; make_path($ACCT_DIR); $a->{updatedAt} = now_iso(); write_json("$ACCT_DIR/" . lc($a->{id}) . '.json', $a); $sync_want = 1; }
sub has_accounts { opendir(my $dh, $ACCT_DIR) or return 0; my $n = grep { /\.json$/ } readdir $dh; closedir $dh; return $n > 0; }
# 공유 이력을 한 번이라도 받았는지(계정 정보는 이력과 함께 깃으로 온다)
sub hist_ready {
  if (opendir(my $dh, $HIST_ENTRIES)) { my $n = grep { /\.json$/ } readdir $dh; closedir $dh; return 1 if $n; }
  my $st = eval { read_json($SYNC_STAT) }; return ref $st eq 'HASH' && $st->{ok} ? 1 : 0;
}
# 로그인이 필요한가: 계정이 있으면 늘. 새 PC라 아직 이력(계정)을 못 받았어도 로그인 화면부터 보인다(그 화면에서 깃허브 연결 → 계정을 받은 뒤 로그인)
#  이력을 받았는데도 계정이 하나도 없으면(계정을 쓰지 않는 곳) 예전처럼 로그인 없이 쓴다
sub auth_required { return has_accounts() || !hist_ready(); }
# 계정 정보를 아직 받지 못한 새 PC: 로그인 화면이 깃허브 연결부터 안내한다
sub need_sync { return !has_accounts() && !hist_ready(); }
sub current_user {
  my $s = read_setup(); return undef unless ref $s->{login} eq 'HASH' && str($s->{login}{id}) ne '';
  my $a = read_account($s->{login}{id});
  return undef if !$a || (defined $a->{active} && !$a->{active}) || str($a->{pwAt}) ne str($s->{login}{pwAt});
  return $a;
}
# UX 문서를 고칠 수 있는가(만들기 · 수정 요청 · 연관 항목 찾기): 브라우저 화면에서 온 요청만 검사한다(Claude · 플러그인은 그대로). $IS_BROWSER는 요청마다 handle이 정한다
our $IS_BROWSER = 0;
my @WRITE_KEYS = map { $_->{key} } grep { $_->{write} } @MENUS;   # 쓰기를 고를 수 있는 메뉴
sub pick_menus { my ($a) = @_; my %ok = map { $_ => 1 } @MENU_KEYS; return grep { $ok{$_} } @{ ref $a->{menus} eq 'ARRAY' ? $a->{menus} : [] }; }
# 쓰기 메뉴: 최고관리자는 전부. writes가 있으면 그것(읽기 메뉴 안에서만), 없으면(예전 계정) 고른 메뉴 모두 · UX 문서는 guideEdit이 있을 때
sub user_writes {
  my ($a) = @_; return () unless $a; return @WRITE_KEYS if $a->{admin};
  my %p = map { $_ => 1 } no_team_filter($a, pick_menus($a)); my %w = map { $_ => 1 } @WRITE_KEYS;
  return grep { $w{$_} && $p{$_} } @{ $a->{writes} } if ref $a->{writes} eq 'ARRAY';
  my $ge = grep { $_ eq 'guideEdit' } @{ ref $a->{menus} eq 'ARRAY' ? $a->{menus} : [] };
  return grep { $w{$_} && ($_ ne 'guide' || $ge) } no_team_filter($a, pick_menus($a));
}
# 쓰기 권한 확인: 브라우저 화면에서 온 요청만(Claude · 플러그인은 그대로). 계정을 쓰지 않으면 모두 쓰기. 키 중 하나라도 쓰기면 된다
# 승인 권한(메뉴 권한과 따로): 계정 approves에 고른 항목만. 최고관리자는 전부. 승인할 것이 생기면 여기 한 줄 더한다(윈도우 서버와 같다)
my @APPROVALS = (
  { key => 'pv', label => '임시 정책 승인 · 반려', menu => 'plan', where => '일정/작업 › 임시 정책 [승인] · [A/B안 승인] · [반려]' },
);
my @APPROVE_KEYS = map { $_->{key} } @APPROVALS;
sub user_approves { my ($a) = @_; return () unless $a; return @APPROVE_KEYS if $a->{admin}; my %k = map { $_ => 1 } @APPROVE_KEYS; return grep { $k{$_} } @{ ref $a->{approves} eq 'ARRAY' ? $a->{approves} : [] }; }
sub can_approve { my ($key) = @_; return 1 if !$IS_BROWSER || !auth_required(); my $u = current_user() or return 0; return (grep { $_ eq $key } user_approves($u)) ? 1 : 0; }
sub can_write {
  my @keys = @_; return 1 if !$IS_BROWSER || !auth_required();
  my $u = current_user() or return 0; my %w = map { $_ => 1 } user_writes($u);
  return (grep { $w{$_} } @keys) ? 1 : 0;
}
# 쓰기 권한이 하나라도 있는지(감시 켜고 끄기 · 서버 끄기)
sub any_write { return 1 if !$IS_BROWSER || !auth_required(); my $u = current_user() or return 0; my @w = user_writes($u); return @w ? 1 : 0; }
# 등록할 팀: 본문에 팀이 있으면 그 팀(없는 팀 · 화면에서 소속 아닌 팀은 거절), 없으면 지금 팀(보안 점검 8번 F26)
sub team_in {
  my $t = str($_[0]); return $TEAM if $t eq '';
  die "팀을 찾지 못했습니다: $t\n" unless grep { $_ eq $t } team_ids();
  die "소속된 팀에만 등록할 수 있습니다.\n" if $IS_BROWSER && auth_required() && !grep { $_ eq $t } my_teams();
  return $t;
}
sub ro_msg { my ($k) = @_; my ($m) = grep { $_->{key} eq $k } @MENUS; my $l = $m ? $m->{label} : $k; return "「$l」 메뉴는 읽기 권한만 있습니다(보기만 가능). 최고관리자에게 「$l · 쓰기」 권한을 요청하세요.\n"; }
# 작업 대기열 종류 → 메뉴(쓰기 권한 확인용)
sub job_menu { my ($k) = @_; return 'guide' if $k =~ /^guide(-edit|-check)?$/; return 'plan' if $k eq 'minutes' || $k eq 'plan'; return 'proto' if $k =~ /^prototype/; return 'workbench'; }
# ── 팀 (v0.13.0부터, 윈도우 서버와 같다): 같은 회사 안의 업무 구분. 일정/작업 · UX 문서 · 변경 이력 · 사용량 통계를 팀 단위로
#  팀 목록 = .history/config/teams.json {items:[{id, name, legacy, createdAt, by}]}. 파일이 없으면 CURECA 하나로 본다(최고관리자가 처음 바꿀 때 만든다)
#  CURECA(cureca, legacy) = 지금까지의 공유 데이터(지금 자리 그대로). 다른 팀 데이터는 .history/teams/{id}/
#  계정 teams:[팀 id](여러 개). teams가 없는 예전 계정 = CURECA. 최고관리자는 모든 팀. 팀이 없으면 팀 메뉴를 못 쓴다. 지금 보는 팀은 PC마다(setup.json team)
my $TEAMS_FILE = "$HIST_DIR/config/teams.json"; my $TEAM_DIR = "$HIST_DIR/teams";
my @TEAM_MENUS = ('plan', 'guide', 'history', 'usage');
sub read_teams {
  if (-f $TEAMS_FILE) { my $d = eval { read_json($TEAMS_FILE) }; return grep { ref $_ eq 'HASH' && str($_->{id}) ne '' } @{ $d->{items} || [] } if ref $d eq 'HASH'; }
  return ({ id => 'cureca', name => 'CURECA', legacy => JSON::PP::true, createdAt => '2026-11-06T00:00:00+09:00', by => 'system' });
}
sub save_teams { my @items = @_; make_path("$HIST_DIR/config"); write_json($TEAMS_FILE, { items => \@items }); $sync_want = 1; }
# 팀 색(0~7, 계정 관리 칩 색): 팀을 만들 때 다른 팀이 쓰지 않는 첫 색을 정해 teams.json에 둔다(윈도우 Fill-TeamColors와 같다)
#  색이 없는 예전 팀은 목록 순서대로 남은 색을 받는다(팀을 만들 때 그 색도 함께 저장해 굳힌다)
my $TEAM_COLORS = 8;
sub fill_team_colors {
  my @t = @_; my %used = map { ($_->{color} // '') =~ /^d+$/ ? ($_->{color} => 1) : () } @t;
  for my $x (@t) {
    next if ($x->{color} // '') =~ /^d+$/;
    my $c = 0; $c++ while $used{$c} && $c < $TEAM_COLORS; $c = (scalar keys %used) % $TEAM_COLORS if $c >= $TEAM_COLORS;
    $used{$c} = 1; $x->{color} = $c;
  }
  return @t;
}
sub team_ids { return map { str($_->{id}) } read_teams(); }
sub user_teams {
  my ($a) = @_; return () unless $a; my @all = team_ids(); return @all if $a->{admin};
  return grep { $_ eq 'cureca' } @all unless exists $a->{teams};   # 예전 계정 = CURECA
  my %ok = map { $_ => 1 } @all; return grep { $ok{$_} } @{ ref $a->{teams} eq 'ARRAY' ? $a->{teams} : [] };
}
sub team_members { my ($tid) = @_; return grep { my $a = $_; !$a->{admin} && grep { $_ eq $tid } user_teams($a) } read_accounts(); }
sub my_teams { return auth_required() ? user_teams(current_user()) : team_ids(); }
sub current_team { my @ids = my_teams(); my $t = str(read_setup()->{team}); return $t if grep { $_ eq $t } @ids; return @ids ? $ids[0] : ''; }
sub team_list { my %w = map { $_ => 1 } @_; return [ map { { id => str($_->{id}), name => str($_->{name}), color => $_->{color} + 0 } } grep { $w{ str($_->{id}) } } fill_team_colors(read_teams()) ]; }
sub set_my_team {
  my ($tid) = @_; die "소속된 팀이 아닙니다.\n" unless grep { $_ eq $tid } my_teams();
  my $s = read_setup(); $s->{team} = $tid; make_path($SETUP_DIR); write_json($SETUP_FILE, $s);
}
# 팀 데이터 위치: CURECA는 지금까지의 자리(.history 바로 아래), 다른 팀은 .history/teams/{id}/ 아래(guides · minutes · config/sheet.json)
#  요청마다 set_team_ctx로 정한다 → UX 문서 · 일정/작업 함수가 쓰는 $GUIDE_ROOT · $MIN_DIR · $SHEET_CONF … 가 그 팀 것으로 바뀐다(윈도우 Set-TeamCtx와 같다)
# ($TEAM · $GUIDE_REL은 위 $GUIDE_ROOT 옆에 선언)
sub team_rel { my ($t) = @_; return (!defined $t || $t eq '' || $t eq 'cureca') ? '' : "teams/$t/"; }
sub set_team_ctx {
  my ($t) = @_; $t = 'cureca' if !defined $t || $t eq '';
  $TEAM = $t; my $rel = team_rel($t); my $th = $rel ne '' ? "$HIST_DIR/teams/$t" : $HIST_DIR;
  $GUIDE_ROOT = "$th/guides"; $GUIDE_REL = ".history/${rel}guides"; $MIN_DIR = "$th/minutes"; $SHEET_CONF = "$th/config/sheet.json";
  $SHEET_CACHE = $rel ne '' ? "$ROOT/workbench/.sheet_cache/_team_$t" : "$ROOT/workbench/.sheet_cache";
  $GUIDE_APPLY = $rel ne '' ? "$ROOT/workbench/guide_apply.$t.json" : "$ROOT/workbench/guide_apply.json";   # 작업 기준도 팀마다(이 PC만)
}
# 이력 · 사용량 한 건의 팀(예전 기록은 팀이 없어 CURECA)
sub item_team { my ($e) = @_; my $t = ref $e eq 'HASH' ? str($e->{team}) : ''; return $t ne '' ? $t : 'cureca'; }
# 팀이 없는 계정은 팀 메뉴를 뺀다
sub no_team_filter { my ($a, @p) = @_; return @p if user_teams($a); my %tm = map { $_ => 1 } @TEAM_MENUS; return grep { !$tm{$_} } @p; }
sub user_menus { my ($a) = @_; return () unless $a; return map { $_->{key} } @MENUS if $a->{admin}; my %p = map { $_ => 1 } no_team_filter($a, pick_menus($a)); return map { $_->{key} } grep { $_->{always} || $p{ $_->{key} } } @MENUS; }
sub me_info {
  my $req = auth_required(); my $u = $req ? current_user() : undef;
  my @allowed = $req ? user_menus($u) : (@MENU_KEYS, @ALWAYS_KEYS); my %al = map { $_ => 1 } @allowed;
  # 처음 열 페이지: 고른 메뉴 중 첫째(없으면 시작 안내)
  my ($first) = map { $_->{pages}[0] } grep { !$_->{always} && @{ $_->{pages} } && $al{ $_->{key} } } @MENUS;
  ($first) = map { $_->{pages}[0] } grep { @{ $_->{pages} } && $al{ $_->{key} } } @MENUS unless $first;
  my $ns = need_sync(); my $hs = $ns ? eval { read_json($SYNC_STAT) } : undef; $hs = {} unless ref $hs eq 'HASH';
  return { required => $req ? JSON::PP::true : JSON::PP::false,
    needSync => $ns ? JSON::PP::true : JSON::PP::false, syncMsg => str($hs->{message}), syncBusy => $hs->{busy} ? JSON::PP::true : JSON::PP::false,
    user => $u ? { id => $u->{id}, name => $u->{name}, admin => $u->{admin} ? JSON::PP::true : JSON::PP::false, menus => [@allowed], writes => [ user_writes($u) ], approves => [ user_approves($u) ] } : undef,
    approves => [ $req ? user_approves($u) : @APPROVE_KEYS ],
    menus => [ map { { key => $_->{key}, label => $_->{label}, page => $_->{pages}[0], pages => $_->{pages}, admin => $_->{admin} ? JSON::PP::true : JSON::PP::false, write => str($_->{write}) } } @MENUS ],
    allowed => [@allowed], writes => [ $req ? user_writes($u) : @WRITE_KEYS ], first => $first || 'Account.html',
    teams => team_list(my_teams()), team => current_team(), teamMenus => [@TEAM_MENUS] };
}
sub write_login {
  my ($a) = @_; my $s = read_setup();
  if ($a) { $s->{login} = { id => $a->{id}, pwAt => $a->{pwAt}, at => now_iso() }; $s->{user} = str($a->{name}); } else { delete $s->{login}; }
  make_path($SETUP_DIR); write_json($SETUP_FILE, $s);
}
sub public_account { my ($a) = @_; return { id => $a->{id}, name => $a->{name}, admin => $a->{admin} ? JSON::PP::true : JSON::PP::false, teams => [ user_teams($a) ], menus => [ $a->{admin} ? user_menus($a) : pick_menus($a) ], writes => [ user_writes($a) ], approves => [ user_approves($a) ],
  active => (defined $a->{active} && !$a->{active}) ? JSON::PP::false : JSON::PP::true, createdAt => $a->{createdAt}, updatedAt => $a->{updatedAt}, pwAt => $a->{pwAt} }; }
sub accounts_post {
  my ($b) = @_;
  # 팀 추가 · 이름 바꾸기 · 지우기 {action:'team-add'|'team-update'|'team-delete', team:{id, name}}
  if (str($b->{action}) =~ /^team-/) {
    my $tb = ref $b->{team} eq 'HASH' ? $b->{team} : {}; my $tid = lc(trim($tb->{id})); my $tname = trim($tb->{name});
    my @teams = read_teams(); my ($t) = grep { str($_->{id}) eq $tid } @teams; my $ta = str($b->{action});
    if ($ta eq 'team-add') {
      die "팀 아이디는 영문 소문자로 시작하고 영문 소문자 · 숫자 · - 로 2~32자입니다.\n" unless $tid =~ /^[a-z][a-z0-9-]{1,31}$/;
      die "이미 있는 팀 아이디입니다: $tid\n" if $t;
      die "팀 이름을 입력해 주세요.\n" if $tname eq '';
      die "같은 이름의 팀이 있습니다: $tname\n" if grep { str($_->{name}) eq $tname } @teams;
      my $cu = current_user(); @teams = fill_team_colors(@teams);   # 색: 기존 팀 색을 굳힌 뒤, 새 팀은 아무도 쓰지 않는 첫 색
      push @teams, { id => $tid, name => $tname, createdAt => now_iso(), by => $cu ? $cu->{id} : '' };
      @teams = fill_team_colors(@teams);
    } elsif ($ta eq 'team-update') {
      die "팀을 찾지 못했습니다: $tid\n" unless $t;
      die "팀 이름을 입력해 주세요.\n" if $tname eq '';
      die "같은 이름의 팀이 있습니다: $tname\n" if grep { str($_->{name}) eq $tname && str($_->{id}) ne $tid } @teams;
      $t->{name} = $tname;
    } elsif ($ta eq 'team-delete') {
      die "팀을 찾지 못했습니다: $tid\n" unless $t;
      die "「" . str($t->{name}) . "」 팀은 지금까지의 데이터가 있는 팀이라 지울 수 없습니다.\n" if $t->{legacy};
      my $n = () = team_members($tid);
      die "「" . str($t->{name}) . "」 팀에 계정이 $n 개 있습니다. 계정에서 이 팀을 먼저 빼 주세요.\n" if $n;
      my $has = 0; if (-d "$TEAM_DIR/$tid") { require File::Find; File::Find::find(sub { $has = 1 if -f $_ }, "$TEAM_DIR/$tid"); }
      die "「" . str($t->{name}) . "」 팀의 데이터(.history/teams/$tid)가 있어 지울 수 없습니다.\n" if $has;
      @teams = grep { str($_->{id}) ne $tid } @teams;
    } else { die "알 수 없는 작업: $ta\n"; }
    save_teams(@teams); return { ok => JSON::PP::true };
  }
  my $id = lc(trim($b->{id})); my %ok = map { $_ => 1 } @MENU_KEYS;
  my %tk = map { $_ => 1 } team_ids(); my %seen; my @pteams = grep { $tk{$_} && !$seen{$_}++ } @{ ref $b->{teams} eq 'ARRAY' ? $b->{teams} : [] };   # 소속 팀(여러 개)
  my @menus = grep { $ok{$_} } @{ ref $b->{menus} eq 'ARRAY' ? $b->{menus} : [] }; my $act = str($b->{action}); my $pw = str($b->{pw});
  my %pm = map { $_ => 1 } @menus; my %wk = map { $_ => 1 } @WRITE_KEYS;
  my @writes = grep { $wk{$_} && $pm{$_} } @{ ref $b->{writes} eq 'ARRAY' ? $b->{writes} : [] };   # 쓰기는 읽기 메뉴 안에서만
  my %ak = map { $_ => 1 } @APPROVE_KEYS; my @approves = grep { $ak{$_} } @{ ref $b->{approves} eq 'ARRAY' ? $b->{approves} : [] };   # 승인 권한(담당자 수 제한 없음)
  if ($act eq 'add') {
    die "아이디는 영문 소문자 · 숫자 · . _ - 로 3~32자입니다.\n" unless $id =~ /^[a-z0-9._-]{3,32}$/;
    die "이미 있는 아이디입니다: $id\n" if read_account($id);
    die "이름을 입력해 주세요.\n" if trim($b->{name}) eq '';
    die "비밀번호는 8자 이상이어야 합니다.\n" if length($pw) < 8;
    my $cu = current_user();
    my $a = { id => $id, name => trim($b->{name}), admin => JSON::PP::false, teams => \@pteams, menus => \@menus, writes => \@writes, approves => \@approves, active => JSON::PP::true, createdAt => now_iso(), createdBy => $cu ? $cu->{id} : '' };
    set_pw($a, $pw); save_account($a);
  } elsif ($act eq 'update') {
    my $a = read_account($id) or die "계정을 찾지 못했습니다: $id\n";
    $a->{name} = trim($b->{name}) if trim($b->{name}) ne '';
    unless ($a->{admin}) { if (exists $b->{menus}) { $a->{menus} = \@menus; $a->{writes} = \@writes; } $a->{approves} = \@approves if exists $b->{approves}; $a->{teams} = \@pteams if exists $b->{teams}; $a->{active} = $b->{active} ? JSON::PP::true : JSON::PP::false if exists $b->{active}; }
    if (length $pw) { die "비밀번호는 8자 이상이어야 합니다.\n" if length($pw) < 8; set_pw($a, $pw); }
    save_account($a);
    my $s = read_setup(); write_login($a) if ref $s->{login} eq 'HASH' && str($s->{login}{id}) eq $id;   # 내 계정이면 이 PC 로그인도 새 값으로
  } elsif ($act eq 'delete') {
    my $a = read_account($id) or die "계정을 찾지 못했습니다: $id\n";
    die "최고관리자 계정은 지울 수 없습니다.\n" if $a->{admin};
    unlink "$ACCT_DIR/$id.json"; $sync_want = 1;
  } else { die "알 수 없는 작업: $act\n"; }
  return { ok => JSON::PP::true };
}
sub hist_remove { my ($id) = @_; die "요청 번호가 맞지 않습니다.\n" unless str($id) =~ m{\AR\d+\z}; my $name = $PC_SLUG . '_' . str($id); unlink "$HIST_ENTRIES/$name.json"; hist_shots_rm($name); unlink glob(quotemeta("$HIST_ATTACH/$name") . '_*'); $sync_want = 1; }
# 시작할 때: 이력에 없거나 내용(상태 · 시각)이 다른 요청을 맞춘다
sub hist_backfill {
  return unless -f $REQ_FILE; my $r = eval { read_json($REQ_FILE) } or return;
  for my $i (grep { ref $_ eq 'HASH' } @{ $r->{items} || [] }) {
    my $e = eval { read_json("$HIST_ENTRIES/${PC_SLUG}_" . str($i->{id}) . '.json') };
    hist_from_request($i) unless ref $e eq 'HASH' && str($e->{status}) eq str($i->{status}) && str($e->{at}) eq str($i->{updatedAt}) && (str($i->{createdAt}) eq '' || str($e->{createdAt}) ne '' || str($i->{status}) eq '완료');
  }
}
sub hist_get {
  my ($all) = @_; my @items;   # $all: 모든 팀(Workbench 겹침 표시 — Workbench는 팀과 상관없다). 아니면 지금 팀만(예전 기록 = CURECA)
  if (opendir(my $dh, $HIST_ENTRIES)) { for my $f (sort grep { /\.json$/ } readdir $dh) { my $e = eval { read_json("$HIST_ENTRIES/$f") }; push @items, $e if ref $e eq 'HASH' && ($all || item_team($e) eq $TEAM); } closedir $dh; }
  my $st = -f $SYNC_STAT ? eval { read_json($SYNC_STAT) } : undef;
  return { pc => $PC_NAME, pcSlug => $PC_SLUG, team => ($all ? '' : $TEAM), syncing => (ref $st eq 'HASH' && $st->{busy} ? JSON::PP::true : JSON::PP::false), sync => $st, items => \@items };
}
sub hist_post {
  my ($b) = @_; my $act = str($b->{action});
  if ($act eq 'add') {
    my ($title, $text) = (trim($b->{title}), trim($b->{text}));
    die "작업 내용을 입력해 주세요.\n" unless length($title) || length($text);
    my $name = $PC_SLUG . '_' . strftime('%Y%m%d-%H%M%S', localtime);
    save_hist_entry($name, { id => $name, kind => 'work', team => team_in($b->{team}), at => now_iso(), by => str($b->{by}), doneBy => str($b->{doneBy}), pc => $PC_NAME,
      reqId => '', fileKey => str($b->{fileKey}), fileName => str($b->{fileName}), page => str($b->{page}), frame => str($b->{frame}), nodeId => str($b->{nodeId}),
      type => str($b->{type}), text => (length $title ? $title : $text), note => (length $title ? $text : ''), shot => copy_hist_shot($b->{fileKey}, $b->{nodeId}, $name) });
  } elsif ($act eq 'sync') { $sync_want = 1; sync_tick(); select(undef, undef, undef, 0.7); }
  else { die "알 수 없는 action: $act\n"; }
  return hist_get();
}
# 토큰 사용량(공유): 한 건 한 파일 .history/usage/{PC}_{요청 ID}.json
sub usage_get {
  my @items;
  if (opendir(my $dh, $HIST_USAGE)) { for my $f (sort grep { /\.json$/ } readdir $dh) { my $e = eval { read_json("$HIST_USAGE/$f") }; push @items, $e if ref $e eq 'HASH' && item_team($e) eq $TEAM; } closedir $dh; }   # 지금 팀의 사용량만
  # 요청 유형(Workbench 「일반 · 텍스트 수정 …」): 기록에 없으면(예전 기록) 같은 이름의 작업 이력(entries/{PC}_{R0xx}.json)에서
  for my $u (@items) {
    next unless str($u->{reqId}) ne '' && str($u->{reqType}) eq '';
    my $en = eval { read_json("$HIST_ENTRIES/" . str($u->{id}) . '.json') };
    $u->{reqType} = ref $en eq 'HASH' ? str($en->{type}) : '';
  }
  my $pr = eval { read_json("$ROOT/workbench/pricing.json") };
  return { pc => $PC_NAME, pcSlug => $PC_SLUG, pricing => $pr, items => \@items };
}
# UX 가이드(공유) 목록과 이 PC의 파일별 작업 기준 가이드
sub guides_get {
  my (@list, %applied);
  if (opendir(my $dh, $GUIDE_ROOT)) {
    for my $d (grep { !/^[._]/ && -d "$GUIDE_ROOT/$_" } readdir $dh) {
      my $m = eval { read_json("$GUIDE_ROOT/$d/meta.json") }; next unless ref $m eq 'HASH';
      # 수정본: rev/{시각}_{PC}.md (+ 같은 이름 .json {by, at, note, base}). 가장 최근 수정본이 지금 내용이다(없으면 guide.md)
      #  파일형 문서(meta.format 'files', meta.files = 파일 순서): 원본은 files/{파일}, 수정본은 rev/{시각}_{PC}/{파일}(+ .json의 file). 파일마다 가장 최근 수정본이 지금 내용
      my @revs; my $is_files = str($m->{format}) eq 'files';
      if (opendir(my $rh, "$GUIDE_ROOT/$d/rev")) {
        my %seen; my @names = sort grep { !$seen{$_}++ } map { (my $x = $_) =~ s/\.(md|json)$//; $x } grep { /\.(md|json)$/ && !/\.check-/ && -f "$GUIDE_ROOT/$d/rev/$_" } readdir $rh;
        for my $r (@names) {
          my $i = eval { read_json("$GUIDE_ROOT/$d/rev/$r.json") } || {};
          next if !$is_files && !-f "$GUIDE_ROOT/$d/rev/$r.md";
          next if $is_files && !(str($i->{file}) ne '' && -f "$GUIDE_ROOT/$d/rev/$r/" . str($i->{file}));
          # UX 문서 변경이력: 수정 요청 글(req) · 그 수정 뒤 찾은 고칠 화면 · 연관 항목(checks: rev/{rev}.check-{PC}-{작업 ID}.json, 깃으로 공유)
          my @checks = grep { ref $_ eq 'HASH' } map { eval { read_json($_) } } glob(quotemeta("$GUIDE_ROOT/$d/rev/$r") . '.check-*.json');
          push @revs, { rev => $r, at => str($i->{at}), by => str($i->{by}), note => str($i->{note}), base => str($i->{base}), req => str($i->{req}), jobId => str($i->{jobId}), file => str($i->{file}), checks => \@checks };
        }
        closedir $rh;
      }
      my $last = $revs[-1];
      if ($is_files) {
        # 파일마다 지금 내용 위치(fileList [{path, mdPath, rev}]). 문서 전체 mdPath는 없다(Claude · 화면은 fileList를 읽는다)
        #  원본 폴더: meta.filesDir(없으면 'files', 빈 값이면 문서 폴더 바로 아래 — 예: .history/guides/rule/schedule.md)
        my $fdir = exists $m->{filesDir} ? str($m->{filesDir}) : 'files';
        $m->{fileList} = [ map { my $p = str($_); my ($cur, $cr) = ($fdir ne '' ? "$fdir/$p" : $p, '');
          for my $r (@revs) { ($cur, $cr) = ("rev/$r->{rev}/" . ($p =~ s{\.\./}{_up/}gr), $r->{rev}) if $r->{file} eq $p; }
          { path => $p, mdPath => "$GUIDE_REL/$d/$cur", rev => $cr } } @{ ref $m->{files} eq 'ARRAY' ? $m->{files} : [] } ];
        $m->{mdPath} = '';
      }
      else { $m->{mdPath} = $last ? "$GUIDE_REL/$d/rev/$last->{rev}.md" : "$GUIDE_REL/$d/guide.md"; }
      $m->{rev} = $last ? $last->{rev} : ''; $m->{revs} = \@revs;
      $m->{updatedAt} = $last->{at} if $last && $last->{at} ne '';
      push @list, $m;
    }
    closedir $dh;
  }
  if (-f $GUIDE_APPLY) { my $ga = eval { read_json($GUIDE_APPLY) }; %applied = %$ga if ref $ga eq 'HASH'; }
  fill_applied(\%applied);
  return { items => [sort { str($b->{updatedAt}) cmp str($a->{updatedAt}) } @list], applied => \%applied };
}
# 작업 기준은 이 PC(· 팀)의 모든 프로젝트(Figma 파일)에 같이 쓴다(윈도우 Apply-Keys · Fill-Applied와 같다): [적용]하면 등록된 모든 파일에 들어가고,
#  아직 그 카테고리 문서가 없는 파일(새로 등록한 프로젝트 등)은 시작 안내 3단계 링크 파일(없으면 가장 최근 적용)의 문서를 쓴다
sub apply_keys {
  my ($extra) = @_; my @ks; my %s;
  my $wk = work_key(); push @ks, $wk if key_ok($wk) && !$s{$wk}++;
  if (opendir my $dh, $PROJ_ROOT) { for my $d (sort readdir $dh) { push @ks, $d if key_ok($d) && -f "$PROJ_ROOT/$d/project.json" && !$s{$d}++; } closedir $dh; }
  push @ks, $extra if defined $extra && key_ok($extra) && !$s{$extra}++;
  return @ks;
}
sub applied_docs {
  my ($e) = @_; my %d; return \%d unless ref $e eq 'HASH';
  if (ref $e->{docs} eq 'HASH') { for my $k (keys %{ $e->{docs} }) { my $v = $e->{docs}{$k}; $d{$k} = $v if ref $v eq 'HASH' && str($v->{id}) ne ''; } }
  elsif (str($e->{guideId}) ne '') { $d{guide} = { id => str($e->{guideId}), by => str($e->{by}), at => str($e->{at}) }; }
  return \%d;
}
sub fill_applied {
  my ($ap) = @_; my $src = $ap->{ work_key() };
  unless (%{ applied_docs($src) }) { $src = undef; for my $k (keys %$ap) { my $e = $ap->{$k}; $src = $e if %{ applied_docs($e) } && (!$src || str($e->{at}) gt str($src->{at})); } }
  return unless $src;
  my $sd = applied_docs($src);
  for my $k (apply_keys('')) {
    my $docs = applied_docs($ap->{$k}); my $n = 0;
    for my $t (keys %$sd) { next if $docs->{$t}; $docs->{$t} = $sd->{$t}; $n++; }
    next if !$n && exists $ap->{$k};
    $ap->{$k} = { fileKey => $k, guideId => ($docs->{guide} ? str($docs->{guide}{id}) : ''), by => str($src->{by}), pc => str($src->{pc}), at => str($src->{at}), docs => $docs, filled => JSON::PP::true };
  }
}
# 요청이 끝나면 그 구간의 사용량을 따로 띄운 프로세스가 남긴다(대화 기록을 읽느라 몇 초 걸릴 수 있어 서버를 막지 않는다)
sub start_usage {
  my ($id) = @_; return unless $id =~ /^R\d+$/;
  my $pid = fork();
  if (defined $pid && $pid == 0) {
    # 손자 프로세스로 띄워 서버가 기다리지(waitpid) 않아도 좀비가 남지 않게 한다
    my $p2 = fork(); if (defined $p2 && $p2 == 0) { exec($^X, "$ROOT/workbench/usage.pl", '--req', $id) or POSIX::_exit(1); }
    POSIX::_exit(0);
  }
  waitpid($pid, 0) if $pid;
}
# 깃 받기 · 올리기는 따로 띄운 반복 프로세스(5초마다 확인)가 한다. 죽으면 30초 뒤 다시 띄운다.
# 바로 맞춰야 할 때(이력이 생김 · [깃 동기화])는 .history_sync_now 파일로 알린다
sub sync_tick {
  if ($sync_pid && waitpid($sync_pid, POSIX::WNOHANG()) != 0) { $sync_pid = 0; }
  if (!$sync_pid && time - $sync_last >= 30) {
    $sync_last = time;
    $ENV{WB_USER} = encode('UTF-8', str(read_setup()->{user}));   # 깃 사용자 설정이 없는 PC는 작업자 이름으로 커밋
    my $pid = fork();
    if (defined $pid && $pid == 0) { exec('/bin/bash', "$ROOT/workbench/history_sync.sh", '--loop', getppid()) or POSIX::_exit(1); }
    $sync_pid = $pid if defined $pid;
  }
  if ($sync_want) { $sync_want = 0; write_bytes($SYNC_NOW, now_iso()); }
}

# ── 프로젝트 목록 ──
sub projects_get {
  my @list;
  if (opendir(my $dh, $PROJ_ROOT)) {
    for my $k (sort grep { key_ok($_) && -d "$PROJ_ROOT/$_" } readdir $dh) {
      my $p = read_proj($k) or next;
      my $shots = 0; if (opendir(my $sh, proj_dir($k) . '/shots')) { $shots = scalar grep { /\.(png|jpg)$/ } readdir $sh; closedir $sh; }
      push @list, { key => $p->{key}, name => str($p->{name}), link => str($p->{link}), editablePageId => str($p->{editablePageId}), editablePageName => str($p->{editablePageName}),
        uxGuideLink => str($p->{uxGuideLink}), hasCatalog => (-f proj_dir($k) . '/catalog.json') ? JSON::PP::true : JSON::PP::false, shots => $shots,
        isDefault => $k eq work_key() ? JSON::PP::true : JSON::PP::false };
    }
    closedir $dh;
  }
  # defaultKey: 예전 이름 그대로(Figma AI Run.app이 이 글자로 지금 서버인지 확인한다). 값은 시작 안내 작업 링크의 파일(없으면 빈 값)
  return { defaultKey => work_key(), workKey => work_key(), projects => \@list };
}

# ── 작업 대기열: 캡처 받기(capture) · 프레임 목록 만들기(catalog). 플러그인 또는 Claude가 처리한다 ──
sub read_jobs { my $j = eval { read_json($JOB_FILE) }; return ref $j eq 'HASH' ? $j : { version => 0, items => [] }; }
sub jobs_get {
  my ($target) = @_; my $j = read_jobs(); my @items = @{ $j->{items} || [] };
  for my $f (qw(key kind status)) {
    my ($v) = $target =~ /[?&]$f=([^&]*)/; next unless defined $v && $v ne '';
    $v =~ s/%([0-9A-Fa-f]{2})/chr(hex($1))/eg; $v = decode('UTF-8', $v);
    my $prop = $f eq 'key' ? 'fileKey' : $f; @items = grep { str($_->{$prop}) eq $v } @items;
  }
  # 플러그인이 마지막으로 서버에 닿은 지 몇 초(Workbench 자동 캡처: 플러그인이 켜져 있을 때만 쌓는다)
  return { version => $j->{version}, items => \@items, pluginSec => (defined $plugin_seen ? time - $plugin_seen : undef) };
}
sub jobs_post {
  my ($b) = @_; my $j = read_jobs(); my @items = grep { ref $_ eq 'HASH' } @{ $j->{items} || [] }; my $now = now_iso(); my $hit;
  my $act = str($b->{action});
  if ($act eq 'add') {
    my ($kind, $key, $nid) = (str($b->{kind}), str($b->{fileKey}), str($b->{nodeId}));
    die "알 수 없는 작업: $kind\n" unless grep { $kind eq $_ } qw(capture catalog guide guide-check guide-edit text prototype prototype-edit prototype-sync minutes plan);
    # 쓰기 권한: UX 문서 만들기 · 수정 요청 · 연관 항목 찾기는 UX 문서, 프로토타입 요청은 프로토타입, 캡처 · 목록은 Workbench 쓰기(없으면 보기만)
    # 승인 · 반려(plan pv-decide)는 메뉴 쓰기 대신 승인 권한으로 확인한다(아래)
    die ro_msg(job_menu($kind)) unless ($kind eq 'plan' && str($b->{sub}) eq 'pv-decide') || can_write(job_menu($kind));
    # 프로토타입(이 PC에만, prototypes/{id}/): 만들기(prototype, 고른 화면 frames) · 수정 요청(prototype-edit) · Figma 바뀐 화면 맞추기(prototype-sync)
    my @pfr = ref $b->{frames} eq 'ARRAY' ? grep { ref $_ eq 'HASH' && str($_->{nodeId}) =~ /^\d+:\d+$/ } @{ $b->{frames} } : ();
    if ($kind eq 'prototype') {
      $nid = '';
      die "프로토타입 이름을 입력해 주세요.\n" unless trim($b->{name}) ne '';
      die "화면을 하나 이상 골라 주세요.\n" unless @pfr;
    }
    if ($kind eq 'prototype-edit' || $kind eq 'prototype-sync') {
      $nid = '';
      die "프로토타입을 찾지 못했습니다: " . str($b->{proto}) . "\n" unless str($b->{proto}) =~ /^[A-Za-z0-9_-]{1,64}$/ && -f "$PROTO_ROOT/" . str($b->{proto}) . '/meta.json';
      die "수정 내용을 입력해 주세요.\n" if $kind eq 'prototype-edit' && trim($b->{text}) eq '';
    }
    # 글 수정(text): Claude가 정한 글 바꾸기 [{nodeId(TEXT), find, replace}]를 Figma 플러그인이 PC 폰트(Pretendard 등)로 반영한다
    die "바꿀 글(items)이 없습니다.\n" if $kind eq 'text' && !(ref $b->{items} eq 'ARRAY' && @{ $b->{items} });
    # 가이드 수정 반영 확인: 그 가이드로 작업한 파일(fileKey)에서 바뀐 규칙과 다른 화면을 Claude가 찾는다(Figma는 고치지 않음)
    if ($kind eq 'guide-check' || $kind eq 'guide-edit') {   # guide-edit: 사람이 글로 적은 수정 내용대로 Claude가 가이드를 고친다
      $nid = '';
      die "가이드를 찾지 못했습니다: " . str($b->{guide}) . "\n" unless str($b->{guide}) =~ /^[A-Za-z0-9_-]{1,64}$/ && -f "$HIST_DIR/guides/" . str($b->{guide}) . '/meta.json';
    }
    # 새 UX 가이드 만들기: 기준 Figma 링크에서 파일 키 · 노드를 읽는다. 같은 링크라도 요청마다 따로 만든다
    #  기준은 Figma 링크 · 올린 참고 파일(files, /api/upload) 중 하나 이상. 정의서는 docKind:'spec'
    my @srcs;
    if ($kind eq 'guide') {
      $key = key_of($b->{link}); $nid = str($b->{link}) =~ /[?&]node-id=(\d+)[-:](\d+)/ ? "$1:$2" : '';
      die "이름을 입력해 주세요.\n" unless trim($b->{name}) ne '';
      @srcs = grep { ref $_ eq 'HASH' && str($_->{tmp}) =~ /^[0-9a-f]{32}\.[a-z0-9]{1,8}$/ && -f "$UP_TMP/" . str($_->{tmp}) } @{ ref $b->{files} eq 'ARRAY' ? $b->{files} : [] };
      splice(@srcs, $UP_MAX_N) if @srcs > $UP_MAX_N;
      die "Figma 링크를 넣거나 참고 파일을 올려 주세요.\n" if trim($b->{link}) eq '' && !@srcs;
      die "Figma 링크 형식이 아닙니다.\n" if trim($b->{link}) ne '' && !key_ok($key);
    }
    # 일정/작업의 임시 정책 · 논의 처리(plan): sub pv-new · pv-decide · answer · answer-apply (윈도우 서버와 같다)
    if ($kind eq 'plan') {
      ($nid, $key) = ('', ''); my $sub = str($b->{sub}); my $tg = str($b->{target});
      die "알 수 없는 처리: $sub\n" unless $sub =~ /^(pv-new|pv-decide|answer|answer-apply)$/;
      die "잘못된 항목 ID: $tg\n" if $sub ne 'pv-new' && $tg !~ /^(PV|PD|CA)-\d{4}(-[A-Z])?$/;
      die "임시 정책 승인 · 반려 권한이 없습니다. 최고관리자에게 「승인 권한 · 임시 정책 승인 · 반려」를 요청하세요.\n" if $sub eq 'pv-decide' && !can_approve('pv');
      ($hit) = grep { $_->{kind} eq 'plan' && str($_->{target}) eq $tg && str($_->{sub}) eq 'pv-decide' && ($_->{status} eq '대기' || $_->{status} eq '진행 중') } @items if $sub eq 'pv-decide';
    }
    # 회의록 요약 정리(minutes): 각자 작성한 메모를 Claude가 합쳐 본문(정리본)을 쓴다. 같은 회의록에 대기 · 진행 중이 있으면 그것을 돌려준다
    if ($kind eq 'minutes') {
      ($nid, $key) = ('', ''); my $mi = str($b->{minute});
      die "회의록을 찾지 못했습니다: $mi\n" unless $mi =~ /^m[0-9a-z-]{6,40}$/ && -f "$MIN_DIR/$mi.md";
      # mode 'extract'(정책 · 논의 뽑기): 정리본(본문)에서 PV · PD · CA만 올린다 — 각자 작성분이 없어도 된다
      my $mmode = str($b->{mode}) eq 'extract' ? 'extract' : '';
      die "각자 작성한 내용이 아직 없습니다.\n" unless $mmode || @{ read_notes($mi) };
      if ($mmode) { my $mt = eval { decode('UTF-8', read_bytes("$MIN_DIR/$mi.md")) } // ''; $mt =~ s/^---.*?---//s; $mt =~ s/^\s+|\s+$//g; die "회의록 내용(정리본)이 아직 없습니다.\n" if length($mt) < 10; }
      ($hit) = grep { $_->{kind} eq 'minutes' && str($_->{minute}) eq $mi && ($_->{status} eq '대기' || $_->{status} eq '진행 중') } @items;
    }
    # 정의서 연관 항목 찾기(guide-check, scope:'spec')는 정의서에 기준 파일이 없으면 파일 없이(문서 · 프로토타입만) 받는다
    #  문서 수정 요청(guide-edit) · 참고 파일로만 만드는 가이드 · 정의서(guide)도 파일 없이 받는다
    die($kind eq 'guide' ? "Figma 링크 형식이 아닙니다.\n" : "잘못된 파일 키입니다.\n") unless key_ok($key) || ($key eq '' && (($kind eq 'guide-check' && str($b->{scope}) eq 'spec') || $kind eq 'minutes' || $kind eq 'plan' || $kind eq 'guide-edit' || $kind eq 'guide'));
    die "잘못된 nodeId: $nid\n" if ($kind eq 'capture' || $kind eq 'text') && $nid !~ /^\d+:\d+$/;
    ($hit) = grep { $_->{kind} eq $kind && $_->{fileKey} eq $key && str($_->{nodeId}) eq $nid && ($_->{status} eq '대기' || $_->{status} eq '진행 중') } @items unless $kind =~ /^(plan|minutes|guide|guide-check|guide-edit|text|prototype|prototype-edit|prototype-sync)$/;
    # 프로토타입 맞추기는 같은 프로토타입에 아직 「대기」인 것이 있으면 새로 만들지 않는다(여러 번 고쳐도 한 번에 맞춘다)
    ($hit) = grep { $_->{kind} eq $kind && str($_->{proto}) eq str($b->{proto}) && $_->{status} eq '대기' } @items if $kind eq 'prototype-sync';
    unless ($hit) {
      my $n = 1; for my $i (@items) { (my $v = str($i->{id})) =~ s/\D//g; $v = $v eq '' ? 0 : $v + 0; $n = $v + 1 if $v >= $n; }
      $hit = { id => sprintf('J%03d', $n), kind => $kind, team => team_in($b->{team}), fileKey => $key, nodeId => $nid, name => trim($b->{name}), link => str($b->{link}), text => trim($b->{text}),
        guide => ($kind eq 'guide-check' || $kind eq 'guide-edit' ? str($b->{guide}) : ''), revFrom => str($b->{revFrom}), revTo => str($b->{revTo}), items => ($kind eq 'text' ? $b->{items} : []),
        status => '대기', note => '', by => str($b->{by}), takenBy => '', createdAt => $now, updatedAt => $now };
      # guide-check 범위: '' = 가이드(작업 기준 파일의 화면만), 'spec' = 정의서(화면 · 다른 문서 · 프로토타입)
      $hit->{scope} = str($b->{scope}) eq 'spec' ? 'spec' : '' if $kind eq 'guide-check';
      $hit->{file} = str($b->{file}) if $kind eq 'guide-edit' && str($b->{file}) ne '';   # 파일형 문서의 수정 요청: 고칠 파일
      # Workbench 자동 캡처(페이지를 열면 캡처 없는 프레임을 10개씩): 플러그인만 받는다(Claude 감시는 건너뜀)
      $hit->{auto} = JSON::PP::true if $kind eq 'capture' && $b->{auto};
      $hit->{minute} = str($b->{minute}) if $kind eq 'minutes';
      $hit->{mode} = 'extract' if $kind eq 'minutes' && str($b->{mode}) eq 'extract';
      if ($kind eq 'plan') { $hit->{sub} = str($b->{sub}); $hit->{target} = str($b->{target}); $hit->{plan} = $b->{plan}; }
      # 새 가이드 · 정의서: 문서 종류(docKind '' = UX가이드, 'rule' 작업규칙 · 'policy' 정책서 · 'data' 기준데이터 · 'spec' 화면 정의서)와 올린 참고 파일(workbench/job_files/{작업 ID}/, 이 PC에만)
      if ($kind eq 'guide') { $hit->{docKind} = str($b->{docKind}) =~ /^(spec|rule|policy|data)$/ ? str($b->{docKind}) : ''; $hit->{files} = save_uploads($hit->{id}, @srcs); }
      if ($kind =~ /^prototype/) {
        $hit->{proto} = str($b->{proto}); $hit->{start} = str($b->{start}); $hit->{env} = str($b->{env});
        $hit->{frames} = [ map { { nodeId => str($_->{nodeId}), name => str($_->{name}), page => str($_->{page}) } } @pfr ];
      }
      unshift @items, $hit;
    }
  } elsif ($act eq 'take') {
    # 플러그인: 이 파일의 대기 작업 하나(가장 오래된 것)를 가져가 「진행 중」으로. id를 주면 그 작업이 아직 「대기」일 때만(아니면 job 없음)
    if (str($b->{id}) ne '') { ($hit) = grep { str($_->{id}) eq str($b->{id}) && $_->{status} eq '대기' } @items; }
    else { ($hit) = reverse grep { $_->{kind} eq str($b->{kind}) && $_->{fileKey} eq str($b->{fileKey}) && $_->{status} eq '대기' } @items; }
    if ($hit) { $hit->{status} = '진행 중'; $hit->{takenBy} = str($b->{by}); $hit->{updatedAt} = $now; }
  } elsif ($act eq 'update') {
    ($hit) = grep { str($_->{id}) eq str($b->{id}) } @items; die "작업을 찾지 못했습니다: " . str($b->{id}) . "\n" unless $hit;
    die ro_msg(job_menu(str($hit->{kind}))) unless can_write(job_menu(str($hit->{kind})));   # 화면에서 바꾸는 것(예: 고칠 화면 「반영」)
    # 같은 작업을 두 Claude 세션이 함께 처리하지 않게: 이미 「진행 중」이면 다시 「진행 중」으로 바꿀 수 없다(force로만)
    die "이미 진행 중인 작업입니다(다른 Claude 세션이 처리 중): " . str($hit->{id}) . ". 이 작업은 건너뛰세요.
" if str($b->{status}) eq '진행 중' && str($hit->{status}) eq '진행 중' && !$b->{force};
    $hit->{status} = str($b->{status}) if str($b->{status}) ne '';
    $hit->{note} = str($b->{note}) if defined $b->{note};
    $hit->{guide} = str($b->{guide}) if str($b->{guide}) ne '';   # 만든 가이드 id
    $hit->{items} = $b->{items} if ref $b->{items} eq 'ARRAY';    # 가이드 수정 반영 확인 결과: 고쳐야 할 화면 [{nodeId, frame, page, change}]
    for my $f (qw(revFrom revTo proto)) { $hit->{$f} = str($b->{$f}) if str($b->{$f}) ne ""; }   # 가이드 수정 요청 결과: 바뀌기 전 · 뒤 수정본
    $hit->{updatedAt} = $now;
  } else { die "알 수 없는 action: $act\n"; }
  # 끝난 캡처 작업은 최근 30개만 남긴다(자동 캡처가 많이 쌓여 다른 작업 기록을 밀어내지 않게)
  { my $cn = 0; @items = grep { !(str($_->{kind}) eq 'capture' && str($_->{status}) ne '대기' && str($_->{status}) ne '진행 중') || ++$cn <= 30 } @items; }
  splice(@items, 300) if @items > 300;
  write_json($JOB_FILE, { version => ($j->{version} || 0) + 1, items => \@items });
  # UX 문서 변경이력: 문서 수정 뒤 찾은 고칠 화면 · 연관 항목(guide-check)은 그 수정본 옆에 남겨 깃으로 공유한다(작업 대기열은 이 PC에만 있으므로)
  if ($act eq 'update' && $hit && str($hit->{kind}) eq 'guide-check') { set_team_ctx(item_team($hit)); save_check_log($hit); }   # 그 작업의 팀 문서 옆에
  return { ok => JSON::PP::true, job => $hit };
}
# guide-check 결과 → .history/guides/{문서}/rev/{revTo}.check-{PC}-{작업 ID}.json {jobId, pc, by, at, status, note, scope, fileKey, items}
#  상태가 바뀔 때마다(완료 → 반영 · 반영 안 함) 덮어쓴다. 바뀐 수정본(revTo)이 없으면 남기지 않는다
sub save_check_log {
  my ($j) = @_; my ($gid, $rv) = (str($j->{guide}), str($j->{revTo}));
  return unless $gid =~ /^[A-Za-z0-9_-]{1,64}$/ && $rv =~ /^[A-Za-z0-9_-]{1,80}$/ && -f "$GUIDE_ROOT/$gid/rev/$rv.json";
  eval { write_json("$GUIDE_ROOT/$gid/rev/$rv.check-$PC_SLUG-" . str($j->{id}) . '.json', { jobId => str($j->{id}), pc => $PC_NAME, by => str($j->{by}), at => now_iso(),
    status => str($j->{status}), note => str($j->{note}), scope => str($j->{scope}), fileKey => str($j->{fileKey}), items => (ref $j->{items} eq 'ARRAY' ? $j->{items} : []) }); $sync_want = 1; };
}

# ── 시작 안내 POST ──
# 맥 터미널 새 창에서 명령 실행: workbench/.run/{이름}.command를 만들어 open으로 연다
#  (예전 osascript 방식은 「자동화」 권한이 없으면 조용히 실패해, 시작 안내가 창 없이 「로그인하세요」만 보였다)
#  열지 못하면 오류로 알려 시작 안내에 보이게 한다
sub osa_terminal {
  my ($cmd, $name) = @_;
  my $dir = "$ROOT/workbench/.run"; make_path($dir);
  my $f = "$dir/" . ($name || 'run') . '.command';
  write_bytes($f, "#!/bin/bash\n$cmd\n");
  chmod 0755, $f;
  my $rc = system('/usr/bin/open', '-a', 'Terminal', $f);
  die "터미널 창을 열지 못했습니다. 터미널을 열고 직접 실행하세요: $cmd\n" if $rc != 0;
}
# 요청 감시 하트비트(감시 스크립트가 20초마다 씀)가 몇 초 전인지. 없으면 undef
sub watch_age {
  my $hb = eval { read_json($HEART_FILE) }; return undef unless ref $hb eq 'HASH';
  my $t = parse_iso($hb->{at}); return defined $t ? time - $t : undef;
}
# 백그라운드 에이전트(workbench/agent.pl): 창 없이 요청을 감시하고 Claude Code CLI(-p)로 처리한다
#  상태 파일 workbench/.agent.json {at, host, pid, status, msg}. 150초 안에 썼고 중지 상태가 아니고 프로세스가 살아 있으면 동작 중
sub agent_info {
  my $o = eval { read_json($AGENT_FILE) };
  return { alive => JSON::PP::false, stopping => JSON::PP::false, sec => undef, status => '', msg => '', host => '' } unless ref $o eq 'HASH';
  my $t = parse_iso($o->{at}); my $sec = defined $t ? int(time - $t) : undef;
  my $alive = defined $sec && $sec < 150 && str($o->{status}) ne 'stopped' && $o->{pid} && kill(0, $o->{pid});
  return { alive => $alive ? JSON::PP::true : JSON::PP::false, stopping => ($alive && -f $AGENT_STOP) ? JSON::PP::true : JSON::PP::false,
    sec => $sec, status => str($o->{status}), msg => str($o->{msg}), host => str($o->{host}) };
}
# 셸 명령에 넣는 글: 작은따옴표로 감싸고 안의 작은따옴표를 풀어 쓴다(2026-12-22 보안 점검 5번 F42)
sub shq { my $s = str($_[0]); $s =~ s/'/'\\''/g; return "'$s'"; }
sub start_agent {
  my $cc = find_claude_code();
  die "Claude Code를 찾지 못했습니다. Claude 데스크톱 앱(Code 탭)을 한 번 열거나 Claude Code를 설치해 주세요.\n" unless $cc;
  die "이미 백그라운드 감시 중입니다.\n" if agent_info()->{alive};
  unlink $AGENT_STOP;
  system('nohup perl ' . shq("$ROOT/workbench/agent.pl") . ' ' . shq($cc) . ' >/dev/null 2>&1 &');
}
# 중지: 지금 처리 중인 요청은 마치고 끝난다
sub stop_agent { write_bytes($AGENT_STOP, now_iso()); }
# 처음 한 번(또는 직접 작업할 때): Claude Code CLI 창을 이 폴더에서 연다. Figma MCP가 없으면 먼저 등록해 둔다(인증은 창에서 /mcp)
sub open_claude_cli {
  my $cc = find_claude_code();
  die "Claude Code를 찾지 못했습니다. Claude 데스크톱 앱(Code 탭)을 한 번 열거나 Claude Code를 설치해 주세요.\n" unless $cc;
  my $qc = shq($cc); my $list = `$qc mcp list 2>&1`;
  # claude.ai 계정의 Figma 커넥터가 있으면 그걸 쓴다(로그인 뒤 자동). 없을 때만 Figma MCP를 직접 등록
  system("$qc mcp add --transport http --scope user figma https://mcp.figma.com/mcp >/dev/null 2>&1") unless $list =~ /^(claude\.ai )?figma/mi;
  osa_terminal('cd ' . shq($ROOT) . " && $qc", 'claude_code');
  # 이 창에서 /login · /mcp를 하면 백그라운드 세션은 예전 상태 그대로다 → 에이전트가 버리고 다음 요청 때 새로 띄운다
  write_bytes($AGENT_RENEW, now_iso());
}
# Figma AI Run으로 켤 때마다: 백그라운드 감시가 없으면 시작한다
#  시작 안내 7단계의 「실행할 때 자동으로 시작」을 끄면(setup.autoWatch = false) 하지 않는다. 대화형 Claude 창이 이미 감시 중이면(하트비트 60초 이내) 시작하지 않는다
#  처음(켤 때)이 아닌 2분마다 확인에서는 사용자가 중지한 것(status stopped)은 다시 띄우지 않는다
sub auto_watch {
  my ($first) = @_;
  my $s = read_setup();
  return if (exists $s->{autoWatch} && defined $s->{autoWatch} && !$s->{autoWatch});
  my $a = agent_info();
  return if $a->{alive};
  return if !$first && ($a->{status} eq 'stopped' || -f $AGENT_STOP);
  return if !find_claude_code();
  my $age = watch_age(); return if defined $age && $age < 60;
  if (eval { start_agent(); 1 }) { print "  요청 감시를 백그라운드로 시작했습니다(창 없음). 상태는 시작 안내 7단계에서 봅니다.\n"; }
  else { my $m = $@; $m =~ s/\s+$//; print "  백그라운드 감시 시작 못 함: $m\n"; }
}
sub setup_post {
  my ($path, $b, $origin) = @_;
  die "허용되지 않은 요청입니다.\n" if defined $origin && $origin ne '' && $origin ne "http://localhost:$PORT";
  if ($path eq '/api/setup') {
    my $s = read_setup();
    die ro_msg('workbench') if str($b->{figmaUrl}) ne '' && str($s->{figmaUrl}) ne '' && str($b->{figmaUrl}) ne str($s->{figmaUrl}) && !can_write('workbench');   # 작업 링크 바꾸기
    for my $k (qw(done user figmaUrl autoAt autoWatch)) { $s->{$k} = $b->{$k} if exists $b->{$k} && defined $b->{$k}; }
    # Claude Code 경로 직접 지정(7단계): `which claude` 결과 · 별칭 줄을 붙여 넣어도 경로만 쓴다. 빈 값이면 자동으로 찾기
    if (exists $b->{claudePath}) {
      my $p = trim($b->{claudePath});
      if ($p ne '' && $p !~ m{^~?/[^'"\s]*$}) { my ($m) = $p =~ m{(~?/[^'"\s]*/claude)\b}; $p = $m if defined $m; }
      $p =~ s{^~}{$ENV{HOME}};
      die "그 경로에서 Claude Code를 찾지 못했습니다: $p (터미널에서 which claude 결과를 그대로 붙여 넣으세요)\n" if $p ne '' && !(-x encode('UTF-8', $p) && !-d encode('UTF-8', $p));
      # 내 폴더 · 프로그램 폴더의 claude만(이 맥의 다른 계정이 놓은 프로그램을 내 권한으로 띄우지 않게)
      die "Claude Code 경로로 쓸 수 없는 자리입니다: $p\n" if $p ne '' && ($p =~ m{(^|/)\.\.(/|$)|['"\x00-\x1f]} || $p !~ m{/claude\z} || in_root(encode('UTF-8', $p)) || !grep { index($p, "$_/") == 0 } (decode('UTF-8', $ENV{HOME} || '/nonexistent'), '/usr/local', '/opt/homebrew', '/opt/local', '/Applications'));
      $s->{claudePath} = $p;
    }
    $s->{checks} = $b->{checks} if ref $b->{checks} eq 'HASH';
    $s->{updatedAt} = now_iso();
    make_path($SETUP_DIR); write_json($SETUP_FILE, $s);
    # 작업 링크의 파일을 프로젝트로 등록(처음이면 폴더 생성)
    my $k = key_of($s->{figmaUrl}); ensure_proj($k, $s->{figmaUrl}) if key_ok($k);
    # 링크를 바꿨으면 프로젝트 작업 링크 · 수정 가능 페이지도 그 링크로
    if (defined $b->{figmaUrl} && key_ok($k)) {
      my $p = read_proj($k); if ($p && str($p->{link}) ne str($s->{figmaUrl})) { $p->{link} = $s->{figmaUrl}; save_proj($p); }
      set_editable_page($k, $s->{figmaUrl});
    }
    return { state => $s, env => setup_env() };
  }
  if ($path eq '/api/setup/launch') {
    my $app = str($b->{app});
    if ($app eq 'figma') {
      die "Figma 데스크톱 앱이 설치되어 있지 않습니다.\n" unless app_installed('Figma');
      my $u = str($b->{url});
      if ($u =~ m{^https://(www\.)?figma\.com/}) { system('open', '-a', 'Figma', encode('UTF-8', $u)); } else { system('open', '-a', 'Figma'); }
    } elsif ($app eq 'claude') {
      die "Claude 데스크톱 앱이 설치되어 있지 않습니다.\n" unless app_installed('Claude');
      system('open', '-a', 'Claude');
    } elsif ($app eq 'folder') { system('open', $ROOT); }
    # 설치: git은 개발자 도구 설치 창, Figma · Claude는 다운로드 페이지
    elsif ($app eq 'install') {
      my %pages = (figma => 'https://www.figma.com/downloads/', claude => 'https://claude.ai/download');
      my $w = str($b->{what});
      if ($w eq 'git') { system('/usr/bin/xcode-select', '--install'); }
      elsif ($pages{$w}) { system('open', $pages{$w}); }
      else { die "알 수 없는 설치: $w\n"; }
    }
    # 깃허브 연결: git(개발자 도구) 설치 → gh 브라우저 로그인(토큰 불필요) → history 브랜치 연결을 터미널 한 창에서
    elsif ($app eq 'git-login') {
      osa_terminal("bash '$ROOT/workbench/github_login.sh'", 'github_login');
    }
    # Claude Code(터미널)를 이 폴더에서 띄운다: 처음 로그인 · Figma 연결, 직접 작업
    elsif ($app eq 'claude-cli') { open_claude_cli(); }
    # 백그라운드 감시 시작 · 중지
    elsif ($app eq 'agent-start' || $app eq 'agent-stop') {
      die "읽기 권한만 있는 계정은 감시를 켜고 끌 수 없습니다.\n" unless any_write();
      if ($app eq 'agent-start') { start_agent(); } else { stop_agent(); }
    }
    else { die "알 수 없는 앱: $app\n"; }
    return { ok => JSON::PP::true };
  }
  return undef;
}

# ── 브라우저 탭: 열린 탭이 모두 닫히면(마지막 닫힘 후 3초) 묻지 않고 서버를 끈다. 새로고침 · 메뉴 이동은 그 사이 다시 연결된다 ──
my (%pages, $any_page, $empty_since);
sub page_post {
  my ($path, $raw) = @_; my $b = eval { $JSON->decode($raw) }; my $id = ref $b eq 'HASH' ? str($b->{id}) : '';
  if ($id =~ /^[A-Za-z0-9-]{6,64}$/) {
    if ($path eq '/api/alive') { $pages{$id} = time; $any_page = 1; undef $empty_since; } else { delete $pages{$id}; }
  }
  return { ok => JSON::PP::true, pages => scalar(keys %pages) };
}
# 감시 상태 남기기(2026-12-22, guide_server.ps1 Report-State와 같게): 예비 서버로 돌아도 .history/agents/{PC}.json을 남겨 「꺼진 것 같음」으로 보이지 않게 한다
#  파일 이름은 Node 서버(core.js pcSlug)와 같게 「.local」을 떼지 않는다
my ($report_at, $report_key, $report_last) = (time + 15, '', 0);
sub report_state {
  return unless -d $HIST_DIR;
  my $pc = decode('UTF-8', hostname()); (my $slug = lc $pc) =~ s/[^a-z0-9-]/-/g;
  my $dir = "$HIST_DIR/agents"; my $f = "$dir/$slug.json"; return if -l $dir || -l $f;
  my $rd = sub { my $o = eval { read_json($_[0]) }; return ref $o eq 'HASH' ? $o : {}; };
  my ($old, $fb, $raw, $s, $a, $age) = ($rd->($f), $rd->("$ROOT/workbench/.fallback.json"), $rd->($AGENT_FILE), read_setup(), agent_info(), watch_age());
  my $auto = !(exists $s->{autoWatch} && defined $s->{autoWatch} && !$s->{autoWatch});
  my $way = str($s->{claudeWay}); $way = str($old->{claudeWay}) if $way eq '';
  my $st = $a->{alive} ? $a->{status} : (defined $age && $age < 90) ? 'app' : $way eq 'app' ? 'appwait' : !$auto ? 'off' : $a->{status} eq 'stopped' ? 'stopped' : $a->{status} ne '' ? 'dead' : 'none';
  my $ver = trim(read_bytes("$ROOT/VERSION")); my $user = str(me_name());
  my $key = join('|', $ver, $st, $a->{msg}, $user, str($fb->{at}));   # statusAt은 계속 바뀌어 비교에서 뺀다
  return if $key eq $report_key && time - $report_last < 600;
  make_path($dir);
  write_json($f, { reportAt => now_iso(), pc => $pc, slug => $slug, user => $user, os => 'mac', version => $ver,
    alive => $a->{alive} ? JSON::PP::true : JSON::PP::false, status => $st, msg => $a->{msg}, statusAt => str($raw->{at}),
    claude => str($old->{claude}), claudeWay => $way, autoWatch => $auto ? JSON::PP::true : JSON::PP::false,
    fallback => { at => str($fb->{at}), reason => str($fb->{reason}), detail => str($fb->{detail}) },
    events => ref $old->{events} eq 'ARRAY' ? $old->{events} : [], turns => ref $old->{turns} eq 'ARRAY' ? $old->{turns} : [] });
  ($report_key, $report_last, $sync_want) = ($key, time, 1);
}
sub idle_check {
  # 20초마다 알리던 탭이 150초 동안 소식이 없으면(브라우저 강제 종료 등) 닫힌 것으로 본다
  for (keys %pages) { delete $pages{$_} if time - $pages{$_} > 150; }
  if (%pages || !$any_page) { undef $empty_since; return; }
  $empty_since = time unless defined $empty_since;
  return if time - $empty_since < 3;
  # 백그라운드 감시가 동작 중이면 끄지 않는다: 탭을 닫아도 에이전트가 요청을 처리하려면 서버(API)가 있어야 한다
  return if agent_info()->{alive};
  print "\n  Workbench 탭을 모두 닫아 서버를 껐습니다.\n"; exit 0;
}

# ── HTTP ──
sub respond {
  my ($sock, $code, $type, $body, $extra) = @_;
  my %txt = (200 => 'OK', 204 => 'No Content', 302 => 'Found', 400 => 'Bad Request', 403 => 'Forbidden', 404 => 'Not Found', 502 => 'Bad Gateway');
  $body = '' unless defined $body; $extra = '' unless defined $extra;
  # 다른 사이트가 화면을 끼워 넣지 못하게(보안 점검 7번 F1 · F6)
  if ($type =~ m{\A(?:text/html|image/svg)}) { $extra =~ s{(Content-Security-Policy: [^\r]*)}{$1; frame-ancestors 'self'} or $extra .= "Content-Security-Policy: frame-ancestors 'self'\r\n"; $extra .= "X-Frame-Options: SAMEORIGIN\r\n"; }
  my $h = "HTTP/1.1 $code " . ($txt{$code} || 'OK') . "\r\nContent-Type: $type\r\nContent-Length: " . length($body) . "\r\n" .
    # 다른 사이트가 응답을 읽지 못하게 Access-Control-Allow-Origin을 붙이지 않는다(2026-12-22 보안 점검 5번 F14)
    "X-Content-Type-Options: nosniff\r\nCache-Control: no-store\r\nConnection: close\r\n" . ($extra || '') . "\r\n";
  my $out = $h . $body; my $off = 0;
  $sock->blocking(1);
  while ($off < length $out) { my $w = syswrite($sock, $out, 65536, $off); last unless defined $w && $w > 0; $off += $w; }
}
sub respond_json { my ($sock, $code, $obj) = @_; respond($sock, $code, 'application/json; charset=utf-8', $JSON->encode($obj)); }

# 이 맥의 다른 계정이 보낸 요청 막기(보안 점검 6번 F5, guide_server.ps1 F4와 같게): 연결한 프로그램이 이 계정의 것인지 lsof로 본다(-u: 내 것만 보인다)
#  서버 쪽 소켓(8765 → 상대)도 같은 포트로 나오니, 상대 포트에서 시작하는 줄만 센다
my $LSOF = '/usr/sbin/lsof'; my $PEER_ON;
sub peer_mine {
  my ($sock) = @_;
  # 처음 한 번 자기 자신에게 연결해 시험한다: 이 맥에서 판정이 되지 않으면 끈다(화면 전체가 막히지 않게, node/server/peer.js와 같게)
  if (!defined $PEER_ON) { $PEER_ON = 0; my $t = IO::Socket::INET->new(PeerAddr => '127.0.0.1', PeerPort => $PORT, Proto => 'tcp', Timeout => 2); if ($t) { $PEER_ON = peer_port($t->sockport) && !peer_port(1) ? 1 : 0; close $t; }
    print "  다른 계정 요청 막기: " . ($PEER_ON ? '켜짐' : '이 맥에서 확인이 되지 않아 끔') . "\n"; }
  return 1 unless $PEER_ON;
  return peer_port(eval { $sock->peerport });
}
sub peer_port {
  my ($p) = @_; return 0 unless $p; my $ok = 0;
  if (open(my $h, '-|', $LSOF, '-nP', '-a', '-u', $<, "-iTCP:$p", '-Fn')) { while (my $l = <$h>) { $ok = 1 if $l =~ /\An\S*:$p->\S*:$PORT\s*\z/; } close $h; }
  return $ok;
}
sub handle {
  my ($sock, $method, $target, $hdr, $raw) = @_;
  (my $path = $target) =~ s/\?.*$//; $path =~ s/%([0-9A-Fa-f]{2})/chr(hex($1))/eg;
  # 이 PC 주소로 온 요청만(DNS rebinding 막기, 2026-12-22 보안 점검 5번 F25)
  return respond($sock, 403, 'text/plain', 'forbidden host') if ($hdr->{host} // '') !~ /\A(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?\z/i;
  # 경로를 한 모양으로 맞춘 뒤 검사한다(//.history/… · 대소문자 · \ 로 아래 막기를 비켜 가지 못하게, F19 · F21)
  $path =~ s{\\}{/}g; $path =~ s{/{2,}}{/}g; 1 while $path =~ s{/\./}{/};
  return respond($sock, 404, 'text/plain', 'not found') if $path !~ m{^/api/} && $path =~ m{(^|/)\.\.(/|$)|\0};
  return respond($sock, 404, 'text/plain', 'not found') if $path =~ m{^/(?:\.git|\.claude|\.update|\.release|node_modules|figma_plugin)(?:/|$)}i;
  return respond($sock, 404, 'text/plain', 'not found') if $path =~ m{^/\.history(?:/|$)}i && $path !~ m{^/\.history/(?:teams/[^/]+/)?(?:guides|minutes|prototypes|attach|shots)/};
  return respond($sock, 404, 'text/plain', 'not found') if $path =~ m{^/workbench(?:/|$)}i && $path !~ m{^/workbench/(?:\.(?:update|plan_usage)\.json|\.launch_progress\.js|(?:req_images|job_files)/.+)$}i;   # 보안 점검 8번 F16
  # 화면 파일(pages · js · css)은 비밀이 아니라 빼고, 자료 · API만 본다(lsof가 요청마다 돌면 화면이 느려진다)
  return respond($sock, 403, 'text/plain; charset=utf-8', encode('UTF-8', '이 맥의 다른 계정에서 온 요청은 받지 않습니다.')) if $path =~ m{\A/(?:api|\.history|projects|prototypes|workbench)(?:/|\z)}i && !peer_mine($sock);
  # 다른 사이트의 링크 · 그림으로 API를 부르지 못하게(보안 점검 6번 F6)
  return respond_json($sock, 403, { error => '허용되지 않은 요청입니다(다른 사이트).' }) if $path =~ m{\A/api/} && ($hdr->{'sec-fetch-site'} // '') =~ /\A(?:cross-site|same-site)\z/;
  return respond($sock, 204, 'text/plain', '') if $method eq 'OPTIONS';
  # Origin 'null'은 아무 웹 페이지의 샌드박스 iframe도 보낼 수 있다. 이 예비 서버에는 플러그인 연결 키가 없으니 받지 않는다(F18 - 플러그인은 Node 서버에서만)
  return respond_json($sock, 403, { error => '예비 서버에서는 Figma 플러그인을 쓸 수 없습니다.' }) if ($hdr->{origin} // '') eq 'null' && $path =~ m{^/api/};
  my $origin = $hdr->{origin};
  $plugin_seen = time if defined $origin && $origin eq 'null' && $path =~ m{^/api/};
  # 쓰기(POST)는 이 서버에서 연 페이지 · Figma 플러그인(Origin null) · Origin 없는 호출(Claude · curl)만 받는다
  #  다른 웹사이트가 작업자 브라우저로 몰래 요청 · 작업(글 수정 등)을 넣지 못하게
  if ($method eq 'POST' && $path =~ m{^/api/} && defined $origin && $origin ne '' && $origin ne 'null' && $origin ne "http://localhost:$PORT") {
    return respond_json($sock, 403, { error => '허용되지 않은 요청입니다(다른 사이트).' });
  }
  my $body = sub { my $d = length($raw) ? $JSON->decode($raw) : {}; return ref $d eq 'HASH' ? $d : {}; };

  # ── 로그인 · 메뉴 권한 ── 계정 파일은 어디에도 내보내지 않는다(해시라도)
  return respond($sock, 404, 'text/plain', 'not found') if $path =~ m{^/\.history/(?:accounts|config)};   # 계정 · 시트 연결 비밀값
  if ($path eq '/api/me' && $method eq 'GET') { return respond_json($sock, 200, me_info()); }
  if ($path eq '/api/login' && $method eq 'POST') {
    my $b = $body->(); my $a = read_account($b->{id});
    if (!$a || (defined $a->{active} && !$a->{active}) || !test_pw($a, $b->{pw})) { select(undef, undef, undef, 0.6); die "아이디 또는 비밀번호가 맞지 않습니다.\n"; }
    write_login($a); return respond_json($sock, 200, me_info());
  }
  if ($path eq '/api/logout' && $method eq 'POST') { write_login(undef); return respond_json($sock, 200, { ok => JSON::PP::true }); }
  # 지금 보는 팀 바꾸기 {team} (이 PC만). 로그인한 계정의 소속 팀만
  if ($path eq '/api/me/team' && $method eq 'POST') {
    return respond_json($sock, 401, { error => '로그인이 필요합니다.', login => JSON::PP::true }) if auth_required() && !current_user();
    my $b = $body->(); set_my_team(str($b->{team})); return respond_json($sock, 200, me_info());
  }
  #  브라우저 페이지(Sec-Fetch-Site 머리글이 있고 Figma 플러그인이 아닌 것)만 막는다. Claude(curl) · 플러그인은 그대로
  my $is_browser = defined $hdr->{'sec-fetch-site'} && !(defined $origin && $origin eq 'null');
  $IS_BROWSER = $is_browser ? 1 : 0;
  # ── 팀(v0.13.0): 이 요청의 팀을 정한다(윈도우 서버와 같다) ──
  #  화면 = 이 PC에서 고른 팀(소속 팀만). Claude · curl은 ?team= 으로 고를 수 있다(없으면 이 PC에서 고른 팀)
  #  화면이 .history/guides/… · .history/minutes/… 를 읽으면 그 팀 위치로 바꿔 준다(CURECA는 그대로). 남의 팀 폴더 · 팀 비밀값은 막는다
  {
    my $qt = sheet_query($target, 'team'); my $tctx = current_team();
    $tctx = $qt if $qt ne '' && (grep { $_ eq $qt } team_ids()) && (!$is_browser || !auth_required() || grep { $_ eq $qt } my_teams());
    set_team_ctx($tctx);
  }
  return respond($sock, 404, 'text/plain', 'not found') if $path =~ m{^/\.history/teams/[^/]+/config(/|$)};
  if ($is_browser && auth_required() && $path =~ m{^/\.history/teams/([^/]+)/}) { my $t = $1; return respond($sock, 404, 'text/plain', 'not found') unless grep { $_ eq $t } my_teams(); }
  $path = "/.history/teams/$TEAM/$1" . ($2 // '') if $is_browser && $TEAM ne 'cureca' && $path =~ m{^/\.history/(guides|minutes)(/.*)?$};
  if ($path eq '/start' && auth_required()) {
    my $mi = me_info(); my $to = '/Login.html';
    if ($mi->{user}) { $to = '/' . $mi->{first}; $to = '/Setup.html' if !read_setup()->{done} && grep { $_ eq 'setup' } @{ $mi->{allowed} }; }
    return respond($sock, 302, 'text/plain', '', "Location: $to\r\n");
  }
  if (($is_browser || $path =~ m{^/api/accounts} || $path eq '/api/me/password') && auth_required()) {
    (my $rel0 = $path) =~ s{^/+}{}; $rel0 = 'Common_UX_Guide.html' if $rel0 eq '';
    # 계정 정보를 아직 못 받은 새 PC: 로그인 화면의 [깃허브 연결](/api/setup/launch)은 로그인 없이 된다
    my $open = (grep { $rel0 eq $_ } qw(Login.html appnav.css appnav.js VERSION)) || $path eq '/api/alive' || $path eq '/api/bye' || ($path eq '/api/setup/launch' && need_sync()) || ($rel0 =~ /\.(css|js|png|jpe?g|svg|ico|woff2?)$/i && $rel0 !~ m{^(?:\.history/)?prototypes/}i);
    unless ($open) {
      my $u = current_user();
      unless ($u) {
        return respond_json($sock, 401, { error => '로그인이 필요합니다.', login => JSON::PP::true }) if $path =~ m{^/api/};
        (my $next = $target) =~ s/([^A-Za-z0-9\-._~\/?=&])/sprintf('%%%02X', ord($1))/ge;
        return respond($sock, 302, 'text/plain', '', "Location: /Login.html?next=" . $next . "\r\n");
      }
      my %al = map { $_ => 1 } user_menus($u); my $need;
      (my $rell = lc $rel0) =~ s{^pages/}{};   # 맥 기본 디스크도 대소문자를 가리지 않는다(보안 점검 8번 F17)
      for my $m (@MENUS) { if ((grep { lc($_) eq $rell } @{ $m->{pages} }) || ($m->{key} eq 'proto' && $rell =~ m{^(?:\.history/)?prototypes/})) { $need = $m->{key}; last; } }
      my %api = ('/api/usage' => 'usage', '/api/prototypes' => 'proto', '/api/accounts' => 'accounts', '/api/sheet' => 'plan', '/api/sheet/data' => 'plan', '/api/minutes' => 'plan', '/api/plan/files' => 'plan', '/api/guides/gitlog' => 'guide', '/api/guides/gitfile' => 'guide'); $need = $api{$path} if $api{$path};
      if ($need && !$al{$need}) {
        return respond_json($sock, 403, { error => '이 메뉴를 쓸 권한이 없습니다.' }) if $path =~ m{^/api/};
        return respond($sock, 302, 'text/plain', '', "Location: /" . me_info()->{first} . "\r\n");
      }
      # 쓰기 권한: 바꾸는 요청(POST)은 그 메뉴의 쓰기가 있어야 한다(읽기만이면 403). 작업 대기열 · 가이드 저장은 처리할 때 종류를 보고 확인
      #  요청(/api/requests)은 Workbench · 변경 이력(다시 진행 · 답하기) · UX 문서(연관 화면 반영 요청)에서 온다
      if ($method eq 'POST' && $is_browser) {
        my %wmap = ('/api/requests' => [qw(workbench history guide plan)], '/api/attach' => ['workbench'], '/api/projects' => ['workbench'], '/api/catalog' => ['workbench'],
          '/api/shots' => ['workbench'], '/api/upload' => ['guide'], '/api/prototypes' => ['proto'], '/api/sheet' => ['plan'], '/api/minutes' => ['plan']);
        if ($wmap{$path} && !can_write(@{ $wmap{$path} })) { (my $m = ro_msg($wmap{$path}[0])) =~ s/\n$//; return respond_json($sock, 403, { error => $m }); }
      }
    }
  }
  # 내 비밀번호 바꾸기 {current, next}
  if ($path eq '/api/me/password' && $method eq 'POST') {
    my $u = current_user() or return respond_json($sock, 401, { error => '로그인이 필요합니다.', login => JSON::PP::true });
    my $b = $body->();
    unless (test_pw($u, $b->{current})) { select(undef, undef, undef, 0.6); die "지금 비밀번호가 맞지 않습니다.\n"; }
    die "새 비밀번호는 8자 이상이어야 합니다.\n" if length(str($b->{next})) < 8;
    die "지금과 다른 비밀번호를 입력해 주세요.\n" if str($b->{next}) eq str($b->{current});
    set_pw($u, str($b->{next})); save_account($u); write_login($u);
    return respond_json($sock, 200, { ok => JSON::PP::true });
  }
  # 계정 관리(최고관리자만, 위에서 권한 확인)
  if ($path eq '/api/accounts' && $method eq 'GET') {
    my @l = map { public_account($_) } sort { ($b->{admin} ? 1 : 0) <=> ($a->{admin} ? 1 : 0) || str($a->{id}) cmp str($b->{id}) } read_accounts();
    my %tm = map { $_ => 1 } @TEAM_MENUS;
    my @tl = map { my $tid = str($_->{id}); my $n = () = team_members($tid); { id => $tid, name => str($_->{name}), legacy => $_->{legacy} ? JSON::PP::true : JSON::PP::false, members => $n, createdAt => str($_->{createdAt}), color => $_->{color} + 0 } } fill_team_colors(read_teams());
    return respond_json($sock, 200, { items => \@l, teams => \@tl, teamMenus => [@TEAM_MENUS], menus => [ map { { key => $_->{key}, label => $_->{label}, write => str($_->{write}), team => $tm{ $_->{key} } ? JSON::PP::true : JSON::PP::false } } grep { !$_->{admin} && !$_->{always} } @MENUS ], approvals => \@APPROVALS });
  }
  if ($path eq '/api/accounts' && $method eq 'POST') { return respond_json($sock, 200, accounts_post($body->())); }

  # 서버 종료 (맥 앱은 창이 없어서 페이지 상단 [서버 종료]로 끈다). 이 서버에서 연 페이지만 허용
  if ($path eq '/api/shutdown' && $method eq 'POST') {
    die "허용되지 않은 요청입니다.\n" if defined $origin && $origin ne '' && $origin ne "http://localhost:$PORT";
    die "읽기 권한만 있는 계정은 서버를 끌 수 없습니다.\n" unless any_write();
    respond_json($sock, 200, { ok => JSON::PP::true }); close $sock;
    print "\n  [서버 종료] 버튼으로 서버를 껐습니다.\n"; exit 0;
  }
  # 브라우저 탭 열림 · 닫힘 (sendBeacon은 text/plain으로 온다)
  if (($path eq '/api/alive' || $path eq '/api/bye') && $method eq 'POST') { return respond_json($sock, 200, page_post($path, $raw)); }
  if ($path eq '/start') { my $to = read_setup()->{done} ? '/Common_UX_Guide.html' : '/Setup.html'; return respond($sock, 302, 'text/plain', '', "Location: $to\r\n"); }
# 시작 안내 상태: 모든 페이지 상단 메뉴가 1분마다 부른다(시작 안내 경고) → 15초 동안은 지난 값(바꾸기 POST 뒤에는 새로)
  if ($path eq '/api/setup' && $method eq 'GET') { ($main::ENV_VAL, $main::ENV_AT) = (setup_env(), time) if !$main::ENV_AT || time - $main::ENV_AT >= 15; return respond_json($sock, 200, { state => read_setup(), env => $main::ENV_VAL }); }
  if ($path =~ m{^/api/setup} && $method eq 'POST') { $main::ENV_AT = 0; my $o = setup_post($path, $body->(), $origin); return respond_json($sock, 200, $o) if $o; }
  if ($path eq '/api/shots' && $method eq 'POST') { return respond_json($sock, 200, shots_post($body->())); }
  if ($path eq '/api/projects' && $method eq 'GET') { return respond_json($sock, 200, projects_get()); }
  # 파일 여러 개를 한 번에: POST /api/files {paths:['.history/guides/…']} → {files:{경로: 글}} (.history/guides · minutes 아래만)
  if ($path eq '/api/files' && $method eq 'POST') {
    my $b = $body->(); my %out; my $n = 0;
    for my $p (@{ ref $b->{paths} eq 'ARRAY' ? $b->{paths} : [] }) {
      last if ++$n > 2000;
      (my $rp = str($p)) =~ s/%([0-9A-Fa-f]{2})/chr(hex($1))/eg; $rp =~ s{\\}{/}g; $rp =~ s{^/+}{};
      next unless $rp =~ m{^\.history/(guides|minutes)/};
      my @seg; for (split m{/}, $rp) { if ($_ eq '..') { pop @seg; } elsif ($_ ne '.' && $_ ne '') { push @seg, $_; } }
      my $norm = join('/', @seg); next unless $norm =~ m{^\.history/(guides|minutes)/};
      my $raw = read_bytes("$ROOT/" . encode('UTF-8', $norm)); next unless defined $raw;
      $out{str($p)} = decode('UTF-8', $raw);
    }
    return respond_json($sock, 200, { files => \%out });
  }
  # 일정/작업 탭이 읽는 저장소 폴더의 md 목록(하위 closed/ 포함)
  if ($path eq '/api/plan/files' && $method eq 'GET') {
    my $dir = sheet_query($target, 'dir');
    die "알 수 없는 폴더: $dir
" unless $dir =~ /^(provisional|pending|customer-agenda|decisions|screen-fixes)$/;
    my $base = "$HIST_DIR/guides/$dir"; my @fl;
    for my $sub ('', 'closed/') { opendir(my $d, "$base/$sub") or next; for (sort readdir $d) { next unless /\.md$/ && -f "$base/$sub$_"; push @fl, { path => "$dir/$sub$_", url => ".history/guides/$dir/$sub$_", closed => ($sub ? JSON::PP::true : JSON::PP::false) }; } closedir $d; }
    return respond_json($sock, 200, { files => \@fl });
  }
  # 회의록(공유 md) · 일정/작업 ↔ 구글 시트 (윈도우 서버와 같다)
  if ($path eq '/api/minutes' && $method eq 'GET') { return respond_json($sock, 200, minutes_get()); }
  if ($path eq '/api/minutes' && $method eq 'POST') {
    my $mb = $body->();
    # 팀: Claude가 ?team= 없이 이미 있는 회의록을 고치면 그 회의록이 있는 팀으로(윈도우 서버와 같다)
    if (!$is_browser && sheet_query($target, 'team') eq '' && ref $mb eq 'HASH' && str($mb->{id}) =~ /^m[0-9a-z-]{6,40}$/ && !-f "$MIN_DIR/" . str($mb->{id}) . '.md') {
      my ($t0, $hit) = ($TEAM, undef);
      for my $t (team_ids()) { set_team_ctx($t); if (-f "$MIN_DIR/" . str($mb->{id}) . '.md') { $hit = $t; last; } }
      set_team_ctx(defined $hit ? $hit : $t0);
    }
    return respond_json($sock, 200, minutes_post($mb));
  }
  if ($path eq '/api/sheet' && $method eq 'GET') {
    my $cf = sheet_conf();
    # 일정 연결 종류: google(기본) · azure. Azure는 팀 설정만(비밀값 없음) + 이 PC에 토큰이 있는지(azurePat)
    my $prov = str($cf->{provider}) eq 'azure' ? 'azure' : 'google'; my $az = ref $cf->{azure} eq 'HASH' ? $cf->{azure} : undef;
    my $conf_ok = $prov eq 'azure' ? ($az && str($az->{org}) ne '' && str($az->{project}) ne '') : (str($cf->{webapp}) ne '' && str($cf->{token}) ne '');
    return respond_json($sock, 200, { provider => $prov, azure => $az, azurePat => (str(azpat_read()->{$TEAM}) ne '' ? JSON::PP::true : JSON::PP::false),
      configured => $conf_ok ? JSON::PP::true : JSON::PP::false,
      (map { $_ => str($cf->{$_}) } qw(sheetUrl wbsGid minutes by at)), cols => (ref $cf->{cols} eq 'HASH' ? $cf->{cols} : undef), canWrite => can_write('plan') ? JSON::PP::true : JSON::PP::false });
  }
  if ($path eq '/api/sheet/data' && $method eq 'GET') {
    my %q = (action => 'read'); my $g = sheet_query($target, 'gid'); my $n = sheet_query($target, 'name');
    $q{gid} = $g if $g ne ''; $q{sheet} = $n if $n ne ''; $q{style} = 1 if sheet_query($target, 'style') ne '';   # 시트 모양(색 · 숨김 · 병합 …)도
    (my $ck = "${g}_$n") =~ s/[^A-Za-z0-9_\x{AC00}-\x{D7A3}-]/_/g; $ck = "$SHEET_CACHE/" . encode('UTF-8', $ck) . '.json';
    # cache=1: 마지막으로 받은 사본을 바로 준다(화면이 먼저 보여 주고 뒤에서 새로 받는다)
    if (sheet_query($target, 'cache') ne '' && -f $ck) {
      return respond($sock, 200, 'application/json; charset=utf-8', '{"cache":true,"cachedAt":"' . strftime('%Y-%m-%dT%H:%M:%S', localtime((stat $ck)[9])) . '","data":' . read_bytes($ck) . '}');
    }
    my $work = sub {
      my $txt = eval { sheet_call(\%q) };
      if (defined $txt) { make_path($SHEET_CACHE); write_bytes($ck, $txt); }
      else {
        (my $err = str($@)) =~ s/\n$//;
        return respond_json($sock, 502, { error => $err }) unless -f $ck;
        $txt = '{"cached":true,"error":' . JSON::PP->new->utf8->encode([$err]) =~ s/^\[|\]$//gr . ',"data":' . read_bytes($ck) . '}';
      }
      respond($sock, 200, 'application/json; charset=utf-8', $txt);
    };
    # 시트 읽기는 수십 초 걸릴 수 있어 손자 프로세스가 답한다(서버는 그동안 다른 요청을 처리). fork가 안 되면 여기서
    my $pid = fork();
    if (defined $pid && $pid == 0) { my $p2 = fork(); if (defined $p2 && $p2 == 0) { eval { $work->() }; POSIX::_exit(0); } POSIX::_exit(0); }
    if (defined $pid) { waitpid($pid, 0); return; }
    return $work->();
  }
  if ($path eq '/api/sheet' && $method eq 'POST') {
    my $b = $body->(); my $act = str($b->{action});
    if ($act eq 'config') {
      my $old = sheet_conf();
      # 일정 연결 종류: Azure DevOps면 팀 설정(조직 · 프로젝트 · 범위 · 필드, 비밀값 없음)만 저장하고 구글 시트 설정은 그대로 둔다
      if (str($b->{provider}) eq 'azure') {
        my $az = ref $b->{azure} eq 'HASH' ? $b->{azure} : {};
        (my $org = str($az->{org})) =~ s/^\s+|\s+$//g; $org =~ s{/+$}{};
        die "조직 주소는 https://dev.azure.com/{조직} 또는 https://{조직}.visualstudio.com 형식입니다.\n" unless $org =~ m{^https://(dev\.azure\.com/[^/\s]+|[A-Za-z0-9-]+\.visualstudio\.com)$};
        (my $prj = str($az->{project})) =~ s/^\s+|\s+$//g; die "프로젝트 이름을 넣어 주세요.\n" if $prj eq '';
        my %cf = %$old; $cf{provider} = 'azure';
        $cf{azure} = { org => $org, project => $prj, map { my $k = $_; (my $v = str($az->{$k})) =~ s/^\s+|\s+$//g; ($k => $v) } qw(scope startField endField doneStates) };
        $cf{by} = me_name(); $cf{at} = now_iso();
        make_path(($SHEET_CONF =~ m{^(.*)/[^/]+$})[0]); write_json($SHEET_CONF, \%cf); $sync_want = 1;
        return respond_json($sock, 200, { ok => JSON::PP::true });
      }
      (my $wa = str($b->{webapp})) =~ s/^\s+|\s+$//g;
      die "웹 앱 주소는 https://script.google.com/macros/s/…/exec 형식입니다.\n" if $wa ne '' && $wa !~ m{^https://script\.google\.com/macros/s/[A-Za-z0-9_-]+/exec$};
      $wa = str($old->{webapp}) if $wa eq '';   # 웹 앱 주소 · 비밀값은 비워 보내면 지금 값 그대로
      (my $tk = str($b->{token})) =~ s/^\s+|\s+$//g; $tk = str($old->{token}) if $tk eq '';
      my %cf = (provider => 'google', webapp => $wa, token => $tk, by => me_name(), at => now_iso());
      $cf{azure} = $old->{azure} if ref $old->{azure} eq 'HASH';   # Azure 설정은 남겨 둔다
      for (qw(sheetUrl wbsGid minutes)) { ($cf{$_} = str($b->{$_})) =~ s/^\s+|\s+$//g; }
      $cf{cols} = ref $b->{cols} eq 'HASH' ? $b->{cols} : undef;   # 열 맞추기(화면이 정한 열 → 항목)
      make_path("$HIST_DIR/config"); write_json($SHEET_CONF, \%cf); $sync_want = 1;
      return respond_json($sock, 200, { ok => JSON::PP::true });
    }
    # Azure DevOps 토큰(PAT): 이 PC · 지금 팀에만 저장(azure_pat.json, 깃 공유 안 함). 빈 값이면 지운다
    if ($act eq 'pat') {
      my $h = azpat_read(); (my $v = str($b->{pat})) =~ s/^\s+|\s+$//g;
      if ($v ne '') { $h->{$TEAM} = $v } else { delete $h->{$TEAM} }
      make_path($SETUP_DIR); write_json($AZ_PAT_FILE, $h);
      return respond_json($sock, 200, { ok => JSON::PP::true, azurePat => ($v ne '' ? JSON::PP::true : JSON::PP::false) });
    }
    if ($act eq 'test') { return respond($sock, 200, 'application/json; charset=utf-8', sheet_call({ action => 'sheets' })); }
    if ($act eq 'write') {
      my @cells = map { { row => int($_->{row} || 0), col => int($_->{col} || 0), value => str($_->{value}) } } @{ ref $b->{cells} eq 'ARRAY' ? $b->{cells} : [] };
      die "바꿀 칸이 없습니다.\n" unless @cells;
      my %q = (action => 'write', cells => \@cells); $q{gid} = str($b->{gid}) if str($b->{gid}) ne ''; $q{sheet} = str($b->{name}) if str($b->{name}) ne '';
      return respond($sock, 200, 'application/json; charset=utf-8', sheet_call(\%q));
    }
    die "알 수 없는 작업입니다.\n";
  }
  if ($path eq '/api/prototypes' && $method eq 'GET') { return respond_json($sock, 200, prototypes_get()); }
  if ($path eq '/api/prototypes' && $method eq 'POST') { return respond_json($sock, 200, prototypes_post($body->())); }
  if ($path eq '/api/projects' && $method eq 'POST') { return respond_json($sock, 200, projects_post($body->(), $origin)); }
  # UX 가이드(공유): 목록 · 이 PC의 파일별 작업 기준 가이드 · 바꾸기 {action:'apply', fileKey, guideId('' = 작업 기준 없음), by}
  # UX 문서 변경이력용 깃 기록(윈도우 서버와 같다): 파일을 직접 바꿔 넣은 것도 변경이력에 보이게
  if ($path eq '/api/guides/gitlog' && $method eq 'GET') {
    my $since = sheet_query($target, 'since'); $since = '' unless $since =~ /^[0-9T:+.\-]{10,40}$/;
    my @a = ('git', '-C', $HIST_DIR, '-c', 'core.quotepath=false', 'log', '--name-status', '--date=iso-strict', '--pretty=format:@@%H|%ad|%an|%s', '-n', '300', ($since ? ("--since=$since") : ()), '--', team_rel($TEAM) . 'guides');   # 그 팀의 문서 폴더
    my $gp = team_rel($TEAM) . 'guides'; my $gl = length($gp) + 1;
    my $txt = ''; if (open(my $p, '-|', @a)) { local $/; binmode $p; $txt = <$p> // ''; close $p; }
    $txt = decode('UTF-8', $txt);
    my (@items, $cur);
    for my $ln (split /\n/, $txt) {
      $ln =~ s/\r$//;
      if ($ln =~ /^@@(.*)$/) { my @p = split /\|/, $1, 4; $cur = { hash => $p[0], at => $p[1], by => $p[2], msg => $p[3] // '', files => [] }; push @items, $cur; next; }
      next unless $cur && $ln =~ /\S/;
      my @c = split /\t/, $ln; my $st = substr($c[0], 0, 1); my $fp = $c[-1]; my $from = @c > 2 ? $c[1] : '';
      next unless index($fp, "$gp/") == 0 && $fp !~ m{/rev/|\.check-[^/]*\.json$|/meta\.json$} && $fp ne "$gp/_log.json";
      push @{ $cur->{files} }, { st => $st, path => substr($fp, $gl), from => ($from ne '' && length($from) >= $gl ? substr($from, $gl) : '') };
    }
    return respond_json($sock, 200, { items => [ grep { @{ $_->{files} } } @items ] });
  }
  if ($path eq '/api/guides/gitfile' && $method eq 'GET') {
    my $h = sheet_query($target, 'hash'); my $fp = sheet_query($target, 'path');
    die "잘못된 요청입니다.\n" unless $h =~ /^[0-9a-f]{7,40}$/ && $fp ne '' && $fp !~ /\.\.|["\\\x00-\x1f]/ && $fp !~ m{^(accounts|config)/};
    my $ref = sheet_query($target, 'prev') ne '' ? "$h^" : $h;
    my $t = ''; if (open(my $p, '-|', 'git', '-C', $HIST_DIR, 'show', "$ref:" . team_rel($TEAM) . "guides/" . encode('UTF-8', $fp))) { local $/; binmode $p; $t = <$p> // ''; close $p; }
    return respond($sock, 200, 'text/plain; charset=utf-8', $t);
  }
  if ($path eq '/api/guides') {
    if ($method eq 'POST') {
      my $g = $body->();
      # 다른 팀 문서 가져오기 {action:'import', from, ids} (윈도우 서버와 같다): 지금 팀의 문서로 복사, 같은 id가 있으면 건너뜀
      if (str($g->{action}) eq 'import') {
        die ro_msg('guide') unless can_write('guide');
        my $from = str($g->{from});
        die "팀을 찾지 못했습니다: $from\n" unless grep { $_ eq $from } team_ids();
        die "지금 보는 팀의 문서입니다. 다른 팀을 고르세요.\n" if $from eq $TEAM;
        die "소속된 팀의 문서만 가져올 수 있습니다.\n" if $is_browser && auth_required() && !grep { $_ eq $from } my_teams();
        my $src = team_rel($from) ne '' ? "$HIST_DIR/teams/$from/guides" : "$HIST_DIR/guides";
        my %seen; my @ids = grep { /^[A-Za-z0-9_-]{1,64}$/ && !$seen{$_}++ } map { str($_) } @{ ref $g->{ids} eq 'ARRAY' ? $g->{ids} : [] };
        die "가져올 문서를 고르세요.\n" unless @ids;
        require File::Find; require File::Copy;
        my (@done, @skip);
        for my $gid (@ids) {
          my ($s, $d) = ("$src/$gid", "$GUIDE_ROOT/$gid");
          unless (-f "$s/meta.json") { push @skip, "$gid(원본 없음)"; next; }
          if (-e $d) { push @skip, "$gid(이미 있음)"; next; }
          File::Find::find({ no_chdir => 1, wanted => sub {
            return if -l $File::Find::name;   # 공유된 문서 안의 링크는 옮기지 않는다
            my $rel = substr($File::Find::name, length $s); my $to = $d . $rel;
            if (-d $File::Find::name) { make_path($to); }
            elsif ($rel !~ m{/rev/[^/]*\.check-[^/]*\.json$}) { File::Copy::copy($File::Find::name, $to); }
          } }, $s);
          my $m = eval { read_json("$d/meta.json") } || {};
          for my $p (@{ ref $m->{files} eq 'ARRAY' ? $m->{files} : [] }) {
            next unless str($p) =~ m{^\.\./(.+)$} && $1 !~ /\.\./; my $rel = $1;
            if (-f "$src/$rel" && !-l "$src/$rel" && !-e "$GUIDE_ROOT/$rel" && !-l "$GUIDE_ROOT/$rel") { (my $dir = "$GUIDE_ROOT/$rel") =~ s{/[^/]+$}{}; make_path($dir); File::Copy::copy("$src/$rel", "$GUIDE_ROOT/$rel"); }
          }
          $m->{importedFrom} = { team => $from, id => $gid, at => now_iso(), by => me_name() };
          write_json("$d/meta.json", $m); push @done, $gid;
        }
        $sync_want = 1 if @done;
        return respond_json($sock, 200, { ok => JSON::PP::true, imported => \@done, skipped => \@skip });
      }
      # 가이드 고치기: guide.md는 그대로 두고 수정본을 새 파일로 남긴다(여러 PC가 고쳐도 깃 충돌이 없다)
      if (str($g->{action}) eq 'save') {
        die ro_msg('guide') unless can_write('guide');
        # 팀: Claude가 ?team= 없이 작업(jobId)의 수정을 저장하면 그 작업의 팀 문서로(윈도우 서버와 같다)
        if (!$is_browser && sheet_query($target, 'team') eq '' && str($g->{jobId}) ne '') {
          my ($jt) = grep { ref $_ eq 'HASH' && str($_->{id}) eq str($g->{jobId}) } @{ read_jobs()->{items} || [] };
          set_team_ctx(str($jt->{team})) if $jt && str($jt->{team}) ne '';
        }
        my ($gid, $md) = (str($g->{id}), str($g->{md}));
        die "가이드를 찾지 못했습니다: $gid\n" unless $gid =~ /^[A-Za-z0-9_-]{1,64}$/ && -f "$GUIDE_ROOT/$gid/meta.json";
        die "가이드 내용이 비어 있습니다.\n" unless $md =~ /\S/;
        die "가이드 내용이 너무 깁니다.\n" if length($md) > 2000000;
        make_path("$GUIDE_ROOT/$gid/rev");
        my $rev = strftime('%Y%m%d-%H%M%S', localtime) . "_$PC_SLUG"; $md =~ s/\r\n/\n/g;
        # 파일형 문서: 고친 파일 하나만 rev/{rev}/{파일}로(file은 meta.files에 있는 이름이어야 한다)
        my $gm = eval { read_json("$GUIDE_ROOT/$gid/meta.json") } || {}; my $file = '';
        if (str($gm->{format}) eq 'files') {
          ($file = str($g->{file})) =~ s{\\}{/}g; my @fl = ref $gm->{files} eq 'ARRAY' ? @{ $gm->{files} } : ();
          die "고칠 파일을 정해 주세요(file: " . join(', ', @fl) . ").\n" unless $file ne '' && grep { $_ eq $file } @fl;
          die "문서 경로가 UX 문서 폴더 밖을 가리켜 저장하지 않았습니다.\n" if $file =~ m{\A/|[\x00-\x1f]};   # 보안 점검 6번 F7
          my $fp = "$GUIDE_ROOT/$gid/rev/$rev/" . ($file =~ s{\.\./}{_up/}gr); (my $fd = $fp) =~ s{/[^/]+$}{}; make_path($fd);   # 문서 폴더 밖 파일(../constitution.md)은 rev 안 _up/으로
          write_bytes($fp, encode('UTF-8', $md));
        } else { write_bytes("$GUIDE_ROOT/$gid/rev/$rev.md", encode('UTF-8', $md)); }
        write_json("$GUIDE_ROOT/$gid/rev/$rev.json", { rev => $rev, by => str($g->{by}), at => now_iso(), note => str($g->{note}), base => str($g->{base}), pc => $PC_NAME, req => str($g->{request}), jobId => str($g->{jobId}), file => $file });
        $sync_want = 1;
        my $out = guides_get(); $out->{saved} = $rev;
        return respond_json($sock, 200, $out);
      }
      die "알 수 없는 action: " . str($g->{action}) . "\n" unless str($g->{action}) eq 'apply';
      # 문서 종류(카테고리)마다 하나씩 적용: kind 'guide'(공통 규칙, 없으면 이것) · 'spec'(정의서) …  guideId = 그 종류의 문서 id('' = 그 종류는 작업 기준 없음)
      #  guide_apply.json {fileKey: {fileKey, guideId(공통 규칙, 예전 형식 그대로), by, pc, at, docs: {종류: {id, by, at}}}}
      my ($key, $gid, $kind) = (str($g->{fileKey}), str($g->{guideId}), str($g->{kind}) || 'guide');
      die "잘못된 파일 키입니다.\n" unless key_ok($key);
      die "알 수 없는 문서 종류: $kind\n" unless $kind =~ /^[a-z]{1,20}$/;
      die "문서를 찾지 못했습니다: $gid\n" if $gid ne '' && ($gid !~ /^[A-Za-z0-9_-]{1,64}$/ || !-f "$GUIDE_ROOT/$gid/meta.json");
      if ($gid ne '') { my $m = eval { read_json("$GUIDE_ROOT/$gid/meta.json") } || {}; my $mk = str($m->{kind}) || 'guide'; die "종류가 다른 문서입니다($mk): $gid\n" if $mk ne $kind; }
      # 이 PC에만 적용한다(다른 작업자는 각자 고른다). 이 PC의 모든 프로젝트(Figma 파일)에 같이 적용한다(apply_keys)
      my $ga = (-f $GUIDE_APPLY ? eval { read_json($GUIDE_APPLY) } : undef) || {};
      for my $fk (apply_keys($key)) {
        my $old = ref $ga->{$fk} eq 'HASH' ? $ga->{$fk} : {};
        my %docs = ref $old->{docs} eq 'HASH' ? %{ $old->{docs} } : (str($old->{guideId}) ne '' ? (guide => { id => str($old->{guideId}), by => str($old->{by}), at => str($old->{at}) }) : ());   # 예전 형식
        $docs{$kind} = { id => $gid, by => str($g->{by}), at => now_iso() };
        $ga->{$fk} = { fileKey => $fk, guideId => (ref $docs{guide} eq 'HASH' ? str($docs{guide}{id}) : ''), by => str($g->{by}), pc => $PC_NAME, at => now_iso(), docs => \%docs };
      }
      write_json($GUIDE_APPLY, $ga);
    }
    return respond_json($sock, 200, guides_get());
  }
  if ($path eq '/api/jobs') { return respond_json($sock, 200, $method eq 'POST' ? jobs_post($body->()) : jobs_get($target)); }
  # 프로젝트 프레임 목록 (Figma 플러그인 또는 Claude가 보냄) → projects/{fileKey}/catalog.json
  if ($path eq '/api/catalog') {
    if ($method eq 'GET') {
      my ($key) = $target =~ /[?&]key=([A-Za-z0-9]+)/;
      die "잘못된 파일 키입니다.\n" unless key_ok($key);
      my $cf = proj_dir($key) . '/catalog.json';
      return respond_json($sock, 404, { error => '이 파일의 프레임 목록이 아직 없습니다.' }) unless -f $cf;
      return respond($sock, 200, 'application/json; charset=utf-8', read_bytes($cf));
    }
    if ($method eq 'POST') {
      (my $txt = $raw) =~ s/^\s+|\s+$//g;
      my $b = $JSON->decode($txt); my $key = str($b->{fileKey});
      die "잘못된 파일 키입니다.\n" unless key_ok($key);
      die "프레임 목록 형식이 아닙니다.\n" unless substr($txt, 0, 1) eq '{' && ref $b->{pages} eq 'ARRAY' && !grep { ref $_ ne 'HASH' || (defined $_->{frames} && ref $_->{frames} ne 'ARRAY') } @{ $b->{pages} };
      my $p = ensure_proj($key, '');
      # 배열 모양이 바뀌지 않게 받은 JSON을 그대로 두고 저장 시각만 앞에 붙인다 (윈도우 서버와 같은 형식)
      write_bytes(proj_dir($key) . '/catalog.json', '{"savedAt":"' . now_iso() . '",' . substr($txt, 1));
      # 프로젝트 이름 · 수정 가능 페이지를 목록에서 갱신
      $p->{name} = $b->{fileName} if str($b->{fileName}) ne '';
      save_proj($p);
      # 수정 가능 페이지는 작업 링크로 정한다. 보내온 값(플러그인 · 프레임 목록 작업이 기억한 옛 링크일 수 있다)은
      #  링크에 노드가 없거나 목록에서 그 노드를 못 찾을 때만 쓴다
      if (!set_editable_page($key, $p->{link}) && str($b->{editablePageId}) ne '') {
        $p->{editablePageId} = $b->{editablePageId};
        my ($ep) = grep { str($_->{id}) eq $b->{editablePageId} } @{ $b->{pages} }; $p->{editablePageName} = $ep->{name} if $ep;
        save_proj($p);
      }
      return respond_json($sock, 200, { ok => JSON::PP::true, fileKey => $key });
    }
  }
  # 작업 이력(공유): 목록 · 직접 남기기(요청 없이 한 작업) · 지금 동기화
  if ($path eq '/api/history') { return respond_json($sock, 200, $method eq 'POST' ? hist_post($body->()) : hist_get(sheet_query($target, 'all') eq '1')); }
  if ($path eq '/api/usage') { return respond_json($sock, 200, usage_get()); }
  # 작업 이력에 붙는 캡처 사본(.history/shots · attach, 깃 공유) 크기: 1GB를 넘으면 상단 메뉴에 알림(appnav.js, 최고관리자). 5분 동안은 지난 값
  if ($path eq '/api/storage') {
    if (!$main::STORE_AT || time - $main::STORE_AT >= 300) {
      my ($sum, $cnt) = (0, 0);
      for my $d ($HIST_SHOTS, $HIST_ATTACH) { next unless opendir(my $dh, $d); for my $f (readdir $dh) { next if $f =~ /^\./; my $s = -s "$d/$f"; next unless -f "$d/$f"; $sum += $s || 0; $cnt++; } closedir $dh; }
      $main::STORE_VAL = { shotsBytes => $sum, shotsCount => $cnt, limitBytes => 1024 * 1024 * 1024 }; $main::STORE_AT = time;
    }
    return respond_json($sock, 200, $main::STORE_VAL);
  }
  # 첨부 이미지 올리기: 본문 = 이미지 바이트, ?ext=png|jpg|gif|webp → {tmp}. 요청 등록(add)의 images:[{tmp, small, name}]로 넘긴다
  if ($path eq '/api/attach' && $method eq 'POST') { return respond_json($sock, 200, attach_post($target, $raw)); }
  # 가이드 · 정의서 참고 파일 올리기: 만들기 작업의 files:[{tmp, name}]로 넘긴다
  if ($path eq '/api/upload' && $method eq 'POST') { return respond_json($sock, 200, upload_post($target, $raw)); }
  if ($path eq '/api/requests') {
    if ($method eq 'POST') { requests_post($body->()); }
    write_bytes($REQ_FILE, '{"version":1,"items":[]}') unless -f $REQ_FILE;
    return respond($sock, 200, 'application/json; charset=utf-8', read_bytes($REQ_FILE));
  }

  my $rel = $path; $rel =~ s{^/+}{}; $rel = 'Common_UX_Guide.html' if $rel eq '';
  if ($rel =~ m{(^|/)\.\.(/|$)} || $rel =~ /\0/) { return respond($sock, 404, 'text/plain', 'not found'); }
  my $f = "$ROOT/$rel";
  # 화면 파일(html · appnav · common.js)은 pages/ 폴더에 모아 둔다(v0.18.0). 주소는 그대로(/Work.html)라 폴더 이름 없는 요청은 pages/를 먼저 본다
  $f = "$ROOT/pages/$rel" if $rel !~ m{/} && -f "$ROOT/pages/$rel";
  # 링크를 따라 이 폴더 밖 파일을 읽지 않는다
  if (-f $f) { require Cwd; my ($rr, $rf) = (Cwd::realpath($ROOT), Cwd::realpath($f)); return respond($sock, 404, 'text/plain', 'not found') unless defined $rf && index($rf, "$rr/") == 0 && substr($rf, length($rr) + 1) !~ m{^(?:\.git|\.history/(?:\.git|config|accounts|teams/[^/]+/config))(?:/|$)}i; }
  if (-f $f) { my ($ext) = $f =~ /\.([A-Za-z0-9]+)$/; return respond($sock, 200, $TYPES{ lc($ext || '') } || 'application/octet-stream', read_bytes($f),
    # 공유 · 올린 HTML · SVG는 스크립트를 막고 연다(보안 점검 6번 F2, node/server/main.js와 같게)
    ($ext || '') =~ /\A(?:x?html?|svg|xml)\z/i && $rel =~ m{\A(?:\.history|projects|prototypes|workbench)/}i ? "Content-Security-Policy: sandbox\r\n" : ''); }
  return respond($sock, 404, 'text/plain', 'not found');
}

# localhost는 IPv4(127.0.0.1)와 IPv6(::1) 둘 다로 받는다. 브라우저(Safari 등)가 ::1로 먼저 붙기 때문에,
# 한쪽만 열면 ::1에 남아 있는 예전 서버가 대신 응답해 빈 화면이 뜰 수 있다.
my $busy = "\n  포트 $PORT 를 이미 다른 프로그램(예전 서버 등)이 쓰고 있습니다. 그 프로그램을 끄고 다시 실행하세요.\n  (터미널: lsof -nP -iTCP:$PORT -sTCP:LISTEN 으로 확인, kill <PID> 로 종료)\n\n";
# 방금 끈 예전 서버가 포트를 놓을 때까지 잠깐(최대 5초) 다시 시도한다
my $server;
for (1 .. 10) {
  $server = IO::Socket::INET->new(LocalAddr => '127.0.0.1', LocalPort => $PORT, Proto => 'tcp', Listen => 64, ReuseAddr => 1);
  last if $server;
  select(undef, undef, undef, 0.5);
}
unless ($server) { print $busy; exit 1; }
my @listeners = ($server);
if (eval { require IO::Socket::IP; 1 }) {
  my $v6 = IO::Socket::IP->new(LocalHost => '::1', LocalPort => $PORT, Proto => 'tcp', Listen => 64, ReuseAddr => 1, V6Only => 1);
  # ::1은 덤이다. 못 열어도 끝내지 않는다(맥에서 이유 없이 실패해 「이미 쓰고 있음」으로 멈추던 문제)
  if ($v6) { push @listeners, $v6; }
  # 다만 정말 다른 프로그램이 ::1에서 받고 있으면 localhost로 연 브라우저가 그쪽으로 붙으므로 끝낸다(2026-12-22 보안 점검 5번 F57)
  elsif (my $t = IO::Socket::IP->new(PeerHost => '::1', PeerPort => $PORT, Proto => 'tcp', Timeout => 1)) { close $t; print $busy; exit 1; }
}
my %is_listener = map { ($_ => 1) } @listeners;
print "\n  UX AI TEST Workbench 서버가 실행 중입니다.  (이 창을 닫으면 멈춥니다. 탭을 모두 닫으면 백그라운드 감시가 꺼져 있을 때만 멈춤)\n\n";
print "  시작 안내    http://localhost:$PORT/Setup.html\n";
print "  가이드       http://localhost:$PORT/\n";
print "  Workbench    http://localhost:$PORT/Figma_Workbench.html\n\n";
print "  처음 쓰는 Mac이라면 브라우저에 뜬 「시작 안내」를 순서대로 따라 하세요.\n";
print "    1. 작업자 이름   2. Figma 앱 실행   3. 작업할 Figma 링크 붙여넣기\n";
print "    4. Figma 플러그인 등록   5. Claude 앱 실행 · 폴더 열기\n";
print "    6. Claude에 Figma 연결   7. 요청 감시 시작\n\n";
print "  종료: 브라우저의 Workbench 탭을 모두 닫으면 저절로 꺼집니다(백그라운드 감시가 동작 중이면 켜 둠). Control+C 또는 창 닫기\n\n";

# 켤 때 한 번 로그인 셸 PATH를 받아 둔다(백그라운드 감시 · git · claude가 쓴다)
load_shell_path();
# 새로 설치한 폴더(처음 켬 · projects 없음): PC에 남은 시작 안내(setup.json, 설치 폴더 밖)의 작업 링크 · 완료 표시를 비운다.
#  예전 설치의 링크(예: UX AI TEST › SH.L TEST)가 새 설치의 Workbench 기본 프로젝트로 잡히지 않게. 이름 · 로그인 · 체크는 그대로
{
  my $flag = "$ROOT/workbench/.installed";
  unless (-f $flag) {
    if (!-d $PROJ_ROOT && -f $SETUP_FILE) {
      my $s = read_setup();
      if (str($s->{figmaUrl}) ne '') {
        $s->{figmaUrl} = ''; $s->{done} = JSON::PP::false; $s->{updatedAt} = now_iso();
        make_path($SETUP_DIR); write_json($SETUP_FILE, $s);
        print "  새 설치: 예전 작업 링크를 비웠습니다. 시작 안내 3단계에서 작업할 Figma 링크를 넣으세요.\n";
      }
    }
    write_bytes($flag, now_iso());
  }
}
hist_backfill();
fix_editable_pages();
my $auto_watch_at = time + 5;   # 켠 지 5초 뒤: 백그라운드 감시가 꺼져 있으면 시작. 그 뒤 2분마다 확인해 죽었으면 다시 시작(사용자가 중지한 것은 제외)
my $auto_watch_first = 1;
# 여러 연결을 한꺼번에 받되(브라우저 미리 연결 대비) 요청은 하나씩 처리한다
my $sel = IO::Select->new(@listeners);
my (%buf, %seen);
while (1) {
  for my $s ($sel->can_read(1)) {
    if ($is_listener{$s}) { my $c = $s->accept or next; $c->blocking(0); $sel->add($c); $buf{$c} = ''; $seen{$c} = time; next; }
    my $n = sysread($s, my $chunk, 65536);
    if (!defined $n) { next if $!{EAGAIN} || $!{EWOULDBLOCK}; }
    if (!$n) { $sel->remove($s); delete $buf{$s}; delete $seen{$s}; close $s; next; }
    $buf{$s} .= $chunk; $seen{$s} = time;
    my $he = index($buf{$s}, "\r\n\r\n"); next if $he < 0;
    my @lines = split(/\r\n/, substr($buf{$s}, 0, $he));
    my ($method, $target) = split(/ /, shift(@lines) || '');
    my %hdr; for (@lines) { $hdr{ lc $1 } = $2 if /^([^:]+):\s*(.*)$/; }
    my $len = $hdr{'content-length'} || 0;
    next if length($buf{$s}) < $he + 4 + $len;
    my $raw = substr($buf{$s}, $he + 4, $len);
    eval { handle($s, $method || 'GET', $target || '/', \%hdr, $raw); 1 } or do {
      my $msg = $@ || 'error'; $msg =~ s/ at \S+ line \d+.*$//s; $msg =~ s/\s+$//;
      eval { respond_json($s, 400, { error => $msg }) };
    };
    $sel->remove($s); delete $buf{$s}; delete $seen{$s}; close $s;
  }
  for my $s ($sel->handles) { next if $is_listener{$s}; if (time - ($seen{$s} || 0) > 30) { $sel->remove($s); delete $buf{$s}; delete $seen{$s}; close $s; } }
  # 1초마다 확인: 여기서 난 오류(die)가 서버 전체를 끄지 않게 기록만 하고 계속한다
  eval { sync_tick(); 1 } or log_err('이력 동기화', $@);
  if (time >= $auto_watch_at) { $auto_watch_at = time + 120; my $f = $auto_watch_first; $auto_watch_first = 0; eval { auto_watch($f); 1 } or log_err('감시 자동 시작', $@); }
  if (time >= $report_at) { $report_at = time + 60; eval { report_state(); 1 } or log_err('감시 상태 남기기', $@); }
  eval { idle_check(); 1 } or log_err('탭 확인', $@);
}
