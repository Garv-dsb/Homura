import React from "react";

const TestinomialSection = () => {
  const cardData = [
    {
      text: "“They helped us find the right property direction with clarity and confidence. Professional, responsive, and highly knowledgeable throughout the process.”",
      author: "Daniel Morgan",
      designation: "Property Investor",
    },
    {
      text: "“Working with them simplified complex property choices and saved us valuable time. A trusted partner with strong market understanding.”",
      author: "Daniel Morgan",
      designation: "Property Investor",
    },
    {
      text: "“The team guided us through every decision with practical advice. Reliable support that made the entire experience smooth.”",
      author: "Daniel Morgan",
      designation: "Property Investor",
    },
    {
      text: "“Their approach was thoughtful, transparent, and focused on real outcomes. We felt confident at every step of the property journey.”",
      author: "Daniel Morgan",
      designation: "Property Investor",
    },
  ];

  return (
    <div className="bg-[#f5f3f0] py-[96px] min-h-[100vh] md:py-[128px] lg:py-[96px] ">
      <div className="px-[16px] ">
        <div className="flex flex-row gap-[64px] ">
          {/* Text  */}
          <div className="flex flex-col items-start gap-[32px]">
            {/* Heading  */}
            <div className="text-[#081010] text-[#16px] leading-[1.3] font-[400] uppercase">
              Testimonial
            </div>
            {/* Title  */}
            <h2 className="text-[#081010] text-[36px] leading-[1.1] font-[400]">
              Trusted by Clients Across Real Estate Projects
            </h2>
            {/* description  */}
            <p className="text-[#3a4140] text-[16px] leading-[1.3] font-[400]">
              Hear from clients who have partnered with Homura to navigate
              property decisions, achieve better outcomes, and move forward with
              confidence.
            </p>
          </div>

          {/* Animation Cards  */}

          <div className="flex flex-col gap-[16px] justify-start w-full overflow-clip items-stretch">
            <div className="relative flex flex-col max-h-full ">
              <div className="flex flex-col min-h-full gap-[16px] ">
                {cardData.map((data, index) => {
                  return (
                    <div
                      key={index}
                      className="bg-[#fefcf8] p-[16px] flex flex-col space-between h-[100%] gap-[64px] "
                    ></div>
                  );
                })}
              </div>
              <div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestinomialSection;
