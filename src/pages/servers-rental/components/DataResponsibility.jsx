import { Button, Typography } from "@material-tailwind/react";
import Image from "next/image";
import React from "react";

function DataResponsibility() {
  return (
    <div className="mt-20 px-4">
      <div className="flex flex-col gap-9 justify-center">
        <div className="flex flex-col gap-3">
          <Typography
            variant="h2"
            className="leading-10 text-3xl sm:text-4xl md:text-5xl font-outfit font-semibold text-black text-center lg:text-left"
          >
            Biz ma’lumotlar markazlari, serverlar va ular bo’yicha ma’lumotlar
            uchun javobgarmiz
          </Typography>
        </div>

        {""}
        <div className="flex items-center justify-between flex-wrap gap-4 sm:justify-center">
          <div className="flex flex-col items-start gap-6 px-4 py-8 md:p-8 w-full   max-w-[610px] md:min-h-[415px] bg-[#F5F6FA] rounded-3xl">
            <Image
              width={80}
              height={80}
              src="/photos/servers-rental-photos/tier3.svg"
              alt="dataplace"
              className="w-[60px] h-[60px] lg:w-[80px] lg:h-[80px]"
            />
            <div className="flex flex-col items-start justify-between gap-3">
              <Typography
                variant="h3"
                className="text-[28px] sm:text-[30px] md:text-[32px] font-outfit font-medium text-black"
              >
                TIER III ma’lumotlar ma’lumotlar markazlari
              </Typography>
              <Typography
                variant="lead"
                className="text-xl sm:text-2xl font-outfit font-normal text-black"
              >
                Biz Rossiyadagi ishonchli ma’lumotlar markazlariga
                infratuzilmani joylashtiramiz
              </Typography>
            </div>
          </div>

          <div className="flex flex-col items-start gap-6 px-4 py-8 md:p-8 w-full   max-w-[610px] md:min-h-[415px] bg-[#F5F6FA] rounded-3xl">
            <Image
              width={80}
              height={80}
              src="/photos/clock.svg"
              alt="cpu"
              className="w-[60px] h-[60px] lg:w-[80px] lg:h-[80px]"
            />
            <div className="flex flex-col items-start justify-between gap-3">
              <Typography
                variant="h3"
                className="text-[28px] sm:text-[30px] md:text-[32px] font-outfit font-medium text-black"
              >
                Yuqori <br className="hidden md:flex"/>
                ish vaqti
              </Typography>
              <Typography
                variant="lead"
                className="text-xl sm:text-2xl font-outfit font-normal text-black"
              >
                Biz yuqori noto’g’ri bardoshlik kafolat beramiz. <br />
                <span className="text-[#EE2F5E]">SLA </span> mavjudligi 99.98%
                ni tashkil etadi
              </Typography>
            </div>
          </div>
        </div>
        {""}
        <div className="relative overflow-hidden flex flex-col items-start justify-between gap-6 mt-10 mb-5 min-h-[360px] bg-[#F5F6FA] py-8 px-5 sm:px-7 rounded-3xl">
          <div className="flex items-end justify-between flex-wrap gap-6 sm:gap-7 xl:gap-28 w-full max-w-[1200px]">
            <div className="flex flex-col items-start  max-w-full  min-h-[100px] gap-4">
              <Typography
                variant="h2"
                className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[40px] xl:text-5xl font-outfit font-semibold text-black"
              >
                Shaxsiy ma’lumotlar xavfsiz
              </Typography>

              <Typography
                variant="lead"
                className="text-base sm:text-lg md:text-xl lg:text-2xl font-outfit text-black"
              >
                Biz barcha Rossiya va xalqaro ma’lumotlarni muhofaza qilish
                talablariga rioya qilamiz:
              </Typography>
            </div>
          </div>

          <div className="flex items-center justify-center flex-wrap gap-4 w-full">
            {[
              {
                text: "152-FZ",
                info: "Foydalanuvchilarning shaxsiy ma’lumotlarini saqlash va qayta ishlash to’g’risida Rossiya Federatsiyasining Federal qonuni",
              },
              {
                text: "PCI DSS",
                info: "VISA va Mastercard xalqaro shaxsiy ma’lumotlari xavfsizligi standartlari",
              },
              {
                text: "ISO",
                info: "Ma’lumotlar markazini loyihalash uchun xalqaro standartlar ",
              },
              {
                text: "GDPR",
                info: "Yevropa Ittifoqining ma’lumotlarni muhofaza qilish to’g’risidagi nizomi ",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-start gap-4 p-5 sm:p-6 bg-[#FFFFFF] rounded-3xl w-full sm:w-[calc(50%-8px)] lg:w-[285px] md:min-h-[270px]"
              >
                <Typography
                  variant="h3"
                  className="text-base sm:text-lg md:text-xl lg:text-3xl font-outfit font-medium text-[#EE2F5E]"
                >
                  {item.text}
                </Typography>

                <Typography
                  variant="small"
                  className="text-base  md:text-lg lg:text-lg font-outfit font-normal text-[#000000] leading-6"
                >
                  {item.info}
                </Typography>
              </div>
            ))}
          </div>

          <div className=" flex items-center justify-between gap-5">
            <Image
              width={56}
              height={56}
              src="/photos/servers-rental-photos/Ellipse.svg"
              alt="Ellipse"
              className="w-10 h-10  lg:w-14 lg:h-14"
            />
            <Typography
              variant="small"
              className="text-base  md:text-lg lg:text-lg font-outfit font-normal text-[#000000] leading-6"
            >
              Yevropa Ittifoqi bilan ishlaydiganlar uchun: Bizning ma’lumotlar
              markazlarimiz Yevropa Ittifoqining GDPR ma’lumotlarni muhofaza
              qilish <br /> talablarini inobatga olgan holda qurilgan
            </Typography>
          </div>
        </div>
        {""}
        <div className="cards flex items-center justify-between md:justify-center flex-wrap  gap-4 ">
          {[
            {
              img: "/photos/servers-rental-photos/arxitektura.svg",
              title: "Xatolarga chidamli arxitektura",
              text: (
                <>
                  O’z dizaynimiz bo’yicha mintaqaviy mustaqil infratuzilmani
                  boshqarish klasteri. Uch marta klaster zaxirasi asosiy
                  boshqaruv markazi ishlamay qolsa ham, zaxira nusxalaridan biri
                  darhol uni zaxiralaydi.
                </>
              ),
            },
            {
              img: "/photos/servers-rental-photos/ddosSafety.svg",
              title: "DDoS himoyasi",
              text: "Biz barcha muhim qatlamlarda hujumlardan himoya qilamiz: tarmoq L3, transport L4 va L7 dastur sathlari. Himoya alohida xarid qilinadi.",
            },
            {
              img: "/photos/servers-rental-photos/bughunt.svg",
              title: "Monitoring va bughunting",
              text: (
                <>
                  Biz infratuzilma mavjudligini kuzatamiz. Biz xizmatlarni
                  xatolar va zaifliklar uchun sinovdan o’tkazamiz. <br />
                  <br />
                  Xato bounty dasturi bo’yicha xatolar uchun 500 ming rublgacha
                  to’laymiz.
                </>
              ),
            },
          ].map(({ img, title, text }, index) => (
            <div
              key={index}
              className="flex flex-col items-start gap-6 px-4 py-8 md:p-8 bg-[#F5F6FA] rounded-3xl md:min-h-[487px] max-w-[400px] "
            >
              <Image
                width={64}
                height={64}
                src={img}
                alt={title}
                className="w-14 h-14  lg:w-16  lg:h-16"
              />
              <div className="flex flex-col items-start justify-between gap-6">
                <Typography
                  variant="h3"
                  className="text-xl w-full  md:text-2xl lg:text-[32px] font-outfit font-medium leading-9 text-black "
                >
                  {title}
                </Typography>
                <Typography
                  variant="small"
                  className="text-base md:text-lg lg:text-xl leading-8  font-outfit font-normal  text-black"
                >
                  {text}
                </Typography>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DataResponsibility;
