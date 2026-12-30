"use client";

import { useState } from "react";

export default function CopyPrompt({
  title,
  prompt,
}: {
  title: string;
  prompt: string;
}) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setFailed(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-black/5 bg-[#fffbeb] px-4 py-3 sm:px-5">
        <span className="text-sm font-bold text-[#111]">{title}</span>
        <button
          type="button"
          onClick={copy}
          className="ml-auto min-h-11 rounded-xl bg-[#111] px-4 py-2 text-sm font-bold text-white transition hover:bg-black active:scale-[0.98]"
          aria-live="polite"
        >
          {copied ? "복사됐어요" : "프롬프트 복사"}
        </button>
      </div>
      {failed && (
        <p className="border-b border-red-100 bg-red-50 px-4 py-2 text-sm text-red-700 sm:px-5">
          복사가 막혔어요. 아래 글을 길게 눌러 직접 복사해 주세요.
        </p>
      )}
      <pre className="max-h-[520px] overflow-auto whitespace-pre-wrap break-words px-4 py-4 font-sans text-[15px] leading-7 text-[#333] sm:px-5">
        {prompt}
      </pre>
    </div>
  );
}
