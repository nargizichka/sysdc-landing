import {
  Typography,
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";
import React from "react";

function Icon({ id, open }) {
  return (
    <span
      className={`flex items-center justify-center h-10 w-10 border border-gray-300 rounded-full transition-transform ${
        id === open ? "rotate-180" : ""
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
        />
      </svg>
    </span>
  );
}

/*************  ✨ Windsurf Command ⭐  *************/
/**

/*******  a552bc49-ae4b-4955-bd8c-b45e21be4023  *******/ function FAQs() {
  const [open, setOpen] = React.useState(0);

  const handleOpen = (value) => setOpen(open === value ? 0 : value);

  return (
    <div className="pt-2 mt-8 mb-8">
      <div className="savol-javob flex flex-col gap-6">
        <Typography
          variant="h2"
          className="text-3xl sm:text-4xl md:text-5xl font-outfit font-semibold text-[#020F15] "
        >
          Ko‘p so‘raladigan savollar
        </Typography>

        <div className="">
          <Accordion open={open === 1} icon={<Icon id={1} open={open} />}>
            <AccordionHeader
              onClick={() => handleOpen(1)}
              className="font-outfit text-xl sm:text-2xl md:text-[20px] lg:text-[24px] font-medium text-[#020F15] py-2 px-2"
            >
              Ajratilgan server nima?
            </AccordionHeader>
            <AccordionBody className="font-outfit text-base sm:text-lg md:text-[16px] lg:text-[18px] font-medium text-[#020F15] py-1 px-2">
              We&apos;re not always in the position that we want to be at.
              We&apos;re constantly growing. We&apos;re constantly making
              mistakes. We&apos;re constantly trying to express ourselves and
              actualize our dreams.
            </AccordionBody>
          </Accordion>

          <Accordion open={open === 2} icon={<Icon id={2} open={open} />}>
            <AccordionHeader
              onClick={() => handleOpen(2)}
              className="font-outfit text-xl sm:text-2xl md:text-[20px] lg:text-[22px] font-medium text-[#020F15] py-2 px-2"
            >
              Sizga qachon maxsus server kerak?
            </AccordionHeader>
            <AccordionBody className="font-outfit text-base sm:text-lg md:text-[16px] lg:text-[18px] font-medium text-[#020F15] py-1 px-2">
              We&apos;re not always in the position that we want to be at.
              We&apos;re constantly growing. We&apos;re constantly making
              mistakes. We&apos;re constantly trying to express ourselves and
              actualize our dreams.
            </AccordionBody>
          </Accordion>

          <Accordion open={open === 3} icon={<Icon id={3} open={open} />}>
            <AccordionHeader
              onClick={() => handleOpen(3)}
              className="font-outfit text-xl sm:text-2xl md:text-[20px] lg:text-[22px] font-medium text-[#020F15] py-2 px-2"
            >
              Siz server boshqarishni o’z zimmangizga olishingiz mumkinmi?
            </AccordionHeader>
            <AccordionBody className="font-outfit text-base sm:text-lg md:text-[16px] lg:text-[18px] font-medium text-[#020F15] py-1 px-2">
              We&apos;re not always in the position that we want to be at.
              We&apos;re constantly growing. We&apos;re constantly making
              mistakes. We&apos;re constantly trying to express ourselves and
              actualize our dreams.
            </AccordionBody>
          </Accordion>

          <Accordion open={open === 4} icon={<Icon id={4} open={open} />}>
            <AccordionHeader
              onClick={() => handleOpen(4)}
              className="font-outfit text-xl sm:text-2xl md:text-[20px] lg:text-[22px] font-medium text-[#020F15] py-2 px-2"
            >
              Buning uchun to’lashdan oldin serverni sinab ko’rishimiz mumkinmi?
            </AccordionHeader>
            <AccordionBody className="font-outfit text-base sm:text-lg md:text-[16px] lg:text-[18px] font-medium text-[#020F15] py-1 px-2">
              We&apos;re not always in the position that we want to be at.
              We&apos;re constantly growing. We&apos;re constantly making
              mistakes. We&apos;re constantly trying to express ourselves and
              actualize our dreams.
            </AccordionBody>
          </Accordion>
        </div>
      </div>
    </div>
  );
}

export default FAQs;
