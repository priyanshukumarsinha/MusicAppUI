import { expect, it } from "vitest";
import { checkContact } from "../src/lib/contact";
import { choicesOf, courses, filterCourses, findCourse } from "../src/lib/courses";

const any = { text: "", level: "", category: "" };
const titles = (filters: Partial<typeof any>) => filterCourses(courses, { ...any, ...filters }).map(({ title }) => title);

it("finds courses by any word in the title, teacher or lessons", () => {
  expect(titles({})).toHaveLength(courses.length);
  expect(titles({ text: "  GUITAR " })).toEqual(["Guitar Lessons"]);
  expect(titles({ text: "reverb" })).toEqual(["Music Production"]);
  expect(titles({ text: "jane kick" })).toEqual(["Drum Lessons"]);
  expect(titles({ text: "violin" })).toEqual([]);
});

it("combines the search with the filters", () => {
  expect(titles({ category: "Instruments" })).toHaveLength(3);
  expect(titles({ category: "Instruments", level: "Intermediate" })).toEqual([]);
  expect(titles({ text: "chords", category: "Instruments" })).toEqual(["Guitar Lessons", "Piano Lessons"]);
  expect(choicesOf("level")).toEqual(["Beginner", "Intermediate"]);
});

it("has a complete page for every course", () => {
  expect(new Set(courses.map(({ slug }) => slug)).size).toBe(courses.length);
  for (const course of courses) {
    expect(course.lessons).toHaveLength(course.weeks);
    expect(findCourse(course.slug)).toBe(course);
  }
  expect(findCourse("programming")).toBeUndefined();
});

it("checks the contact form", () => {
  expect(Object.keys(checkContact({ name: " ", email: "x@y", message: "Hi" }))).toEqual(["name", "email", "message"]);
  expect(checkContact({ name: "Asha", email: "asha@example.com", message: "Is this for beginners?" })).toEqual({});
});
