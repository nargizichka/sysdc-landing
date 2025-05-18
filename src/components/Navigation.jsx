import { Button } from "@material-tailwind/react";
import { useRouter } from "next/router";
import Link from "next/link";

function Navigation() {
    const router = useRouter();
    const pathname = router.pathname;

    const navLinks = [
        pathname !== "/" && { name: "Home", href: "/" },
        { name: "Domen", href: "/domen" },
        { name: "Hosting", href: "/hosting" },
        { name: "Server", href: "/server" },
        { name: "VPS/VDS", href: "#" },
    ].filter(Boolean);

    return (
        <div
            className=" sticky z-50 top-[120px] max-w-[1440px] mx-auto max-w-[635px] bg-milky-white rounded-[70px] p-1 font-inter border border-[#C7C6D2]"
        >
            <ul className=" rounded-[50px]
                            flex flex-row items-center justify-between gap-x-4 sm:gap-x-6 md:gap-x-8 font-outfit
                            overflow-x-auto overflow-y-hidden whitespace-nowrap overflow-x-auto no-scrollbar
                            scrollbar-hide
                            lg:justify-start"
                style={{ WebkitOverflowScrolling: 'touch' }}
            >
                {navLinks.map((link) => (
                    <li key={link.name} className="inline-block flex-shrink-0">
                        <Link
                            href={link.href}
                            className={`font-normal transition-colors p-2 sm:p-2 md:p-4 rounded-full whitespace-nowrap text-xs sm:text-sm md:text-base
            ${pathname.includes(link.href) && link.href !== "/"
                                    ? "bg-white border border-[#C7C6D2]"
                                    : "hover:text-blue-500 focus:text-blue-500"
                                }
          `}
                        >
                            {link.name}
                        </Link>
                    </li>
                ))}
                <Button className="font-inter p-1 sm:p-2 md:p-3 rounded-full bg-custom-pink font-semibold border-none shadow-none flex-shrink-0
      text-xs sm:text-sm md:text-base
      w-[80px] sm:w-[100px] md:w-[114px]
      h-[36px] sm:h-[44px] md:h-[57px]
    ">
                    <span>Bog'lanish</span>
                </Button>
            </ul>
        </div>



    );
}
export default Navigation;
