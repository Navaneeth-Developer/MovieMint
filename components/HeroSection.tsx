import { Popcorn } from "lucide-react";
import Image from "next/image";

const HeroSection = () => {
  return (
    <header className="relative h-[70vh]">
      <div className="w-5/12 z-10 absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
        <div className="flex items-center justify-center flex-col mb-4 gap-4">
          <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-red-500 shadow-lg mb-4">
            <Popcorn className="h-7 w-7" />
          </div>
          <div className="text-7xl font-black tracking-tight">MovieMint</div>
          <p className="text-2xl tracking-tight font-light mb-4 text-santas-gray">
            Explore today’s top-rated hits
          </p>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-1 opacity-60 absolute inset-0">
        {Array(5)
          .fill(5)
          .map((_, index) => (
            <div key={index}>
              <Image
                src={`/movie-img/movie-${index + 1}.webp`}
                alt={`movie-${index + 1}`}
                className="h-full w-full object-cover"
                height={250}
                width={250}
              />
            </div>
          ))}
      </div>
    </header>
  );
};

export default HeroSection;
