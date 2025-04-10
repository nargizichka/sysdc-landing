import React, { useState } from "react";
import { Typography } from "@material-tailwind/react";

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

const downArrow = () => {
  return (
    <svg
      className="scale-75 lg:scale-100"
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="0.5"
        y="0.5"
        width="59"
        height="59"
        rx="29.5"
        fill="#F5F6FA"
        fillOpacity="0.4"
      />
      <rect x="0.5" y="0.5" width="59" height="59" rx="29.5" stroke="#EAEDF9" />
      <mask
        id="mask0_698_7397"
        style={{ maskType: "alpha" }}
        maskUnits="userSpaceOnUse"
        x="13"
        y="13"
        width="34"
        height="34"
      >
        <rect x="13" y="13" width="34" height="34" fill="#D9D9D9" />
      </mask>
      <g mask="url(#mask0_698_7397)">
        <path
          d="M29.9995 34.2147C29.8106 34.2147 29.6335 34.1852 29.4682 34.1262C29.303 34.0671 29.1495 33.9668 29.0078 33.8251L22.4911 27.3085C22.2314 27.0487 22.1016 26.7182 22.1016 26.3168C22.1016 25.9154 22.2314 25.5849 22.4911 25.3251C22.7509 25.0654 23.0814 24.9355 23.4828 24.9355C23.8842 24.9355 24.2148 25.0654 24.4745 25.3251L29.9995 30.8501L35.5245 25.3251C35.7842 25.0654 36.1148 24.9355 36.5161 24.9355C36.9175 24.9355 37.2481 25.0654 37.5078 25.3251C37.7675 25.5849 37.8974 25.9154 37.8974 26.3168C37.8974 26.7182 37.7675 27.0487 37.5078 27.3085L30.9911 33.8251C30.8495 33.9668 30.696 34.0671 30.5307 34.1262C30.3655 34.1852 30.1884 34.2147 29.9995 34.2147Z"
          fill="#292929"
        />
      </g>
    </svg>
  );
};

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
          {downArrow()}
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
