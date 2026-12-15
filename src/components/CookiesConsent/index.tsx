import React from "react";
import { pushDataLayer } from "@site/src/helpers/gtm";
import { useCookie } from "react-use";
import styles from "./CookiesConsent.module.css";

export const CookiesConsent = () => {
  const [cookiesConsentCookie, updateCookiesConsentCookie] = useCookie(
    "cookies_consent_config"
  );
  const [showCookiesConsent, setShowCookiesConsent] = React.useState(
    !cookiesConsentCookie
  );

  const cookieConsent = (accepted: boolean) => {
    pushDataLayer({ event: "cookie_consent", cookie_accepted: accepted });
    updateCookiesConsentCookie(JSON.stringify({ accepted }));
    setShowCookiesConsent(false);
  };

  if (cookiesConsentCookie && !showCookiesConsent) {
    return (
      <div className={styles.wrapper}>
        <button
          type="button"
          className={styles.pill}
          onClick={() => setShowCookiesConsent(true)}
        >
          Cookie settings
        </button>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card} role="dialog" aria-label="Cookie consent">
        <h2 className={styles.title}>Cookies</h2>
        {cookiesConsentCookie && (
          <p className={styles.text}>
            Your previous choice was{" "}
            <strong>
              {JSON.parse(cookiesConsentCookie)?.accepted ? "Accepted" : "Denied"}
            </strong>
            .
          </p>
        )}
        <p className={styles.text}>
          This site uses cookies for analytics and a few tools that help keep it
          running. You can accept or decline them here.
        </p>
        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.button} ${styles.ghost}`}
            onClick={() => cookieConsent(false)}
          >
            Decline
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.primary}`}
            onClick={() => cookieConsent(true)}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};
