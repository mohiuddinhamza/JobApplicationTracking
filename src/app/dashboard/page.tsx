import React from "react";
import { auth } from "@/lib/(authentication)/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/db";
import { Board, Column, JobApplication } from "@/models";
import { Plus } from "lucide-react";
import KanbanBoard from "@/components/(dashboard)/KanbanBoard";
import AddJobButton from "@/components/(dashboard)/AddJobButton"; 

export default async function Dashboard() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    redirect("/signin?callbackURL=/dashboard");
  }

  await dbConnect();
  
  const board = await Board.findOne({ userId: session.user.id, name: "My Job Applications" });
  
  if (!board) {
    return (
      <div className="min-h-screen flex items-center justify-center dark:text-white ">
        <p>Setting up your workspace...</p>
      </div>
    );
  }

  const columns = await Column.find({ boardId: board._id }).sort({ order: 1 }).lean();
  const jobs = await JobApplication.find({ boardId: board._id }).sort({ order: 1 }).lean();

  // Next.js Client Components require plain objects (strings, not ObjectIds)
const serializedColumns = JSON.parse(JSON.stringify(columns));
  const serializedJobs = JSON.parse(JSON.stringify(jobs));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0A0A0A] p-6 pb-24 md:p-10 font-sans">
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {board.name}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Track and manage your career opportunities.
          </p>
        </div>
       <AddJobButton columns={serializedColumns} />
      </header>

      {/* Render the Client Component and pass the data */}
      <KanbanBoard initialColumns={serializedColumns} initialJobs={serializedJobs} />
    </div>
  );
}