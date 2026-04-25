"use client";
import React from "react";
import Link from "next/link";
import {
  Briefcase,
  Home,
  Settings,
  User,
  LogOut,
  LogIn,
  Loader2,
} from "lucide-react";
import * as tooltip from "@radix-ui/react-tooltip";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { FaPhoenixFramework } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/(authentication)/authClient";
import { toast } from "sonner";

const navItems = [
  { icon: <Home size={18} />, label: "Dashboard", href: "/dashboard" },
  {
    icon: <Briefcase size={18} />,
    label: "My Applications",
    href: "/applications",
  },
  { icon: <User size={18} />, label: "Resume AI", href: "/resume-builder" },
  { icon: <Settings size={18} />, label: "Settings", href: "/settings" },
];

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const handleLogOut = async () => {
    setIsLoggingOut(true);
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            toast.success("Signed out successfully!");
            router.push("/api/auth/sign-in");
            router.refresh();
          },
          onError: (ctx) => {
            toast.error(
              ctx.error.message || "Failed to sign out. Please try again.",
            );
            setIsLoggingOut(false);
          },
        },
      });
    } catch (error) {
      console.error("Sign out error:", error);
      toast.error(
        "An unexpected error occurred during sign out. Please try again.",
      );
      setIsLoggingOut(false);
    }
  };

  return (
    <tooltip.Provider delayDuration={100}>
      <nav
        className="fixed bottom-6 md:top-6 md:bottom-auto left-1/2 -translate-x-1/2 
                flex items-center justify-between gap-4 p-2 px-3
                bg-white/40 dark:bg-black/60 backdrop-blur-2xl 
                border border-white/30 dark:border-white/10 
                rounded-full z-50 shadow-[0_20px_50px_rgba(0,0,0,0.1)] 
                dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]
                transition-all duration-500 ease-out
                w-[95%] md:w-max min-w-[320px]"
      >
        {/* 1. BRAND LOGO */}
        <Link href="/" className="flex items-center gap-2 pl-2 group">
          <div className="bg-gradient-to-tr from-indigo-600 to-blue-400 p-2 rounded-xl shadow-lg">
            <FaPhoenixFramework size={16} className="text-white" />
          </div>
          <span className="hidden lg:block font-bold text-sm tracking-widest  uppercase dark:text-white">
            Job Hunter
          </span>
        </Link>

        <div className="h-6 w-[1px] bg-gray-300/50 dark:bg-gray-700/50 hidden md:block" />

        {/* 2. MAIN NAVIGATION */}
        <div className="flex items-center gap-1 bg-gray-200/30 dark:bg-gray-800/30 p-1 rounded-full">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <tooltip.Root key={item.label}>
                <tooltip.Trigger asChild>
                  <Link href={item.href} className="relative">
                    <motion.div
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-2.5 md:px-4 rounded-full transition-all flex items-center gap-2
                                                ${
                                                  isActive
                                                    ? "text-blue-600 bg-white dark:bg-gray-900 shadow-sm"
                                                    : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                                                }`}
                    >
                      {item.icon}
                      {isActive && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: "auto" }}
                          className="hidden md:block text-xs font-bold"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </motion.div>
                  </Link>
                </tooltip.Trigger>
                <tooltip.Portal>
                  <tooltip.Content
                    side="top"
                    sideOffset={15}
                    className="bg-black text-white text-[10px] px-2 py-1 rounded"
                  >
                    {item.label}
                  </tooltip.Content>
                </tooltip.Portal>
              </tooltip.Root>
            );
          })}
        </div>

        <div className="h-6 w-[1px] bg-gray-300/50 dark:bg-gray-700/50 hidden md:block" />

        {/* 3.Dynamic AUTH ACTIONS */}
        {/* 3.Dynamic AUTH ACTIONS */}
        <div className="flex items-center gap-2 pr-1">
          <AnimatePresence mode="wait">
            {isPending ? (
              <Loader2 className="animate-spin text-gray-400" size={20} />
            ) : session ? (
              // LOGGED IN STATE
              <motion.div
                key="logged-in"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center gap-3"
              >
                <div className="hidden sm:block text-right">
                  <p className="text-[10px] font-bold dark:text-white leading-none">
                    {session.user.name}
                  </p>
                </div>

                <tooltip.Root>
                  <tooltip.Trigger asChild>
                    <button
                      onClick={handleLogOut}
                      disabled={isLoggingOut}
                      className="flex items-center justify-center p-2.5 rounded-full bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20 transition-all disabled:opacity-50"
                    >
                      {isLoggingOut ? (
                        <Loader2 className="animate-spin" size={18} />
                      ) : (
                        <LogOut size={18} />
                      )}
                    </button>
                  </tooltip.Trigger>
                  <tooltip.Portal>
                    <tooltip.Content
                      side="top"
                      sideOffset={15}
                      className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg z-[60]"
                    >
                      Log Out
                      <tooltip.Arrow className="fill-red-600" />
                    </tooltip.Content>
                  </tooltip.Portal>
                </tooltip.Root>
              </motion.div>
            ) : (
              // LOGGED OUT STATE
              <motion.div
                key="logged-out"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center gap-2"
              >
                <Link
                  href="/api/auth/sign-in"
                  className="hidden sm:flex items-center gap-1 text-xs font-semibold px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 rounded-full transition-all"
                >
                  <LogIn size={14} /> Sign In
                </Link>

                <Link href="/api/auth/sign-up">
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 0 20px rgba(37, 99, 235, 0.4)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-2.5 rounded-full transition-all shadow-md"
                  >
                    Sign Up
                  </motion.button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </tooltip.Provider>
  );
};

export default Navbar;
