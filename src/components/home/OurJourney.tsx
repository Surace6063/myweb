import Image from "next/image";
import MaxWidthContainer from "../MaxWidthContainer";

export default function OurJourney() {
  const cards = [
    {
      title: "Curriculum",
      src: "/home/journey-section/image4.jpg",
      span: "md:col-span-2",
    },
    {
      title: "AI Tools & Resources",
      src: "/home/journey-section/image1.jpg",
    },
    {
      title: "Hands-on Projects",
      src: "/home/journey-section/image3.jpg",
    },
    {
      title: "Student Development Program",
      src: "/home/journey-section/image5.jpg",
    },
    {
      title: "Educational Kits",
      src: "/home/journey-section/image2.jpg",
    },
  ];

  return (
    <section className="relative min-h-[50vh] py-16 md:py-20 bg-slate-50/30 overflow-hidden">
      <MaxWidthContainer>
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase mb-2 text-highlight tracking-wide">
            Our Journey
          </p>
          <h2 className="main_heading">
            A Complete Platform for{" "}
            <br className="hidden md:block" />
            <span className="">AI and Robotics Education</span>
          </h2>
          <div className="w-24 h-1 bg-highlight mx-auto mt-4 rounded-full transition-all duration-500 hover:w-32"></div>
          <p className="mt-6 max-w-3xl mx-auto text-slate-600 leading-relaxed text-base">
            Young Scientist is an innovative tech-education ecosystem highly
            recommended by teachers and embraced by students for classroom
            learning. Designed for kids aged 7–18, our tailored programs equip
            students with coding, robotics, and problem-solving skills to
            engineer their future.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className={`relative rounded-xl overflow-hidden h-72 group shadow-md transition-all duration-500 ${card.span}`}
            >
              <Image
                src={card.src}
                alt={card.title}
                fill
                className="object-cover transform transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority={idx === 0}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent"></div>

              {/* Glassmorphism label */}
              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="text-white font-semibold text-lg tracking-wide">
                  {card.title}
                </h3>
              </div>

              {/* Tilt effect */}
              <div className="absolute inset-0 transition-transform duration-700 group-hover:rotate-1 group-hover:scale-105" />
            </div>
          ))}
        </div>
      </MaxWidthContainer>
    </section>
  );
}
