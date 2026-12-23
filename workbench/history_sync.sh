#!/bin/bash
# 작업 이력 공유 (맥): history_sync.ps1(윈도우)과 같은 동작이다. 기능을 바꾸면 두 파일을 함께 고친다.
#  - guide_server_mac.pl이 --loop <서버 PID>로 띄운다. 5초마다 원격이 바뀌었는지만 가볍게 묻고(ls-remote), 바뀌었거나 이 PC에 새 이력이 있을 때만 받고 올린다
#    서버가 workbench/.history_sync_now를 만들면(이력이 생김 · [깃 동기화]) 바로 맞춘다. 서버가 꺼지면 같이 끝난다
#  - 원격 주소: 모든 PC가 같은 저장소를 쓰도록 workbench/git_remote.txt (이 파일이 없을 때만 작업 폴더의 origin)
#  - 결과는 workbench/.history_sync.json {at(마지막으로 맞춘 시각), checkedAt(마지막 확인), ok, message, busy, retrying, fails}
#  - 잠깐 실패(연결 끊김 · 다른 PC와 올리기가 겹침)는 5초 뒤 다시 하고, 3번 연달아 실패해야 「실패」(ok:false)로 둔다.
#    그동안은 ok를 그대로 두고 retrying:true · fails(연속 실패 수)만 쓴다. 로그인 · 권한 · 주소 문제는 바로 「실패」
#  - --interactive: 시작 안내 「깃허브 로그인」(터미널)에서 한 번만. 아이디 · 토큰을 묻는다(뒤에서 도는 동기화는 묻지 않는다)
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
H="$ROOT/.history"
STAT="$ROOT/workbench/.history_sync.json"
NOWF="$ROOT/workbench/.history_sync_now"
LOCK="$ROOT/workbench/.history_sync.lock"
INTER=0; LOOP=0; SPID=0
[ "$1" = "--interactive" ] && INTER=1
[ "$1" = "--loop" ] && { LOOP=1; SPID="${2:-0}"; }
[ $INTER = 1 ] || export GIT_TERMINAL_PROMPT=0
# 깃으로 받은 내용은 다른 PC가 쓴 것이다(2026-12-22 보안 점검 5번, node/server/sync.js SAFE와 같은 값): 심볼릭 링크를 만들지 않고, 훅 · LFS를 쓰지 않는다
export GIT_CONFIG_PARAMETERS="'core.symlinks=false' 'core.hooksPath=/dev/null' 'core.fsmonitor=false' 'filter.lfs.smudge=' 'filter.lfs.clean=' 'filter.lfs.process=' 'filter.lfs.required=false'"

