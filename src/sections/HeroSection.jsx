import React from "react";

const HeroSection = () => {
  return (
    <section className="relative flex bg-linear-to-r from-white to-transparent pt-[calc(128px-53px)] pb-[96px] bg-auto min-h-[100vh] md:items-center overflow-hidden">
      {/* Background Image  */}
      <img
        className="absolute top-0 object-cover w-full h-full object-[30%_50%] -z-[1] md:object-[0%_50%] lg:object-[0%_0%] inset-0 top-[55px] h-[100vh] md:-top-[50px]"
        src="https://cdn.prod.website-files.com/696074945cb163c33f02bf78/6960b756a43017e0428b7491_108edff4af3d0ef84baba2434ff266a1_hero.avif"
        alt="Background Image"
      />

      <div className="h-fit px-[16px] w-full h-full flex flex-col gap-[32px] md:px-[32px] lg:px-[64px]">
        {/* Text  */}
        <h1 className="font-[500] max-w-[420px] text-[#081010] text-[36px] leading-[1.1] md:text-[48px] lg:text-[55px]">
          Built for Modern Living Solutions
        </h1>
        {/* Sub title  */}
        <p className="max-w-[300px] text-[#3a4140] text-[16px] leading-[1.3] font-[400] ">
          Discover modern property solutions designed to support confident
          decisions, simplify the buying process, and create lasting value for
          every step forward.
        </p>

        {/* Button  */}
        <div className="flex flex-wrap justify-start items-center ">
          <a
            className="w-fit bg-[#081010] text-[#fefcf8] text-[18px] leading-[1.3] text-center flex-end py-[12px] px-[32px] font-[500] decoration-none"
            href="#"
          >
            Get Started
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
