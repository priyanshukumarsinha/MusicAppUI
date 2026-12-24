'use client'

import Link from "next/link"
import { courses } from "@/lib/courses"
import { HoverEffect } from "./ui/card-hover-effect"

// One open class for each course. Each card leads to the course it introduces.
const featuredWebinars = courses.map(({ title, goal, slug }) => ({
    title: `Open class: ${title}`,
    description: goal,
    link: `/courses/${slug}`,
}))

const UpcomingWebinars = () => {
  return (
    <div className="p-12 bg-gray-900">
        <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
            <div
            className="text-center"
            >
                <h2
                className="text-base text-teal-600 font-semibold tracking-wide uppercase"
                >Open Classes</h2>
                <p 
                className='mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl'
                >
                    Try a lesson before you choose a course
                </p>
            </div>
            <div
            className="mt-10"
            >
                <HoverEffect items={featuredWebinars} />
            </div>
            <div
        className='mt-10 text-center'
        >
            <Link
            className='inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700'
            href='/courses'>
                View All Courses
            </Link>
        </div>
        </div>
    </div>
  )
}

export default UpcomingWebinars