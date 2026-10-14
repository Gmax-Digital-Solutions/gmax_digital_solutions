"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import Link from "next/link";
import {
  COOKIE_CONSENT_CHANGE_EVENT,
  COOKIE_CONSENT_COOKIE,
} from "@/lib/analytics/consent";

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const consent = Cookies.get(COOKIE_CONSENT_COOKIE);
      setVisible(consent !== "accepted" && consent !== "rejected");
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const setConsent = (consent: "accepted" | "rejected") => {
    Cookies.set(COOKIE_CONSENT_COOKIE, consent, {
      expires: 365,
      sameSite: "Lax",
      secure: process.env.NODE_ENV === "production",
    });
    window.dispatchEvent(new Event(COOKIE_CONSENT_CHANGE_EVENT));
    setVisible(false);
  };

  const acceptCookies = () => {
    setConsent("accepted");
  };

  const rejectCookies = () => {
    setConsent("rejected");
  };

  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="fixed bottom-3 right-3 z-40 rounded border border-outline-variant bg-white px-3 py-2 text-xs font-medium text-on-surface shadow-sm hover:bg-surface-container-low"
      >
        Cookie settings
      </button>
    );
  }

  return (
    <div className="fixed bottom-8 transform right-1/2 translate-x-1/2 max-w-7xl rounded-xl w-full bg-on-background text-white p-6 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p className="text-sm text-white/70 max-w-xl">
          We use cookies to enhance your experience on our SEO and AI search
          visibility platform. Essential cookies ensure our website functions
          properly, while optional cookies help us analyze traffic, improve
          performance, and personalize content for your business or personal
          use. You can accept all cookies, reject optional ones, or customize
          your preferences. Without a selection, we&apos;ll use our default
          settings. You can update your choices anytime. Learn more in our{" "}
          <Link href="/cookie-policy" className="italics hover:underline">
            Cookie Policy.
          </Link>
        </p>

        <div className="flex gap-3">
          <button
            onClick={rejectCookies}
            className="px-4 py-2 border border-white/20 text-white text-sm rounded-lg hover:bg-white/10 transition"
          >
            Reject
          </button>

          <button
            onClick={acceptCookies}
            className="px-4 py-2 bg-primary text-white text-sm rounded-lg hover:opacity-90 transition"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
