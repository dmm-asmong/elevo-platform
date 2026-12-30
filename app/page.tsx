import Link from "next/link";
import { courses } from "@/content/courses.config";
import { resources } from "@/content/resources.config";
import CourseCard from "@/components/home/CourseCard";

export default function HomePage() {
  const activeCourses = courses.filter((c) => c.status === "active");
  const comingCourses = courses.filter((c) => c.status === "coming-soon");

  return (
    <div className="min-h-screen">

      {/* ── HERO ── */}
      <section className="relative px-5 pb-10 pt-16 sm:px-8 lg:pt-14">
        <div className="mx-auto w-full max-w-screen-xl">
          <p className="inline-flex rounded-full border border-black/5 bg-white/80 px-3 py-1.5 text-xs font-bold text-[#555] shadow-sm">
            애즈몽 · AI 페어 코치
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.15] tracking-tight text-[#111] sm:text-5xl lg:text-6xl">
            초보자가 중간에
            <br />
            포기하지 않는 <span className="text-[#ca8a04]">AI 수업</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#555] sm:text-lg">
            듣고 끝나는 수업보다 직접 해 보고 결과물을 남기는 수업을 만듭니다.
            2024년부터 100곳이 넘는 기관·학교에서 380회 이상 AI·메이커 수업을 했어요.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/library"
              className="inline-flex min-h-12 items-center rounded-xl bg-[#111] px-6 text-sm font-bold text-white shadow-md transition active:scale-95"
            >
              자료실 바로가기
            </Link>
            <Link
              href="/lectures"
              className="inline-flex min-h-12 items-center rounded-xl bg-yellow px-6 text-sm font-bold text-[#111] shadow-md transition hover:bg-[#FACC15] active:scale-95"
            >
              강의 문의·대표강의
            </Link>
            <a
              href="#courses"
              className="inline-flex min-h-12 items-center rounded-xl border border-black/10 bg-white/70 px-6 text-sm font-bold text-[#444] transition active:scale-95"
            >
              과정 보기
            </a>
          </div>
          <dl className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
            <div className="rounded-2xl border border-black/5 bg-white p-4">
              <dt className="text-xs font-bold text-[#777]">출강 기관·학교</dt>
              <dd className="mt-1 text-xl font-black text-[#111]">100곳+</dd>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white p-4">
              <dt className="text-xs font-bold text-[#777]">완료한 수업</dt>
              <dd className="mt-1 text-xl font-black text-[#111]">380회+</dd>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white p-4">
              <dt className="text-xs font-bold text-[#777]">수업 방식</dt>
              <dd className="mt-1 text-base font-black leading-7 text-[#111]">직접 만들고 남기기</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ── 빠른 자료 찾기 ── */}
      <section className="px-5 sm:px-8">
        <div className="mx-auto grid max-w-screen-xl gap-4 md:grid-cols-3">
          <Link
            href="/library"
            className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-sm font-bold text-[#a16207]">자료실</p>
            <h2 className="mt-2 text-xl font-bold text-[#111]">검색해서 바로 찾기</h2>
            <p className="mt-2 text-sm leading-6 text-[#666]">
              프롬프트, 수업 자료, 체크리스트와 Skills를 한곳에서 찾습니다.
            </p>
            <span className="mt-4 inline-block text-sm font-bold text-[#111]">자료실 열기 →</span>
          </Link>
          {resources[0] && (
            <Link
              href={`/library/resources/${resources[0].slug}`}
              className="rounded-2xl border border-[#eab308]/50 bg-[#fffbeb] p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-sm font-bold text-[#a16207]">새 자료</p>
              <h2 className="mt-2 text-xl font-bold leading-snug text-[#111]">
                {resources[0].title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#666]">
                {resources[0].description}
              </p>
              <span className="mt-4 inline-block text-sm font-bold text-[#111]">바로 복사하기 →</span>
            </Link>
          )}
          <Link
            href="/lectures"
            className="rounded-2xl bg-[#111] p-6 text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-sm font-bold text-[#fde047]">강의 문의</p>
            <h2 className="mt-2 text-xl font-bold leading-snug">
              초보자가 포기하지 않는 AI 수업
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/70">
              대표강의와 문의 방법을 바로 확인할 수 있어요.
            </p>
            <span className="mt-4 inline-block text-sm font-bold">문의·대표강의 보기 →</span>
          </Link>
        </div>
      </section>

      {/* ── 커리큘럼 ── */}
      <section id="courses" className="relative px-8 py-20 max-w-screen-xl mx-auto">
        
        {/* 운영 중 */}
        {activeCourses.length > 0 && (
          <div className="mb-24">
            <div className="flex items-center gap-6 mb-12 animate-slide-up">
              <div className="flex flex-col">
                <span className="text-xs font-mono font-bold text-[#EAB308] tracking-[0.2em] mb-1">01</span>
                <h2 className="text-2xl font-bold tracking-tight text-[#111] uppercase italic" style={{ fontFamily: "var(--font-display)" }}>
                  Active Courses
                </h2>
              </div>
              <div className="flex-grow h-[1px] bg-gradient-to-r from-[#ddd] to-transparent" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {activeCourses.map((course, i) => (
                <div
                  key={course.slug}
                  className="animate-slide-up"
                  style={{ animationDelay: `${i * 0.15}s`, opacity: 0 }}
                >
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          </div>
        )}

        {comingCourses.length > 0 && (
          <p className="mt-4 text-sm leading-6 text-[#777]">
            준비 중인 과정: {comingCourses.map((course) => course.title).join(" · ")}
          </p>
        )}

      </section>
    </div>
  );
}
