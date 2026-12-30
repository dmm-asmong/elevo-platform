import { NextResponse, type NextRequest } from "next/server";
import { courses } from "@/content/courses.config";

// 강의 자료(/courses/*)는 애즈몽만 본다.
// Vercel 환경변수 LECTURE_ACCESS_PASSWORD를 설정하면 브라우저 비밀번호 창으로 들어갈 수 있고,
// 설정하지 않으면 페이지를 아예 열지 않는다.
export function middleware(request: NextRequest) {
  // 애즈몽이 허용한 과정(publicDetail: true)만 일반인에게 공개한다.
  const slug = request.nextUrl.pathname.split("/")[2];
  if (courses.some((course) => course.slug === slug && course.publicDetail)) {
    return NextResponse.next();
  }

  const password = process.env.LECTURE_ACCESS_PASSWORD;
  if (!password) {
    return new NextResponse("Not found", { status: 404 });
  }

  const auth = request.headers.get("authorization");
  if (auth?.startsWith("Basic ")) {
    const decoded = atob(auth.slice(6));
    const separator = decoded.indexOf(":");
    const given = separator >= 0 ? decoded.slice(separator + 1) : "";
    if (given === password) {
      return NextResponse.next();
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="ELEVO lectures", charset="UTF-8"' },
  });
}

export const config = {
  matcher: ["/courses/:path*"],
};
