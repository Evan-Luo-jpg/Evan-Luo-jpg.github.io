"use client";

import { useState } from "react";
import { profile } from "@/data/site";

/**
 * Shows the email as "evan_luo [at] brown.edu" so scrapers can't harvest it.
 * The real address is only assembled in the browser when someone clicks "copy".
 */
export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText([profile.emailUser, profile.emailDomain].join("@"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the address is still visible on screen */
    }
  };

  return (
    <>
      {profile.emailUser} [at] {profile.emailDomain}
      <button type="button" className="btn" onClick={copy} aria-label="Copy email address">
        {copied ? "copied!" : "copy"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </>
  );
}
