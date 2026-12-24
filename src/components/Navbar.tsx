'use client';
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem } from "./ui/nav-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { courses } from "@/lib/courses";

const Navbar = ({ className }: { className?: string }) => {
    const [active, setActive] = useState<string | null>(null);
  return (
    <div 
    className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50 px-4", className)}
    >
        <Menu setActive={setActive}>
            <Link href={"/"}>
                <MenuItem setActive={setActive} active={active} item="Home">

                </MenuItem>
            </Link>
                <MenuItem setActive={setActive} active={active} item="Our Courses">
                    <div className="flex flex-col space-y-4">
                        <HoveredLink href="/courses">All Courses</HoveredLink>
                        {courses.map(({ slug, title }) => (
                            <HoveredLink key={slug} href={`/courses/${slug}`}>{title}</HoveredLink>
                        ))}
                    </div>
                </MenuItem>
            <Link href={"/contact"}>
                <MenuItem setActive={setActive} active={active} item="Contact Us">

                </MenuItem>
            </Link>
        </Menu>
    </div>
  )
}

export default Navbar