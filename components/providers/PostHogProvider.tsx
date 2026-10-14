"use client";

import posthog from "posthog-js";
import { PostHogProvider as PHProvider, usePostHog } from "posthog-js/react";
import { usePathname, useSearchParams } from "next/navigation";
import Cookies from "js-cookie";
import { useEffect, useState, Suspense } from "react";
import {
  COOKIE_CONSENT_CHANGE_EVENT,
  COOKIE_CONSENT_COOKIE,
} from "@/lib/analytics/consent";

function PostHogPageView({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const posthogInstance = usePostHog();

  useEffect(() => {
    if (enabled && pathname && posthogInstance) {
      let url = window.origin + pathname;
      const search = searchParams.toString();
      if (search) {
        url += "?" + search;
      }
      posthogInstance.capture("$pageview", { $current_url: url });
    }
  }, [enabled, pathname, searchParams, posthogInstance]);

  return null;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    let scheduledUpdate = 0;

    const syncConsent = () => {
      const accepted = Cookies.get(COOKIE_CONSENT_COOKIE) === "accepted";
      const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

      if (accepted && key) {
        if (!posthog.__loaded) {
          posthog.init(key, {
            api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
            ui_host: "https://us.posthog.com",
            capture_pageview: false,
            capture_pageleave: true,
          });
          posthog.opt_in_capturing({ captureEventName: false });
        } else if (posthog.has_opted_out_capturing()) {
          posthog.opt_in_capturing({ captureEventName: false });
        }
        scheduledUpdate = window.requestAnimationFrame(() =>
          setAnalyticsEnabled(true),
        );
        return;
      }

      if (posthog.__loaded && !posthog.has_opted_out_capturing()) {
        posthog.reset(true);
        posthog.opt_out_capturing();
      }
      scheduledUpdate = window.requestAnimationFrame(() =>
        setAnalyticsEnabled(false),
      );
    };

    syncConsent();
    window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, syncConsent);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_CHANGE_EVENT, syncConsent);
      window.cancelAnimationFrame(scheduledUpdate);
    };
  }, []);

  return (
    <PHProvider client={posthog}>
      <Suspense fallback={null}>
        <PostHogPageView enabled={analyticsEnabled} />
      </Suspense>
      {children}
    </PHProvider>
  );
}
