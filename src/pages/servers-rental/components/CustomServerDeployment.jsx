import { Button, Typography } from "@material-tailwind/react";
import Image from "next/image";
import React, { useState } from "react";

function CustomServerDeployment() {
  const [selectedPlan, setSelectedPlan] = useState("Ajratishlar:");
  return (
    <div className="mt-20 ">
      <div className="flex flex-col gap-9 justify-center">
        {/* Заголовки */}
        <div className="flex flex-col gap-3">
          <Typography
            variant="h2"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-outfit font-semibold text-black text-center lg:text-left"
          >
            Toza server yoki tayyor qurilish kerakmi?
          </Typography>
          <Typography
            variant="lead"
            className="text-lg sm:text-xl md:text-2xl lg:text-2xl font-outfit font-medium text-black text-center lg:text-left"
          >
            Operatsion tizimni yoki boshqaruv panelini tanlang va biz ui darhol
            serveringizga o’rnatamiz:
          </Typography>
        </div>

        <div className="buttons flex justify-center items-center mt-8 gap-4">
          <div className="two-buttons flex flex-col sm:flex-row gap-5">
            <Button
              onClick={() => setSelectedPlan("Ajratishlar:")}
              className={`flex items-center justify-center text-black bg-[#f5f6fa] normal-case font-outfit font-medium text-2xl  w-[229px] h-16 `}
            >
              Ajratishlar:
            </Button>
            <Button
              onClick={() => setSelectedPlan("Dastur")}
              className={`flex items-center justify-center normal-case font-outfit font-medium text-2xl w-[229px] h-16 bg-[#EE2F5E] text-white`}
            >
              Dastur
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mx-auto">
          {[
            "wordpress",
            "1C",
            "joomla",
            "drupal",
            "modX",
            "opencart",
            "prestashop",
            "django",
            "netcat",
            "drupalbb",
            "mediawiki",
            "opencart",
          ].map((name, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 bg-[#F5F6FA] rounded-3xl
        w-[100px] h-[100px]
        sm:w-[140px] sm:h-[140px]
        md:w-[160px] md:h-[160px]
        lg:w-[197px] lg:h-[197px]"
            >
              <Image
                width={87}
                height={111}
                src={`/photos/${name}.svg`}
                alt={name}
                className="w-[40px] h-[50px]
          sm:w-[60px] sm:h-[70px]
          md:w-[70px] md:h-[90px]
          lg:w-[87px] lg:h-[111px]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CustomServerDeployment;
