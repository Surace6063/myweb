import Image from "next/image";
import Marquee from "react-fast-marquee";

export default function PartnerInstituteMarquee() {
  // Generate image paths dynamically from 1.png to 18.png
  const brandImages = Array.from(
    { length: 18 },
    (_, i) => `/home/brand_partners/${i + 1}.png`
  );

  return (
    <section className="py-10 md:py-16 lg:py-20">
      <div>
        {/* Section heading */}
        <div className="mb-10 md:mb-16">
          <h2 className="main_heading text-center">
            Schools Who Trust Us! <br /> Join Us for an Unparalleled Education Experience
          </h2>
          <div className="w-24 h-1 bg-highlight mx-auto mt-4 rounded-full transition-all duration-500 hover:w-32"></div>
        </div>

        {/* Marquee */}
        <Marquee gradient={true} speed={40} pauseOnHover={true}>
          {brandImages.map((src, index) => (
            <div
              key={index}
              className="mx-6 flex items-center justify-center cursor-pointer w-44"
            >
              <Image
                src={src}
                alt={`Brand ${index + 1}`}
                width={200}
                height={100}
                className="object-cover w-full w-"
                priority={index < 3} // Preload first few for better UX
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
