import React from "react";
import Image from "next/image";

interface BannerProps {
  title: string;
  subtitle: string;
  image: string;
}

const Banner = ({ title, subtitle, image }: BannerProps) => {
  return (
    <div className="group overflow-hidden rounded-2xl bg-slate-900">
      <div className="flex items-center justify-between gap-4 p-4">
        
        {/* Content */}
        <div className="flex-1 text-white">
          <p className="mb-1 text-sm text-slate-300">
            New Collection
          </p>

          <h3 className="text-xl font-bold md:text-2xl">
            {title}
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            {subtitle}
          </p>

          <button className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-200">
            Shop Now
          </button>
        </div>

        {/* Image */}
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl md:h-36 md:w-36">
                  <Image
            src={image}
            alt={"title"}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

      </div>
    </div>
  );
};

export default Banner;