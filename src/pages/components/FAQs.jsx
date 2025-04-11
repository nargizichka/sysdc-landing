import React, { useState } from "react";
import { Typography } from "@material-tailwind/react";
import { DownArrowIcon } from "./icons";

const faqData = [
  {
    question: "Web-hosting nima va u qanday ishlaydi?",
    answer:
      "Web-hosting bu sizning veb-saytingiz fayllarini serverda saqlab, internet orqali foydalanuvchilarga ulanishni ta'minlaydigan xizmatdir. Saytga kirgan foydalanuvchi brauzer orqali serverdagi ma'lumotlarga murojaat qiladi.",
  },
  {
    question: "Shared hosting bizning saytimiz uchun to'g'ri tanlovmi?",
    answer:
      "Agar siz kichik yoki o'rta hajmdagi saytga ega bo'lsangiz va yuqori trafik talab qilinmasa, shared hosting arzon va qulay tanlov bo'lishi mumkin. Ammo resurslar boshqa saytlar bilan bo'lishiladi.",
  },
  {
    question: "Mavjud domenimni SYSDC.uz xizmatlariga ulashim mumkinmi?",
    answer:
      "Ha, mavjud domeningizni SYSDC.uz hosting xizmatlariga ulashingiz mumkin. Buning uchun domeningiz DNS sozlamalarini kerakli ma'lumotlarga moslab o'zgartirishingiz kifoya.",
  },
  {
    question: "Xostingim xavfsiz ekanligini qanday bilsam bo'ladi?",
    answer:
      "Xosting xavfsizligini tekshirish uchun SSL sertifikati, fayl va ma'lumotlar zaxiralash, DDoS himoyasi, va xavfsizlik monitoringi kabi xizmatlar mavjudligiga e'tibor bering.",
  },
];

const FAQCard = ({ question, answer }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div
      className={` border-t-[3px] border-t-[#EAEDF9] cursor-pointer transition-all p-3 lg:py-10 ${
        isExpanded ? "bg-gray-50/50 rounded-b-2xl shadow-sm" : "bg-white"
      }`}
      onClick={toggleExpand}
    >
      <div className="flex items-center justify-between transition-all duration-300">
        <Typography
          variant="h1"
          className=" text-xs font-normal lg:text-[28px] font-outfit select-none leading-8"
        >
          {question}
        </Typography>
        <span
          className={`${
            isExpanded ? "rotate-180" : "rotate-0"
          } transition-all duration-300`}
        >
          <DownArrowIcon />
        </span>
      </div>

      <p
        className={`overflow-hidden transition-all duration-500 ease-in-out mt-2 text-[10px] lg:text-base font-normal text-black select-none font-outfit ${
          isExpanded ? "max-h-14 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {answer}
      </p>
    </div>
  );
};

const FAQs = () => {
  return (
    <div className="max-w-[1440px] mx-auto w-full p-6 lg:px-20 mt-7">
      <Typography
        variant="h1"
        className="font-semibold text-2xl lg:text-[50px] mb-[40px] font-outfit"
      >
        Ko'p so'raladigan savollar
      </Typography>
      <ul className="flex 2xl:flex-nowrap justify-center flex-col lg:flex-row">
        <li className="flex flex-col">
          {faqData.map((faq, index) => (
            <FAQCard key={index} question={faq.question} answer={faq.answer} />
          ))}
        </li>
      </ul>
    </div>
  );
};

export default FAQs;
