"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import AddJobModal from "./AddJobModal";

export default function AddJobButton({ columns }: { columns: any[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsModalOpen(true)}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-blue-500/20 w-max"
      >
        <Plus size={18} /> Add Application
      </button>

      <AddJobModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        columns={columns}
      />
    </>
  );
}