import Link from "next/link";
import { courses } from "@/content/courses.config";
import { resources } from "@/content/resources.config";
import CourseCard from "@/components/home/CourseCard";

const principles = [
  {
    title: "막히는 지점부터 나눕니다",
    body: "처음 쓰는 사람도 따라올 수 있게 단계를 나누고, 타자가 서툰 분은 천천히 기다립니다.",
  },
  {
    title: "직접 만든 결과물을 남깁니다",
    body: "설명으로 끝내지 않습니다. 수업이 끝나면 각자 만든 결과물이 손에 남아요.",
  },
  {
    title: "질문하기 쉬운 거리를 만듭니다",
    body: "강의실을 돌며 한 분 한 분 말을 겁니다. 강사와 거리가 가까워야 질문이 나옵니다.",
  },
];

export default function HomePage() {
  const activeCourses = courses.filter((c) => c.status === "active");
  const comingCourses = courses.filter((c) => c.status === "coming-soon");

  return (
    <div className="min-h-screen">
      {/* ── HERO ── */}
      <section className="relative px-5 pb-12 pt-14 sm:px-8 lg:pt-16">
        <div className="mx-auto w-full max-w-screen-xl">
          <p className="inline-flex rounded-full border border-black/5 bg-white/80 px-3 py-1.5 text-xs font-bold text-[#555] shadow-sm">
            애즈몽 · AI 페어 코치
          </p>
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-black leading-[1.15] tracking-tight text-[#111] sm:text-5xl lg:text-6xl">
            초보자가 중간에 포기하지 않는 AI 수업
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-8 text-[#555] sm:text-lg">
            듣고 끝나는 수업보다 직접 해 보고 결과물을 남기는 수업을 만듭니다.
            2024년부터 100곳이 넘는 기관·학교에서 380회 이상 AI·메이커 수업을 했어요.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/lectures"
              className="inline-flex min-h-12 items-center rounded-xl bg-[#111] px-6 text-sm font-bold text-white shadow-md transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111] focus-visible:ring-offset-2 active:scale-95"
            >
              강의 문의·대표강의 보기
            </Link>
            <a
              href="#courses"
              className="inline-flex min-h-12 items-center rounded-xl bg-yellow px-6 text-sm font-bold text-[#111] shadow-md transition hover:bg-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ca8a04] focus-visible:ring-offset-2 active:scale-95"
            >
              대표강의 과정 보기
            </a>
            <Link
              href="/library"
              className="inline-flex min-h-12 items-center rounded-xl px-3 text-sm font-bold text-[#555] underline decoration-black/20 underline-offset-4 transition hover:text-[#111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111] focus-visible:ring-offset-2"
            >
              무료 자료실
            </Link>
          </div>
          <dl className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
            <div className="rounded-2xl border border-black/5 bg-white p-4">
              <dt className="text-xs font-bold text-[#777]">출강 기관·학교</dt>
              <dd className="mt-1 text-xl font-black tabular-nums text-[#111]">100곳+</dd>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white p-4">
              <dt className="text-xs font-bold text-[#777]">완료한 수업</dt>
              <dd className="mt-1 text-xl font-black tabular-nums text-[#111]">380회+</dd>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white p-4">
              <dt className="text-xs font-bold text-[#777]">수업 방식</dt>
              <dd className="mt-1 text-base font-black leading-7 text-[#111]">직접 만들고 남기기</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ── 대표강의 ── */}
      <section id="courses" className="relative mx-auto max-w-screen-xl scroll-mt-6 px-5 py-10 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-[#111]">대표강의</h2>
            <p className="mt-2 text-sm leading-6 text-[#666]">
              대상과 시간에 맞춰 회차와 실습 결과물을 조정합니다.
            </p>
          </div>
          <Link
            href="/lectures"
            className="inline-flex min-h-11 items-center rounded-xl border border-black/10 bg-white px-4 text-sm font-bold text-[#111] transition hover:border-black/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111] focus-visible:ring-offset-2"
          >
            강의 문의 방법 보기
          </Link>
        </div>

        {activeCourses.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {activeCourses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        )}

        {comingCourses.length > 0 && (
          <p className="mt-6 text-sm leading-6 text-[#777]">
            준비 중인 과정: {comingCourses.map((course) => course.title).join(" · ")}
          </p>
        )}
      </section>

      {/* ── 수업 방식 ── */}
      <section className="px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-screen-xl">
          <h2 className="text-3xl font-black tracking-tight text-[#111]">수업에서 지키는 것</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {principles.map((item) => (
              <div key={item.title} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold leading-snug text-[#111]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#666]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 자료실 안내 ── */}
      <section className="px-5 pb-16 pt-4 sm:px-8">
        <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
          <div className="min-w-0">
            <h2 className="text-xl font-bold text-[#111]">무료 자료실</h2>
            <p className="mt-1 text-sm leading-6 text-[#666]">
              바로 복사해 쓰는 프롬프트와 수업 자료를 모아 뒀어요.
              {resources[0] ? ` 최신 자료는 “${resources[0].title}”입니다.` : ""}
            </p>
          </div>
          <Link
            href="/library"
            className="inline-flex min-h-11 shrink-0 items-center rounded-xl border border-black/10 bg-[#fafafa] px-4 text-sm font-bold text-[#111] transition hover:border-black/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111] focus-visible:ring-offset-2"
          >
            자료실 열기
          </Link>
        </div>
      </section>
    </div>
  );
}
