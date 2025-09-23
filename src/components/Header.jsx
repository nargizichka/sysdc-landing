'use client';

import React from "react";
import {
  ThemeProvider,
  Collapse,
  Typography,
  Button,
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
} from "@material-tailwind/react";

import { ChevronDownIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { useTranslation } from "react-i18next";

// 🔹 Language Menu
function LanguageMenu({ lang, setLang, openMenu, setOpenMenu }) {
  const { i18n } = useTranslation();
  const languages = [
    { code: "uz", display: "O'zbek", flag: "/flags/uzbekistan.svg" },
    { code: "uzc", display: "O'zbek (krill)", flag: "/flags/uzbekistan.svg" },
    { code: "en", display: "English", flag: "/flags/united-states.svg" },
    { code: "ru", display: "Русский", flag: "/flags/russia.svg" },
  ];

  const currentLang = languages.find((l) => l.code === lang) || languages[0];
  const handleLanguageChange = (langCode) => {
    setLang(langCode);
    i18n.changeLanguage(langCode);
    if (typeof window !== "undefined") {
      localStorage.setItem("lang", langCode);
    }
  };

  return (
      <Menu open={openMenu} handler={setOpenMenu}>
        <MenuHandler>
          <Button
              size="md"
              variant="text"
              className="flex items-center gap-2 font-inter text-base font-semibold justify-center
            w-[70px] h-[28px] text-[10px] px-2 py-1
            sm:w-[85px] sm:h-[32px] sm:text-xs sm:px-3 sm:py-1
            md:w-[100px] md:h-[38px] md:text-sm md:px-4 md:py-1.5
            lg:w-[115px] lg:h-[45px] lg:text-sm lg:px-5 lg:py-2
            xl:w-[125px] xl:h-[59px] xl:text-base xl:px-6 xl:py-2"
          >
            {currentLang.code}
            <ChevronDownIcon
                strokeWidth={2.5}
                className={`h-3.5 w-3.5 transition-transform ${
                    openMenu ? "rotate-180" : ""
                } sm:w-3 sm:h-3`}
            />
          </Button>
        </MenuHandler>
        <MenuList className="max-h-72 w-32">
          {languages.map(({ code, display, flag }) => (
              <MenuItem
                  key={code}
                  onClick={() => handleLanguageChange(code)}
                  className="flex items-center justify-between px-3"
              >
                <span>{display}</span>
                <Image
                    src={flag}
                    alt={display}
                    width={18}
                    height={12}
                    className="rounded-sm"
                />
              </MenuItem>
          ))}
        </MenuList>
      </Menu>
  );
}

// 🔹 Login Button
function LoginButton() {
  const { t } = useTranslation();
  const handleLogin = () => {
    window.location.href = "https://my.sysdc.uz";
  };
  return (
      <Button
          onClick={handleLogin}
          className="rounded-full bg-[#EE2F5E] font-inter font-semibold normal-case
        flex items-center justify-center tracking-wider
        transition-all duration-300 ease-in-out
        hover:bg-[#d62851] hover:scale-105 active:scale-95 text-white
        w-[70px] h-[28px] text-[10px] px-2 py-1
        sm:w-[85px] sm:h-[32px] sm:text-xs sm:px-3 sm:py-1
        md:w-[100px] md:h-[38px] md:text-sm md:px-4 md:py-1.5
        lg:w-[115px] lg:h-[45px] lg:text-sm lg:px-5 lg:py-2
        xl:w-[125px] xl:h-[59px] xl:text-base xl:px-6 xl:py-2"
      >
        {t("login")}
      </Button>
  );
}

// 🔹 Header
function Header() {
  const { i18n } = useTranslation();
  const [openMenuDesktop, setOpenMenuDesktop] = React.useState(false);
  const [openMenuMobile, setOpenMenuMobile] = React.useState(false);
  const [openNav] = React.useState(false);
  const [lang, setLang] = React.useState("uz");

  // load lang from storage
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const storedLang = localStorage.getItem("lang");
      if (storedLang) {
        setLang(storedLang);
        i18n.changeLanguage(storedLang);
      }
    }
  }, [i18n]);

  return (
      <ThemeProvider>
        {/* 🔹 NAVBAR styled exactly like your example */}
        <div
            className="sticky top-0 z-50 w-full lg:px-10 mt-2
        bg-white/80 backdrop-saturate-200 backdrop-blur-2xl
        border border-white/80 rounded-b-lg md:rounded-xl
        font-inter py-4"
        >
          <div className="w-[85%] max-w-[1440px] mx-auto flex items-center justify-between text-blue-gray-900">
            {/* Logo */}
            <Typography as="a" href="/" className="font-medium block w-[120px] sm:w-24 md:w-[180px] lg:w-[196px]">
              <div className="relative w-full h-auto">
                <Image
                    src="/photos/Logo.svg"
                    alt="Логотип"
                    width={196}
                    height={60}
                    className="w-[90px] sm:w-[110px] md:w-[130px] lg:w-[150px] xl:w-[170px] h-auto"
                />
              </div>
            </Typography>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <LanguageMenu
                  lang={lang}
                  setLang={setLang}
                  openMenu={openMenuDesktop}
                  setOpenMenu={setOpenMenuDesktop}
              />
              <LoginButton />
            </div>
          </div>

          {/* Mobile */}
          <Collapse open={openNav}>
            <div className="flex w-full flex-nowrap items-center justify-center gap-x-4 mt-4 px-4">
              <LoginButton />
              <LanguageMenu
                  lang={lang}
                  setLang={setLang}
                  openMenu={openMenuMobile}
                  setOpenMenu={setOpenMenuMobile}
              />
            </div>
          </Collapse>
        </div>
      </ThemeProvider>
  );
}

export default Header;
