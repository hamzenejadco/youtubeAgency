"use client";

import { useState } from "react";
import { Copy, Share2, TrendingUp, Users, DollarSign, Gift } from "lucide-react";
import { motion } from "framer-motion";
import { generateReferralCode } from "@/app/actions/referral";

export function AffiliateSection() {
  const [name, setName] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!name) return;
    const code = await generateReferralCode(name);
    const link = `${window.location.origin}?ref=${code}`;
    setGeneratedLink(link);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="affiliate" className="py-24 bg-primary/5 border-y border-primary/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold font-outfit text-foreground mb-6">
              Grow the Lab, <span className="text-primary">Earn Rewards</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join our affiliate program and help Armenia's creator ecosystem thrive. For every high-value lead you refer, you earn credits towards Academy courses or Studio time.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Gift, title: "10% Reward", desc: "Earn credits for every successful academy enrollment." },
                { icon: TrendingUp, title: "Priority Support", desc: "Get direct access to our growth specialists." },
                { icon: Users, title: "Community Access", desc: "Exclusive invites to our Yerevan net-working events." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-panel p-8 rounded-3xl border border-border bg-card/30 shadow-xl"
          >
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-foreground font-outfit">
              <Share2 className="w-5 h-5 text-primary" />
              Generate Your Link
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block px-1">
                  Your Name / Brand
                </label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. ARMEN-GROWTH"
                  className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-primary transition-colors outline-none font-medium"
                />
              </div>
              
              <button 
                onClick={handleGenerate}
                disabled={!name}
                className="w-full bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
              >
                Generate Referral Link
              </button>

              {generatedLink && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 pt-6 border-t border-border"
                >
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block px-1">
                    Your Unique Link
                  </label>
                  <div className="flex gap-2">
                    <input 
                      readOnly
                      value={generatedLink}
                      className="flex-grow bg-background/50 border border-border rounded-xl px-4 py-3 text-xs text-muted-foreground font-mono truncate"
                    />
                    <button 
                      onClick={copyToClipboard}
                      className="flex items-center justify-center aspect-square h-12 bg-primary/10 hover:bg-primary/20 rounded-xl transition-colors border border-primary/20"
                    >
                      {copied ? <span className="text-[10px] text-green-500 font-bold px-2">COPIED</span> : <Copy className="w-5 h-5 text-primary" />}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
