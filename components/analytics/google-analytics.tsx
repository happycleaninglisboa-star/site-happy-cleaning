"use client"

import Script from "next/script"

export function GoogleAnalytics() {
  const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

  if (!GA_MEASUREMENT_ID) {
    return null
  }

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            page_title: document.title,
            page_location: window.location.href,
          });
        `}
      </Script>
    </>
  )
}

// Helper function to track events
export function trackEvent(eventName: string, parameters?: Record<string, any>) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, parameters)
  }
}

// Specific tracking functions for Happy Cleaning
export function trackContactFormSubmit(serviceType?: string) {
  trackEvent("contact_form_submit", {
    event_category: "engagement",
    event_label: serviceType || "general",
  })
}

export function trackWhatsAppClick(source: string) {
  trackEvent("whatsapp_click", {
    event_category: "engagement",
    event_label: source, // 'hero', 'floating_button', etc.
  })
}

export function trackServiceView(serviceName: string) {
  trackEvent("service_view", {
    event_category: "engagement",
    event_label: serviceName,
  })
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    gtag: (...args: any[]) => void
  }
}
