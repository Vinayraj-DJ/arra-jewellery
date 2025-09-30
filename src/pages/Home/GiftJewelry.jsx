import React from 'react';

const GiftJewelry = () => {
  return (
    <section className="w-full py-8 sm:py-12 lg:py-[56px]">
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-[6px]">
        <div className="flex flex-col gap-6 lg:gap-[38px] items-center">
          {/* Section Header */}
          <div className="bg-[#f5ebf5] rounded-[22px] px-4 py-2 lg:py-[8px]">
            <h2 className="text-2xl sm:text-3xl lg:text-[26px] font-normal font-fraunces text-[#993399] leading-tight lg:leading-[33px]">
              For every need and day
            </h2>
          </div>

          {/* Gift Images Gallery */}
          <div className="relative w-full max-w-[1424px]">
            <div className="flex items-center justify-center gap-2 sm:gap-4 lg:gap-0 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0">
              {/* Left decorative element */}
              <div className="hidden lg:block relative flex-shrink-0">
                <div className="relative w-[184px] h-[398px]">
                  <div className="absolute top-[152px] left-0 w-[48px] h-[48px] bg-[#f5ebf57f] rounded-[24px]"></div>
                  <img 
                    src="/images/img_rectangle_33.png"
                    alt="Gift jewelry"
                    className="absolute top-0 left-6 w-[162px] h-[398px] object-cover"
                  />
                  <div className="absolute top-[164px] left-3 w-[24px] h-[24px]">
                    <img 
                      src="/images/img_group.svg"
                      alt="Decorative icon"
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </div>

              {/* Main gift images */}
              <div className="flex gap-2 sm:gap-4 lg:gap-1 flex-shrink-0">
                <img 
                  src="/images/img_rectangle_31.png"
                  alt="Gift jewelry collection"
                  className="w-[150px] sm:w-[200px] lg:w-[326px] h-[200px] sm:h-[280px] lg:h-[398px] object-cover rounded-lg"
                />
                <img 
                  src="/images/img_rectangle_30.png"
                  alt="Premium gift jewelry"
                  className="w-[180px] sm:w-[240px] lg:w-[398px] h-[200px] sm:h-[280px] lg:h-[398px] object-cover rounded-lg"
                />
                <img 
                  src="/images/img_rectangle_32.png"
                  alt="Luxury gift sets"
                  className="w-[150px] sm:w-[200px] lg:w-[326px] h-[200px] sm:h-[280px] lg:h-[398px] object-cover rounded-lg"
                />
                <img 
                  src="/images/img_rectangle_34.png"
                  alt="Special occasion jewelry"
                  className="w-[80px] sm:w-[120px] lg:w-[162px] h-[200px] sm:h-[280px] lg:h-[398px] object-cover rounded-lg"
                />
              </div>

              {/* Right decorative element */}
              <div className="hidden lg:block flex-shrink-0 -ml-6">
                <img 
                  src="/images/img_group_27.svg"
                  alt="Decorative element"
                  className="w-[48px] h-[48px] mt-[152px]"
                />
              </div>
            </div>

            {/* Gift Jewelry Link */}
            <div className="flex items-center justify-center gap-2 lg:gap-[8px] mt-6 lg:mt-[42px]">
              <h3 className="text-xl sm:text-2xl lg:text-[24px] font-medium text-[#00000099] leading-tight lg:leading-[30px]">
                Gift Jewellery
              </h3>
              <img 
                src="/images/img_fa7_solid_arrow_up_gray_700.svg"
                alt="Arrow"
                className="w-6 h-6 sm:w-8 sm:h-8 lg:w-[32px] lg:h-[32px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GiftJewelry;