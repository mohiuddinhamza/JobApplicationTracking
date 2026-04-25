"use client";

import React from "react";
import {
  Sparkles,
  ArrowRight,
  CheckCircle,
  Zap,
  Target,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { authClient } from "@/lib/(authentication)/authClient";
import { useRouter,useSearchParams } from "next/navigation";

const HeroSection = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const callback = searchParams.get("callbackURL") || "/dashboard";

  const handleStartDashboard = () => {
    if (session) {
      router.push(callback);
    } else {
      router.push("/api/auth/sign-in");
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-white dark:bg-slate-950">
      {/* 1. BACKGROUND (Unique Gradient) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* LEFT CONTENT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-8 text-center lg:text-left"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-100 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-tighter"
          >
            <Sparkles size={14} className="animate-pulse" />
            Empowering 2,000+ Career Journeys
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-8xl font-black tracking-tight text-slate-900 dark:text-white leading-[0.9]"
          >
            Track Less. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400">
              Land More.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
          >
            The intelligent pipeline that turns job applications into signed
            offers. Automate your hunt with{" "}
            <span className="text-slate-900 dark:text-white font-bold underline decoration-blue-500/30">
              AI matching
            </span>{" "}
            and real-time tracking.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start"
          >
            {/* Button */}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3.5 sm:px-8 sm:py-4 text-base bg-slate-900 dark:bg-white text-white sm:text-lg dark:text-slate-950 rounded-2xl font-black shadow-2xl hover:scale-105 transition-all flex items-center gap-3 group"
              onClick={handleStartDashboard}
            >
              {isPending
                ? "Loading..."
                : session
                  ? "Go to Dashboard"
                  : "Join the Pipeline"}

              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </motion.button>

            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-4 border-white dark:border-slate-950 bg-slate-200"
                />
              ))}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-950 bg-blue-600 text-[10px] text-white font-bold">
                +2k
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT UNIQUE PIPELINE */}
        <div className="lg:col-span-5 relative h-[500px] flex items-center justify-center">
          {/* The Vertical Rail */}
          <div className="absolute h-full w-[2px] bg-gradient-to-b from-transparent via-slate-200 dark:via-slate-800 to-transparent" />

          <div className="relative w-full space-y-12">
            <PipelineNode
              icon={<Target className="text-blue-500" />}
              label="Applied"
              company="Google"
              delay={0}
              yOffset={-100}
            />
            <PipelineNode
              icon={<Zap className="text-yellow-500" />}
              label="Interviewing"
              company="Netflix"
              delay={1.5}
              yOffset={0}
              active
            />
            <PipelineNode
              icon={<Trophy className="text-green-500" />}
              label="Hired"
              company="Vercel"
              delay={3}
              yOffset={100}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// UNIQUE COMPONENT: Pipeline Node
const PipelineNode = ({
  icon,
  label,
  company,
  delay,
  yOffset,
  active = false,
}: any) => (
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.5 + delay, duration: 0.8 }}
    className="relative flex items-center group"
  >
    {/* Connection Point */}
    <div
      className={`absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-white dark:border-slate-950 z-10 transition-colors ${active ? "bg-blue-500 scale-125 shadow-[0_0_15px_rgba(59,130,246,0.5)]" : "bg-slate-300 dark:bg-slate-700"}`}
    />

    {/* Info Card */}
    <motion.div
      whileHover={{ x: 10 }}
      className={`ml-[calc(50%+2rem)] p-4 rounded-2xl border transition-all w-48 ${active ? "bg-white dark:bg-slate-900 border-blue-500/50 shadow-2xl" : "bg-slate-50/50 dark:bg-white/5 border-transparent opacity-60"}`}
    >
      <div className="flex items-center gap-3 mb-1">
        {icon}
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
          {label}
        </span>
      </div>
      <p className="text-sm font-bold dark:text-white text-slate-900">
        {company}
      </p>
    </motion.div>
  </motion.div>
);

export default HeroSection;
