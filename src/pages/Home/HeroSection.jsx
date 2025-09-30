import React from "react";

const HeroSection = () => {
  return (
    <section className="relative w-full flex justify-center -mt-[30px]">
      {/* Background Image */}
      <div
        className="relative w-full max-w-[1450px] h-[400px] sm:h-[500px] md:h-[600px] lg:h-[660px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/img_rectangle_4.png')" }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>

        {/* Content wrapper */}
        <div className="relative w-full h-full px-4 sm:px-6 lg:px-20 xl:px-[86px] py-8 sm:py-12 lg:py-[52px]">
          <div className="flex flex-col justify-between h-full">
            {/* Top Section with Circle */}
            <div className="flex justify-end">
              <div className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] lg:w-[126px] lg:h-[126px] bg-white bg-opacity-20 border border-white border-opacity-70 rounded-full"></div>
            </div>

            {/* Bottom Content */}
            <div className="flex flex-col sm:flex-row justify-between items-end">
              {/* Left - Text */}
              <div className="flex-1 mb-8 sm:mb-0">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[20px] font-semibold text-white mb-4 sm:mb-6 lg:mb-[24px] leading-tight lg:leading-[25px]">
                  Diamond Rings
                </h1>
                <p className="text-sm sm:text-base lg:text-[16px] text-white max-w-md lg:max-w-[12%] leading-relaxed lg:leading-[19px]">
                  Specially Crafted for style and elegant
                </p>
              </div>

              {/* Right - Navigation Arrows */}
              <div className="flex items-center gap-2 lg:gap-[8px]">
                <button className="w-10 h-10 sm:w-12 sm:h-12 lg:w-[48px] lg:h-[48px] hover:scale-105 transition-transform">
                  <img
                    src="/images/img_group_3.svg"
                    alt="Previous"
                    className="w-full h-full"
                  />
                </button>
                <button className="w-10 h-10 sm:w-12 sm:h-12 lg:w-[48px] lg:h-[48px] hover:scale-105 transition-transform">
                  <img
                    src="/images/img_group_2.svg"
                    alt="Next"
                    className="w-full h-full"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
