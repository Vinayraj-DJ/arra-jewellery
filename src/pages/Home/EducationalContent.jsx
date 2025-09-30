import React from "react";

const EducationalContent = () => {
  const articles = [
    {
      id: 1,
      image: "/images/img_image_25.png",
      backgroundImage: "/images/img_.png",
      avatar: "/images/img_avatar.png",
      author: "Sophie lee",
      title: "How Technology is Shaping Our World",
      excerpt:
        "Technology is revolutionizing every aspect of our lives, from how we communicate to how we work .",
      date: "19 Jan 2002",
      icon: "/images/img_icon_wrap.svg",
    },
    {
      id: 2,
      image: "/images/img_image_25.png",
      backgroundImage: "/images/img_.png",
      avatar: "/images/img_avatar.png",
      author: "Sophie lee",
      title: "How Technology is Shaping Our World",
      excerpt:
        "Technology is revolutionizing every aspect of our lives, from how we communicate to how we work .",
      date: "19 Jan 2002",
      icon: "/images/img_icon_wrap.svg",
    },
    {
      id: 3,
      image: "/images/img_image_25.png",
      backgroundImage: "/images/img_.png",
      avatar: "/images/img_avatar.png",
      author: "Sophie lee",
      title: "How Technology is Shaping Our World",
      excerpt:
        "Technology is revolutionizing every aspect of our lives, from how we communicate to how we work .",
      date: "19 Jan 2002",
      icon: "/images/img_icon_wrap.svg",
    },
  ];

  return (
    <section className="w-full py-8 sm:py-12 lg:py-[108px]">
      <div className="w-full max-w-[1290px] mx-auto px-4 sm:px-6 lg:px-[79px]">
        <div className="flex flex-col gap-6 lg:gap-[20px]">
          {/* Section Header */}
          <div className="flex items-center gap-4">
            <div className="bg-[#f5ebf5] rounded-[22px] w-[92px] h-[46px] flex-shrink-0"></div>
            <h2 className="text-lg sm:text-xl lg:text-[22px] font-medium text-[#993399] leading-tight lg:leading-[27px] -ml-16">
              Spot light
            </h2>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg lg:text-[19px] font-normal text-[#00000099] leading-relaxed lg:leading-[30px] max-w-full">
            Stay a head in the digital age with insights on how technology is
            reshaping industries, enhancing our daily lives, and driving future
            innovations.
          </p>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[28px] mt-8 lg:mt-[40px] mx-4 sm:mx-6 lg:mx-[36px]">
            {articles?.map((article) => (
              <article
                key={article?.id}
                className="bg-white rounded-[24px] shadow-[0px_4px_6px_#10182807] overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                {/* Article Image */}
                <div className="relative">
                  <div
                    className="w-full h-[140px] sm:h-[160px] lg:h-[198px] bg-cover bg-center rounded-t-[24px]"
                    style={{
                      backgroundImage: `url('${article?.backgroundImage}')`,
                    }}
                  >
                    <img
                      src={article?.image}
                      alt={article?.title}
                      className="w-full h-full object-cover rounded-t-[24px]"
                    />
                  </div>

                  {/* Author Avatar */}
                  <div className="absolute -bottom-8 left-6">
                    <img
                      src={article?.avatar}
                      alt={article?.author}
                      className="w-12 h-12 sm:w-14 sm:h-14 lg:w-[66px] lg:h-[66px] rounded-[32px] border-4 border-white"
                    />
                  </div>
                </div>

                {/* Article Content */}
                <div className="pt-8 sm:pt-10 lg:pt-[12px] px-4 sm:px-5 lg:px-[24px] pb-4 sm:pb-5 lg:pb-[18px]">
                  {/* Author Name */}
                  <p className="text-sm lg:text-[16px] font-medium text-[#993399cc] leading-tight lg:leading-[20px] mb-4 lg:mb-[12px] ml-16 lg:ml-[100px] -mt-4 lg:-mt-[16px]">
                    {article?.author}
                  </p>

                  {/* Article Title and Icon */}
                  <div className="flex items-start gap-3 lg:gap-[16px] mb-4 lg:mb-[12px]">
                    <h3 className="flex-1 text-lg sm:text-xl lg:text-[24px] font-medium text-[#0f1728] leading-tight lg:leading-[32px]">
                      {article?.title}
                    </h3>
                    <img
                      src={article?.icon}
                      alt="Read more"
                      className="w-5 h-5 sm:w-6 sm:h-6 lg:w-[24px] lg:h-[28px] flex-shrink-0 mt-1"
                    />
                  </div>

                  {/* Article Excerpt */}
                  <p className="text-sm lg:text-[16px] font-normal text-[#667084] leading-relaxed lg:leading-[24px] mb-3 lg:mb-[10px]">
                    {article?.excerpt}
                  </p>

                  {/* Article Date */}
                  <p className="text-xs lg:text-[14px] font-normal text-[#667084] leading-tight lg:leading-[18px]">
                    {article?.date}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* View More Link */}
          <div className="flex justify-end mt-6 lg:mt-[38px] mr-4 sm:mr-6 lg:mr-[44px]">
            <a
              href="#"
              className="text-base lg:text-[18px] font-medium text-[#4070b1] leading-tight lg:leading-[22px] hover:underline transition-all duration-200"
            >
              Go to Blogs Page &gt;&gt;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationalContent;
