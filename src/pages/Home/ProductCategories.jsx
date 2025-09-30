import React from 'react';

const ProductCategories = () => {
  const categories = [
    {
      id: 1,
      title: "Engagement Rings",
      image: "/images/img_rectangle_6.png",
      icon: "/images/img_fa7_solid_arrow_up.svg",
      className: "col-span-1 sm:col-span-2 lg:col-span-1"
    },
    {
      id: 2,
      title: "Bracelet",
      image: "/images/img_rectangle_7.png",
      icon: "/images/img_fa7_solid_arrow_up.svg",
      className: "col-span-1"
    },
    {
      id: 3,
      title: "Necklace",
      image: "/images/img_rectangle_8.png",
      icon: "/images/img_fa7_solid_arrow_up.svg",
      className: "col-span-1"
    },
    {
      id: 4,
      title: "Diamonds",
      image: "/images/img_rectangle_7_190x344.png",
      icon: "/images/img_fa7_solid_arrow_up.svg",
      className: "col-span-1"
    },
    {
      id: 5,
      title: "Fine Jewellery",
      image: "/images/img_rectangle_8_190x344.png",
      icon: "/images/img_fa7_solid_arrow_up.svg",
      className: "col-span-1"
    }
  ];

  return (
    <section className="w-full py-8 sm:py-12 lg:py-[42px]">
      <div className="w-full max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-[79px]">
        <div className="flex flex-col gap-6 lg:gap-[26px]">
          {/* Section Header */}
          <div className="flex justify-start">
            <div className="bg-[#f5ebf5] rounded-[22px] px-4 py-2 lg:py-[8px]">
              <h2 className="text-lg sm:text-xl lg:text-[22px] font-medium text-[#993399] leading-tight lg:leading-[27px]">
                Explore Our Collections
              </h2>
            </div>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-[30px]">
            {/* Main Category - Engagement Rings */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-2 xl:col-span-2">
              <div className="flex flex-col gap-4 lg:gap-[18px]">
                <div className="relative group cursor-pointer">
                  <img 
                    src={categories?.[0]?.image}
                    alt={categories?.[0]?.title}
                    className="w-full h-[250px] sm:h-[300px] lg:h-[434px] object-cover rounded-[24px] transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-center gap-2 lg:gap-[8px]">
                  <span className="text-sm sm:text-base lg:text-[16px] font-medium text-[#00000099] leading-tight lg:leading-[20px]">
                    {categories?.[0]?.title}
                  </span>
                  <img 
                    src={categories?.[0]?.icon}
                    alt="Arrow"
                    className="w-4 h-4 lg:w-[18px] lg:h-[18px]"
                  />
                </div>
              </div>
            </div>

            {/* Secondary Categories Grid */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-1 xl:col-span-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-[20px]">
                {/* Bracelet */}
                <div className="flex flex-col gap-3 lg:gap-[12px]">
                  <div className="relative group cursor-pointer">
                    <img 
                      src="/images/img_rectangle_7.png"
                      alt="Bracelet"
                      className="w-full h-[140px] sm:h-[160px] lg:h-[188px] object-cover rounded-[24px] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2 lg:gap-[8px]">
                    <span className="text-sm sm:text-base lg:text-[16px] font-medium text-[#00000099] leading-tight lg:leading-[20px]">
                      Bracelet
                    </span>
                    <img 
                      src="/images/img_fa7_solid_arrow_up.svg"
                      alt="Arrow"
                      className="w-4 h-4 lg:w-[18px] lg:h-[18px]"
                    />
                  </div>
                </div>

                {/* Diamonds */}
                <div className="flex flex-col gap-3 lg:gap-[16px]">
                  <div className="relative group cursor-pointer">
                    <img 
                      src="/images/img_rectangle_7_190x344.png"
                      alt="Diamonds"
                      className="w-full h-[140px] sm:h-[160px] lg:h-[190px] object-cover rounded-[24px] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2 lg:gap-[8px]">
                    <span className="text-sm sm:text-base lg:text-[16px] font-medium text-[#00000099] leading-tight lg:leading-[20px]">
                      Diamonds
                    </span>
                    <img 
                      src="/images/img_fa7_solid_arrow_up.svg"
                      alt="Arrow"
                      className="w-4 h-4 lg:w-[18px] lg:h-[18px]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Tertiary Categories */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-1 xl:col-span-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-[24px]">
                {/* Necklace */}
                <div className="flex flex-col gap-2 lg:gap-[8px]">
                  <div className="relative group cursor-pointer">
                    <img 
                      src="/images/img_rectangle_8.png"
                      alt="Necklace"
                      className="w-full h-[140px] sm:h-[160px] lg:h-[188px] object-cover rounded-[32px] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2 lg:gap-[8px]">
                    <span className="text-sm sm:text-base lg:text-[16px] font-medium text-[#00000099] leading-tight lg:leading-[20px]">
                      Necklace
                    </span>
                    <img 
                      src="/images/img_fa7_solid_arrow_up.svg"
                      alt="Arrow"
                      className="w-4 h-4 lg:w-[18px] lg:h-[18px]"
                    />
                  </div>
                </div>

                {/* Fine Jewellery */}
                <div className="flex flex-col gap-3 lg:gap-[12px]">
                  <div className="relative group cursor-pointer">
                    <img 
                      src="/images/img_rectangle_8_190x344.png"
                      alt="Fine Jewellery"
                      className="w-full h-[140px] sm:h-[160px] lg:h-[190px] object-cover rounded-[32px] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2 lg:gap-[8px]">
                    <span className="text-sm sm:text-base lg:text-[16px] font-medium text-[#00000099] leading-tight lg:leading-[20px]">
                      Fine Jewellery
                    </span>
                    <img 
                      src="/images/img_fa7_solid_arrow_up.svg"
                      alt="Arrow"
                      className="w-4 h-4 lg:w-[18px] lg:h-[18px]"
                    />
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

export default ProductCategories;