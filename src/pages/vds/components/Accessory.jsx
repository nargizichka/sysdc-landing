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
      <div className="grid grid-cols-2 gap-5 ">
        {data.map((box, index) => {
          return (
            <Card key={index} className="bg-[#F5F6FA] pt-[6px] pl-[6px] pr-[210px] rounded-[30px] shadow-none text-black ">
              <CardBody>
                <Typography variant="h5" className=" text-5xl mb-5">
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
