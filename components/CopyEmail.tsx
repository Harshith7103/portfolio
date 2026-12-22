"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Copy failed, please select the address");
    }
    setTimeout(() => setStatus(""), 2500);
  };

  return (
    <button type="button" className="button" onClick={copy}>
      <span aria-live="polite">{status || "Copy email"}</span>
    </button>
  );
}
