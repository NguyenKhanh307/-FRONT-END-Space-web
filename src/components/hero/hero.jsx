import React from "react";
import RocketSvg from "../../assets/rocket.svg";
import Cloud1Svg from "../../assets/clouds-1.svg";
import Cloud2Svg from "../../assets/clouds-2.svg";
import PlanetSvg from "../../assets/planet.svg";

const CloudBg = {
    backgroundImage: `url(${Cloud1Svg}), url(${Cloud2Svg})`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "bottom",
    backgroundSize: "contain",
}
const hero = () => {
  return (
    <>
      <div
        style={CloudBg}
        className="bg-primary text-white min-h-[630px]
      flex justify-center items-center
      overflow-hidden relative"
      >
        <div
          className="container grid
        md:grid-cols-2 place-items-center"
        >
          {/* text info section */}
          <div
            className="text-center md:text-left
          space-y-6 py-10 md:py-0 relative z-10"
          >
            <p data-aos="fade-up">EXPLORE THE UNIVERSE</p>
            <h1
              data-aos="fade-up"
              data-aos-delay="300"
              className="text-4xl md:text-6xl
            font-bold"
            >
              Start Exploring <br /> All over the <span>Space</span>
            </h1>
            <p data-aos="fade-up" data-aos-delay="500">
              Start to Explore in the Space, Navigate and discover all the
              wonders of the universe.
            </p>
            <div data-aos="fade-up" data-aos-delay="700">
              <button
                className="bg-secondary text-white rounded-full px-8 py-2 shadow-custom-inset
              hover:scale-105 transition duration-200"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Animated rocket section */}
          <div className="relative z-10">
            {/* animated rocket */}
            <div
              data-aos="fade-up-right"
              data-aos-delay="700"
              data-aos-duration="1000"
            >
              <img
                src={RocketSvg}
                alt=""
                className="max-h-[500px] relative z-10
              animate-rocket"
              />
            </div>
            {/* planet image */}
            <img
              src={PlanetSvg}
              alt=""
              className="absolute top-10 -left-36 opacity-90
             h-[150px]"
              data-aos="fade"
              data-aos-offset="0"
              data-aos-ease="ease-out-quad"
              data-aos-delay="700"
            />
            <img
              src={PlanetSvg}
              alt=""
              className="absolute -top-10 -right-20 opacity-70
             h-[70px]"
              data-aos="fade"
              data-aos-offset="0"
              data-aos-ease="ease-out-quad"
              data-aos-delay="900"
            />
          </div>
        </div>
        {/* animated cloud */}
        <img
          src={Cloud2Svg}
          alt=""
          className="absolute bottom-[-180px] md:bottom-[-100px]
        right-0 h-96 opacity-80"
          data-aos="fade"
        />
      </div>
    </>
  );
};

export default hero;
