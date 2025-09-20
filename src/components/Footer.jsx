import { Button, Typography } from "@material-tailwind/react";
import {
  LogoIconBlack,
  InstagramIcon,
  TwitterIcon,
  FaceBookIcon,
  TelegramIcon,
} from "./icons";
import { useTranslation } from "react-i18next";

// import Link from "next/link";
import { useEffect, useState } from "react";

// const linksMiddle = [
//   { name: "Domen", href: "#" },
//   { name: "Hosting", href: "#" },
//   { name: "Server", href: "#" },
//   { name: "VPS/VDS", href: "#" },
//   { name: "SMS", href: "#" },
//   { name: "SSL sertifikat", href: "#" },
// ];


const socialIcons = [TelegramIcon, InstagramIcon, TwitterIcon, FaceBookIcon];

function Footer() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 960);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const { t } = useTranslation();

  return (
    <footer className="max-w-[1440px] mx-auto mt-[120px] lg:mb-[90px] w-full bg-white">
      <div className="flex flex-col lg:flex-row flex-wrap justify-center px-6 py-8 lg:px-[60px] lg:py-[50px] rounded-t-[20px] sm:rounded-[40px] bg-black text-white gap-y-6 gap-x-12 text-center md:justify-between">
        <div className="flex flex-col lg:justify-between items-start gap-y-6">
          <LogoIconBlack isMobile={isMobile} />
          <div className="w-full  flex flex-col items-end lg:items-start gap-y-6 lg:gap-y-5">
            <Typography
              as="h1"
              className="w-full lg:w-fit font-semibold text-xl font-outfit leading-[100%] lg:text-[30px] flex flex-col items-start"
            >
              <span>200K mijozlar bizga ishonishgan.</span>
              <span>Siz ham bizga qo&apos;shiling!</span>
            </Typography>
            <Button className="text-xs p-0 font-inter lg:text-base inline-block w-[86px] rounded-full bg-white text-black font-semibold border-none shadow-none
            w-[70px] h-[28px] text-[10px] px-2 py-1     /* xs (default) */
    sm:w-[85px] sm:h-[32px] sm:text-xs sm:px-3 sm:py-1
    md:w-[100px] md:h-[38px] md:text-sm md:px-4 md:py-1.5
    lg:w-[115px] lg:h-[45px] lg:text-sm lg:px-5 lg:py-2
    xl:w-[125px] xl:h-[59px] xl:text-base xl:px-6 xl:py-2">
              <span>   {t('login')}</span>
            </Button>
          </div>
        </div>
        {/*<ul className="flex flex-col flex-wrap items-start gap-[14px] lg:gap-y-4 font-outfit">*/}
        {/*  {linksMiddle.map((link) => (*/}
        {/*    <li key={link.name}>*/}
        {/*      <Link*/}
        {/*        href={link.href}*/}
        {/*        className="font-normal text-2xl transition-colors hover:text-blue-500 focus:text-blue-500"*/}
        {/*      >*/}
        {/*        {link.name}*/}
        {/*      </Link>*/}
        {/*    </li>*/}
        {/*  ))}*/}
        {/*</ul>*/}
        <div className="lg:content-end gap-y-6">
          <ul className="mt-[90px]  lg:m-0 flex items-center gap-8 lg:gap-[22px] justify-end">
            {socialIcons.map((Icon, index) => (
              <Typography
                key={index}
                as="a"
                href="#"
                className="font-semibold text-[30px] flex flex-col items-start"
              >
                <Icon key={index} isMobile={isMobile} />
              </Typography>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
