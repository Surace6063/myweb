import Image from "next/image";
import { Button } from "../ui/button";
import MaxWidthContainer from "../MaxWidthContainer";

export default function Home() {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-32 md:pt-36 pb-24 flex justify-center items-center min-h-screen">
      <MaxWidthContainer>
        {/* Decorative background blobs */}
        <svg
          className="absolute -top-32 -left-32 w-[55rem] h-[55rem] text-primary/10 blur-3xl"
          viewBox="0 0 600 600"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M300,0 C466,0 600,134 600,300 C600,466 466,600 300,600 C134,600 0,466 0,300 C0,134 134,0 300,0 Z"
            fill="currentColor"
          />
        </svg>

        {/* Subtle dotted overlay */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-10"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="dots"
              x="0"
              y="0"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="1" fill="#94a3b8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>

        {/* Main container */}
        <div className="relative z-10 flex flex-col lg:flex-row md:items-center gap-12 md:gap-16 px-4">
          {/* Left side - Text content */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center md:text-left">
            {/* Badge */}
            <div className="flex items-center gap-2 mb-5 text-highlight">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6l4 2"
                />
              </svg>
              <span className="font-medium">Live Interactive Classes</span>
            </div>

            {/* Logo */}
            <div className="bg-slate-800 py-2 px-6 rounded-md shadow-md mb-4">
              <Image
                src="/logo/stem_logo.png"
                alt="STEM Logo"
                width={120}
                height={40}
                className="object-contain w-20 lg:w-24"
                priority
              />
            </div>

            {/* Heading */}
            <h1 className="font-fredoka font-extrabold text-3xl sm:text-4xl xl:text-[44px] text-center lg:text-start text-gray-800 leading-12 tracking-tight mb-4">
              Building Tomorrow’s Innovators Today
              <br />
              <span className="text-highlight">Coding | Robotics | AI</span>
            </h1>

            {/* Description */}
            <p className="text-slate-600 text-sm sm:text-base max-w-lg text-center lg:text-start mb-8">
              Young Scientist prepares your child for real-world success with
              engaging online and offline STEM & Coding programs designed by
              experts to build creativity, logic, and confidence.
            </p>

            {/* CTA */}
            <Button size="lg" className="rounded-lg">
              Start Learning Today
            </Button>
          </div>

          {/* Right side - Image grid */}
          <div className="flex-1 grid grid-cols-2 gap-5 sm:gap-6">
            {/* Large image */}
            <div className=" rounded-2xl shadow-md overflow-hidden row-span-2">
              <Image
                src="/home/hero/img1.jpg"
                alt="Student learning robotics"
                width={500}
                height={600}
                className="w-full md:w-80 lg:w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                loading="lazy"
              />
            </div>

            {/* Top right image */}
            <div className=" rounded-2xl shadow-md overflow-hidden flex items-center justify-center">
              <Image
                src="/home/hero/img3.jpg"
                alt="Teacher guiding student online"
                width={250}
                height={250}
                className="w-full md:w-80 lg:w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                loading="lazy"
              />
            </div>

            {/* Bottom right image */}
            <div className=" rounded-2xl shadow-md overflow-hidden flex items-center justify-center">
              <Image
                src="/home/hero/img2.jpg"
                alt="STEM workshop session"
                width={250}
                height={250}
                className="w-full md:w-80 lg:w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </MaxWidthContainer>
    </section>
  );
}
