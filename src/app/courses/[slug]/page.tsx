import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { courses, findCourse, priceOf } from "@/lib/courses";

interface Props {
  params: { slug: string };
}

// Every course page is built in advance. Any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => courses.map(({ slug }) => ({ slug }));

export const generateMetadata = ({ params }: Props): Metadata => {
  const course = findCourse(params.slug);
  return { title: course?.title, description: course?.goal };
};

const Page = ({ params }: Props) => {
  const course = findCourse(params.slug);
  if (!course) notFound();

  const others = courses.filter(({ id }) => id !== course.id).slice(0, 3);

  return (
    <main className="bg-black text-white pt-36">
      <article className="max-w-4xl mx-auto px-6 pb-20">
        <Link href="/courses" className="text-neutral-400 hover:text-white">
          ← All courses
        </Link>
        <h1 className="mt-6 text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 pb-2">
          {course.title}
        </h1>
        <p className="mt-4 text-lg text-neutral-300">{course.goal}</p>

        <Image src={course.image} alt="" width={1200} height={600} priority className="mt-8 h-64 md:h-96 w-full object-cover rounded-xl" />

        <dl className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            ["Level", course.level],
            ["Length", `${course.weeks} weeks`],
            ["Teacher", course.instructor],
            ["Price", priceOf(course)],
          ].map(([name, value]) => (
            <div key={name}>
              <dt className="text-sm text-neutral-400">{name}</dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-12 text-2xl font-bold">What you will learn</h2>
        <ol className="mt-4 divide-y divide-white/[0.1] border-y border-white/[0.1]">
          {course.lessons.map((lesson, i) => (
            <li key={lesson} className="py-4 flex gap-6">
              <span className="text-neutral-400 w-16 shrink-0">Week {i + 1}</span>
              {lesson}
            </li>
          ))}
        </ol>

        <Link
          href={`/contact?course=${course.slug}`}
          className="mt-10 inline-block px-6 py-3 rounded-md font-medium text-white bg-teal-700 hover:bg-teal-800"
        >
          Ask about this course
        </Link>

        <h2 className="mt-16 text-2xl font-bold">Other courses</h2>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {others.map(({ slug, title }) => (
            <li key={slug}>
              <Link href={`/courses/${slug}`} className="underline">{title}</Link>
            </li>
          ))}
        </ul>
      </article>
      <Footer />
    </main>
  );
};

export default Page;
