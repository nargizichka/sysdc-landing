import {
  Navbar,
  Collapse,
  Button,
  IconButton,
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
} from "@material-tailwind/react";
import Link from "next/link";
import { useEffect, useState } from "react";

function Header() {
  const [openMenu, setOpenMenu] = useState(false);
  const [openNav, setOpenNav] = useState(false);
  const [lang, setLang] = useState("O'zb");

  useEffect(() => {
    window.addEventListener(
      "resize",
      () => window.innerWidth >= 960 && setOpenNav(false)
    );
  }, []);

  const navList = (
    <div className="p-[7px] hidden lg:flex bg-black rounded-full">
      <div className="flex items-center pl-5 bg-white rounded-full">
        <svg
          width="25"
          height="24"
          viewBox="0 0 25 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_698_7571)">
            <path
              d="M11.9706 21C17.2173 21 21.4706 16.7467 21.4706 11.5C21.4706 6.25329 17.2173 2 11.9706 2C6.72388 2 2.47058 6.25329 2.47058 11.5C2.47058 16.7467 6.72388 21 11.9706 21Z"
              stroke="#020F15"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22.4706 22L20.4706 20"
              stroke="#020F15"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_698_7571">
              <rect
                width="24"
                height="24"
                fill="white"
                transform="translate(0.470581)"
              />
            </clipPath>
          </defs>
        </svg>
        <input
          placeholder="Qidirish"
          className="w-[125px] h-[46px] transition-all focus:w-[385px] outline-none pl-[15px] pr-5 py-[11px] rounded-full placeholder:text-black"
          type="text"
        />
      </div>
      <Link href="/" className="text-white px-[15px] py-[11px]">
        To'lov usuli{" "}
      </Link>
      <Link href="/" className="text-white px-[15px] py-[11px]">
        Hamkorlar
      </Link>
    </div>
  );

  const countries = [
    {
      name: "O'zb",
    },
    {
      name: "Rus",
    },
    {
      name: "Eng",
    },
  ];

  return (
    <Navbar className="sticky top-0 z-20 h-max max-w-full lg:my-[50px] p-4 lg:px-[80px] shadow-none border-none font-inter">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between text-blue-gray-900">
        <Link href="/">
          <img className="h-7 lg:h-[60px]" src="/project_logo.png" alt="" />
        </Link>
        <div className="mr-4 hidden lg:block">{navList}</div>
        <div className="flex-wrap items-center gap-2 flex">
          <Menu open={openMenu} handler={setOpenMenu}>
            <MenuHandler>
              <Button className="text-sm p-0 lg:text-base hover:shadow-none flex items-center w-[60px] lg:w-[125px] h-[30px] lg:h-[59px] rounded-full bg-transparent text-black font-semibold border-none shadow-none">
                <span>{countries.find(({ name }) => name === lang)?.name}</span>
                <div
                  className={`${openMenu ? "rotate-180" : ""} transition-all`}
                >
                  <svg
                    width="25"
                    height="24"
                    viewBox="0 0 25 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <mask
                      id="mask0_2641_1230"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="25"
                      height="24"
                    >
                      <rect x="0.46875" width="24" height="24" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_2641_1230)">
                      <path
                        d="M12.4695 14.975C12.3362 14.975 12.2112 14.9542 12.0945 14.9125C11.9779 14.8708 11.8695 14.8 11.7695 14.7L7.16953 10.1C6.9862 9.91665 6.89453 9.68332 6.89453 9.39999C6.89453 9.11665 6.9862 8.88332 7.16953 8.69999C7.35286 8.51665 7.5862 8.42499 7.86953 8.42499C8.15286 8.42499 8.3862 8.51665 8.56953 8.69999L12.4695 12.6L16.3695 8.69999C16.5529 8.51665 16.7862 8.42499 17.0695 8.42499C17.3529 8.42499 17.5862 8.51665 17.7695 8.69999C17.9529 8.88332 18.0445 9.11665 18.0445 9.39999C18.0445 9.68332 17.9529 9.91665 17.7695 10.1L13.1695 14.7C13.0695 14.8 12.9612 14.8708 12.8445 14.9125C12.7279 14.9542 12.6029 14.975 12.4695 14.975Z"
                        fill="#292929"
                      />
                    </g>
                  </svg>
                </div>
              </Button>
            </MenuHandler>
            <MenuList className="max-h-72 w-20">
              {countries.map(({ name, flag }) => (
                <MenuItem
                  key={name}
                  className="flex items-center gap-2"
                  onClick={() => setLang(name)}
                >
                  {flag} {name}
                </MenuItem>
              ))}
            </MenuList>
          </Menu>
          <Button className="-order-1 lg:order-1 text-xs p-0 lg:text-base inline-block w-[60px] lg:w-[125px] h-[30px] lg:h-[59px]  rounded-full bg-custom-pink font-semibold border-none shadow-none">
            <span>Kirish</span>
          </Button>
          <div className="flex lg:hidden items-center bg-white rounded-full">
        <svg
          width="25"
          height="24"
          viewBox="0 0 25 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_698_7571)">
            <path
              d="M11.9706 21C17.2173 21 21.4706 16.7467 21.4706 11.5C21.4706 6.25329 17.2173 2 11.9706 2C6.72388 2 2.47058 6.25329 2.47058 11.5C2.47058 16.7467 6.72388 21 11.9706 21Z"
              stroke="#020F15"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22.4706 22L20.4706 20"
              stroke="#020F15"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_698_7571">
              <rect
                width="24"
                height="24"
                fill="white"
                transform="translate(0.470581)"
              />
            </clipPath>
          </defs>
        </svg>
      </div>
          <IconButton
            variant="text"
            className="lg:hidden"
            onClick={() => setOpenNav(!openNav)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z"
                fill="#282728"
              />
            </svg>
          </IconButton>
        </div>
      </div>
    </Navbar>
  );
}
export default Header;
