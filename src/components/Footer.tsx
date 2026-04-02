import { Youtube, Mail, Instagram, Twitter, Sparkles } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold font-outfit tracking-tight leading-none">YT Growth Lab <span className="text-primary text-xs font-normal align-top">Armenia</span></span>
            </Link>
            <p className="text-muted-foreground mb-8">
              Empowering Armenian creators and businesses to dominate the global content landscape.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-all">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6 font-outfit">Company</h4>
            <ul className="space-y-4">
              <li><Link href="#services" className="text-muted-foreground hover:text-primary transition-colors text-sm">Services</Link></li>
              <li><Link href="#case-studies" className="text-muted-foreground hover:text-primary transition-colors text-sm">Success Stories</Link></li>
              <li><Link href="#about" className="text-muted-foreground hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link href="#contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Academy Links */}
          <div>
            <h4 className="font-bold mb-6 font-outfit">Academy</h4>
            <ul className="space-y-4">
              <li><Link href="#academy" className="text-muted-foreground hover:text-primary transition-colors text-sm">Free Masterclass</Link></li>
              <li><Link href="#courses" className="text-muted-foreground hover:text-primary transition-colors text-sm">All Courses</Link></li>
              <li><Link href="#audit" className="text-muted-foreground hover:text-primary transition-colors text-sm">Growth Audit</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Student Portal</Link></li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h4 className="font-bold mb-6 font-outfit">Stay in touch</h4>
            <p className="text-sm text-muted-foreground mb-6">Get growth tips and local news from the Yerevan creator scene.</p>
            <div className="space-y-4">
              <Link href="mailto:hello@yt-growthlab.am" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                hello@yt-growthlab.am
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} YouTube Growth Lab Armenia. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Yerevan, Armenia</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
