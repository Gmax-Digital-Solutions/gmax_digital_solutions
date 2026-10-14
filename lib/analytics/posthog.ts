import posthog, { type Properties } from "posthog-js";
import Cookies from "js-cookie";
import { COOKIE_CONSENT_COOKIE } from "@/lib/analytics/consent";

const canTrack = () =>
  typeof window !== "undefined" &&
  Cookies.get(COOKIE_CONSENT_COOKIE) === "accepted" &&
  posthog.__loaded &&
  !posthog.has_opted_out_capturing();

export const trackEvent = (event: string, properties?: Properties) => {
  if (canTrack()) {
    posthog.capture(event, properties);
  }
};

export const identifyUser = (id: string, properties?: Properties) => {
  if (canTrack()) {
    posthog.identify(id);

    if (properties && Object.keys(properties).length > 0) {
      if (posthog.people && typeof posthog.people.set === "function") {
        posthog.people.set(properties);
      } else {
        posthog.capture("$identify", properties);
      }
    }
  }
};
