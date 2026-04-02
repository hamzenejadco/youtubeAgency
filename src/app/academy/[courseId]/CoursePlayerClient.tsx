"use client";

import { useState } from "react";
import { 
  Play, 
  ChevronLeft, 
  Menu, 
  Layout, 
  Clock, 
  FileText,
  Lock,
  CheckCircle2,
  CheckCircle
} from "lucide-react";
import Link from "next/link";
import { VideoPlayer } from "@/components/academy/VideoPlayer";
import { toggleLessonComplete } from "@/app/actions/academy";
import { motion, AnimatePresence } from "framer-motion";

interface CoursePlayerClientProps {
  course: any;
  initialProgress: {
    percent: number;
    completedIds: string[];
  };
}

export function CoursePlayerClient({ course, initialProgress }: CoursePlayerClientProps) {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState<string[]>(initialProgress.completedIds);
  const [isToggling, setIsToggling] = useState(false);

  const activeLesson = course.lessons[activeLessonIndex];
  const isCompleted = completedIds.includes(activeLesson.id);

  const handleToggleComplete = async () => {
    setIsToggling(true);
    const res = await toggleLessonComplete(activeLesson.id, course.id);
    if (res.success) {
      if (isCompleted) {
        setCompletedIds(prev => prev.filter(id => id !== activeLesson.id));
      } else {
        setCompletedIds(prev => [...prev, activeLesson.id]);
        // Auto-advance to next lesson if available
        if (activeLessonIndex < course.lessons.length - 1) {
           setTimeout(() => setActiveLessonIndex(prev => prev + 1), 1000);
        }
      }
    }
    setIsToggling(false);
  };

  const currentPercent = Math.round((completedIds.length / course.lessons.length) * 100);

  return (
    <div className="min-h-screen bg-background pt-20 flex flex-col lg:flex-row">
      {/* Main Player Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-border bg-card/50 backdrop-blur-md">
           <Link href="/academy" className="text-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium">
             <ChevronLeft className="w-4 h-4" />
             Back to Academy
           </Link>
           <h2 className="text-muted-foreground text-sm font-medium truncate max-w-[200px] font-outfit uppercase tracking-wider">{course.title}</h2>
           <div className="flex gap-4">
              <button className="text-muted-foreground hover:text-primary transition-colors">
                <Layout className="w-5 h-5" />
              </button>
           </div>
        </div>

        <div className="flex-1 bg-black/90 flex items-center justify-center p-4 lg:p-8">
           <div className="w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/5 bg-black">
              <AnimatePresence mode="wait">
                 <motion.div
                    key={activeLesson.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    className="w-full h-full"
                 >
                    <VideoPlayer videoId={activeLesson.video_url || activeLesson.video_id} />
                 </motion.div>
              </AnimatePresence>
           </div>
        </div>

        <div className="p-8 pb-16 max-w-5xl mx-auto w-full">
           <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-border pb-8">
              <div>
                 <h1 className="text-3xl font-bold font-outfit text-foreground mb-2">{activeLesson.title}</h1>
                 <p className="text-muted-foreground text-sm">Lesson {activeLessonIndex + 1} of {course.lessons.length} • {activeLesson.duration || "10:00"}</p>
              </div>
              <button 
                onClick={handleToggleComplete}
                disabled={isToggling}
                className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg ${
                   isCompleted 
                   ? "bg-green-500/10 text-green-500 border border-green-500/20" 
                   : "bg-primary text-white hover:scale-105 shadow-primary/20"
                }`}
              >
                 {isToggling ? "Updating..." : isCompleted ? "Completed" : "Mark as Completed"}
                 {isCompleted ? <CheckCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
              </button>
           </div>
           
           <div className="prose prose-invert max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed">
                 Mastering the YouTube Algorithm requires a deep understanding of psychological triggers and data attribution. 
                 In this lesson, we explore how to leverage high-retention storytelling to keep viewers locked in.
              </p>
           </div>
        </div>
      </div>

      {/* Course Content Sidebar */}
      <div className="w-full lg:w-[400px] bg-card border-l border-border flex flex-col h-[calc(100vh-80px)] overflow-hidden">
         <div className="p-6 border-b border-border space-y-4 bg-background/50">
            <div className="flex items-center justify-between">
               <h3 className="text-foreground font-bold font-outfit flex items-center gap-2">
                  <Menu className="w-5 h-5 text-primary" />
                  Course Content
               </h3>
               <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded uppercase tracking-[0.1em]">
                  {currentPercent}% Complete
               </span>
            </div>
            {/* Progress Bar */}
            <div className="h-1.5 w-full bg-primary/10 rounded-full overflow-hidden">
               <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${currentPercent}%` }}
                  className="h-full bg-primary"
               />
            </div>
         </div>
         
         <div className="flex-1 overflow-y-auto custom-scrollbar">
            {course.lessons.map((lesson: any, i: number) => {
               const isLessonCompleted = completedIds.includes(lesson.id);
               const isActive = activeLessonIndex === i;
               
               return (
                  <button 
                    key={lesson.id}
                    onClick={() => setActiveLessonIndex(i)}
                    className={`w-full p-5 flex items-start gap-4 text-left transition-all border-b border-border/10 group ${
                       isActive ? "bg-primary/5 border-l-4 border-l-primary" : "hover:bg-white/5"
                    }`}
                  >
                     <div className="mt-1 shrink-0">
                        {isLessonCompleted ? (
                           <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                              <CheckCircle className="w-4 h-4 text-white" />
                           </div>
                        ) : isActive ? (
                           <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                              <Play className="w-3 h-3 text-primary fill-current" />
                           </div>
                        ) : (
                           <div className="w-6 h-6 rounded-full border border-border flex items-center justify-center group-hover:border-primary/40 transition-colors">
                              <span className="text-[10px] font-bold text-muted-foreground">{i+1}</span>
                           </div>
                        )}
                     </div>
                     <div className="flex-1">
                        <p className={`text-sm font-bold mb-1 transition-colors ${isActive ? "text-primary" : "text-foreground group-hover:text-primary/80"}`}>
                           {lesson.title}
                        </p>
                        <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                           <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-primary/60" />
                              {lesson.duration || "10:00"}
                           </span>
                           <span className="flex items-center gap-1 group-hover:text-primary transition-colors cursor-pointer">
                              <FileText className="w-3 h-3" />
                              Resources
                           </span>
                        </div>
                     </div>
                  </button>
               );
            })}
         </div>
         
         <div className="p-6 bg-background/50 border-t border-border">
            <button className="w-full border border-border text-muted-foreground py-3 rounded-xl font-bold hover:bg-primary/5 hover:text-primary transition-all text-xs uppercase tracking-widest">
               Download Course Assets (.zip)
            </button>
         </div>
      </div>
    </div>
  );
}
