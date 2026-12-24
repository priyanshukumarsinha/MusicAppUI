import Link from "next/link";

const NotFound = () => (
  <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 text-center">
    <h1 className="text-4xl font-bold">This page does not exist</h1>
    <Link href="/courses" className="mt-6 underline">See the courses</Link>
  </main>
);

export default NotFound;
