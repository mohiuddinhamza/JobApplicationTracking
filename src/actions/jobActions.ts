"use server";

import { auth } from "@/lib/(authentication)/auth";
import { headers } from "next/headers";
import dbConnect from "@/lib/db";
import { Board, Column, JobApplication } from "@/models";
import { revalidatePath } from "next/cache";

export async function createJobApplication(data: {
  company: string;
  position: string;
  location: string;
  status: string;
  jobUrl?: string;
  salary?: string;
}) {
  try {
    // 1. Authenticate the user securely
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      throw new Error("Unauthorized");
    }

    // 2. Connect to MongoDB
    await dbConnect();

    // 3. Find the User's Board
    const board = await Board.findOne({ 
      userId: session.user.id, 
      name: "My Job Applications" 
    });
    
    if (!board) throw new Error("Board not found");

    // 4. Find the correct Column based on the Status string (e.g., "Applied")
    const column = await Column.findOne({ 
      boardId: board._id, 
      name: data.status 
    });

    if (!column) throw new Error("Column not found");

    // 5. Create the new Job Application
    const newJob = await JobApplication.create({
      company: data.company,
      position: data.position,
      location: data.location,
      status: data.status,
      jobUrl: data.jobUrl,
      salary: data.salary,
      userId: session.user.id,
      boardId: board._id,
      columnId: column._id,
      order: 0, // It will appear at the top of the column
    });

    // 6. Add the job ID to the column's tasks array to maintain order
    column.tasks.push(newJob._id);
    await column.save();

    // 7. Tell Next.js to refresh the dashboard page in the background
    revalidatePath("/dashboard");
    
    return { success: true };
  } catch (error) {
    console.error("Failed to create job:", error);
    return { success: false, error: "Failed to save application" };
  }
}