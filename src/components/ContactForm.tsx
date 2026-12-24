"use client";
import { FormEvent, useEffect, useState } from "react";
import { checkContact, type ContactDetails } from "@/lib/contact";
import { findCourse } from "@/lib/courses";

const empty: ContactDetails = { name: "", email: "", message: "" };

const FIELDS = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message", isLong: true },
] as const;

const ContactForm = () => {
  const [details, setDetails] = useState(empty);
  const [errors, setErrors] = useState<Partial<ContactDetails>>({});
  const [isDone, setIsDone] = useState(false);

  // Opened from a course page: start the message with its name
  useEffect(() => {
    const course = findCourse(new URLSearchParams(window.location.search).get("course") ?? "");
    if (course) setDetails((old) => ({ ...old, message: `I would like to know more about ${course.title}. ` }));
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = checkContact(details);
    setErrors(found);
    setIsDone(Object.keys(found).length === 0);
  };

  if (isDone) {
    return (
      <div role="status" className="relative z-10 max-w-xl mx-auto my-10 px-6 text-center text-white">
        <p className="text-xl font-semibold">Your message is filled in correctly.</p>
        <p className="mt-3 text-neutral-300">This site is a design project, so nothing was sent or saved.</p>
        <button type="button" onClick={() => setIsDone(false)} className="mt-6 underline">
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="relative z-10 max-w-xl mx-auto my-10 px-6 flex flex-col gap-5 text-white">
      {FIELDS.map((field) => {
        const shared = {
          id: field.name,
          name: field.name,
          value: details[field.name],
          onChange: (e: { target: { value: string } }) => {
            setDetails((old) => ({ ...old, [field.name]: e.target.value }));
            setErrors((old) => ({ ...old, [field.name]: undefined }));
          },
          "aria-invalid": Boolean(errors[field.name]),
          "aria-describedby": `${field.name}-error`,
          className: "w-full bg-black/60 border border-white/[0.2] rounded-md px-4 py-3",
        };
        return (
          <div key={field.name}>
            <label htmlFor={field.name} className="block mb-2 text-sm">{field.label}</label>
            {"isLong" in field ? (
              <textarea rows={5} maxLength={2000} {...shared} />
            ) : (
              <input type={field.type} autoComplete={field.autoComplete} maxLength={200} {...shared} />
            )}
            <p id={`${field.name}-error`} className="mt-1 text-sm text-red-400">{errors[field.name]}</p>
          </div>
        );
      })}
      <button type="submit" className="self-center bg-white text-black px-10 py-3 rounded-md font-medium">Send</button>
    </form>
  );
};

export default ContactForm;
