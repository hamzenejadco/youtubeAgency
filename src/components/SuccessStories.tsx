"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Video, Youtube, ExternalLink } from "lucide-react";

const SUCCESS_STORIES = [
  {
    name: "Tech Armenian",
    category: "Education",
    result: "10k ➔ 250k Subs",
    time: "6 Months",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1074&auto=format&fit=crop",
    metric: "45M+ Views",
  },
  {
    name: "Yerevan Eats",
    category: "Lifestyle",
    result: "0 ➔ 45k Subs",
    time: "3 Months",
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1287&auto=format&fit=crop",
    metric: "12M+ Views",
  },
  {
    name: "FinGrow Armenia",
    category: "Finance",
    result: "$120k Revenue",
    time: "Ongoing",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    metric: "High Intent Leads",
  },
];

export function SuccessStories() {
  return (
    <section id="case-studies" className="py-24 bg-muted/40 transition-colors">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-base font-semibold leading-7 text-primary uppercase tracking-widest">Case Studies</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-outfit">
            Real Proof. <span className="text-gradient">Real Growth.</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We've helped dozens of creators and businesses in Armenia scale their impact and revenue through strategic video content.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {SUCCESS_STORIES.map((story, index) => (
            <motion.article 
              key={story.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-start justify-between glass-panel rounded-3xl overflow-hidden group hover:border-primary/50 transition-all"
            >
              <div className="relative w-full aspect-video overflow-hidden">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">{story.category}</p>
                    <h3 className="text-xl font-bold text-white font-outfit">{story.name}</h3>
                  </div>
                  <div className="bg-primary/20 backdrop-blur-md border border-primary/30 p-2 rounded-xl">
                     <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </div>

              <div className="p-8 w-full">
                <div className="flex justify-between items-center mb-6">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Growth Result</p>
                    <p className="text-2xl font-bold text-foreground font-outfit">{story.result}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Metric</p>
                    <p className="text-lg font-semibold text-primary">{story.metric}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <span className="text-sm font-medium text-muted-foreground">Timeline: {story.time}</span>
                  <button className="text-sm font-bold flex items-center gap-2 text-foreground group-hover:text-primary transition-colors">
                    Read Story <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
