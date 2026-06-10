import Marquee from "react-fast-marquee";
import Image from "next/image";

const banners = [
  { src: "/home/banners/scratch.png", alt: "Scratch" },
  { src: "/home/banners/scratch-junior.png", alt: "Scratch Jr" },
  { src: "/home/banners/android.png", alt: "Android" },
  { src: "/home/banners/html-css.png", alt: "HTML & CSS" },
  { src: "/home/banners/microbit.png", alt: "Micro:bit" },
  { src: "/home/banners/python.png", alt: "Python" },
  { src: "/home/banners/JavaScript.png", alt: "JavaScript" },
  { src: "/home/banners/mit.png", alt: "MIT" },
  { src: "/home/banners/thunkable.png", alt: "Thunkable" },
];

export default function BannerMarquee() {
  return (
    <div className=" my-16">
      <Marquee
        gradient={true}        // no fade edges
        speed={50}              // scroll speed
        pauseOnHover={true}     // stop when hovered
      >
        {banners.map((banner, index) => (
          <div
            key={index}
            className="mx-6 flex justify-center items-center"
          >
            <div className="rounded-lg py-3 px-6  bg-white hover:scale-105 transition-transform duration-300 cursor-pointer">
              <Image
                src={banner.src}
                alt={banner.alt}
                className="h-10 w-auto"
                width={100}
                height={40}
              />
            </div>
          </div>
        ))}
      </Marquee>
    </div>
  );
}