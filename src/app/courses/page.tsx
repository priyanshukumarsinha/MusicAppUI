import type { Metadata } from "next";
import CourseList from "@/components/CourseList";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Courses" };

const Page = () => {
  return (
    <main className="bg-black pt-36">
      <div className="min-h-screen pb-12">
        <h1 className="text-white text-4xl font-bold mb-8 text-center">All Courses</h1>
        <CourseList />
      </div>
      <Footer />
    </main>
  );
};

export default Page;
