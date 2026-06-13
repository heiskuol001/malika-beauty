"use client";

import Image from "next/image";
import heroImage from "../assets/gpt2.png";

export default function Hero() {
  return (
    <section className="bg-slate-900 md:bg-gradient from-pink via-purple to-indigo">
      <div className="mx-auto max-w-7xl min-h-screen px-6 lg:px-12">
        <div className="grid min-h-screen grid-cols-1 items-center gap-12 lg:grid-cols-2">
          
          {/* Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              Malika Beauty
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base text-slate-300 sm:text-lg lg:mx-0">
                Discover the latest trends in fashion and beauty with Malika. Our curated collection of products is designed to help you look and feel your best.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <button className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition hover:bg-blue-700">
                Shop Now
              </button>

              <button className="rounded-lg border border-slate-600 px-8 py-3 font-medium text-white transition hover:bg-slate-800">
                Learn More
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
              <Image
                src={heroImage}
                alt="Malika Fashion Collection"
                priority
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}