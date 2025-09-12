import {
  Button,
  Typography,
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
  ThemeProvider,
} from "@material-tailwind/react";
import Image from "next/image";

import React, { useState } from "react";

function ServerRentalButtons() {
  const [selectedPlan, setSelectedPlan] = useState("standard");

  const [activeTab, setActiveTab] = React.useState("hosting");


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
    <div className="pt-4">
      <div className="flex flex-col items-center justify-center mt-6 ">
        <Typography
          variant="h1"
          className="text-center text-4xl md:text-5xl lg:text-7xl mx-auto my-6 font-semibold font-outfit"
        >
          Ijara uchun maxsus <br /> serverlar
        </Typography>

        <Typography
          variant="lead"
          className="text-center text-lg max-w-[986px] md:text-xl lg:text-2xl mx-auto font-medium font-outfit text-black"
        >
          Biznes va texnik jamoalar uchun kuchli serverlar - tayyor va maxsus
          qurilishlar; toza server yoki oldindan tuzilgan dasturiy ta'minot
          bilan.
        </Typography>
      </div>

      <div className="buttons flex justify-center items-center mt-8 gap-4">
        <div className="two-buttons flex flex-col sm:flex-row gap-5">
          <Button
            onClick={() => setSelectedPlan("standard")}
            className={`flex items-center justify-center text-black bg-[#f5f6fa] normal-case font-outfit font-medium text-2xl  w-[229px] h-16 `}
          >
            Tayyor serverlar
          </Button>
          <Button
            onClick={() => setSelectedPlan("premium")}
            className={`flex items-center justify-center normal-case font-outfit font-medium text-2xl w-[229px] h-16 bg-[#EE2F5E] text-white`}
          >
            Maxsus qurish
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ServerRentalButtons;
