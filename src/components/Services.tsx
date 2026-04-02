"use client";

import { motion } from "framer-motion";
import { Video, BarChart3, Users, Zap, Search, Megaphone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const SERVICES = [
  {
    id: "ads",
    icon: Megaphone,
    color: "text-primary",
  },
  {
    id: "production",
    icon: Video,
    color: "text-secondary",
  },
  {
    id: "funnel",
    icon: Zap,
    color: "text-primary",
  },
  {
    id: "leads",
    icon: Search,
    color: "text-secondary",
  },
  {
    id: "influencer",
    icon: Users,
    color: "text-primary",
  },
  {
    id: "analytics",
    icon: BarChart3,
    color: "text-secondary",
  },
];

export function Services() {
  const { t } = useLanguage() as any;

  const localizedServices = SERVICES.map((service) => {
    const translation = t.services?.items?.[service.id];
    return {
      ...service,
      title: translation?.title || service.id,
      description: translation?.desc || "Service description pending...",
    };
  });

  return (
    <section id="services" className="py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-base font-semibold leading-7 text-primary uppercase tracking-widest">{t.common.services}</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-outfit">
            {t.services.title}
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {t.services.subtitle}
          </p>
        </div>

      {/* Featured Production Studio */}
      <div className="mt-16 relative rounded-3xl overflow-hidden aspect-[21/9] border border-white/10 group">
        <img 
          src="/studio.png" 
          alt="Professional Production Studio" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent flex flex-col justify-center p-12">
            <h3 className="text-3xl font-bold text-white mb-4">World-Class Production <br/>in the Heart of Armenia</h3>
            <p className="text-white/60 max-w-md mb-8">Elevate your brand with broadcast-quality visuals designed to capture attention and drive conversions.</p>
            <div className="flex gap-4">
               <button className="px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20">Book Studio Tour</button>
            </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3">
            {localizedServices.map((service, index) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative glass-panel p-8 rounded-3xl hover:border-primary/50 transition-colors group"
              >
                <dt className="text-base font-semibold leading-7 text-foreground">
                  <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-background border border-border group-hover:scale-110 transition-transform`}>
                    <service.icon className={`h-6 w-6 ${service.color}`} aria-hidden="true" />
                  </div>
                  {service.title}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                  <p className="flex-auto">{service.description}</p>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
