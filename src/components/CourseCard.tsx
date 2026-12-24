"use client";
import Image from "next/image";
import Link from "next/link";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { type Course, priceOf } from "@/lib/courses";

const CourseCard = ({ course }: { course: Course }) => (
  <CardContainer className="inter-var mx-4">
    <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full sm:w-[30rem] h-auto rounded-xl p-6 border">
      <CardItem translateZ="50" className="text-xl font-bold text-neutral-600 dark:text-white">
        {course.title}
      </CardItem>
      <CardItem as="p" translateZ="60" className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300">
        {course.level} · {course.weeks} weeks
      </CardItem>
      <CardItem translateZ="100" className="w-full mt-4">
        <Image
          src={course.image}
          height="1000"
          width="1000"
          className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
          alt=""
        />
      </CardItem>
      <div className="flex justify-between items-center mt-10">
        <CardItem translateZ={20} as={Link} href={`/courses/${course.slug}`} className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-sm font-bold">
          View {course.title}
        </CardItem>
        <CardItem translateZ={20} className="text-sm dark:text-white">
          {priceOf(course)}
        </CardItem>
      </div>
    </CardBody>
  </CardContainer>
);

export default CourseCard;
