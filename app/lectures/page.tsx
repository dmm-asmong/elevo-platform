import type { Metadata } from "next";
import Link from "next/link";
import { courses } from "@/content/courses.config";

export const metadata: Metadata = {
  title: "대표강의·강의 문의 · 애즈몽 ELEVO",
  description:
    "초보자가 중간에 포기하지 않는 AI 수업. 대표강의와 강의 문의 전에 알려주면 좋은 내용을 확인하세요.",
};

const audiences = [
  "공공기관·교육청 담당자",
  "학교 선생님과 학생",
  "기업·기관 실무자",
  "AI를 처음 배우는 성인·시니어",
  "예비강사와 강사",
];

const inquiryItems = [
  "기관명과 담당자 연락처",
  "수업 대상과 예상 인원",
  "희망 날짜와 수업 시간",
  "온라인·오프라인 여부와 장소",
  "수업 뒤 남기고 싶은 결과물",
];

export default function LecturesPage() {
  const activeCourses = courses.filter((course) => course.status === "active");

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-6xl px-5 pb-28 pt-16 sm:px-8 lg:pb-16 lg:pt-14">
        <header className="max-w-3xl">
          <p className="text-sm font-bold text-[#a16207]">애즈몽 · AI 페어 코치</p>
          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight text-[#111] sm:text-5xl">
            초보자가 중간에
            <br />
            포기하지 않는 AI 수업
          </h1>
          <p className="mt-5 text-base leading-8 text-[#555] sm:text-lg">
            듣고 끝나는 수업보다 직접 해 보고 결과물을 남기는 수업을 만듭니다.
            2024년부터 100곳이 넘는 기관·학교에서 380회 이상 AI·메이커 수업을 했어요.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {audiences.map((audience) => (
              <span
                key={audience}
                className="rounded-full border border-black/5 bg-white px-3 py-1.5 text-sm font-medium text-[#555]"
              >
                {audience}
              </span>
            ))}
          </div>
        </header>

        <section className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[#a16207]">대표강의</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#111]">
                대상과 시간에 맞춰 조정합니다
              </h2>
            </div>
            <Link
              href="/library"
              className="inline-flex min-h-11 items-center rounded-xl border border-black/10 bg-white px-4 text-sm font-bold text-[#111]"
            >
              무료 자료 먼저 보기
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {activeCourses.map((course) => (
              <article
                key={course.slug}
                className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="text-2xl">
                    {course.icon}
                  </span>
                  <span className="rounded-full bg-black/5 px-2.5 py-1 text-xs font-bold text-[#555]">
                    {course.sessions}회차 기준
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#111]">
                  {course.title}
                </h3>
                <p className="mt-2 leading-7 text-[#555]">{course.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#fafafa] px-2 py-1 text-xs font-medium text-[#666]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {course.publicDetail && (
                  <Link
                    href={`/courses/${course.slug}`}
                    className="mt-4 inline-block text-sm font-bold text-[#111] underline underline-offset-4"
                  >
                    과정 자세히 보기
                  </Link>
                )}
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-[#777]">
            회차와 실습 결과물은 대상의 수준, 장비, 수업 시간에 따라 달라질 수 있어요.
          </p>
        </section>

        <section className="mt-14 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl bg-[#111] p-6 text-white sm:p-8">
            <p className="text-sm font-bold text-[#fde047]">강의 문의</p>
            <h2 className="mt-2 text-3xl font-black leading-tight">
              아래 내용을 적어 보내주시면
              <br />
              가능한 수업부터 답할게요.
            </h2>
            <ol className="mt-6 space-y-3">
              {inquiryItems.map((item, index) => (
                <li key={item} className="flex gap-3 leading-7 text-white/80">
                  <span className="font-mono font-bold text-[#fde047]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <a
              href="https://litt.ly/asmong"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-[#fde047] px-5 text-sm font-black text-[#111]"
            >
              카카오톡 강의 문의 열기
            </a>
            <p className="mt-3 text-sm leading-6 text-white/60">
              문의 링크는 현재 litt.ly 페이지에서 카카오톡으로 연결됩니다.
            </p>
          </div>

          <div className="rounded-2xl border border-black/5 bg-white p-6 sm:p-8">
            <p className="text-sm font-bold text-[#a16207]">수업에서 지키는 것</p>
            <h2 className="mt-2 text-2xl font-bold leading-snug text-[#111]">
              강사와 거리가 가까워야
              <br />
              질문이 나옵니다
            </h2>
            <ul className="mt-5 space-y-4 leading-7 text-[#555]">
              <li>처음 쓰는 사람도 따라올 수 있게 단계를 나눕니다.</li>
              <li>설명으로 끝내지 않고 직접 만든 결과물을 남깁니다.</li>
              <li>막힌 지점을 수업 안에서 확인하고 진행 속도를 조정합니다.</li>
            </ul>
            <div className="mt-6 border-t border-black/5 pt-5">
              <p className="text-sm leading-6 text-[#777]">
                Google AI 교육자 시리즈 배지 3종 이수 (2026.12)
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
