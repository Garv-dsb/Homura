import React from "react";

const ServiceSection = () => {
  const serviceData = [
    {
      title: "Property Sales & Marketing",
      description:
        "Promoting properties strategically to reach the right buyers",
      image:
        "https://cdn.prod.website-files.com/696074945cb163c33f02bf78/69618f248b7fd5bbe93b6e91_pexels-thirdman-7652176.avif",
    },
    {
      title: "Property Leasing & Management",
      description: "Managing leases and properties to ensure smooth operations",
      image:
        "https://cdn.prod.website-files.com/696074945cb163c33f02bf78/69618f248b7fd5bbe93b6e91_pexels-thirdman-7652176.avif",
    },
    {
      title: "Investment Advisory",
      description:
        "Guiding smart property investment decisions with clear, reliable insights.",
      image:
        "https://cdn.prod.website-files.com/696074945cb163c33f02bf78/69618f248b7fd5bbe93b6e91_pexels-thirdman-7652176.avif",
    },
    {
      title: "Property Consultation & Valuation",
      description:
        "Providing accurate property assessments to support informed planning.",
      image:
        "https://cdn.prod.website-files.com/696074945cb163c33f02bf78/69618f248b7fd5bbe93b6e91_pexels-thirdman-7652176.avif",
    },
  ];
  return (
    <section className="bg-[#fff] py-[96px] min-h-[100vh] md:py-[128px] lg:py-[96px] ">
      <div className="px-[16px] mx-auto h-full w-full md:px-[32px] lg:px-[64px]">
        <div className="flex flex-col gap-[64px] md:gap-[96px] lg:gap-[96px]">
          {/* text  */}
          <div className="flex flex-col gap-[32px] items-start md:flex-row md:gap-[96px]">
            <div className="text-[#081010] text-[16px] leading-[1.3] font-[400] uppercase lg:w-[25%]">
              Service
            </div>
            <h2 className="text-[#081010] text-[36px] leading-[1.1] font-[400] md:text-[48px] lg:text-[56px] lg:w-[75%]">
              Real Estate Services Built Around Your Property Needs
            </h2>
          </div>

          {/* Accordian  */}

          <div className="flex flex-col gap-[16px]">
            {serviceData.map((data, index) => {
              return (
                <a
                  key={index}
                  className="flex flex-row justify-between py-[16px] h-[132px] hover:h-[220px] items-center w-full gap-[32px] border-b-[1px] border-[#bbb9b5] group lg:hover:bg-[#f5f3f0] transition-all ease-in duration-400 hover:p-16"
                  href="#"
                >
                  <div className=" flex items-center gap-[32px]">
                    <img
                      className="hidden w-0 h-0 rounded-[8px] h-full md:flex lg:group-hover:w-[250px] lg:group-hover:h-full transition-all ease-in duration-400"
                      src={data.image}
                      alt=""
                    />
                    <div className="py-[16px] flex flex-col gap-[16px]">
                      <div className="text-[#081010] text-[24px]  leading-[1.1] font-[400] lg:text-[32px] ">
                        {data.title}
                      </div>
                      <p className="text-[#3a4140] text-[16px] leading-[1.3] font-[400] ">
                        {data.description}
                      </p>
                    </div>
                  </div>
                  <img
                    className="h-[24px] w-[24px] lg:h-[32px] lg:w-[32px] "
                    src="https://cdn.prod.website-files.com/696074945cb163c33f02bf78/69618d2b2d68219722c7b257_Arrow%201%20(Stroke).svg"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
