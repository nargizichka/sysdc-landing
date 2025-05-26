import { Typography } from "@material-tailwind/react";
import Image from "next/image";
import React from "react";

function PartnerBrands() {
  const brandImages = [
    "Oson.png",
    "Payme.png",
    "Upay.png",
    "Uzum.png",

    "Oson.png",
    "Payme.png",
  ];

  return (
    <div className="mt-20 px-4 overflow-hidden">
      <div className="flex flex-col gap-9 justify-center">
        {/* Заголовка */}
        <div className="flex flex-col gap-3">
          <Typography
            variant="h2"
            className="leading-10 text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-outfit font-semibold text-black text-center lg:text-left"
          >
            Yirik brendlar biz bilan ishlaydi
          </Typography>
        </div>

        {/* Scrolling logos */}
        <div className="relative w-full mt-10 overflow-hidden">
          <div className="flex w-max gap-10 animate-scroll">
            {[...brandImages, ...brandImages].map((image, index) => (
              <Image
                width={197}
                height={83}
                key={index}
                src={`/photos/partners/${image}`}
                alt={`Partner ${index + 1}`}
                className="w-[150px] sm:w-[170px] lg:w-[197px] h-[83px] shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PartnerBrands;
