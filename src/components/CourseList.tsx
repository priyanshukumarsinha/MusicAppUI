"use client";
import { useState } from "react";
import CourseCard from "./CourseCard";
import { choicesOf, courses, filterCourses } from "@/lib/courses";

const none = { text: "", level: "", category: "" };
const field = "bg-black border border-white/[0.2] rounded-md px-4 py-3 text-white";

const CourseList = () => {
  const [filters, setFilters] = useState(none);
  const found = filterCourses(courses, filters);
  const set = (change: Partial<typeof none>) => setFilters((old) => ({ ...old, ...change }));

  return (
    <>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="max-w-3xl mx-auto px-6 flex flex-col sm:flex-row gap-3">
        <input
          type="search"
          value={filters.text}
          onChange={(e) => set({ text: e.target.value })}
          aria-label="Search courses"
          placeholder="Search, such as chords"
          className={`${field} flex-1`}
        />
        <select aria-label="Subject" value={filters.category} onChange={(e) => set({ category: e.target.value })} className={field}>
          <option value="">All subjects</option>
          {choicesOf("category").map((name) => <option key={name}>{name}</option>)}
        </select>
        <select aria-label="Level" value={filters.level} onChange={(e) => set({ level: e.target.value })} className={field}>
          <option value="">All levels</option>
          {choicesOf("level").map((name) => <option key={name}>{name}</option>)}
        </select>
      </form>

      <p role="status" className="text-center text-neutral-400 mt-6">
        {found.length === 0 ? "No course matches." : `${found.length} of ${courses.length} courses`}
        {filters !== none && (
          <button type="button" onClick={() => setFilters(none)} className="ml-3 underline text-white">
            Clear
          </button>
        )}
      </p>

      <div className="flex flex-wrap justify-center">
        {found.map((course) => <CourseCard key={course.id} course={course} />)}
      </div>
    </>
  );
};

export default CourseList;
