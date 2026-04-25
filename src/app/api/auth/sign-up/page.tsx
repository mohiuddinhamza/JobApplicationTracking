"use client";

import React, { useState } from "react";
import { authClient } from "@/lib/(authentication)/authClient";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";
import Link from "next/link";
import { useRouter,useSearchParams } from "next/navigation";
import { FaPhoenixFramework, FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";

export default function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const callback = searchParams.get("callbackURL") || "/dashboard";

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    await authClient.signUp.email(
      {
        email,
        password,
        name,
        callbackURL: callback,
      },
      {
        onRequest: () => {
          setLoading(true);
        },
        onError: (ctx) => {
          setLoading(false);
          toast.error(
            ctx.error.message || "Registration failed. Try a different email.",
          );
        },
        onSuccess: async () => {
          setLoading(false);
          toast.success("Account created successfully! Redirecting...");

          // Important: Refresh the router to sync auth state with server components
          router.refresh();

          setTimeout(() => {
            router.push(callback);
          }, 1000);
        },
      },
    );
  };

  const handleSocialSignIn = async (provider: "google" | "github") => {
    try {
      await authClient.signIn.social({
        provider,
        callbackURL: callback,
      });
    } catch (error) {
      toast.error(`Failed to login with ${provider}`);
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-6 py-12 relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-indigo-500/10 blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-white/10 p-10 shadow-2xl"
      >
        <div className="flex flex-col items-center mb-6">
          <div className="bg-gradient-to-tr from-indigo-600 to-blue-400 p-3 rounded-2xl shadow-lg mb-4">
            <FaPhoenixFramework size={24} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-widest uppercase dark:text-white">
            Job Hunter
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            type="button"
            onClick={() => handleSocialSignIn("google")}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors font-semibold text-slate-700 dark:text-slate-200"
          >
            <FcGoogle size={20} /> Google
          </button>
          <button
            type="button"
            onClick={() => handleSocialSignIn("github")}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors font-semibold text-slate-700 dark:text-slate-200"
          >
            <FaGithub size={20} /> GitHub
          </button>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white dark:bg-slate-900 px-2 text-slate-500">
              Or continue with
            </span>
          </div>
        </div>

        <form onSubmit={handleSignUp} className="space-y-4">
          {/* Name Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="full-name"
              className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1"
            >
              Full Name
            </label>
            <div className="relative group">
              <User
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
                size={18}
              />
              <input
                id="full-name"
                type="text"
                value={name}
                placeholder="Name"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-2xl outline-none transition-all dark:text-white font-medium"
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1"
            >
              Email
            </label>
            <div className="relative group">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
                size={18}
              />
              <input
                id="email"
                type="email"
                value={email}
                placeholder="name@example.com"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-2xl outline-none transition-all dark:text-white font-medium"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1"
            >
              Password
            </label>
            <div className="relative group">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
                size={18}
              />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                placeholder="••••••••"
                className="w-full pl-12 pr-12 py-4 bg-slate-50 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-2xl outline-none transition-all dark:text-white font-medium"
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2 group mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                Create Account
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link
              href="/api/auth/sign-in" 
              className="text-blue-600 dark:text-blue-400 font-bold hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
