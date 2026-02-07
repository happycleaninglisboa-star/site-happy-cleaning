"use client"

import Script from "next/script"

export function MetaPixel() {
  const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID

  if (!PIXEL_ID) {
    return null
  }

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  )
}

// Helper function to track Meta Pixel events
export function trackPixelEvent(eventName: string, parameters?: Record<string, any>) {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", eventName, parameters)
  }
}

// Specific tracking functions for Happy Cleaning
export function trackPixelLead(serviceType?: string) {
  trackPixelEvent("Lead", {
    content_name: serviceType || "Contact Form",
    content_category: "Service Inquiry",
  })
}

export function trackPixelContact() {
  trackPixelEvent("Contact", {
    content_name: "Happy Cleaning Contact",
  })
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    fbq: (...args: any[]) => void
  }
}
