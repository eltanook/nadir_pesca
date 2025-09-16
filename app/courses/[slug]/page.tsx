import { AppWrapper } from "@/app/AppWrapper";
import { Footer } from "@/components/Footer";
import { mockCourses } from "@/lib/mockData";
import CourseDetailClient from "./CourseDetailClient";
import { notFound } from "next/navigation";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = mockCourses.find((c) => c.slug === slug);
  if (!course) {
    notFound();
  }
  return (
    <AppWrapper activeSection="courses">
      <CourseDetailClient course={course} />
      <Footer />
    </AppWrapper>
  );
}
