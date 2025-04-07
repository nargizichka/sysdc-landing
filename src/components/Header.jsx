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
      <input
        placeholder="Qidirish"
        className="w-[125px] h-[46px] transition-all focus:w-[385px] outline-none px-[20px] py-[11px] rounded-full placeholder:text-black"
        type="text"
      />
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
    <Navbar className="sticky top-0 z-10 h-max max-w-full my-[50px] px-[80px] shadow-none">
      <div className="flex items-center justify-between text-blue-gray-900">
        <Link href="/">
          <img className="h-[60px]" src="/project_logo.png" alt="" />
        </Link>
        <div className="mr-4 hidden lg:block">{navList}</div>
        <div className="hidden flex-wrap items-center gap-2 lg:flex">
          <Menu open={openMenu} handler={setOpenMenu}>
            <MenuHandler>
              <Button className="hidden hover:shadow-none lg:inline-block w-[125px] h-[59px] rounded-full bg-transparent text-black font-semibold border-none shadow-none">
                {countries.find(({ name }) => name === lang)?.name}
                {/* Ikonka qo'yish kerak */}
              </Button>
            </MenuHandler>
            <MenuList className="hidden max-h-72 w-20 lg:block">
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
          <Button className="hidden lg:inline-block w-[125px] h-[59px] rounded-full bg-custom-pink font-semibold border-none shadow-none">
            <span>Kirish</span>
          </Button>
        </div>
        <IconButton
          variant="text"
          className="lg:hidden"
          onClick={() => setOpenNav(!openNav)}
        >
          {openNav ? "close" : "open"}
        </IconButton>
      </div>
      <Collapse open={openNav}>
        {navList}
        <div className="flex w-full flex-nowrap items-center gap-x-4 lg:hidden">
          <Menu open={openMenu} handler={setOpenMenu}>
            <MenuHandler>
              <Button
                fullWidth
                size="sm"
                className="flex items-center justify-center gap-2 lg:hidden"
              >
                O'zb
                {/* dropdown ikonka*/}
              </Button>
            </MenuHandler>
            <MenuList className="block max-h-72 w-20 lg:hidden">
              {countries.map(({ name, flag }) => (
                <MenuItem key={name} className="flex items-center gap-2">
                  {flag} {name}
                </MenuItem>
              ))}
            </MenuList>
          </Menu>
          <Button className="hidden lg:inline-block w-[125px] h-[59px] rounded-full bg-custom-pink font-semibold border-none shadow-none">
            <span>Kirish</span>
          </Button>
        </div>
      </Collapse>
    </Navbar>
  );
}
export default Header;
