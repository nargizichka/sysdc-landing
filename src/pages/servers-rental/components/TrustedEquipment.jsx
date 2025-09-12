import {
  Card,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";
import React from "react";

function TrustedEquipment() {
  const cards = [
    {
      text: "Kuchli protsessorlar",
      title: (
        <>
          Biz zamonaviy server protsessorlaridan foydalanamiz: <br />
          -Intel Xeon Gold 6230R 2.8 GHz,
          <br />
          -AMD EPYC 750 3.3 GHz,
          <br /> -Intel i9-9900KF 5.0 GHz
        </>
      ),
      img: "/photos/servers-rental-photos/cpu.png",
      size: {
        base: "180px 160px",
        sm: "220px 200px",
        md: "240px 221px",
      },
    },
    {
      text: "Yetakchilarning hisoblash platformalari ",
      title: "Server platformalari Supermicro, Intel, Gigabyte va ASRock.",
      img: "/photos/servers-rental-photos/percent.png",
      size: {
        base: "200px 200px",
        sm: "230px 230px",
        md: "243px 243px",
      },
    },
    {
      text: "Yuqori tezlikdagi kanal",
      title: (
        <>
          Asosiy kanal kengligi 1 Gbps ni <br /> tashkil etadi va 10 Gbps gacha{" "}
          <br />
          oshirilishi mumkin. <br /> Biz transportni cheklamaymiz va portlarni
          to’smaymiz
        </>
      ),
      img: "/photos/servers-rental-photos/clock.png",
      size: {
        base: "190px 190px",
        sm: "220px 220px",
        md: "238px 238px",
      },
    },
    {
      text: "Ultra - tez disklar",
      title: (
        <>
          NVMe <br /> draylardagi ma’lumotlar <br /> an’anaviy SSD larga <br />
          qaraganda 3-5 marta tezroq <br /> yoziladi va o’qiladi
        </>
      ),
      img: "/photos/servers-rental-photos/disk.png",
      size: {
        base: "200px 200px",
        sm: "240px 240px",
        md: "264px 264px",
      },
    },
  ];

  return (
    <div className="mt-20 px-4">
      <div className="flex flex-col gap-9 justify-center">
        <div className="flex flex-col gap-3">
          <Typography
            variant="h2"
            className="leading-10 text-3xl sm:text-4xl md:text-5xl font-outfit font-semibold text-black text-center lg:text-left"
          >
            Biz faqat eng yaxshi va tasdiqlangan uskunalardan foydalanamiz
          </Typography>
        </div>

        <div className="w-full py-8">
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2 justify-items-center">
            {cards.map((card, index) => (
              <Card
                key={index}
                shadow={false}
                className="h-auto w-full lg:max-w-[630px] min-h-[545px] sm:min-h-[455px] md:min-h-[405px] lg:min-h-[592px] xl:min-h-[545px] bg-[#F5F6FA] bg-no-repeat bg-right-bottom flex items-start rounded-3xl py-2 md:p-5"
                style={{
                  backgroundImage: `url('${card.img}')`,
                  backgroundSize: `clamp(${card.size.base}, 10vw, ${card.size.md})`,
                }}
              >
                <div className="flex flex-col mt-4">
                  <CardHeader
                    floated={false}
                    shadow={false}
                    color="transparent"
                  >
                    <Typography
                      variant="h1"
                      className="mb-2 font-medium text-3xl sm:text-4xl lg:text-5xl leading-snug font-outfit text-[#000000] text-left"
                    >
                      {card.text}
                    </Typography>
                  </CardHeader>
                  <CardBody className="">
                    <Typography
                      variant="lead"
                      className="font-normal text-lg sm:text-xl lg:text-2xl font-outfit text-[#000000]  max-w-[417px] leading-relaxed h-full"
                    >
                      {card.title}
                    </Typography>
                  </CardBody>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrustedEquipment;
