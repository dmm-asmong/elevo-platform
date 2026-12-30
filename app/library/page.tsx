import type { Metadata } from "next";
import Link from "next/link";
import ResourceExplorer, {
  type LibraryItem,
} from "@/components/library/ResourceExplorer";
import { resources } from "@/content/resources.config";
import { skills } from "@/content/skills.config";
import { courses } from "@/content/courses.config";

export const metadata: Metadata = {
  title: "자료실 · ELEVO",
  description:
    "강사와 선생님이 바로 복사해 쓰는 프롬프트, 수업 자료, 체크리스트와 Skills를 한곳에서 찾습니다.",
};

export default function LibraryPage() {
  const items: LibraryItem[] = [
    ...resources.map((resource) => ({
      slug: resource.slug,
      href: `/library/resources/${resource.slug}`,
      title: resource.title,
      description: resource.description,
      category: resource.category,
      audience: resource.audience,
      tags: resource.tags,
      addedAt: resource.addedAt,
      meta: `읽는 데 약 ${resource.readingMinutes}분 · 프롬프트 ${resource.prompts.length}개`,
      featured: resource.featured,
    })),
    ...courses
      .filter((course) => course.status === "active")
      .map((course) => ({
        slug: course.slug,
        href: course.publicDetail ? `/courses/${course.slug}` : "/lectures",
        title: course.title,
        description: course.description,
        category: "과정",
        audience: ["수업 과정"],
        tags: course.tags,
        addedAt: "2026-01-01",
        meta: `${course.sessions}회차 기준`,
      })),
    ...skills.map((skill) => ({
      slug: skill.slug,
      href: `/library/skills/${skill.slug}`,
      title: skill.title,
      description: skill.description,
      category: "Skills",
      audience: ["AI 도구 사용자"],
      tags: skill.tags,
      addedAt: skill.addedAt,
      meta: skill.author,
    })),
  ];

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 lg:pb-16 lg:pt-14">
        <header className="max-w-3xl">
          <p className="text-sm font-bold text-[#a16207]">ELEVO 자료실</p>
          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight text-[#111] sm:text-5xl">
            필요한 자료,
            <br />
            여기서 바로 찾으세요.
          </h1>
          <p className="mt-4 text-base leading-7 text-[#555] sm:text-lg sm:leading-8">
            댓글을 남기거나 다른 페이지로 옮겨 다니지 않아도 됩니다. 검색하거나
            분류를 누르면 프롬프트, 수업 자료와 과정까지 바로 열 수 있어요.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#library-list"
              className="inline-flex min-h-12 items-center rounded-xl bg-[#111] px-5 text-sm font-bold text-white"
            >
              자료 찾기
            </a>
            <a
              href="/lectures"
              className="inline-flex min-h-12 items-center rounded-xl border border-black/15 bg-white px-5 text-sm font-bold text-[#111]"
            >
              강의 문의·대표강의
            </a>
          </div>
        </header>

        <section id="library-list" className="mt-10 scroll-mt-6">
          <ResourceExplorer items={items} />
        </section>

        <section className="mt-12 rounded-2xl bg-[#111] p-6 text-white sm:p-8">
          <p className="text-sm font-bold text-[#fde047]">강의가 필요하신가요?</p>
          <h2 className="mt-2 text-2xl font-bold leading-snug">
            초보자가 중간에 포기하지 않는 AI 수업을 만듭니다.
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-white/70">
            대표강의와 강의 문의는 아래에서 바로 확인할 수 있어요.
          </p>
          <Link
            href="/lectures"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-[#fde047] px-5 text-sm font-black text-[#111]"
          >
            강의 문의·대표강의 보기
          </Link>
        </section>
      </div>

    </div>
  );
}
