import Image from "next/image";
import MaxWidthContainer from "../MaxWidthContainer";

const skills = [
  {
    title: "Coding - Graphical & Python",
    img: "/home/skills/3.jpg",
  },
  {
    title: "Artificial Intelligence",
    img: "/home/skills/6.avif",
  },
  {
    title: "Machine Learning",
    img: "/home/skills/8.avif",
  },
  {
    title: "Robotics",
    img: "/home/skills/1.jpg",
  },
  {
    title: "AR & VR Tech",
    img: "/home/skills/5.jpg",
  },
  {
    title: "Internet of Things (IoT)",
    img: "/home/skills/7.avif",
  },
  {
    title: "Biomimetic Robot",
    img: "/home/skills/2.jpg",
  },
  {
    title: "Advanced Robotics",
    img: "/home/skills/4.jpg",
  },
];

export default function SkillSection() {
  return (
    <section className="py-10 sm:py-16 lg:py-20">
      <MaxWidthContainer>
        {/* Heading */}
        <h2 className="main_heading mb-4">
          Empowering Kids with the <br className="hidden md:block" /> Right Future Skills
        </h2>
        <div className="w-24 h-1 bg-primary mx-auto mt-4 rounded-full transition-all duration-500 hover:w-32"></div>
        <p className="max-w-2xl mx-auto text-gray-600 mb-12 mt-6">
          With the hands-on approach to AI, Coding, Robotics, and STEM, we cultivate 
          a generation of innovators by providing the 21st-century skills to unleash 
          the true potential of young minds.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white text-black rounded-xl shadow-sm hover:shadow-md transition p-4 cursor-pointer"
            >
              <div className="relative w-full h-40 mb-4">
                <Image
                  src={skill.img}
                  alt={skill.title}
                  fill
                  className="rounded-lg object-cover object-center"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  priority={index < 2} // Preload first two for better performance
                />
              </div>
              <h3 className="font-semibold text-slate-800 text-center">
                {skill.title}
              </h3>
            </div>
          ))}
        </div>
      </MaxWidthContainer>
    </section>
  );
}
