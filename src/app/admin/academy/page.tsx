import { getCourses } from "@/app/actions/academy";
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  MoreVertical,
  BookOpen,
  User,
  Youtube
} from "lucide-react";
import Link from "next/link";

export default async function AdminAcademyPage() {
  const courses = await getCourses();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold font-outfit text-foreground">Academy Manager</h2>
          <p className="text-muted-foreground">Orchestrate your e-learning content and student curriculum.</p>
        </div>
        <Link 
          href="/admin/academy/new"
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all font-bold shadow-lg shadow-primary/20"
        >
          <Plus className="w-5 h-5" />
          Establish New Course
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.length === 0 ? (
           <div className="lg:col-span-3 p-24 text-center glass-panel rounded-3xl border border-dashed border-border flex flex-col items-center">
              <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mb-6">
                 <BookOpen className="w-10 h-10 text-muted-foreground opacity-20" />
              </div>
              <p className="text-muted-foreground font-medium">No courses in the repository. Start building your knowledge engine.</p>
           </div>
        ) : (
          courses.map((course: any) => (
            <div key={course.id} className="glass-panel p-6 rounded-3xl border border-border bg-card group hover:border-primary/50 transition-all">
               <div className="aspect-video rounded-2xl overflow-hidden mb-6 relative">
                  <img 
                    src={course.thumbnail_url || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1280&auto=format&fit=crop"} 
                    alt={course.title}
                    className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                  {!course.is_published && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                       Draft
                    </div>
                  )}
               </div>
               
               <h3 className="text-xl font-bold mb-2 line-clamp-1">{course.title}</h3>
               <div className="flex items-center justify-between mt-4">
                  <div className="flex gap-4">
                     <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Youtube className="w-3.5 h-3.5" />
                        {course.lessons?.length || 0} Lessons
                     </div>
                  </div>
                  <div className="flex gap-2">
                     <button className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors">
                        <Edit className="w-5 h-5" />
                     </button>
                     <button className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors">
                        <Trash2 className="w-5 h-5" />
                     </button>
                  </div>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
