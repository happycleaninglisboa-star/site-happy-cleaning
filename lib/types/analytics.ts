// Global analytics types for TypeScript
declare global {
  interface Window {
    gtag?: (
      command: "config" | "event" | "js" | "set",
      targetId: string | Date,
      config?: {
        event_category?: string
        event_label?: string
        value?: number
        [key: string]: any
      },
    ) => void
    fbq?: (command: "track" | "init", eventName: string, parameters?: Record<string, any>) => void
  }
}

export {}
