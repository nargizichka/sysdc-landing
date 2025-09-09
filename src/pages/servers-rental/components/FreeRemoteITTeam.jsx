import { Button, Typography } from "@material-tailwind/react";
import Image from "next/image";
import React from "react";

function FreeRemoteITTeam() {
  const cards = [
    {
      title: "Biz loyihangizni tekshiramiz",
      text: (
        <>
          Biz sizning loyihangizni o’rganib chiqamiz va sizga kerakli variantni
          taklif qilamiz - ishlash, byudjet yoki boshqa so’rov bo’yicha.
        </>
      ),
      img: "/photos/servers-rental-photos/checkmark.svg",
    },
    {
      title: "Serverga texnik xizmat ko’rsatish butunlay biz zimmamizda",
      text: (
        <>
          Biz serverning ish holatini kuzatamiz va tezda uskunani “yemiruvchi”
          yoki ishlamay qoladigan uskunani almashtiramiz
        </>
      ),
      img: "/photos/servers-rental-photos/technikHelp.svg",
    },

    {
      title: "Shaxsiy menejer",
      text: (
        <>
          U muammoni o’zi hal qiladi yoki so’rovni to’g’ri xodimga yo’naltiradi.
          Moskvada ish vaqtida aloqada.
        </>
      ),
      img: "/photos/user.svg",
    },
    {
      title: "Ustuvor texnik yordam",
      text: (
        <>
          Chatda, tezkor messenjerlarda, ijtimoiy tarmoqlarda va boshqaruv
          panelining chiptalari. Har qanday vaqtda, hatto kechasi va bayramlarda
          ham aloqada bo’ling.
        </>
      ),
      img: "/photos/servers-rental-photos/call.svg",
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
            Nafaqat qo’llab-quvvatlash xizmati, balki bepul masofadagi IT -
            jamoa
          </Typography>
        </div>

        {""}
        <div className="flex items-center justify-between flex-wrap gap-4 sm:justify-center">
          {cards.map((card, index) => (
            <div
              key={index}
              className="flex flex-col items-start gap-6 px-4 py-8 md:p-8 w-full   max-w-[610px] md:min-h-[415px] bg-[#F5F6FA] rounded-3xl"
            >
              <Image
                width={80}
                height={80}
                src={`${card.img}`}
                alt="dataplace"
                className=" w-[60px] h-[60px] lg:w-[80px] lg:h-[80px]"
              />
              <div className="flex flex-col items-start justify-between gap-3">
                <Typography
                  variant="h3"
                  className="text-[28px] sm:text-[30px] md:text-[32px] font-outfit font-semibold  text-black"
                >
                  {card.title}
                </Typography>
                <Typography
                  variant="lead"
                  className="text-xl sm:text-2xl font-outfit font-normal max-w-[482px] text-black"
                >
                  {card.text}
                </Typography>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center">
          <Button
            className={`flex items-center justify-center normal-case font-outfit font-medium text-2xl w-[352px] h-16 bg-[#EE2F5E] text-white`}
          >
            Konsultatsiya oling
          </Button>
        </div>
      </div>
    </div>
  );
}

export default FreeRemoteITTeam;
