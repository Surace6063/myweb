import MaxWidthContainer from "../MaxWidthContainer";

const stats = [
  { label: "Founded", value: "2020" },
  { label: "Learners Transformed & Certified", value: "12K+" },
  { label: "Happy Students", value: "100%" },
  { label: "Years of Experience", value: "5+ years" },
];

export default function StatsSection() {
  return (
    <section className="bg-white py-16 md:py-20 relative overflow-hidden">
      {/* subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-50/60 via-transparent to-orange-50/60 pointer-events-none" />

      <MaxWidthContainer>
        {/* Section header */}
        <div className="text-center mb-10 relative z-10">
          <h2 className="main_heading">
            Our Impact So Far
          </h2>
        </div>

        {/* Stats grid */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 text-center">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-6 transition-shadow duration-300"
            >
              <p className="text-orange-600 font-medium text-sm">
                {stat.label}
              </p>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                {stat.value}
              </h3>
            </div>
          ))}
        </div>
      </MaxWidthContainer>
    </section>
  );
}
