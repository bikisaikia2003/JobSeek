//Hero.tsx

import { ArrowRight, ChevronRight, Play } from "lucide-react";
import  Button  from "../../../components/ui/Button";
import { motion } from "motion/react";
import FadeIn from "./FadeIn";
import HomeDashboardPreview from "./HomeDashboardPreview";

interface HeroProps {
  onLogin: () => void;
  onNavigate?: (page: string) => void;
  accentColor: {
    primary: string;
    secondary: string;
    from: string;
    via: string;
    to: string;
    glow: string;
  };
}

export default function Hero({
  onLogin,
  onNavigate,
  accentColor,
}: HeroProps) {
  return (
    <section className="relative pt-8 pb-12 md:pt-16 md:pb-20 px-6">
      {/* Background Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] opacity-20 pointer-events-none -z-10">
        <div
          className="absolute inset-0 blur-[120px]"
          style={{
            background: `linear-gradient(to top right,
            ${accentColor.from},
            transparent,
            ${accentColor.to})`,
          }}
        />
      </div>

      <div className="max-w-[85rem] mx-auto text-center">
        {/* Badge */}
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-8 backdrop-blur-sm bg-muted border-border hover:bg-muted transition-colors cursor-default">
            <span
              className="flex h-2 w-2 rounded-full animate-pulse"
              style={{ backgroundColor: accentColor.secondary }}
            />

            <span className="text-xs font-medium text-foreground tracking-wide">
              Pilot Customer Access Open | Official Launch Dec 2026
            </span>

            <ChevronRight className="w-3 h-3 text-muted-foreground" />
          </div>
        </FadeIn>

        {/* Heading */}
        <FadeIn delay={0.1}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 mx-auto max-w-5xl leading-[1.1] text-foreground">
            The AI powered Skill Navigator for
            <br className="hidden md:block" />
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: `linear-gradient(to right,
                ${accentColor.from},
                ${accentColor.via},
                ${accentColor.to})`,
              }}
            >
              {" "}
              career acceleration
            </span>
          </h1>
        </FadeIn>

        {/* Description */}
        <FadeIn delay={0.2}>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed font-light">
            SkillNavigate analyzes your profile against millions of real-time
            data points to build a precision roadmap for your next big role.
          </p>
        </FadeIn>

        {/* Buttons */}
        <FadeIn delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Button
              size="lg"
              onClick={onLogin}
              className="h-12 px-8 rounded-full text-sm font-semibold hover:scale-105 hover:brightness-110 transition-all duration-300 text-white border-0"
              style={{
                backgroundColor: accentColor.primary,
                boxShadow: `0 0 40px -10px ${accentColor.glow}`,
              }}
            >
              Start Career Analysis
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 rounded-full text-sm font-medium border border-border hover:bg-muted"
              onClick={() => onNavigate?.("pricing")}
            >
              <Play className="w-4 h-4 mr-2 fill-current" />
              View Demo
            </Button>
          </div>
        </FadeIn>

        {/* Dashboard Preview */}
        <FadeIn
          delay={0.4}
          className="relative mx-auto max-w-6xl perspective-[2000px]"
        >
          <motion.div
            initial={{ rotateX: 20, opacity: 0, scale: 0.9 }}
            animate={{ rotateX: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative rounded-xl border bg-card border-border shadow-2xl overflow-hidden backdrop-blur-sm"
          >
            <HomeDashboardPreview />

            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-20 pointer-events-none" />
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}