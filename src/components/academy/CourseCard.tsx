"use client";

import { motion } from "framer-motion";
import { Play, Clock, BarChart, ChevronRight } from "lucide-react";
import Link from "next/link";

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    thumbnail_url: string;
    level: string;
    lessons?: any[];
  };
  progress?: {
    percent: number;
    completedIds: string[];
  };
}

export function CourseCard({ course, progress }: CourseCardProps) {
  const lessonCount = course.lessons?.length || 0;
  const isStarted = progress && progress.percent > 0;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-panel group relative flex flex-col overflow-hidden rounded-3xl bg-card border border-border"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={course.thumbnail_url || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1280&auto=format&fit=crop"}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-bold text-primary backdrop-blur-md border border-primary/20 flex items-center gap-1 uppercase tracking-wider">
            <BarChart className="w-3 h-3" />
            {course.level}
          </span>
          <div className="flex items-center gap-1.5 text-white text-xs font-medium">
             <Clock className="w-3.5 h-3.5 text-primary" />
             {lessonCount} Lessons
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-foreground font-outfit line-clamp-1">{course.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">
          {course.description}
        </p>

        {isStarted && (
           <div className="mt-6 space-y-2">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                 <span>Progress</span>
                 <span className="text-primary">{progress.percent}%</span>
              </div>
              <div className="h-1.5 w-full bg-primary/10 rounded-full overflow-hidden">
                 <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress.percent}%` }}
                    className="h-full bg-primary"
                 />
              </div>
           </div>
        )}
        
        <Link 
          href={`/academy/${course.id}`}
          className={`mt-6 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all group/btn ${
             isStarted ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-primary/10 text-primary hover:bg-primary hover:text-white"
          }`}
        >
          <Play className={`h-4 w-4 fill-current group-hover/btn:translate-x-0.5 ${isStarted ? "text-white" : ""}`} />
          {isStarted ? "Continue Learning" : "Start Learning"}
          <ChevronRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
        </Link>
      </div>
    </motion.div>
  );
}