now_iso() { date +%Y-%m-%dT%H:%M:%S%z | sed -E 's/([0-9]{2})([0-9]{2})$/\1:\2/'; }
json_str() { local s=${1//\\/\\\\}; s=${s//\"/\\\"}; printf '%s' "$s" | tr '\n\r\t' '   '; }
# 상태 파일: 이전 값을 이어 쓴다
ST_AT=$(sed -nE 's/.*"at": *"([^"]*)".*/\1/p' "$STAT" 2>/dev/null | head -1)
ST_OK=$(sed -nE 's/.*"ok": *(true|false).*/\1/p' "$STAT" 2>/dev/null | head -1); ST_OK=${ST_OK:-false}; ST_MSG=""; ST_CHK=""
ST_RETRY=false; ST_FAILS=$(sed -nE 's/.*"fails": *([0-9]+).*/\1/p' "$STAT" 2>/dev/null | head -1); ST_FAILS=${ST_FAILS:-0}
MAX_FAILS=3
# 상태 파일은 임시 파일에 다 쓴 뒤 바꿔 넣는다(서버가 반쯤 쓴 파일을 읽지 않게)
save_st() {
  printf '{\n  "at": "%s",\n  "checkedAt": "%s",\n  "ok": %s,\n  "message": "%s",\n  "busy": %s,\n  "retrying": %s,\n  "fails": %s\n}' "$ST_AT" "$ST_CHK" "$ST_OK" "$(json_str "$ST_MSG")" "${1:-false}" "$ST_RETRY" "$ST_FAILS" > "$STAT.tmp" && mv -f "$STAT.tmp" "$STAT"
}
# 한 번 맞추기를 끝낸다(결과 기록). sync_once는 하위 셸에서 돌아 exit가 그 셸만 끝낸다
#  세 번째 값 hard: 다시 해도 안 될 실패(로그인 · 권한 · 설정) → 바로 「실패」
done_() {
  ST_CHK=$(now_iso)
  if [ "$1" = true ]; then ST_OK=true; ST_MSG=$2; ST_AT=$ST_CHK; ST_RETRY=false; ST_FAILS=0
  else
    ST_FAILS=$((ST_FAILS + 1))
    if [ "$3" = hard ] || [ $ST_FAILS -ge $MAX_FAILS ] || [ "$ST_OK" != true ]; then ST_OK=false; ST_RETRY=false; ST_MSG=$2
    else ST_RETRY=true; ST_MSG="다시 시도 중($ST_FAILS/$MAX_FAILS): $2"; fi
  fi
  save_st false
  [ $INTER = 1 ] && { [ "$1" = true ] && echo "  완료: $2" || echo "  실패: $2"; }
  exit 0
}
# 마지막 줄(git의 hint: 안내 줄은 빼고, 2026-12-22)
last() { l=$(printf '%s' "$1" | grep -v '^[[:space:]]*$' | grep -vi '^[[:space:]]*hint:' | tail -n 1); [ -n "$l" ] || l=$(printf '%s' "$1" | grep -v '^[[:space:]]*$' | tail -n 1); printf '%s' "$l"; }

# 충돌(두 PC가 같은 파일을 고침): history_sync.ps1의 Resolve-Conflict와 같다(2026-11-13 고침).
#  rebase를 멈추고 merge로 다시 → 충돌한 파일은 파일 통째로 나중에 저장한 쪽 것, 이름 바뀜 짐작 끔,
#  진 쪽 파일은 conflicts/kept/{시각}_{PC}/{경로}, 파일마다 conflicts/{PC}.log. id(깃 사용자)는 sync_once 것
resolve_conflict() {
  git -C "$H" rebase --abort >/dev/null 2>&1
  out=$(git -C "$H" fetch -q origin refs/heads/history 2>&1) || done_ false "$(why '받지' "$out")"
  local lt rt mine win lose who stamp slug f how kept lines="" n=0 t tmp dst
  lt=$(git -C "$H" log -1 --format=%ct HEAD 2>/dev/null || echo 0)
  rt=$(git -C "$H" log -1 --format=%ct FETCH_HEAD 2>/dev/null || echo 0)
  if [ "${lt:-0}" -ge "${rt:-0}" ]; then mine=1; win=2; lose=3; who='이 PC'; else mine=0; win=3; lose=2; who='다른 PC'; fi   # merge에서 2 = 이 PC, 3 = 받은 쪽
  out=$(git "${id[@]}" -c merge.renames=false -C "$H" merge -q --no-ff -X no-renames -m "history: 충돌 맞춤 $(hostname -s) $(date '+%Y-%m-%d %H:%M')" FETCH_HEAD 2>&1) && return 0
  stamp=$(date +%Y%m%d-%H%M%S); slug=$(hostname | sed 's/\.local$//' | tr 'A-Z' 'a-z' | sed 's/[^a-z0-9-]/-/g')
  while IFS= read -r f; do
    [ -n "$f" ] || continue; n=$((n + 1)); kept=""
    if t=$(git -C "$H" checkout-index --stage=$lose --temp -- "$f" 2>/dev/null) && [ -n "$t" ]; then
      tmp="$H/${t%%	*}"; dst="$H/conflicts/kept/${stamp}_${slug}/$f"
      mkdir -p "$(dirname "$dst")" && mv -f "$tmp" "$dst" && kept=", 진 쪽: conflicts/kept/${stamp}_${slug}/$f" || rm -f "$tmp"
    fi
    if git -C "$H" cat-file -e ":$win:$f" 2>/dev/null; then
      if [ $mine = 1 ]; then git -C "$H" checkout --ours -- "$f"; else git -C "$H" checkout --theirs -- "$f"; fi
      git -C "$H" add -- "$f"; how='파일 통째로'
    else git -C "$H" rm -q -f -- "$f" >/dev/null; how='지움'; fi
    lines="$lines  - $f → $who 것($how)$kept"$'\n'
  done < <(git -c core.quotePath=false -C "$H" diff --name-only --diff-filter=U)
  if [ $n = 0 ]; then git -C "$H" merge --abort >/dev/null 2>&1; done_ false "$(why '받은 것을 합치지' "$out")"; fi
  out=$(git "${id[@]}" -C "$H" commit -q --no-edit 2>&1) || { git -C "$H" merge --abort >/dev/null 2>&1; done_ false "$(why '받은 것을 합치지' "$out")"; }
  mkdir -p "$H/conflicts" && printf '[%s] 충돌 → 나중에 저장한 %s 내용으로 맞춤(파일 %s개)\n%s' "$(now_iso)" "$who" "$n" "$lines" >> "$H/conflicts/$slug.log"
  now_iso > "$NOWF" 2>/dev/null
  return 0
}

# 실패 까닭을 우리말로(2026-12-23, node/server/sync.js why와 같은 글): 로그인 안내는 로그인 문제일 때만, 원래 git 글은 뒤에 (git: …)
why() {
  local m='' l; l=$(last "$2"); has() { printf '%s' "$WHY_S" | grep -qiE "$1"; }; WHY_S=$2
  if has 'Authentication failed|could not read Username|terminal prompts disabled|Invalid username|(^|[^0-9])401([^0-9]|$)'; then m='깃허브 로그인이 필요합니다. 시작 안내 6단계의 [깃허브 연결]을 누르세요.'
  elif has 'repository not found|(^|[^0-9])403([^0-9]|$)|access denied|not have permission'; then m='저장소를 쓸 권한이 없습니다. 저장소 관리자에게 깃허브 아이디를 알려 초대를 받으세요.'
  elif has 'could not resolve host|failed to connect|timed out|connection (was )?(reset|closed|refused)|unable to access|network|early EOF|hung up'; then m='인터넷이나 깃허브에 연결하지 못했습니다. 연결되면 저절로 다시 합니다.'
  elif has 'no space left|disk full|not enough space'; then m='이 PC의 저장 공간이 부족합니다. 공간을 비우면 저절로 다시 합니다.'
  elif has 'permission denied|unable to create|unable to unlink|being used by another'; then m='이 PC의 다른 프로그램이 파일을 쓰고 있습니다. 잠시 뒤 저절로 다시 합니다.'
  elif has 'corrupt|bad object|invalid sha1|bad ?ref|unable to update|loose object|packfile|unable to read|missing (blob|tree|commit)'; then m='이 PC의 이력 공유 파일이 깨졌습니다(로그인 문제가 아닙니다). 계속되면 담당자에게 알려 주세요.'; fi
  printf '%s 못했습니다.%s%s' "$1" "${m:+ $m}" "${l:+ (git: $l)}"
}
# 깨진 위치 파일 되살리기(2026-12-23, sync.js heal과 같게): PC가 갑자기 꺼지면 git이 막 쓴 파일이 0으로만 채워져 받기가 계속 실패했다
#  원격 위치는 치우면 다시 받는다. 이 PC 위치는 기록의 마지막 정상 커밋으로(못 찾으면 멈춤 - 원격 것으로 덮으면 못 올린 변경이 사라진다)
heal_repo() {
  local g="$H/.git" f sha c; [ -d "$g" ] || return 0
  ok_ref() { LC_ALL=C tr -d '\r\n' < "$1" | LC_ALL=C tr '\000' 'X' | LC_ALL=C grep -qE '^([0-9a-f]{40}|[0-9a-f]{64}|ref: [^ ]+)$'; }
  aside() { mkdir -p "$g/broken"; mv -f "$1" "$g/broken/$(date +%Y%m%d-%H%M%S)_$(printf '%s' "${1#"$g"/}" | tr '/' '-')"; }
  while IFS= read -r f; do [ -n "$f" ] || continue; ok_ref "$f" || aside "$f"; done <<EOL
$(find "$g/refs/remotes" -type f ! -name '*.lock' 2>/dev/null)
EOL
  f="$g/refs/heads/history"
  if [ -f "$f" ] && ! ok_ref "$f"; then
    sha=''
    for c in $(LC_ALL=C tr -d '\000' 2>/dev/null < <(cat "$g/logs/refs/heads/history" 2>/dev/null) | LC_ALL=C sed -nE 's/^[0-9a-f]{40,64} ([0-9a-f]{40,64}) .*/\1/p' | tail -n 50 | awk '{a[NR]=$0} END{for(i=NR;i>0;i--)print a[i]}'); do
      printf '%s' "$c" | grep -qE '^0+$' && continue
      git -C "$H" cat-file -e "$c^{tree}" 2>/dev/null && { sha=$c; break; }
    done
    [ -n "$sha" ] || done_ false "이 PC의 이력 공유 파일이 깨졌습니다(로그인 문제가 아닙니다). 아직 못 올린 변경을 지키려고 멈췄습니다. 담당자에게 알려 주세요." hard
    aside "$f"; printf '%s\n' "$sha" > "$f"
  fi
  if [ -f "$g/index" ] && [ "$(LC_ALL=C head -c 4 "$g/index" | LC_ALL=C tr '\000' 'X')" != DIRC ]; then aside "$g/index"; fi
}
sync_once() {
  # 맥의 /usr/bin/git은 개발자 도구가 없으면 설치 창만 띄우고 실패한다
  if ! xcode-select -p >/dev/null 2>&1 && ! command -v brew >/dev/null 2>&1; then done_ false "git(개발자 도구)이 설치돼 있지 않아 이 PC에만 저장합니다." hard; fi
  git --version >/dev/null 2>&1 || done_ false "git이 설치돼 있지 않아 이 PC에만 저장합니다." hard
  mkdir -p "$H/entries" "$H/shots"

  # 모든 PC가 한 저장소를 쓴다: workbench/git_remote.txt (없을 때만 작업 폴더의 origin)
  url=$(tr -d ' \r\n' < "$ROOT/workbench/git_remote.txt" 2>/dev/null)
  [ -n "$url" ] || url=$(git -C "$ROOT" remote get-url origin 2>/dev/null)
  [ -n "$url" ] || done_ false "공유할 깃 저장소 주소가 없어 이 PC에만 저장합니다. (workbench/git_remote.txt)" hard
  if [ ! -e "$H/.git" ]; then
    git -C "$H" init -q && git -C "$H" remote add origin "$url" && git -C "$H" symbolic-ref HEAD refs/heads/history
  elif [ "$(git -C "$H" remote get-url origin 2>/dev/null)" != "$url" ]; then git -C "$H" remote set-url origin "$url"; fi

  heal_repo
  # 원격에 history 브랜치가 있는지 (0: 있음, 2: 없음, 그 밖: 연결 실패)
  out=$(git -C "$H" ls-remote --exit-code --heads origin history 2>&1); remote=$?
  if [ $remote -ne 0 ] && [ $remote -ne 2 ]; then
    if printf '%s' "$out" | grep -qiE 'not found|403|denied'; then
      done_ false "저장소에 접근할 수 없습니다. 저장소 관리자에게 깃허브 아이디를 알려 초대를 받고, 메일 · 깃허브 알림에서 수락한 뒤 [깃허브 연결]을 다시 누르세요." hard
    fi
    if printf '%s' "$out" | grep -qiE 'Authentication|could not read Username|terminal prompts disabled'; then
      done_ false "깃허브 로그인이 필요합니다. 시작 안내 6단계의 [깃허브 연결]을 누르세요." hard
    fi
    done_ false "$(why '깃 서버에 연결하지' "$out")"
  fi

  has_head=0; git -C "$H" rev-parse -q --verify HEAD >/dev/null 2>&1 && has_head=1
  if [ $remote -eq 0 ]; then
    out=$(git -C "$H" fetch -q origin refs/heads/history 2>&1) || done_ false "$(why '받지' "$out")"
    # 처음 받는 PC: 원격 이력 위에서 시작한다(이 PC 파일은 그대로 남는다)
    if [ $has_head -eq 0 ]; then out=$(git -C "$H" checkout -q -f -B history FETCH_HEAD 2>&1) || done_ false "$(why '받지' "$out")"; has_head=1; fi
  fi

  # 커밋 · pull(rebase)에 쓸 깃 사용자 (설정이 없으면 Workbench 작업자 이름 · PC 이름으로)
  id=()
  [ -n "$(git -C "$H" config user.name)" ] || id+=(-c "user.name=${WB_USER:-$(hostname -s)}")
  [ -n "$(git -C "$H" config user.email)" ] || id+=(-c "user.email=workbench@localhost")

  # 이 PC의 새 이력 커밋
  git -C "$H" add -A .
  if ! git -C "$H" diff --cached --quiet; then
    # 그 사이 서버의 자동 공유가 먼저 커밋했으면(nothing to commit) 실패가 아니다 - 이어서 받고 올린다(2026-12-22)
    out=$(git "${id[@]}" -C "$H" commit -q -m "history: $(hostname -s) $(date '+%Y-%m-%d %H:%M')" 2>&1) || git -C "$H" diff --cached --quiet || done_ false "$(why '이 PC의 변경을 묶지' "$out")"
    has_head=1
  fi
  [ $has_head -eq 1 ] || done_ true "깃허브에 연결했습니다. 아직 공유된 이력이 없습니다."

  # 받고(pull) 올린다(push). 그 사이 다른 PC가 먼저 올려 거절되면(rejected · fetch first) 바로 다시 받고 올린다(최대 3번)
  try=1
  while :; do
    if [ $remote -eq 0 ]; then
      # 이름 바뀜 짐작을 끈다(no-renames, 윈도우와 같게)
      if ! out=$(git "${id[@]}" -c merge.renames=false -C "$H" pull -q --rebase -X no-renames origin refs/heads/history 2>&1); then
        resolve_conflict
      fi
    fi
    out=$(git -C "$H" push -q -u origin refs/heads/history:refs/heads/history 2>&1) && break
    # 다른 PC가 먼저 올려 거절됨(2026-12-22): 1 ~ 3초 사이 다른 간격으로 최대 6번. 그래도 지면 연결 · 권한은 된 것이라 실패로 보지 않는다(이후 서버가 곧 다시 올림)
    if printf '%s' "$out" | grep -qiE 'rejected|fetch first|non-fast-forward|failed to push some refs' && ! printf '%s' "$out" | grep -qiE 'permission|denied|403|401|authentication|protected'; then
      if [ $try -lt 6 ]; then remote=0; sleep "$((1 + RANDOM % 3))"; try=$((try + 1)); continue; fi
      done_ true "깃허브에 연결했습니다. 다른 PC가 많이 올리는 중이라 이 PC 이력은 서버가 곧 다시 올립니다."
    fi
    done_ false "$(why '올리지' "$out")"
  done
  done_ true "깃과 맞췄습니다."
}
run_sync() {
  save_st true
  ( sync_once )
  # 하위 셸이 남긴 결과를 다시 읽는다
  ST_OK=$(sed -nE 's/.*"ok": *(true|false).*/\1/p' "$STAT" | head -1); ST_OK=${ST_OK:-false}
  ST_AT=$(sed -nE 's/.*"at": *"([^"]*)".*/\1/p' "$STAT" | head -1)
  ST_CHK=$(sed -nE 's/.*"checkedAt": *"([^"]*)".*/\1/p' "$STAT" | head -1)
  ST_RETRY=$(sed -nE 's/.*"retrying": *(true|false).*/\1/p' "$STAT" | head -1); ST_RETRY=${ST_RETRY:-false}
  ST_FAILS=$(sed -nE 's/.*"fails": *([0-9]+).*/\1/p' "$STAT" | head -1); ST_FAILS=${ST_FAILS:-0}
  ST_MSG=$(sed -nE 's/.*"message": *"(.*)",?$/\1/p' "$STAT" | head -1 | sed 's/\\"/"/g; s/\\\\/\\/g')
}
# 가벼운 확인: 이 PC에 올릴 이력이 있거나 원격 history가 내 것과 다르면 맞춰야 한다
need_sync() {
  [ "$ST_OK" = true ] && [ "$ST_RETRY" != true ] && [ -e "$H/.git" ] || return 0
  # 공유 저장소 주소(git_remote.txt)가 바뀌었으면(저장소 이전) 새 주소로 맞춘다
  rf="$ROOT/workbench/git_remote.txt"; want=$( [ -f "$rf" ] && tr -d ' \r\n' < "$rf" )
  [ -z "$want" ] || [ "$(git -C "$H" remote get-url origin 2>/dev/null)" = "$want" ] || return 0
  [ -z "$(git -C "$H" status --porcelain 2>/dev/null)" ] || return 0
  r=$(git -C "$H" ls-remote origin refs/heads/history 2>/dev/null) || return 0
  [ "${r%%[[:space:]]*}" != "$(git -C "$H" rev-parse -q --verify HEAD 2>/dev/null)" ]
}

# 이 PC만 동기화를 잠시 끔(workbench/.history_sync_off, 2026-11-12)
[ -e "$ROOT/workbench/.history_sync_off" ] && exit 0
if [ $LOOP = 0 ]; then
  # 한 번만 (깃허브 로그인 등). 도는 동안 반복 동기화는 쉰다
  [ $INTER = 1 ] && now_iso > "$LOCK"
  run_sync
  rm -f "$LOCK"; now_iso > "$NOWF"
  exit 0
fi

rm -f "$LOCK"
run_sync
while :; do
  [ "$SPID" != 0 ] && ! kill -0 "$SPID" 2>/dev/null && exit 0
  [ -e "$ROOT/workbench/.history_sync_off" ] && exit 0
  # 잠깐 실패(다시 시도 중)는 5초 뒤 바로, 「실패」가 된 뒤에는(로그인 필요 등) 1분에 한 번만 다시 묻는다
  wait=10; [ "$ST_OK" = true ] || [ "$ST_RETRY" = true ] || wait=120   # 0.5초 단위 (5초 / 60초)
  i=0; while [ $i -lt $wait ] && [ ! -e "$NOWF" ]; do sleep 0.5; i=$((i + 1)); done
  nowf=0; [ -e "$NOWF" ] && { nowf=1; rm -f "$NOWF"; }
  [ -e "$LOCK" ] && continue
  if [ $nowf = 1 ] || need_sync; then run_sync; else ST_CHK=$(now_iso); save_st false; fi
done
