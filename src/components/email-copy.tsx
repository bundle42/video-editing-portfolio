"use client";

import { useState } from "react";

export function EmailCopy({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("복사했어요");
    } catch {
      setMessage("직접 복사해 주세요");
    }
    window.setTimeout(() => setMessage(""), 2000);
  }

  return <span className="copy-wrap"><button className="copy-button" onClick={copyEmail}>이메일 복사 ↗</button><span className="sr-only" aria-live="polite">{message}</span></span>;
}
