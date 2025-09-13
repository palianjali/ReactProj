import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="bg-[#163a5f] h-full p-15 flex-col">
      <h1 className="text-white text-5xl">
        About <span className="text-[#259cf7]">EleCove</span>
      </h1>

      <div className="mt-5 grid grid-cols-4 gap-10">
        <div className="bg-white w-90 h-115 rounded-2xl ">
          <img
            src={assets.Smartboard}
            alt=""
            className="rounded-t-2xl h-60 w-100 object-cover"
          />
          <div className="p-3">
            <h3 className="font-bold text-xl">85” Android Smartboard</h3>
            <div className="p-3">
              <ul className="text-[#666666]">
                <li>
                  Give your students a fully digitised learning experience
                </li>
                <li>
                  All that you write, becomes digital notes for your students
                </li>
                <li>Use digital content to teach your students</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white w-90 h-115 rounded-2xl ">
          <img
            src={assets.hdcamera}
            alt=""
            className="rounded-t-2xl h-60 w-100 object-cover"
          />
          <div className="p-3">
            <h3 className="font-bold text-xl">⁠HD Class Recording Camera</h3>
            <div className="p-3">
              <ul className="text-[#666666]">
                <li>
                  Give your students a fully digitised learning experience
                </li>
                <li>
                  All that you write, becomes digital notes for your students
                </li>
                <li>Use digital content to teach your students</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white w-90 h-115 rounded-2xl ">
          <img
            src={assets.youtube}
            alt=""
            className="rounded-t-2xl h-60 w-100 object-cover"
          />
          <div className="p-3">
            <h3 className="font-bold text-xl">YouTube Enabled</h3>
            <div className="p-3">
              <ul className="text-[#666666]">
                <li>
                  Give your students a fully digitised learning experience
                </li>
                <li>
                  All that you write, becomes digital notes for your students
                </li>
                <li>Use digital content to teach your students</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white w-100 h-115 rounded-2xl ">
          <img
            src={assets.whitelabel}
            alt=""
            className="rounded-t-2xl h-60 w-100 object-cover"
          />
          <div className="p-3">
            <h3 className="font-bold text-xl">White Labelled Application</h3>
            <div className="p-3">
              <ul className="text-[#666666]">
                <li>
                  Give your students a fully digitised learning experience
                </li>
                <li>
                  All that you write, becomes digital notes for your students
                </li>
                <li>Use digital content to teach your students</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
