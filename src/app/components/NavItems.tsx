"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
    { title: "Home", path: "/" },
    { title: "Companion", path: "/companions" },
    { title: "My Journal", path: "/my-journey" },
]

const NavItems = () => {
    const pathname = usePathname();
    return (
        <nav className="flex items-center gap-4">
            {navItems.map(({ title, path }) => (
                <Link href={path} key={title} className={cn(pathname === path && "font-bold text-black", "hover:underline")}>
                    {title}
                </Link>
            ))}
        </nav>
    );
};
export default NavItems;