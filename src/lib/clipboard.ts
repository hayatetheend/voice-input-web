export async function copyToClipboard(text: string): Promise<boolean> {
  // Tauri環境ならプラグインを使用
  if ('__TAURI_INTERNALS__' in window) {
    try {
      const { writeText } = await import('@tauri-apps/plugin-clipboard-manager')
      await writeText(text)
      return true
    } catch {
      // フォールバック
    }
  }

  // ウェブ環境
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
