"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export interface LibraryItem {
  slug: string;
  href: string;
  title: string;
  description: string;
  category: string;
  audience: string[];
  tags: string[];
  addedAt: string;
  meta: string;
  featured?: boolean;
}

const CATEGORIES = ["전체", "프롬프트", "수업 자료", "체크리스트", "과정", "Skills"];

export default function ResourceExplorer({ items }: { items: LibraryItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("전체");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((item) => category === "전체" || item.category === category)
      .filter((item) => {
        if (!q) return true;
        const haystack = [
          item.title,
          item.description,
          item.category,
          ...item.audience,
          ...item.tags,
        ]
          .join(" ")
          .toLowerCase();
        return q.split(/\s+/).every((word) => haystack.includes(word));
      })
      .sort((a, b) => {
        if (!q && category === "전체") {
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
        }
        return b.addedAt.localeCompare(a.addedAt);
      });
  }, [items, query, category]);

  return (
    <div>
      <div className="sticky top-3 z-20 rounded-2xl border border-black/10 bg-white/95 p-3 shadow-sm backdrop-blur sm:p-4">
        <label htmlFor="library-search" className="sr-only">
          자료 검색
        </label>
        <input
          id="library-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="무엇을 찾고 계세요? 예: 모집공고, 뉴스, Muse"
          className="min-h-12 w-full rounded-xl border border-black/10 bg-[#fafafa] px-4 text-base text-[#111] outline-none placeholder:text-[#777] focus:border-[#ca8a04] focus:bg-white"
          type="search"
          autoComplete="off"
        />
        <div
          className="mt-3 flex gap-2 overflow-x-auto pb-1"
          aria-label="자료 분류"
        >
          {CATEGORIES.map((name) => {
            const active = category === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setCategory(name)}
                aria-pressed={active}
                className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-bold transition ${
                  active
                    ? "border-[#111] bg-[#111] text-white"
                    : "border-black/10 bg-white text-[#555] hover:border-black/30 hover:text-[#111]"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-5 text-sm text-[#666]" aria-live="polite">
        {visible.length}개의 자료가 보여요.
        {query.trim() && (
          <>
            {" "}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("전체");
              }}
              className="font-bold text-[#111] underline underline-offset-4"
            >
              검색 지우기
            </button>
          </>
        )}
      </p>

      {visible.length > 0 ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {visible.map((item) => (
            <Link
              key={`${item.category}-${item.slug}`}
              href={item.href}
              className={`group flex min-h-52 flex-col rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6 ${
                item.featured
                  ? "border-[#eab308]/60 ring-1 ring-[#eab308]/30 md:col-span-2"
                  : "border-black/5 hover:border-black/15"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#fef9c3] px-2.5 py-1 text-xs font-bold text-[#854d0e]">
                  {item.category}
                </span>
                {item.featured && (
                  <span className="rounded-full bg-[#111] px-2.5 py-1 text-xs font-bold text-white">
                    먼저 보기
                  </span>
                )}
                <span className="ml-auto text-xs text-[#6b7280]">{item.addedAt}</span>
              </div>
              <h2 className="mt-4 text-xl font-bold leading-snug tracking-tight text-[#111] group-hover:underline group-hover:underline-offset-4">
                {item.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-[15px] leading-7 text-[#555]">
                {item.description}
              </p>
              <div className="mt-auto pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {item.audience.map((name) => (
                    <span
                      key={name}
                      className="rounded-md bg-black/5 px-2 py-1 text-xs font-medium text-[#555]"
                    >
                      {name}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-4 text-sm">
                  <span className="text-[#777]">{item.meta}</span>
                  <span className="font-bold text-[#111]">바로 열기 →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-black/15 bg-white px-5 py-12 text-center">
          <p className="font-bold text-[#111]">찾는 자료가 아직 없어요.</p>
          <p className="mt-2 text-sm leading-6 text-[#666]">
            검색어를 짧게 줄이거나 전체 분류에서 다시 찾아보세요.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("전체");
            }}
            className="mt-5 min-h-11 rounded-xl bg-[#111] px-4 text-sm font-bold text-white"
          >
            전체 자료 보기
          </button>
        </div>
      )}
    </div>
  );
}
