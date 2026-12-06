// Resolve which HDC target to drive.
//
// HDC_TARGET (set in .env or the shell) may be:
//   - a real device reached over Wi-Fi debugging, e.g. 192.168.1.143:36861
//     (connect first with: hdc tconn 192.168.1.143:36861)
//   - a USB device id or an emulator id, exactly as printed by `hdc list targets`
//
// When HDC_TARGET is unset/empty, Midscene automatically picks the first
// connected device — the original behavior of this project.
export function resolveHdcTarget(): string | undefined {
  const target = process.env.HDC_TARGET?.trim();
  return target ? target : undefined;
}
