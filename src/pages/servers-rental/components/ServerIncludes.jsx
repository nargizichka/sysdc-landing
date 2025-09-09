import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";
import React from "react";

{
  ("icon check");
}
function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="h-6 w-6"
    >
      {/* Круг с бордером */}
      <circle
        cx="12"
        cy="12"
        r="11"
        fill="none"
        stroke="#EE2F5E"
        strokeWidth="2"
      />

      {/* Галочка */}
      <path
        d="M6 12.5l4 4 8-9"
        fill="none"
        stroke="#EE2F5E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

{
  ("icon plus");
}
function PlusIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="h-6 w-6"
    >
      {/* Круг с бордером */}
      <circle
        cx="12"
        cy="12"
        r="11"
        fill="none"
        stroke="#000"
        strokeWidth="2"
      />

      {/* Плюс */}
      <line
        x1="12"
        y1="8"
        x2="12"
        y2="16"
        stroke="#000"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="8"
        y1="12"
        x2="16"
        y2="12"
        stroke="#000"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ServerIncludes() {
  return (
    <div className="mt-20 px-4">
      <div className="flex flex-col gap-9 justify-center">
        <div className="flex flex-col gap-3">
          <Typography
            variant="h2"
            className="leading-10 text-3xl sm:text-4xl md:text-5xl font-outfit font-semibold text-black text-center lg:text-left"
          >
            Server bilan bepul nima keladi va nima sotib olish mumkin
          </Typography>
        </div>

        <div className="flex flex-col justify-between w-full sm:flex-row  sm:justify-center md:justify-center lg:justify-between flex-wrap gap-4">
          <Card className="  max-w-[630px] min-h-[415px] p-8 bg-[#F5F6FA]">
            <CardHeader
              floated={false}
              shadow={false}
              color="transparent"
              className="m-0 rounded-none border-b border-white/10 pb-8 text-left"
            >
              <Typography
                variant="h2"
                color="black"
                className="mt-6 flex justify-start gap-1 text-3xl md:text-4xl font-semibold normal-case font-outfit"
              >
                Bepul
              </Typography>
            </CardHeader>
            <CardBody className="p-0">
              <ul className="flex flex-col gap-4">
                {[
                  "Kanal - 1Gb/s",
                  "Bitta IPv4 va IPv6 manzillari",
                  "Vesta CP yoki Brainy CP boshqaruv panellari",
                  "KVM konsollga erkin ruxsat",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4">
                    <span className="rounded-full border border-white/20 bg-white/20 p-1">
                      <CheckIcon />
                    </span>
                    <Typography className="font-normal text-xl md:text-2xl font-outfit text-black">
                      {item}
                    </Typography>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>

          <Card className=" max-w-[630px] min-h-[415px] p-8 bg-[#F5F6FA]">
            <CardHeader
              floated={false}
              shadow={false}
              color="transparent"
              className="m-0 rounded-none border-b border-white/10 pb-8 text-left"
            >
              <Typography
                variant="h2"
                color="black"
                className="mt-6 flex justify-start gap-1 font-outfit text-3xl md:text-4xl font-semibold normal-case"
              >
                Ko’proq sotib olishingiz mumkin
              </Typography>
            </CardHeader>
            <CardBody className="p-0">
              <ul className="flex flex-col gap-4">
                {[
                  "Kanal - 40 Gbs",
                  "Bitta IPv4 va IPv6 manzillarining istalgan soni",
                  "ISP manager boshqaruv paneli",
                  "Tarmoq drayveri - 30 TB gacha",
                  "DDoS himoyasi",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4">
                    <span className="rounded-full border border-white/20 bg-white/20 p-1">
                      <PlusIcon />
                    </span>
                    <Typography className="font-normal text-xl md:text-2xl font-outfit text-black">
                      {item}
                    </Typography>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default ServerIncludes;
