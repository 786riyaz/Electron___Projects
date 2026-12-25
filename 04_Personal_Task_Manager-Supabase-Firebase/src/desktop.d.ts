interface Window {
  desktop: {
    alert(message: string): void
    theme(theme: string): void
    notify(title: string, body: string): Promise<void>
    takeAuthLink(): Promise<string | null>
    onAuthLink(fn: () => void): () => void
  }
}
declare module '*.png' { const src: string; export default src }
