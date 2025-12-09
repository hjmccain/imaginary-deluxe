import React from "react";
import logo from "../assets/LOGO.png";
import { NavLink } from "react-router-dom";

const Landing: React.FC = () => {
  const scrollText =
    "Poetry is protection from the void\u00A0\u00A0\u00A0•\u00A0\u00A0\u00A0";
  // Repeat the text enough times to fill the screen width
  const repeatedText = scrollText.toUpperCase().repeat(20);

  return (
    <div className="md:overflow-y-clip">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center -mt-18 xl:ml-24 ">
        <NavLink key={"about"} to={"/about"}>
          <img
            src={logo}
            className="w-full h-full object-cover max-w-[1500px] z-10 relative"
          />
        </NavLink>{" "}
        <img
          className="mt-12 md:-mt-24 z-0 relative w-[650px] mx-auto"
          src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExMjcwbDR3Ym9peXpsOHBoczh3ZTJ3Y3Izc2dlaWd2ZDlyd3p5N3lxNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/IYuoSL4vKqBQA/giphy.gif"
        />
      </div>
      <div className="-mt-18 md:-mt-[20vh] overflow-hidden py-4">
        <div className="flex animate-scroll whitespace-nowrap">
          <span className="font-canela-light-italic text-3xl text-zinc-900">
            {repeatedText}
          </span>
          <span className="font-canela text-3xl text-zinc-900 ml-8">
            {repeatedText}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Landing;
