import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="relative w-full h-screen">
      {/* Background Video */}
      <video
        src={assets.VideoBG}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Overlay (optional dark layer) */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>

      {/* Text Content */}
      <div className="relative z-10 flex flex-col items-baseline justify-center h-full text-white px-4 ml-15 mt-12">
        <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg text-left text-[#f4e1c1]">
          Empowering tuition teachers <br /> with tech-enabled co-teaching{" "}
          <br /> spaces
        </h1>
        <p className="mt-4  md:text-2xl max-w-5xl">
          Teach smarter with tech-enabled classrooms—more flexibility, less
          cost, and greater reach!
        </p>
        <div className="flex gap-4">
            <button className="mt-6 px-6 py-3 bg-[#f7a147] rounded-lg text-lg font-semibold shadow-lg">
          Book A Classroom
        </button>

        <button className="mt-6 px-6 py-3 bg-transparent border-2 border-white rounded-lg text-lg font-semibold shadow-lg">
          Explore Our Spaces
        </button> 
        </div>
      </div>
    </div>
  );
};

export default Hero;
