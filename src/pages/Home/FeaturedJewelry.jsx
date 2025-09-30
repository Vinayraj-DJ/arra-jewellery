import React from 'react';
import RatingBar from '../../components/ui/RatingBar';

const FeaturedJewelry = () => {
  const featuredProducts = [
    {
      id: 1,
      image: "/images/img_rectangle_9.png",
      overlayImage: "/images/img_rectangle_9_270x326.png",
      heartIcon: "/images/img_gravity_ui_heart_fill.svg",
      colors: [
        { type: "gradient", value: "linear-gradient(180deg,#d7e66a 0%, #e2e3da 100%)" },
        { type: "solid", value: "#99ab12" },
        { type: "solid", value: "#edf0da", border: true }
      ],
      colorName: "Diamond",
      title: "Solitare Diamond Engagement Ring\nclassical Rose Gold model",
      price: "$ 500 USD"
    },
    {
      id: 2,
      image: "/images/img_rectangle_9.png",
      overlayImage: "/images/img_rectangle_9_1.png",
      heartIcon: "/images/img_gravity_ui_heart_fill.svg",
      colors: [
        { type: "gradient", value: "linear-gradient(180deg,#d7e66a 0%, #e2e3da 100%)", border: true },
        { type: "solid", value: "#99ab12" },
        { type: "solid", value: "#edf0da" }
      ],
      colorName: "Gold",
      title: "Solitare Diamond Engagement Ring\nclassical Rose Gold model",
      price: "$ 500 USD"
    },
    {
      id: 3,
      image: "/images/img_rectangle_9.png",
      overlayImage: "/images/img_rectangle_9_2.png",
      heartIcon: "/images/img_gravity_ui_heart_fill.svg",
      colors: [
        { type: "gradient", value: "linear-gradient(180deg,#d7e66a 0%, #e2e3da 100%)", border: true },
        { type: "solid", value: "#99ab12" },
        { type: "solid", value: "#edf0da" }
      ],
      colorName: "Gold",
      title: "Solitare Diamond Engagement Ring\nclassical Rose Gold model",
      price: "$ 500 USD"
    },
    {
      id: 4,
      image: "/images/img_rectangle_9.png",
      overlayImage: "/images/img_rectangle_9_3.png",
      heartIcon: "/images/img_group_30.svg",
      colors: [
        { type: "gradient", value: "linear-gradient(180deg,#d7e66a 0%, #e2e3da 100%)", border: true },
        { type: "solid", value: "#99ab12" },
        { type: "solid", value: "#edf0da" }
      ],
      colorName: "Gold",
      title: "Solitare Diamond Engagement Ring\nclassical Rose Gold model",
      price: "$ 500 USD"
    },
    {
      id: 5,
      image: "/images/img_rectangle_9.png",
      overlayImage: "/images/img_rectangle_9_292x326.png",
      heartIcon: "/images/img_gravity_ui_heart_fill.svg",
      colors: [
        { type: "gradient", value: "linear-gradient(180deg,#d7e66a 0%, #e2e3da 100%)", border: true },
        { type: "solid", value: "#99ab12" },
        { type: "solid", value: "#edf0da" }
      ],
      colorName: "Gold",
      title: "Solitare Diamond Engagement Ring\nclassical Rose Gold model",
      price: "$ 500 USD",
      rating: 4.5,
      reviews: 450
    }
  ];

  return (
    <section className="w-full py-8 sm:py-12 lg:py-[68px]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[79px]">
        <div className="flex flex-col gap-6 lg:gap-[24px]">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="bg-[#f5ebf5] rounded-[22px] px-4 py-2 lg:py-[8px]">
              <h2 className="text-lg sm:text-xl lg:text-[22px] font-medium text-[#993399] leading-tight lg:leading-[27px]">
                Featured Collection
              </h2>
            </div>
            
            {/* Navigation Arrows */}
            <div className="flex items-center gap-2 lg:gap-[6px]">
              <button className="w-8 h-8 sm:w-10 sm:h-10 lg:w-[42px] lg:h-[42px] hover:scale-105 transition-transform">
                <img 
                  src="/images/img_group_3_black_900.svg" 
                  alt="Previous" 
                  className="w-full h-full"
                />
              </button>
              <button className="w-8 h-8 sm:w-10 sm:h-10 lg:w-[42px] lg:h-[42px] hover:scale-105 transition-transform">
                <img 
                  src="/images/img_group_2_black_900.svg" 
                  alt="Next" 
                  className="w-full h-full"
                />
              </button>
            </div>
          </div>

          {/* Products Horizontal Scroll */}
          <div className="overflow-x-auto lg:overflow-x-visible">
            <div className="flex gap-4 sm:gap-6 lg:gap-0 lg:grid lg:grid-cols-4 xl:grid-cols-5 pb-4 lg:pb-0">
              {featuredProducts?.map((product, index) => (
                <div 
                  key={product?.id}
                  className={`flex-shrink-0 w-[280px] sm:w-[300px] lg:w-full ${index === 4 ? 'lg:col-span-1' : ''}`}
                >
                  <div className="bg-white rounded-[12px] shadow-[0px_4px_32px_#00000011] overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow duration-300">
                    {/* Product Image */}
                    <div className="relative">
                      <div className="relative w-full h-[200px] sm:h-[240px] lg:h-[270px]">
                        <img 
                          src={product?.image}
                          alt={product?.title}
                          className="w-full h-full object-cover rounded-t-[12px]"
                        />
                        <div className="absolute inset-0">
                          <img 
                            src={product?.overlayImage}
                            alt={product?.title}
                            className="w-full h-full object-cover rounded-t-[12px]"
                          />
                        </div>
                      </div>
                      
                      {/* Heart Icon */}
                      <button className="absolute top-4 right-4 w-7 h-7 lg:w-[30px] lg:h-[30px] bg-[#dbcaca66] rounded-[14px] flex items-center justify-center hover:bg-[#dbcaca80] transition-colors">
                        <img 
                          src={product?.heartIcon}
                          alt="Add to wishlist"
                          className="w-4 h-4 lg:w-[18px] lg:h-[18px]"
                        />
                      </button>
                    </div>

                    {/* Product Details */}
                    <div className="p-4 lg:p-6">
                      {/* Color Options */}
                      <div className="flex items-center gap-2 lg:gap-[10px] mb-3 lg:mb-[10px]">
                        {product?.colors?.map((color, colorIndex) => (
                          <div 
                            key={colorIndex}
                            className={`w-5 h-5 lg:w-[24px] lg:h-[24px] rounded-[12px] ${color?.border ? 'border border-[#0000007f]' : ''}`}
                            style={{
                              background: color?.type === 'gradient' ? color?.value : color?.value
                            }}
                          ></div>
                        ))}
                        <span className="text-sm lg:text-[16px] font-medium text-[#a8bd0a] leading-tight lg:leading-[20px] ml-2">
                          {product?.colorName}
                        </span>
                      </div>

                      {/* Product Title */}
                      <h3 className="text-sm lg:text-[16px] font-normal text-[#000000cc] leading-relaxed lg:leading-[27px] mb-3 lg:mb-[10px] whitespace-pre-line">
                        {product?.title}
                      </h3>

                      {/* Price */}
                      <p className="text-sm lg:text-[16px] font-medium text-black leading-tight lg:leading-[20px] mb-3">
                        {product?.price}
                      </p>

                      {/* Rating (only for last product) */}
                      {product?.rating && (
                        <div className="flex items-center gap-2">
                          <RatingBar 
                            rating={product?.rating}
                            maxRating={5}
                            size="small"
                            fill_background_color="#d9d9d9"
                            layout_width="auto"
                            position="relative"
                            className="rating-bar"
                          />
                          <span className="text-xs lg:text-[13px] font-medium text-black leading-tight lg:leading-[27px]">
                            {product?.rating} ( {product?.reviews} )
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedJewelry;