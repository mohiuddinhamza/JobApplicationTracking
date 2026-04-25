"use client";
import { useState } from "react";
import { authClient } from "@/lib/(authentication)/authClient";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await authClient.resetPassword({
      newPassword: password,
    });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Password updated! Logging you in...");
      router.push("/dashboard");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <form
        onSubmit={handleReset}
        className="p-8 bg-white rounded-2xl shadow-xl"
      >
        <h1 className="text-2xl font-bold mb-4">New Password</h1>
        <input
          type="password"
          placeholder="Min 8 characters"
          className="w-full p-3 border rounded-xl mb-4"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="w-full bg-green-600 text-white p-3 rounded-xl">
          Update Password
        </button>
      </form>
    </div>
  );
}
