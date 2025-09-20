import { Button, Typography } from "@material-tailwind/react";
// import Image from "next/image";
import { useTranslation } from "react-i18next";

function HeroSection() {
  const { t } = useTranslation();
  return (
    <div className="max-w-[1440px] mx-auto mb-6 lg:mb-8  w-full bg-white">
      <div className="relative flex items-center justify-center lg:justify-between lg:pl-[90px] lg:pr-[103px] lg:rounded-[40px] bg-transparent lg:bg-black text-white md:justify-between">
        <div className="relative z-10 w-full lg:w-[545px] overflow-hidden flex flex-col items-center justify-center lg:items-start pt-[73px] pb-[90px] px-7  lg:px-0 lg:py-14">
          <Typography
            as="h1"
            className="font-bold lg:font-extrabold font-outfit text-2xl lg:text-6xl flex flex-col items-center lg:items-start gap-[6px]"
          >
            <span>{t('hero_title1')}</span>
            <span>{t('hero_title2')}</span>
          </Typography>
          <Typography
            as="p"
            className="font-inter font-semibold text-sm lg:text-lg text-center lg:text-start mt-6 lg:mt-[10px]"
          >
            {t('hero_desc')}
          </Typography>
          <div className="flex gap-[12px] mt-10 lg:mt-20">
            <Button
                className="
    font-inter
    text-sm
    capitalize
    inline-block
    rounded-full
    bg-custom-pink
    font-semibold
    border-none
    shadow-md
    opacity-100
    p-[14px_26px]
    transition-all duration-300 ease-in-out
    hover:scale-105 hover:shadow-lg
    active:scale-95
    min-w-[70px] h-[28px] text-[10px] px-2 py-1     /* xs (default) */
    sm:min-w-[85px] sm:h-[32px] sm:text-xs sm:px-3 sm:py-1
    md:min-w-[100px] md:h-[38px] md:text-sm md:px-4 md:py-1.5
    lg:min-w-[115px] lg:h-[45px] lg:text-sm lg:px-5 lg:py-2
    xl:min-w-[150px] xl:h-[59px] xl:text-base xl:px-6 xl:py-2
  "
                style={{ angle: '0deg' }}
                onClick={() => window.open('https://t.me/SYSDC_HelpBot', '_blank')}
            >
  <span className="text-[14px] leading-[18px]">
    {t('hero_contact')}
  </span>
            </Button>

            {/*<Button*/}
           {/*  className="font-inter text-xs capitalize flex items-center justify-center w-[114px] h-[44px] rounded-[22px] bg-black border border-white font-semibold shadow-none p-[13px_22px]"*/}
           {/*  >*/}
           {/*      <span className="text-[9px] font-medium whitespace-nowrap">*/}
           {/*               {t('hero_more')}*/}
           {/*        </span>*/}
           {/*</Button>*/}

          </div>
        </div>
        <div
          className="
    hidden lg:block
    absolute top-0 right-10
    w-[375px] h-[392px]
    bg-[url('/images/HeroBack.jpeg')] bg-cover bg-center
  "
        ></div>
        <div
          className="block lg:hidden w-full h-full absolute bg-cover blur-sm bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/HeroBack.jpeg')" }}
        ></div>
      </div>
    </div>
  );
}
export default HeroSection;
