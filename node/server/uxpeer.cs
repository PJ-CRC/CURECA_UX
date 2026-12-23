// 이 PC에서 연결한 프로그램이 이 계정의 것인지(포트 → PID → 계정). guide_server.ps1 · node/server/peer.ps1이 Add-Type으로 함께 쓴다(보안 점검 6번 F4 · 7번 F3)
using System; using System.Runtime.InteropServices; using System.Security.Principal;
public static class UxPeer {
  [DllImport("iphlpapi.dll")] static extern uint GetExtendedTcpTable(IntPtr t, ref int size, bool order, int af, int cls, uint r);
  [DllImport("kernel32.dll")] static extern IntPtr OpenProcess(uint a, bool i, uint pid);
  [DllImport("advapi32.dll")] static extern bool OpenProcessToken(IntPtr p, uint a, out IntPtr t);
  [DllImport("kernel32.dll")] static extern bool CloseHandle(IntPtr h);
  [StructLayout(LayoutKind.Sequential)] struct Wts { public int Session; public int Pid; public IntPtr Name; public IntPtr Sid; }
  [DllImport("wtsapi32.dll", SetLastError = true)] static extern bool WTSEnumerateProcesses(IntPtr s, int r, int v, out IntPtr p, out int n);
  [DllImport("wtsapi32.dll")] static extern void WTSFreeMemory(IntPtr p);
  static readonly SecurityIdentifier Me = WindowsIdentity.GetCurrent().User;
  static int Pt(int v) { return ((v & 0xff) << 8) | ((v >> 8) & 0xff); }
  static uint Pid(int af, int from, int to) {
    int size = 0; GetExtendedTcpTable(IntPtr.Zero, ref size, false, af, 5, 0);
    for (int k = 0; k < 5; k++) {
      size += 4096; IntPtr b = Marshal.AllocHGlobal(size);
      try {
        uint e = GetExtendedTcpTable(b, ref size, false, af, 5, 0); if (e == 122) continue; if (e != 0) return 0;
        int n = Marshal.ReadInt32(b), row = af == 2 ? 24 : 56, lp = af == 2 ? 8 : 20, rp = af == 2 ? 16 : 44, pi = af == 2 ? 20 : 52;
        for (int i = 0; i < n; i++) { int o = 4 + i * row; if (Pt(Marshal.ReadInt32(b, o + lp)) == from && Pt(Marshal.ReadInt32(b, o + rp)) == to) return (uint)Marshal.ReadInt32(b, o + pi); }
        return 0;
      } finally { Marshal.FreeHGlobal(b); }
    }
    return 0;
  }
  // 관리자 권한으로 켠 내 프로그램은 토큰을 열지 못한다 → 프로세스 목록의 계정으로 본다(다른 계정 것은 계정이 비어 온다)
  public static bool ByList(uint pid) {
    IntPtr p; int n; if (!WTSEnumerateProcesses(IntPtr.Zero, 0, 1, out p, out n)) return false;
    try { int sz = Marshal.SizeOf(typeof(Wts)); for (int i = 0; i < n; i++) { var w = (Wts)Marshal.PtrToStructure(new IntPtr(p.ToInt64() + (long)i * sz), typeof(Wts)); if ((uint)w.Pid == pid) return w.Sid != IntPtr.Zero && Me.Equals(new SecurityIdentifier(w.Sid)); } return false; }
    catch { return false; } finally { WTSFreeMemory(p); }
  }
  public static bool Mine(bool v6, int from, int to) {
    uint pid = Pid(v6 ? 23 : 2, from, to); if (pid == 0) return false;
    IntPtr p = OpenProcess(0x1000, false, pid), t = IntPtr.Zero;
    try { if (p == IntPtr.Zero || !OpenProcessToken(p, 8, out t)) return ByList(pid); using (var w = new WindowsIdentity(t)) return Me.Equals(w.User); }
    catch { return false; } finally { if (t != IntPtr.Zero) CloseHandle(t); if (p != IntPtr.Zero) CloseHandle(p); }
  }
}
