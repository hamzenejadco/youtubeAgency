"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function getCourses() {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("courses")
    .select("*, lessons(*)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching courses:", error);
    return [];
  }
  return data;
}

export async function getCourseWithLessons(id: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("courses")
    .select("*, lessons(*)")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching course detail:", error);
    return null;
  }
  
  // Sort lessons by order
  if (data?.lessons) {
    data.lessons.sort((a: any, b: any) => a.order - b.order);
  }
  
  return data;
}

export async function createCourse(courseData: any) {
  if (!supabase) return { success: false, error: "Database not configured" };

  const { data, error } = await supabase
    .from("courses")
    .insert([courseData])
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  
  revalidatePath("/admin/academy");
  revalidatePath("/academy");
  return { success: true, data };
}

export async function createLesson(lessonData: any) {
  if (!supabase) return { success: false, error: "Database not configured" };

  const { data, error } = await supabase
    .from("lessons")
    .insert([lessonData])
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  
  revalidatePath(`/academy/${lessonData.course_id}`);
  return { success: true, data };
}

export async function toggleLessonComplete(lessonId: string, courseId: string, userId: string = "demo-user") {
  if (!supabase) return { success: false, error: "Database not configured" };

  // Check if already completed
  const { data: existing } = await supabase
    .from("lesson_completions")
    .select("*")
    .eq("lesson_id", lessonId)
    .eq("user_id", userId)
    .single();

  if (existing) {
    await supabase.from("lesson_completions").delete().eq("id", existing.id);
  } else {
    await supabase.from("lesson_completions").insert([{ lesson_id: lessonId, user_id: userId, course_id: courseId }]);
  }

  revalidatePath(`/academy/${courseId}`);
  return { success: true };
}

export async function getCourseProgress(courseId: string, userId: string = "demo-user") {
  if (!supabase) return { percent: 0, completedIds: [] };

  const [lessonsRes, completionsRes] = await Promise.all([
    supabase.from("lessons").select("id").eq("course_id", courseId),
    supabase.from("lesson_completions").select("lesson_id").eq("course_id", courseId).eq("user_id", userId)
  ]);

  const total = lessonsRes.data?.length || 0;
  const completed = completionsRes.data?.length || 0;
  
  return {
    percent: total > 0 ? Math.round((completed / total) * 100) : 0,
    completedIds: completionsRes.data?.map((c: any) => c.lesson_id) || []
  };
}
