"use client";

import React, { useState } from "react";
import {
  X,
  Building2,
  Briefcase,
  MapPin,
  Link as LinkIcon,
  DollarSign,
  Loader2,
} from "lucide-react";
import { createJobApplication } from "@/actions/jobActions";
import { toast } from "sonner";

export default function AddJobModal({
  isOpen,
  onClose,
  columns,
}: {
  isOpen: boolean;
  onClose: () => void;
  columns: any[];
}) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    location: "",
    status: "Applied",
    jobUrl: "",
    salary: "",
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 2. Call the Server Action
      const result = await createJobApplication(formData);

      if (result.success) {
        toast.success("Application saved successfully!");

        // Reset the form
        setFormData({
          company: "",
          position: "",
          location: "",
          status: "Applied",
          jobUrl: "",
          salary: "",
        });

        // Close the modal
        onClose();
      } else {
        toast.error(result.error || "Something went wrong.");
      }
    } catch (error) {
      toast.error("Failed to save to database.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Box (Glassmorphism) */}
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-[2rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-white/5">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            Add New Application
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-white/5 rounded-full transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Company */}
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                Company
              </label>
              <div className="relative">
                <Building2
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  required
                  type="text"
                  placeholder="e.g. Google, Vercel"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-xl outline-none transition-all dark:text-white font-medium"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Position */}
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                Position
              </label>
              <div className="relative">
                <Briefcase
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  required
                  type="text"
                  placeholder="e.g. Frontend Developer"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-xl outline-none transition-all dark:text-white font-medium"
                  value={formData.position}
                  onChange={(e) =>
                    setFormData({ ...formData, position: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                Location
              </label>
              <div className="relative">
                <MapPin
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  required
                  type="text"
                  placeholder="Remote, NY, etc."
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-xl outline-none transition-all dark:text-white font-medium"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Status (Maps to your Columns) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                Status
              </label>
              <select
                className="w-full px-4 py-3 bg-slate-50 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-xl outline-none transition-all dark:text-white font-medium appearance-none cursor-pointer"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                {columns.map((col) => (
                  <option
                    key={col._id}
                    value={col.name}
                    className="dark:bg-slate-800"
                  >
                    {col.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Salary (Optional) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                Salary (Optional)
              </label>
              <div className="relative">
                <DollarSign
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="$120k - $140k"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-xl outline-none transition-all dark:text-white font-medium"
                  value={formData.salary}
                  onChange={(e) =>
                    setFormData({ ...formData, salary: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Job URL (Optional) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                Job Link (Optional)
              </label>
              <div className="relative">
                <LinkIcon
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  type="url"
                  placeholder="https://..."
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-xl outline-none transition-all dark:text-white font-medium"
                  value={formData.jobUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, jobUrl: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 mt-6 border-t border-slate-100 dark:border-white/5 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20 disabled:opacity-70"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                "Save Application"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
