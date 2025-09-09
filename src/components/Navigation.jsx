import { Button, Tab, Tabs, TabsHeader, ThemeProvider } from "@material-tailwind/react";
import Link from "next/link";
import React from "react";

function Navigation() {

    const [activeTab, setActiveTab] = React.useState("/");


    const data = [
        {
            label: "Home",
            value: "/",
        },
        {
            label: "Domen",
            value: "domen",
        },
        {
            label: "Hosting",
            value: "hosting",
        },
        {
            label: "Server",
            value: "servers-rental",
        },
        {
            label: "VPS/VDS",
            value: "vds",
        },
    ];

    const theme = {
        tab: {
            defaultProps: {
                className: "",
                activeClassName: "  ",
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
                            width: "w-24",
                            height: "h-14",
                            position: "relative",
                            bg: "bg-transparent",
                            py: "py-1",
                            px: "px-2",
                            color: "text-black",
                            fontSmoothing: "antialiased",
                            fontFamily: "font-inter",
                            fontSize: "text-base",
                            fontWeight: "font-medium",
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
                        color: "text-white",
                        borderRadius: "rounded-full",
                        boxShadow: "shadow",
                        borderRadius: "rounded-full",
                        border: "border-2 border-gray-300",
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
                    bg: "bg-[#F5F6FA]",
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
                    fontFamily: "font-inter",
                    fontSize: "text-base",
                    fontWeight: "font-medium",
                    lineHeight: "leading-relaxed",
                },
            },
        },
    };

    return (

        <div className="variatButtons fixed bottom-4 left-1/2 transform -translate-x-1/2
                w-full max-w-[680px] h-[80px] bg-[#F5F6FA]/90  border-[#C7C6D2]
                rounded-[70px] p-[4px] flex gap-[10px] z-50">

            <ThemeProvider value={theme}>
                <Tabs value={activeTab} className="rounded-full  gap-2 w-full border-2 border-gray-300">
                    <TabsHeader className="min-h-[65px] flex flex-row items-center justify-between overflow-x-auto no-scrollbar gap-2">

                        {data.map(({ label, value }) => (
                            <Link key={value} href={`/${value}`} passHref>
                                <Tab
                                    key={value}
                                    value={value}
                                    onClick={() => setActiveTab(value)}
                                    className={`flex-1 min-w-0 whitespace-nowrap px-2 sm:px-4 ${activeTab === value ? "text-gray-900" : ""
                                        }`}
                                >
                                    <div
                                        className="w-full text-center font-inter font-semibold text-xs sm:text-sm md:text-base"
                                    >
                                        {label}
                                    </div>
                                </Tab>
                            </Link>
                        ))}

                        <Link href="/contact" passHref>
                            <Button
                                className="rounded-full bg-[#EE2F5E] py-1 px-4 
               w-[90px] sm:w-[100px] md:w-[110px] lg:w-[119px] 
               h-[45px] sm:h-[50px] md:h-[55px] lg:h-[57px] 
               text-sm sm:text-base md:text-base 
               font-inter font-semibold normal-case 
               flex items-center justify-center tracking-wide"
                            >
                                Bog'lanish
                            </Button>
                        </Link>

                    </TabsHeader>

                </Tabs>
            </ThemeProvider>
        </div>
    );
}

export default Navigation;
