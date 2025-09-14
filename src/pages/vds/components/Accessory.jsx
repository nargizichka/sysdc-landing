import { Card, CardBody, Typography } from "@material-tailwind/react";
import Title from "./Title";
import React from "react";

const data = [
  {
    title: "Kuchli protsessorlar",
    description: [
      "Biz zamonaviy server protsessorlaridan foydalanamiz:",
      " - Intel Xeon Gold 6448Y,",
      "- AMD Ryzen 9 7950X,",
      "- AMD EPYC 9654.",
    ],
  },
  {
    title: "Rahbarlardan hisoblash platformalari",
    description: "Supermicro, Intel, ASUS, Gigabyte va ASRock.",
  },
  {
    title: "Super tez disklar",
    description:
      "NVMe drayverlaridagi ma'lumotlar oddiy SSD-larga qaraganda 3-5 baravar tezroq yoziladi va o'qiladi ",
  },
  {
    title: "Tarmoqli kengligi",
    description:
      "Barcha tariflar uchun kanal kengligi soniyasiga 1 Gbit. Trafik cheklanmagan.",
  },
];

function Accessory() {
  return (
    <div>
      <Title text={"Biz bozordagi eng yaxshi uskunadan foydalanamiz"} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 ">
        {data.map((box, index) => {
          return (
            <Card key={index} className="bg-[#F5F6FA] pt-[6px] px-[6px] pb-4 md:pb-6 lg:pb-8 xl:pr-[110px] rounded-[30px] shadow-none text-black">
              <CardBody>
                <Typography variant="h5" className="text-[32px] mb-5">
                  {box.title}
                </Typography>
                <Typography variant="paragraph" className="text-lg">
                  {Array.isArray(box.description)
                    ? box.description.map((line, i) => (
                        <React.Fragment key={i}>
                          {line}
                          <br />
                        </React.Fragment>
                      ))
                    : box.description}
                </Typography>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default Accessory;
