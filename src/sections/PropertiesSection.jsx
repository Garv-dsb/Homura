import React from "react";

const PropertiesSection = () => {
  const propertyData = [
    {
      image:
        "https://cdn.prod.website-files.com/696074945cb163c33f02bf78/6961841fda2f43038c8557a7_service%20(4).avif",
      text: "Modern Family Residence",
    },
    {
      image:
        "https://cdn.prod.website-files.com/696074945cb163c33f02bf78/6961856f373ba37e23cfe165_service%20(1).avif",
      text: "Modern Family Residence",
    },
    {
      image:
        "https://cdn.prod.website-files.com/696074945cb163c33f02bf78/6961878c9cf21520ce099b96_service%20(3).avif",
      text: "Modern Family Residence",
    },
    {
      image:
        "https://cdn.prod.website-files.com/696074945cb163c33f02bf78/6961878ddb566cf9d19f0a25_taichi-nakamura-HKpn1x4juSs-unsplash.avif",
      text: "Modern Family Residence",
    },
  ];

  return (
    <section className="bg-[#f5f3f0] py-[96px] min-h-[100vh] md:py-[128px] lg:py-[96px] ">
      <div className="container mx-auto px-[16px] h-full w-full md:px-[32px] lg:px-[64px]">
        <div className="flex flex-col gap-[64px]  md:gap-[96px] ">
          {/* text div  */}
          <div className="flex flex-col justify-start items-center max-w-[900px] mx-auto gap-[32px] ">
            {/* title  */}
            <div className="text-[#081010] text-[16px] leading-[1.3] font-[400] uppercase md:font-[500] ">
              Properties
            </div>

            {/* sub title  */}
            <div className="text-[#081010] text-[36px] text-center leading-[1.1] font-[400] md:text-[48px] lg:text-[56px]">
              Smart Property Choices Start Here
            </div>

            {/* description  */}
            <p className="max-w-[600px] text-[#3a4140] text-center text-[16px] leading-[1.3] font-[400]">
              Discover thoughtfully selected properties designed to match your
              needs, support smart investment decisions, and deliver lasting
              value.
            </p>
          </div>

          {/* Images div  */}
          <div className="flex flex-col gap-[16px] ">
            <div className="flex flex-col gap-[16px] flex-wrap w-full lg:flex-row">
              {propertyData.map((data, index) => {
                return (
                  <a
                    className={`relative min-h-[384px] aspect-16/9 p-[16px] bg-[#081010] flex flex-row justify-start items-end overflow-clip decoration-none w-full h-full text-[#081010] text-[16px] leading-[1.1] font-[400] 
                      ${index === 0 ? "lg:w-[53%]" : ""}
                      ${index === 1 ? "lg:w-[45%]" : ""}
                      ${index === 2 ? "lg:w-[45%]" : ""}
                      ${index === 3 ? "lg:w-[53%]" : ""}
                    `}
                    href="#"
                    key={index}
                  >
                    <img
                      className="object-cover !h-[110%] top-auto right-0 bottom-0 left-auto absolute z-[0] h-full w-full md:!h-[101%]"
                      src={data.image}
                    />
                    <div className="relative z-[1] p-[16px] rounded-[8px] backdrop-blur-[3px] bg-[#00000029] flex flex-col justify-center items-center overflow-clip">
                      <div className="text-[24px] text-white leading-[1.1] font-[400] ">
                        {data.text}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertiesSection;
