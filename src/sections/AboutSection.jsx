import React from "react";

const AboutSection = () => {
  return (
    <section className="py-[96px] min-h-[100vh] md:py-[128px] lg:py-[96px] ">
      <div className="container mx-auto px-[16px] h-full w-full md:px-[32px] lg:px-[64px]">
        <div className="flex flex-col gap-[64px] md:gap-[96px] ">
          <div className="flex flex-col gap-[32px] md:flex-row md:gap-[96px]">
            {/* title  */}
            <div className="text-[#081010] text-[16px] leading-[1.3] font-[400] uppercase md:w-[15%] lg:w-[25%]">
              About Us
            </div>
            {/* description  */}
            <h2 className="max-w-[928px] text-[#081010] text-[28px] leading-[1.1] font-[400] md:w-[85%] md:text-[32px] lg:w-[75%] lg:text-[40px]">
              We help individuals and businesses navigate property decisions
              through clear insight, thoughtful guidance, and a commitment to
              creating spaces that support long-term value and confident living.
            </h2>
          </div>
          {/* Image  */}
          <div className="flex items-end justify-center w-full h-full overflow-clip">
            <img
              className="object-cover h-full w-full aspect-16/9"
              src="https://cdn.prod.website-files.com/696074945cb163c33f02bf78/69610ef4eeda27779c9b4e34_59bda031c75ba1eb71d853fe366c9c01_pexels-bluerhinomedia-3665354.avif"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
