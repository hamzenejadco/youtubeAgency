import { getCourseWithLessons, getCourseProgress } from "@/app/actions/academy";
import { notFound } from "next/navigation";
import { CoursePlayerClient } from "./CoursePlayerClient";

export default async function CoursePlayerPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = await getCourseWithLessons(courseId);
  const userId = "demo-user"; // Replace with actual auth later

  // For Demo if not found in DB
  const demoCourse = {
    id: "demo-1",
    title: "YouTube Zero to Hero",
    lessons: [
      { id: "l1", title: "The creator mindset", video_id: "dQw4w9WgXcQ", duration: "10:20", order: 1 },
      { id: "l2", title: "Finding your niche", video_id: "dQw4w9WgXcQ", duration: "15:45", order: 2 },
      { id: "l3", title: "Optimizing for CTR", video_id: "dQw4w9WgXcQ", duration: "12:30", order: 3 },
    ]
  };

  const activeCourse = course || demoCourse;
  const progress = await getCourseProgress(activeCourse.id, userId);

  return (
    <CoursePlayerClient 
      course={activeCourse} 
      initialProgress={progress} 
    />
  );
}
