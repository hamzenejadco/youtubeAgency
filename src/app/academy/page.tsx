export const unstable_instant = { prefetch: 'static' };
import { getCourses, getCourseProgress } from "@/app/actions/academy";
import { CourseCard } from "@/components/academy/CourseCard";
import { GraduationCap, Sparkles, Youtube, TrendingUp } from "lucide-react";

export default async function AcademyPage() {
  const courses = await getCourses();
  const userId = "demo-user"; // Replace with actual auth later

  // Fetch progress for all courses
  const courseWithProgress = await Promise.all(
    courses.map(async (course: any) => {
      const progress = await getCourseProgress(course.id, userId);
      return { ...course, progress };
    })
  );

  const demoCourses = [
    { id: "demo-1", title: "YouTube Zero to Hero", description: "Scale from 0 to 100k subscribers.", level: "Beginner", lessons: new Array(12) },
    { id: "demo-2", title: "Shorts Viral Secrets", description: "Master the vertical video algorithm.", level: "Intermediate", lessons: new Array(8) },
    { id: "demo-3", title: "Editing for Retention", description: "Learn high-end storytelling.", level: "Advanced", lessons: new Array(15) },
  ];

  const demoWithProgress = await Promise.all(
    demoCourses.map(async (course: any) => {
      const progress = await getCourseProgress(course.id, userId);
      return { ...course, progress };
    })
  );

  const activeCourses = courseWithProgress.length > 0 ? courseWithProgress : demoWithProgress;

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Academy Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-widest mb-6">
             <GraduationCap className="w-4 h-4" />
             The Growth Academy
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-outfit mb-6">
            Master the <span className="text-gradient">YouTube Algorithm</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From zero to monetization. Access exclusive courses developed by top creators and growth specialists in Armenia.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 p-8 rounded-3xl glass-panel relative overflow-hidden">
           <div className="absolute inset-0 bg-primary/5 -z-10" />
           {[
             { label: "Active Students", value: "1,200+", icon: GraduationCap },
             { label: "Lessons", value: "85+", icon: Youtube },
             { label: "Hours of Content", value: "24h+", icon: TrendingUp },
             { label: "Success Rate", value: "94%", icon: Sparkles },
           ].map((stat, i) => (
             <div key={i} className="text-center">
               <p className="text-2xl font-bold font-outfit text-foreground">{stat.value}</p>
               <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium mt-1">{stat.label}</p>
             </div>
           ))}
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeCourses.map((course: any) => (
            <CourseCard 
              key={course.id} 
              course={course} 
              progress={course.progress} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
