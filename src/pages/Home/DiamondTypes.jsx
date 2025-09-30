import React from 'react';

const DiamondTypes = () => {
  return (
    <section className="w-full py-8 sm:py-12 lg:py-[64px]">
      <div className="w-full bg-[#faf6ef]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[24px] py-6 lg:py-[24px]">
          <div className="flex flex-col gap-6 lg:gap-[22px] items-center">
            {/* Section Title */}
            <h2 className="text-2xl sm:text-3xl lg:text-[26px] font-normal font-fraunces text-[#000000cc] leading-tight lg:leading-[33px] text-center">
              Choose Diamonds
            </h2>

            {/* Diamond Types Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[20px] w-full max-w-[1370px]">
              {/* Lab Grown Diamonds */}
              <div className="relative group cursor-pointer">
                <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[540px] overflow-hidden rounded-lg">
                  <img 
                    src="/images/img_image_7.png"
                    alt="Lab Grown Diamonds"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-8 sm:bottom-12 lg:bottom-[50px] left-1/2 transform -translate-x-1/2 text-center">
                    <div className="flex items-center justify-center gap-2 lg:gap-[8px] px-6 sm:px-8 lg:px-[56px]">
                      <h3 className="text-xl sm:text-2xl lg:text-[32px] font-semibold text-white leading-tight lg:leading-[40px]">
                        LAB GROWN DIAMONDS
                      </h3>
                      <img 
                        src="/images/img_fa7_solid_arrow_up_white_a700.svg"
                        alt="Arrow"
                        className="w-6 h-6 sm:w-8 sm:h-8 lg:w-[38px] lg:h-[38px]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Natural Diamonds */}
              <div className="relative group cursor-pointer">
                <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[540px] overflow-hidden rounded-lg">
                  <img 
                    src="/images/img_image_8.png"
                    alt="Natural Diamonds"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-8 sm:bottom-12 lg:bottom-[54px] left-1/2 transform -translate-x-1/2 text-center">
                    <div className="flex items-center justify-center gap-2 lg:gap-[8px] px-6 sm:px-8 lg:px-[56px]">
                      <h3 className="text-xl sm:text-2xl lg:text-[32px] font-semibold text-white leading-tight lg:leading-[40px]">
                        NATURAL DIAMONDS
                      </h3>
                      <img 
                        src="/images/img_fa7_solid_arrow_up_white_a700.svg"
                        alt="Arrow"
                        className="w-6 h-6 sm:w-8 sm:h-8 lg:w-[38px] lg:h-[38px]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiamondTypes;