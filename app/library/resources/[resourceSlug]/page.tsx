import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyPrompt from "@/components/library/CopyPrompt";
import { resources } from "@/content/resources.config";

interface Props {
  params: Promise<{ resourceSlug: string }>;
}

export function generateStaticParams() {
  return resources.map((resource) => ({ resourceSlug: resource.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { resourceSlug } = await params;
  const resource = resources.find((item) => item.slug === resourceSlug);
  if (!resource) return {};
  return {
    title: `${resource.title} · ELEVO 자료실`,
    description: resource.description,
  };
}

export default async function ResourceDetailPage({ params }: Props) {
  const { resourceSlug } = await params;
  const resource = resources.find((item) => item.slug === resourceSlug);
  if (!resource) notFound();

  return (
    <div className="min-h-screen">
      <article className="mx-auto max-w-4xl px-5 pb-16 pt-16 sm:px-8 lg:pb-16 lg:pt-14">
        <nav aria-label="현재 위치" className="text-sm text-[#777]">
          <Link href="/library" className="font-bold text-[#111] underline-offset-4 hover:underline">
            자료실
          </Link>
          <span aria-hidden="true"> / </span>
          <span>{resource.category}</span>
        </nav>

        <header className="mt-8">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#fef9c3] px-3 py-1 text-xs font-bold text-[#854d0e]">
              {resource.category}
            </span>
            {resource.audience.map((name) => (
              <span
                key={name}
                className="rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-[#555]"
              >
                {name}
              </span>
            ))}
          </div>
          <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-[#111] sm:text-5xl">
            {resource.title}
          </h1>
          <p className="mt-4 text-lg leading-8 text-[#555]">{resource.description}</p>
          <p className="mt-4 text-sm text-[#6b7280]">
            {resource.addedAt} · 읽는 데 약 {resource.readingMinutes}분
          </p>
        </header>

        <div className="mt-8 space-y-4 text-base leading-8 text-[#444]">
          {resource.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <nav
          aria-label="이 자료 목차"
          className="mt-10 rounded-2xl border border-black/5 bg-white p-5"
        >
          <h2 className="font-bold text-[#111]">바로 가기</h2>
          <ol className="mt-3 space-y-2">
            {resource.prompts.map((prompt, index) => (
              <li key={prompt.id}>
                <a
                  href={`#${prompt.id}`}
                  className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-[15px] text-[#444] hover:bg-black/5 hover:text-[#111]"
                >
                  <span className="font-mono text-sm font-bold text-[#a16207]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <strong className="text-[#111]">{prompt.when}</strong> · {prompt.title}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 space-y-14">
          {resource.prompts.map((prompt, index) => (
            <section key={prompt.id} id={prompt.id} className="scroll-mt-6">
              <p className="text-sm font-bold text-[#a16207]">
                {String(index + 1).padStart(2, "0")} · {prompt.when}
              </p>
              <h2 className="mt-2 text-2xl font-bold leading-snug tracking-tight text-[#111] sm:text-3xl">
                {prompt.title}
              </h2>
              <p className="mt-3 leading-7 text-[#555]">{prompt.summary}</p>
              <div className="mt-5">
                <CopyPrompt title="복사해서 쓰기" prompt={prompt.prompt} />
              </div>
              <div className="mt-5 rounded-2xl border border-black/5 bg-white p-5">
                <h3 className="font-bold text-[#111]">결과를 쓰기 전에 확인하세요</h3>
                <ul className="mt-3 space-y-2 text-[15px] leading-7 text-[#555]">
                  {prompt.checks.map((check) => (
                    <li key={check} className="flex gap-2">
                      <span aria-hidden="true" className="font-bold text-[#a16207]">
                        ✓
                      </span>
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-16 rounded-2xl bg-[#111] p-6 text-white sm:p-8">
          <h2 className="text-2xl font-bold leading-snug">
            다른 자료도 한곳에서 찾을 수 있어요.
          </h2>
          <p className="mt-3 leading-7 text-white/70">
            자료실로 돌아가 검색하거나, 대표강의와 강의 문의를 확인해 보세요.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/library"
              className="inline-flex min-h-12 items-center rounded-xl bg-[#fde047] px-5 text-sm font-black text-[#111]"
            >
              자료실로 돌아가기
            </Link>
            <a
              href="/lectures"
              className="inline-flex min-h-12 items-center rounded-xl border border-white/25 px-5 text-sm font-bold text-white"
            >
              강의 문의·대표강의
            </a>
          </div>
        </section>
      </article>

    </div>
  );
}
