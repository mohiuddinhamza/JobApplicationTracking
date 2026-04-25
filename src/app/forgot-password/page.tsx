"use client";
import { useState } from "react";
import { authClient } from "@/lib/(authentication)/authClient";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await authClient.forgotPassword({
      email,
      redirectTo: "/reset-password",
    });

    if (error) {
      toast.error(error.message || "Something went wrong");
    } else {
      toast.success("Reset link sent! Please check your email inbox.");
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="p-8 bg-white dark:bg-slate-900 rounded-2xl shadow-xl"
      >
        <h1 className="text-2xl font-bold mb-4">Forgot Password</h1>
        <p className="text-sm text-slate-500 mb-4">
          Enter your email and we'll send you a link to reset your password.
        </p>
        <input
          type="email"
          placeholder="name@example.com"
          className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-xl mb-4 bg-transparent outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {/* Fixed: Removed the onClick router.push */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl font-bold transition-colors disabled:opacity-50"
        >
          {loading ? "Sending Email..." : "Send Reset Link"}
        </button>
      </form>
    </div>
  );
}
