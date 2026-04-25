"use client";

import React, { useState, useEffect } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import { MoreHorizontal, Building2, MapPin, DollarSign } from "lucide-react";

export default function KanbanBoard({
  initialColumns,
  initialJobs,
}: {
  initialColumns: any[];
  initialJobs: any[];
}) {
  // Prevent hydration errors with dnd in Next.js
  const [isMounted, setIsMounted] = useState(false);
  const [jobsByColumn, setJobsByColumn] = useState<Record<string, any[]>>({});

  useEffect(() => {
    setIsMounted(true);
    // Group jobs by column ID on mount
    const grouped = initialColumns.reduce(
      (acc, col) => {
        acc[col._id] = initialJobs.filter((job) => job.columnId === col._id);
        return acc;
      },
      {} as Record<string, any[]>,
    );
    setJobsByColumn(grouped);
  }, [initialColumns, initialJobs]);

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    // Dropped outside a column
    if (!destination) return;

    // Dropped in the same spot
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;

    const sourceColumnId = source.droppableId;
    const destColumnId = destination.droppableId;

    // Create a new copy of our jobs state to manipulate
    const newJobsByColumn = { ...jobsByColumn };
    const sourceJobs = [...newJobsByColumn[sourceColumnId]];
    const destJobs =
      sourceColumnId === destColumnId
        ? sourceJobs
        : [...newJobsByColumn[destColumnId]];

    // Remove the job from the source array
    const [movedJob] = sourceJobs.splice(source.index, 1);

    // If moving to a new column, update the job's columnId locally
    if (sourceColumnId !== destColumnId) {
      movedJob.columnId = destColumnId;
      // TODO: Here is where you will eventually call your API to save to MongoDB
      // fetch('/api/jobs/update-column', { method: 'POST', body: JSON.stringify({ jobId: movedJob._id, newColumnId: destColumnId }) })
    }

    // Insert the job into the destination array
    destJobs.splice(destination.index, 0, movedJob);

    // Update the state
    newJobsByColumn[sourceColumnId] = sourceJobs;
    newJobsByColumn[destColumnId] = destJobs;
    setJobsByColumn(newJobsByColumn);
  };

  if (!isMounted) return null; // Avoid rendering until client is ready

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
        {initialColumns.map((column) => {
          const columnJobs = jobsByColumn[column._id] || [];

          return (
            <div
              key={column._id}
              className="flex-shrink-0 w-[320px] snap-center flex flex-col h-full max-h-[75vh]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  {column.name}
                  <span className="bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-400 text-xs py-0.5 px-2 rounded-full">
                    {columnJobs.length}
                  </span>
                </h3>
                <button className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
                  <MoreHorizontal size={18} />
                </button>
              </div>

              {/* Droppable Area */}
              <Droppable droppableId={column._id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`bg-slate-200/50 dark:bg-white/5 backdrop-blur-xl border rounded-3xl p-3 flex-1 overflow-y-auto min-h-[150px] transition-colors
                      ${snapshot.isDraggingOver ? "border-blue-500/50 bg-blue-50/50 dark:bg-blue-900/20" : "border-slate-200 dark:border-white/10"}`}
                  >
                    <div className="flex flex-col gap-3 min-h-[50px]">
                      {columnJobs.map((job, index) => (
                        <Draggable
                          key={job._id}
                          draggableId={job._id}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                ...provided.draggableProps.style,
                                // Prevent the card from snapping back weirdly during drag
                                opacity: snapshot.isDragging ? 0.9 : 1,
                              }}
                              className={`bg-white dark:bg-slate-900 border p-4 rounded-2xl shadow-sm hover:shadow-md transition-all group
                                ${snapshot.isDragging ? "border-blue-500 shadow-xl scale-[1.02]" : "border-slate-200 dark:border-white/5"}`}
                            >
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-slate-900 dark:text-white leading-tight">
                                  {job.position}
                                </h4>
                              </div>

                              <div className="space-y-2 mt-3">
                                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                  <Building2
                                    size={14}
                                    className="text-indigo-400"
                                  />
                                  <span className="font-medium">
                                    {job.company}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                  <MapPin
                                    size={14}
                                    className="text-emerald-400"
                                  />
                                  <span>{job.location}</span>
                                </div>
                                {job.salary && (
                                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-2 bg-emerald-50 dark:bg-emerald-500/10 w-max px-2 py-1 rounded-md">
                                    <DollarSign size={12} />
                                    <span>{job.salary}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
}
