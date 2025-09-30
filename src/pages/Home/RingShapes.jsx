import React from 'react';

const RingShapes = () => {
  const shapes = [
    {
      id: 1,
      name: "Radiant",
      image: "/images/img_image_10.png",
      bgColor: "#efe3d4"
    },
    {
      id: 2,
      name: "Pear",
      image: "/images/img_image_10_108x78.png",
      bgColor: "#efe3d4"
    },
    {
      id: 3,
      name: "Princess",
      image: "/images/img_image_9.png",
      bgColor: "#efe3d4",
      textColor: "#605b55"
    },
    {
      id: 4,
      name: "Asscher",
      image: "/images/img_image_10_108x104.png",
      bgColor: "#efe3d4"
    },
    {
      id: 5,
      name: "Heart",
      image: "/images/img_image_9_108x78.png",
      bgColor: "#efe3d4"
    },
    {
      id: 6,
      name: "Round",
      image: "/images/img_image_36.png",
      bgColor: "#efe3d4"
    },
    {
      id: 7,
      name: "Emerald",
      image: "/images/img_image_37.png",
      bgColor: "#efe3d4"
    },
    {
      id: 8,
      name: "Oval",
      image: "/images/img_image_38.png",
      bgColor: "#efe3d4"
    },
    {
      id: 9,
      name: "Cushion",
      image: "/images/img_image_39.png",
      bgColor: "#efe3d4"
    },
    {
      id: 10,
      name: "Marquise",
      image: "/images/img_image_40.png",
      bgColor: "#efe3d4"
    }
  ];

  return (
    <section className="w-full py-8 sm:py-12 lg:py-[78px]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[56px]">
        <div className="flex flex-col gap-6 lg:gap-[26px]">
          {/* Section Header */}
          <div className="flex items-center gap-4">
            <div className="bg-[#f5ebf5] rounded-[22px] w-[92px] h-[46px] flex-shrink-0"></div>
            <h2 className="text-lg sm:text-xl lg:text-[22px] font-medium text-[#993399] leading-tight lg:leading-[27px] -ml-16">
              Shop by shape for rings
            </h2>
          </div>

          {/* Shapes Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8 max-w-[1230px]">
            {shapes?.map((shape, index) => (
              <div 
                key={shape?.id}
                className="group cursor-pointer"
              >
                <div 
                  className="bg-[#efe3d4] rounded-[12px] p-6 sm:p-8 lg:p-10 xl:p-[40px] flex flex-col items-center gap-2 sm:gap-4 lg:gap-6 hover:shadow-lg transition-all duration-300 group-hover:scale-105"
                  style={{ backgroundColor: shape?.bgColor }}
                >
                  {/* Shape Image */}
                  <div className="flex items-center justify-center h-16 sm:h-20 lg:h-24 xl:h-[108px]">
                    <img 
                      src={shape?.image}
                      alt={shape?.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  
                  {/* Shape Name */}
                  <h3 
                    className={`text-base sm:text-lg lg:text-[20px] font-medium leading-tight lg:leading-[25px] text-center ${
                      shape?.textColor ? 'text-[#605b55]' : 'text-[#00000099]'
                    }`}
                  >
                    {shape?.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RingShapes;