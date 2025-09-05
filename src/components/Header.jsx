'use client';

import React, { useRef } from "react";
import {
  ThemeProvider,
  Navbar,
  Collapse,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Tabs,
  TabsHeader,
  Tab,
} from "@material-tailwind/react";

import {
  Bars3Icon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import {
  Square3Stack3DIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/solid";

import Image from "next/image";

function LanguageMenu({ lang, setLang, openMenu, setOpenMenu }) {
  const languages = [
    { code: "O'ZB", flag: "/flags/flag.png" },
    { code: "English", flag: "/flags/united-kingdom.png" },
    { code: "Spain", flag: "/flags/spain.png" },
  ];

  const currentLang = languages.find((l) => l.code === lang);

  return (
    <Menu open={openMenu} handler={setOpenMenu}>
      <MenuHandler>
        <Button
          size="md"
          variant="text"
          className="flex items-center gap-2 border-0 font-inter text-base font-semibold justify-center"
        >
          {lang}
          <Image
            src={currentLang?.flag || "/flags/unknown.png"}
            alt={lang}
            width={18}
            height={12}
            className="rounded-sm"
          />
          <ChevronDownIcon
            strokeWidth={2.5}
            className={`h-3.5 w-3.5 transition-transform ${
              openMenu ? "rotate-180" : ""
            }`}
          />
        </Button>
      </MenuHandler>
      <MenuList className="max-h-72 w-32">
        {languages.map(({ code, flag }) => (
          <MenuItem
            key={code}
            onClick={() => setLang(code)}
            className="flex items-center justify-between px-3"
          >
            <span>{code}</span>
            <Image
              src={flag}
              alt={code}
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

function LoginButton() {
  return (
    <Button className="rounded-full w-[125px] h-[59px] bg-[#EE2F5E] py-2 px-8 text-base font-inter font-semibold normal-case flex items-center justify-center tracking-wider">
      Kirish
    </Button>
  );
}

function Header() {
  const [openMenuDesktop, setOpenMenuDesktop] = React.useState(false);
  const [openMenuMobile, setOpenMenuMobile] = React.useState(false);

  const [openNav, setOpenNav] = React.useState(false);
  const [lang, setLang] = React.useState("O'ZB");
  const [activeTab, setActiveTab] = React.useState("");
  const [isInputFocused, setIsInputFocused] = React.useState(false);
  const inputRef = useRef(null);

  const handleIconClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleBlur = () => {
    setTimeout(() => {

      if (
        document.activeElement !== inputRef.current &&
        !document.activeElement?.closest("button")
      ) {
        setIsInputFocused(false);
      }
    }, 150);
  };

  const handleClear = (e) => {
    e.preventDefault();
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.blur();
    }
    setIsInputFocused(false);
  };


  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 960) setOpenNav(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const tabsData = [
    { label: "Izlash", value: "Izlash", },
    { label: "To'lov usuli", value: "To'lov usuli", },
    { label: "Hamkorlar", value: "Hamkorlar", },
  ];

  const theme = {
    tab: {
      defaultProps: {
        className: "",
        activeClassName: "",
        disabled: false,
      },
      styles: {
        base: {
          tab: {
            initial: {
              display: "flex",
              alignItems: "items-center",
              justifyContent: "justify-center",
              textAlign: "text-center",
              width: "w-full",
              height: "h-full",
              position: "relative",
              bg: "bg-transparent",
              py: "py-1",
              px: "px-2",
              color: "text-white",
              fontSmoothing: "antialiased",
              fontFamily: "font-inter",
              fontSize: "text-base",
              fontWeight: "font-normal",
              lineHeight: "leading-relaxed",
              userSelect: "select-none",
              cursor: "cursor-pointer",
            },

            disabled: {
              opacity: "opacity-50",
              cursor: "cursor-not-allowed",
              pointerEvents: "pointer-events-none",
              userSelect: "select-none",
            },
          },
          indicator: {
            position: "absolute",
            inset: "inset-0",
            zIndex: "z-10",
            height: "h-full",
            bg: "bg-white",
            color: "text-gray-900",
            borderRadius: "rounded-full",
            boxShadow: "shadow",
          },
        },
      },
    },
    tabsHeader: {
      defaultProps: {
        className: "",
      },
      styles: {
        base: {
          display: "flex",
          position: "relative",
          bg: "bg-black",
          bgOpacity: "none",
          borderRadius: "rounded-full",
          p: "p-1",
        },
        horizontal: {
          flexDirection: "flex-row",
        },
        vertical: {
          flexDirection: "flex-col",
        },
      },
    },
    tabPanel: {
      defaultProps: {
        className: "",
      },
      styles: {
        base: {
          width: "w-full",
          height: "h-max",
          color: "text-black",
          p: "p-4",
          fontSmoothing: "antialiased",
          fontFamily: "font-sans",
          fontSize: "text-base",
          fontWeight: "font-light",
          lineHeight: "leading-relaxed",
        },
      },
    },
  };

  const tabsList = (
    <ThemeProvider value={theme}>
      <Tabs value={activeTab} className="sm:mt-3 w-full">
        <TabsHeader className="w-full sm:w-[400px] md:w-[460px] xs:mt-3 lg:w-[470px] h-14 sm:h-16 px-2 py-1 sm:p-2 mx-auto gap-2 transition-all">
          {/* Input Izlash */}
          <div
            className={`flex items-center bg-white text-black rounded-full px-3 py-1 overflow-hidden transition-all duration-700
        ${isInputFocused
                ? "w-full sm:w-[400px] md:w-[460px] lg:w-[470px]"
                : "w-[250px] sm:w-[300px]"
              }
      `}
          >
            <div onClick={handleIconClick} className="cursor-pointer">
              <MagnifyingGlassIcon className="w-5 h-5 shrink-0" />
            </div>

            <input
              ref={inputRef}
              type="text"
              placeholder="Izlash..."
              onFocus={() => setIsInputFocused(true)}
              onBlur={handleBlur}
              className={`bg-transparent outline-none ml-2 text-sm sm:text-base w-full transition-opacity duration-500
          ${isInputFocused ? "opacity-100" : "opacity-70"}`}
            />

            {isInputFocused && (
              <button
                onMouseDown={handleClear}
                className="ml-2 text-gray-600 hover:text-black transition-opacity duration-300 opacity-100"
              >
                ✖
              </button>
            )}
          </div>





          {!isInputFocused &&
            tabsData.slice(1).map(({ label, value }) => (
              <Tab
                key={value}
                value={value}
                onClick={() => setActiveTab(value)}
                className={activeTab === value ? "text-gray-900" : ""}
              >
                <div className="flex flex-col sm:flex-row items-center justify-center gap-1 font-inter font-semibold text-sm sm:text-base md:text-[17px]">

                  {label}
                </div>

              </Tab>
            ))}
        </TabsHeader>
      </Tabs>
    </ThemeProvider>
  );

  return (
    <ThemeProvider>
      <Navbar className=" sticky z-50 top-0 mx-auto w-full border-none shadow-none font-inter px-0 mt-2">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between  text-blue-gray-900">
          <Typography as="a" href="/" className="font-medium block w-[120px] sm:w-[150px] md:w-[180px] lg:w-[196px]">
            <div className="relative w-full h-auto">
              <Image
                src="/photos/Logo.svg"
                alt="Логотип"
                layout="responsive"
                width={196}
                height={60}
              />
            </div>
          </Typography>


          <div className="hidden lg:block">{tabsList}</div>

          {/* Desktop version */}
          <div className="hidden items-center gap-2 lg:flex">
            <LanguageMenu
              lang={lang}
              setLang={setLang}
              openMenu={openMenuDesktop}
              setOpenMenu={setOpenMenuDesktop}
            />
            <LoginButton />
          </div>

          <IconButton
            variant="text"
            className="lg:hidden"
            onClick={() => setOpenNav(!openNav)}
          >
            {openNav ? (
              <XMarkIcon className="h-6 w-6" strokeWidth={2} />
            ) : (
              <Bars3Icon className="h-6 w-6" strokeWidth={2} />
            )}
          </IconButton>
        </div>

        {/* Mobile version */}
        <Collapse open={openNav}>
          {tabsList}
          <div className="flex w-full flex-nowrap items-center justify-center gap-x-4 lg:hidden mt-4 px-4">
            <LoginButton />
            <LanguageMenu
              lang={lang}
              setLang={setLang}
              openMenu={openMenuMobile}
              setOpenMenu={setOpenMenuMobile}
            />
          </div>
        </Collapse>
      </Navbar>
    </ThemeProvider>
  );
}

export default Header;
