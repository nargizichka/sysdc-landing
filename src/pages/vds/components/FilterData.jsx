import { Option, Select } from "@material-tailwind/react";

const filters = [
  {
    type: "select",
    label: "Davlatlar",
    options: [
      {
        label: "Uzbekistan",
        value: "uz",
        img: "https://flagcdn.com/w40/uz.png",
      },
      { label: "USA", value: "us", img: "https://flagcdn.com/w40/us.png" },
      { label: "Germany", value: "de", img: "https://flagcdn.com/w40/de.png" },
    ],
  },
  {
    type: "select",
    label: "Markaziy protsessor",
    options: [
      { label: "3.3 gigagertsli", img: "/images/vds/flash.svg" },
      { label: "3.3 gigagertsli", img: "/images/vds/flash.svg" },
      { label: "3.3 gigagertsli", img: "/images/vds/flash.svg" },
    ],
    image: "",
  },
  { type: "text", value: "Data markazi", },
  {
    type: "select",
    label: "Turlari",
    options: [
      { label: "Linux", img: "/images/vds/circle.png" },
      { label: "Linux", img: "/images/vds/circle.png" },
      { label: "Linux", img: "/images/vds/circle.png" },
    ],
  },
  {
    type: "select",
    label: "Muddati",
    options: ["12oyga", "24 oyga"],
  },
];

function FilterData() {
  return (
    <div className="px-10 bg-[#F5F6FA] pt-[26px] flex pb-[46px] justify-between rounded-[30px]">
      {filters.map((filter, idx) => {
        if (filter.type === "select") {
          return (
            <div key={idx} className="flex flex-col gap-1">
              <label className="text-lg font-medium text-[#A69D9D] ">
                {filter.label}
              </label>
              <Select label="" className="bg-white border-none rounded-[10px]">
                {filter.options.map((opt, i) =>
                  typeof opt === "string" ? (
                    <Option key={i} value={opt}>
                      {opt}
                    </Option>
                  ) : (
                    <Option key={i} value={opt.value}>
                      <div className="flex items-center gap-2.5">
                        <img
                          src={opt.img}
                          alt={opt.label}
                          className="w-[24px] h-[24px] rounded-full object-cover"
                        />
                        <span className=" font-medium text-[13px]">
                          {opt.label}
                        </span>
                      </div>
                    </Option>
                  )
                )}
              </Select>
            </div>
          );
        }
        if (filter.type === "text") {
          return (
            <div key={idx} className="text-sm text-gray-600 px-2 py-1">
              {filter.value}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

export default FilterData;
