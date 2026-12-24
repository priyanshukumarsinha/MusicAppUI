import Link from "next/link";
import { courses } from "@/lib/courses";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-12 border-t border-white/[0.1]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 px-6 lg:px-8">
        <div>
          <h2 className="text-lg font-bold mb-4 text-white">Courses</h2>
          <ul className="space-y-2">
            {courses.map(({ slug, title }) => (
              <li key={slug}><Link href={`/courses/${slug}`} className="hover:text-white">{title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold mb-4 text-white">Pages</h2>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/courses" className="hover:text-white">All courses</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold mb-4 text-white">About this site</h2>
          <p>
            A design project by{" "}
            <a href="https://github.com/priyanshukumarsinha" className="underline hover:text-white">Priyanshu Kumar Sinha</a>.
            The school, people, reviews and prices are made up. Photos are from Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
