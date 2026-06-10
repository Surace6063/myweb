"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import MaxWidthContainer from "./MaxWidthContainer";
import { ChevronDown, ChevronRight } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openSubDropdown, setOpenSubDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);

    // Close dropdowns when clicking outside navbar
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setOpenSubDropdown(null);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
    setOpenSubDropdown(null);
  };

  const toggleSubDropdown = (name: string) => {
    setOpenSubDropdown(openSubDropdown === name ? null : name);
  };

  // 🧭 Nav structure
  const navLinks = [
    {
      name: "Programs",
      href: "/programs",
      sub: [
        { name: "Robotics", href: "/programs/robotics" },
        { name: "AI & Coding", href: "/programs/ai-coding" },
      ],
    },
    {
      name: "Camps",
      href: "/camps",
      sub: [
        { name: "Winter Camp", href: "/camps/winter" },
        {
          name: "Summer Camp",
          href: "/camps/summer",
          subSub: [
            { name: "Junior Level", href: "/camps/summer/junior" },
            { name: "Advanced Level", href: "/camps/summer/advanced" },
          ],
        },
      ],
    },
    {
      name: "Competitions",
      href: "/competitions",
      sub: [
        { name: "Science Fair", href: "/competitions/science-fair" },
        { name: "Innovation Challenge", href: "/competitions/innovation" },
      ],
    },
    { name: "School Solutions", href: "/school-solutions" },
    { name: "STEAM", href: "/steam" },
    { name: "Science", href: "/science" },
  ];

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 py-3 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <MaxWidthContainer className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo/logo.png"
            width={100}
            height={100}
            alt="logo"
            className="w-48 object-contain bg-white rounded-xl p-3"
          />
        </Link>

        {/* Nav Links */}
        <div className="hidden lg:flex items-center gap-2 relative">
          {/* programs */}
          <NavigationMenu viewport={false}>
            <NavigationMenuList>
              {/* programs */}
              <NavigationMenuItem>
                <NavigationMenuTrigger>Programs</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <NavigationMenuLink>
                    Elementary School (Age 7-10)
                  </NavigationMenuLink>
                  <NavigationMenuLink>
                    Middle School (Age 11-13)
                  </NavigationMenuLink>
                  <NavigationMenuLink>
                    High School (Age 14-18)
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>

            {/* camps */}
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Camps</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <NavigationMenuLink>Summer Bootcamp</NavigationMenuLink>
                  <NavigationMenuLink>Summer Bootcamp</NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>

            {/* competition */}
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Competitions</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <NavigationMenuLink>
                    Online Coding Competition
                  </NavigationMenuLink>
                  <NavigationMenuLink>First Lego League</NavigationMenuLink>
                  <NavigationMenuLink>Robotics Competition</NavigationMenuLink>
                  <NavigationMenuLink>STEM Competition</NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>

            {/* school solution */}
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>School Solution</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <NavigationMenuLink>After School Program</NavigationMenuLink>
                  <NavigationMenuLink>
                    Arduino Inspiration Lab with Training Program
                  </NavigationMenuLink>
                  <NavigationMenuLink>
                    Lego Lab and Training Program
                  </NavigationMenuLink>
                  <NavigationMenuLink>Coding and AI Program</NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>

            {/* steam */}
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>STEAM</NavigationMenuTrigger>
                <NavigationMenuContent className="md:right-0 md:left-auto bg-white p-4 rounded-xl shadow-lg min-w-[250px] text-left">
                  <NavigationMenuLink className="hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors block">
                    Lego Education for Elementary
                  </NavigationMenuLink>
                  <NavigationMenuLink className="hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors block">
                    Lego Education for Middle School
                  </NavigationMenuLink>
                  <NavigationMenuLink className="hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors block">
                    Robotics Competition
                  </NavigationMenuLink>
                  <NavigationMenuLink className="hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors block">
                    Lego For High School
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>

            {/* science */}
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Science</NavigationMenuTrigger>
                <NavigationMenuContent className="md:right-0 md:left-auto bg-white p-4 rounded-xl shadow-lg min-w-[250px] text-left">
                  <NavigationMenuLink className="hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors block text-center">
                    Grade K-2
                  </NavigationMenuLink>
                  <NavigationMenuLink className="hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors block text-center">
                    Grade 3-5
                  </NavigationMenuLink>
                  <NavigationMenuLink className="hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors block text-center">
                    Grade 6-8
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </MaxWidthContainer>
    </nav>
  );
}
