import React, { useState } from "react";

const FaqSection = () => {
  const [expandedItem, setExpandedItem] = useState();

  const FaqData = [
    {
      title: "What types of properties do you offer?",
      description:
        "We offer residential and commercial properties carefully selected to match different needs, locations, and investment goals.",
    },
    {
      title: "What types of properties do you offer?",
      description:
        "We offer residential and commercial properties carefully selected to match different needs, locations, and investment goals.",
    },
    {
      title: "What types of properties do you offer?",
      description:
        "We offer residential and commercial properties carefully selected to match different needs, locations, and investment goals.",
    },
    {
      title: "What types of properties do you offer?",
      description:
        "We offer residential and commercial properties carefully selected to match different needs, locations, and investment goals.",
    },
    {
      title: "What types of properties do you offer?",
      description:
        "We offer residential and commercial properties carefully selected to match different needs, locations, and investment goals.",
    },
  ];

  return (
    <section className="bg-[#fff] py-[96px] min-h-[100vh] md:py-[128px] lg:py-[96px] ">
      <div className="px-[16px] w-full h-full mx-auto md:px-[32px] md:px-[64px] ">
        <div className="flex flex-col gap-[64px] md:gap-[96px] ">
          {/* text  */}
          <div className="flex flex-col justify-center text-center items-center mx-auto gap-[32px] ">
            <div className="text-[#081010] text-[16px] leading-[1.3] font-[400] uppercase">
              FAQS
            </div>
            <h2 className="text-[#081010] text-[36px] leading-[1.1] font-[400] md:text-[48px] lg:text-[56px]">
              Frequently Asked Questions Answered
            </h2>
          </div>
          {/* Faq  */}
          <div className="flex flex-col w-full max-w-[1000px] mx-auto gap-[16px]">
            {FaqData.map((data, index) => {
              return (
                <div
                  key={index}
                  className="bg-[#f5f3f0] py-[16px] group px-[32px] flex flex-col justify-between w-full gap-[24px] md:px-[32px] md:py-[32px]"
                >
                  <div className="flex justify-between items-center">
                    <div className="text-left text-[#081010] text-[22px] leading-[1.1] font-[400]">
                      {data.title}
                    </div>
                    <img
                      className={`w-[40px] h-full ${expandedItem === index ? "rotate-225 transition-all ease-in-out 10s" : ""}`}
                      src="https://cdn.prod.website-files.com/696074945cb163c33f02bf78/6961b42f935be8aa00821c86_plus%201.svg"
                      onClick={() =>
                        setExpandedItem(expandedItem === index ? -1 : index)
                      }
                    />
                  </div>
                  {expandedItem === index ? (
                    <div className="pt-[24px] transition-all ease-in-out 10s">
                      <p className="text-[#081010] text-[16px] leading-[1.3] font-[400]">
                        {data.description}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
