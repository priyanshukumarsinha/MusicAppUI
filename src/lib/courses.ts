import courseData from "../data/music_courses.json";

export type Course = (typeof courseData.courses)[number];

export const courses: Course[] = courseData.courses;

export const findCourse = (slug: string) => courses.find((course) => course.slug === slug);

export const priceOf = (course: Course) => `$${course.price.toFixed(2)}`;

// Each choice in a filter, in the order it first appears
export const choicesOf = (key: "level" | "category") => Array.from(new Set(courses.map((course) => course[key])));

export interface Filters {
  text: string;
  level: string; // "" for any
  category: string; // "" for any
}

// Finds courses that hold every word that was typed, in the title, description, teacher or lessons
export const filterCourses = (all: Course[], { text, level, category }: Filters) => {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  return all.filter((course) => {
    if (level && course.level !== level) return false;
    if (category && course.category !== category) return false;
    const about = [course.title, course.description, course.instructor, ...course.lessons].join(" ").toLowerCase();
    return words.every((word) => about.includes(word));
  });
};
