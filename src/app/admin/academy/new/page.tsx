"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Plus, 
  Youtube, 
  Image as ImageIcon, 
  Layout, 
  Save, 
  Loader2,
  Trash2,
  GripVertical
} from "lucide-react";
import Link from "next/link";
import { createCourse, createLesson } from "@/app/actions/academy";

export default function NewCoursePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lessons, setLessons] = useState([{ title: "", video_url: "", duration: "", order: 1 }]);
  const router = useRouter();

  const addLesson = () => {
    setLessons([...lessons, { title: "", video_url: "", duration: "", order: lessons.length + 1 }]);
  };

  const removeLesson = (index: number) => {
    setLessons(lessons.filter((_, i) => i !== index));
  };

  const handleLessonChange = (index: number, field: string, value: string) => {
    const newLessons = [...lessons];
    (newLessons[index] as any)[field] = value;
    setLessons(newLessons);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const courseData = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      thumbnail_url: formData.get("thumbnail_url") as string,
      level: formData.get("level") as string,
      is_published: true, // Auto-publish for MVP
    };

    try {
      const result = await createCourse(courseData);
      if (result.success && result.data) {
        const courseId = result.data.id;
        // Batch create lessons (simple loop for MVP)
        for (const lesson of lessons) {
           await createLesson({ ...lesson, course_id: courseId });
        }
        router.push("/admin/academy");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex items-center gap-4">
        <Link 
          href="/admin/academy" 
          className="p-2 border border-border rounded-xl hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <div>
          <h2 className="text-3xl font-bold font-outfit">Establish New Course</h2>
          <p className="text-muted-foreground text-sm uppercase tracking-widest font-medium">Curriculum Designer</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <div className="glass-panel p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm mb-4">
             <Layout className="w-4 h-4" />
             Core Information
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground ml-1">Course Title</label>
                <input 
                  name="title" 
                  required 
                  placeholder="e.g. YouTube Shorts Mastery"
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                />
             </div>
             <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground ml-1">Difficulty Level</label>
                <select 
                   name="level"
                   className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none"
                >
                   <option value="Beginner">Beginner</option>
                   <option value="Intermediate">Intermediate</option>
                   <option value="Advanced">Advanced</option>
                </select>
             </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground ml-1">Thumbnail URL</label>
            <div className="relative">
               <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
               <input 
                 name="thumbnail_url" 
                 placeholder="https://images.unsplash.com/..."
                 className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
               />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground ml-1">Course Overview & Value Proposition</label>
            <textarea 
              name="description" 
              rows={4}
              placeholder="What will students achieve after completing this curriculum?"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
            />
          </div>
        </div>

        {/* Lesson Editor */}
        <div className="glass-panel p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
               <Youtube className="w-4 h-4" />
               Syllabus Builder
            </div>
            <button 
              type="button"
              onClick={addLesson}
              className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-xs font-bold hover:bg-primary hover:text-white transition-all flex items-center gap-2"
            >
               <Plus className="w-3.5 h-3.5" />
               Add Lesson
            </button>
          </div>

          <div className="space-y-4">
             {lessons.map((lesson, index) => (
                <div key={index} className="p-6 rounded-2xl bg-muted/30 border border-border relative group">
                   <div className="flex gap-6">
                      <div className="pt-3">
                         <GripVertical className="w-5 h-5 text-muted-foreground/30" />
                      </div>
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div className="space-y-1">
                            <label className="text-[10px] font-bold text-muted-foreground uppercase ml-1">Lesson Title</label>
                            <input 
                              value={lesson.title}
                              onChange={(e) => handleLessonChange(index, "title", e.target.value)}
                              placeholder={`Lesson ${index + 1}`}
                              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-primary outline-none"
                            />
                         </div>
                         <div className="space-y-1">
                            <label className="text-[10px] font-bold text-muted-foreground uppercase ml-1">YouTube ID</label>
                            <input 
                              value={lesson.video_url}
                              onChange={(e) => handleLessonChange(index, "video_url", e.target.value)}
                              placeholder="dQw4w9WgXcQ"
                              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:border-primary outline-none"
                            />
                         </div>
                      </div>
                      <div className="pt-4">
                        <button 
                          type="button"
                          onClick={() => removeLesson(index)}
                          className="p-2 text-muted-foreground/40 hover:text-red-500 transition-colors"
                        >
                           <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                   </div>
                </div>
             ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary text-white font-bold py-5 rounded-3xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : (
            <>
              <Save className="w-6 h-6" />
              Finalize & Deploy Course
            </>
          )}
        </button>
      </form>
    </div>
  );
}
