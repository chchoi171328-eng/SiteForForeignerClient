'use client';

import { beginPage } from '../lib/analytics-page';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ADS_CONVERSION_ID } from '../lib/gtag';

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
type TagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export default function GoogleAnalytics({ paths }: { paths: string[] }) {
  const path = usePathname();
  const last = useRef<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!GA_ID || !path || path === last.current) return;
    const w = window as TagWindow;
    w.dataLayer ??= [];
    w.gtag ??= function () { w.dataLayer!.push(arguments); };
    const tag = w.gtag;
    const page = beginPage(path, paths);
    // Keep the shared defaults at section level. Only GA4 overrides them
    // with a catalog path. Never put consult_source_page in shared state.
    const section = new URL(page.page_location);
    section.pathname = '/' + (section.pathname.split('/')[1] || '');
    const defaults = {
      page_location: section.href,
      page_referrer: page.page_referrer ? new URL(page.page_referrer).origin + '/' : '',
      page_title: 'SOL & LUNA Law Firm',
    };
    if (!last.current) {
      // Queue restrictions before loading the library or configuring destinations.
      // No consent grants. Retain basic click attribution and conversion measurement.
      tag('consent', 'default', { ad_personalization: 'denied' });
      tag('set', 'allow_ad_personalization_signals', false);
      tag('set', 'allow_google_signals', false);
      tag('js', new Date());
      tag('set', defaults);
      // Keep page-level Analytics dimensions scoped to GA4. Ads has its own
      // destination and continues to receive only the existing conversion event.
      tag('config', GA_ID, { send_page_view: false, ...page });
      tag('config', ADS_CONVERSION_ID, {
        send_page_view: false, groups: 'consultations', page_title: 'SOL & LUNA Law Firm',
      });
    } else {
      tag('set', defaults);
      tag('config', GA_ID, { update: true, send_page_view: false, ...page });
    }
    // Automatic history tracking is off in the Google tag. Route exactly one
    // sanitized view per navigation to Analytics only.
    tag('event', 'page_view', { ...page, send_to: GA_ID });
    last.current = path;
    setReady(true);
  }, [path, paths]);

  return ready && GA_ID ? (
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" referrerPolicy="strict-origin" />
  ) : null;
}
