import React from "react";
import SectionTitle from "../../components/SectionTitle";
import { useSelector } from "react-redux";

function Education() {
  const [selectedItemIndex, setSelectedItemIndex] = React.useState(0);
  const { portfolioData } = useSelector((state) => state.root);
  const { educations } = portfolioData;

  return (
    <div>
      <SectionTitle title="Education" />

      <div className="flex bg-primary py-10 gap-20 sm:flex-col mx-32 sm:mx-5">
        
        <div className="flex flex-col gap-5 border-l-2 border-[#135e4c82] w-1/3 sm:flex-row sm:overflow-x-scroll sm:w-full">
          {educations.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedItemIndex(index)}
              className="cursor-pointer"
            >
              <h1
                className={`text-xl px-5 ${
                  selectedItemIndex === index
                    ? "text-tertiary border-tertiary border-l-4 -ml-[3px] bg-[#1a7f5a38] py-3"
                    : "text-white"
                }`}
              >
                {item.period}
              </h1>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE – DETAILS */}
        <div>
          <h1 className="text-secondary text-2xl">
            {educations[selectedItemIndex].degree}
          </h1>
          <h1 className="text-tertiary text-2xl">
            {educations[selectedItemIndex].institution}
          </h1>
          <h1 className="text-white text-2xl">
            {educations[selectedItemIndex].description}
          </h1>
        </div>
      </div>
    </div>
  );
}

export default Education;
