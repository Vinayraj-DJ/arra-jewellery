import React from 'react';

const CustomerReviews = () => {
  const reviews = [
    {
      id: 1,
      image: "/images/img_rectangle_44.png",
      className: "h-[200px] sm:h-[250px] lg:h-[322px]"
    },
    {
      id: 2,
      image: "/images/img_rectangle_45.png",
      className: "h-[220px] sm:h-[280px] lg:h-[340px]"
    },
    {
      id: 3,
      image: "/images/img_rectangle_44_322x420.png",
      className: "h-[200px] sm:h-[250px] lg:h-[322px]"
    }
  ];

  return (
    <section className="w-full py-8 sm:py-12 lg:py-[70px]">
      <div className="w-full max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-[79px]">
        <div className="flex flex-col gap-6 lg:gap-[24px]">
          {/* Section Header */}
          <div className="flex items-center gap-4">
            <div className="bg-[#f5ebf5] rounded-[22px] w-[92px] h-[46px] flex-shrink-0"></div>
            <h2 className="text-lg sm:text-xl lg:text-[22px] font-medium text-[#993399] leading-tight lg:leading-[27px] -ml-16">
              Customer Reviews
            </h2>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg lg:text-[19px] font-normal text-[#00000099] leading-relaxed lg:leading-[32px] text-center max-w-full">
            Our jewellery is more than just adornment — it is a reflection of timeless elegance and trust. Every piece is crafted with care, and every review is a sparkle of love from our valued customers. Discover what makes our jewels truly precious through the voices of those who wear them.
          </p>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-[12px] mt-8 lg:mt-[52px]">
            {reviews?.map((review, index) => (
              <div 
                key={review?.id}
                className={`group cursor-pointer ${index === 1 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className="relative overflow-hidden rounded-lg hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                  <img 
                    src={review?.image}
                    alt={`Customer review ${review?.id}`}
                    className={`w-full object-cover ${review?.className}`}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;