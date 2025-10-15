import { Typography } from "@material-tailwind/react";
import InducementCard from "@/components/ui/InducementCard";
import { LoyaltyIcon, SpeedIcon, BudgetIcon } from "../../main-components/icons";
import { useTranslation } from "react-i18next";

function Inducement() {
  const { t } = useTranslation();
  const constants = [
    {
      title: t("inducement_1_title"),
      description: t("inducement_1_desc"),
      icon: LoyaltyIcon,
    },
    {
      title: t("inducement_2_title"),
      description: t("inducement_2_desc"),
      icon: SpeedIcon,
    },
    {
      title: t("inducement_3_title"),
      description: t("inducement_3_desc"),
      icon: BudgetIcon,
    },
  ];
  return (
    <div className="mx-auto w-full   mt-7">
      <Typography
        variant="h1"
        className="font-semibold text-2xl lg:text-[50px] mb-[40px] font-outfit"
      >
        {t("inducement_title")}
      </Typography>
      <ul className="flex 2xl:flex-nowrap justify-center gap-5 flex-col lg:flex-row">
        {constants.map(({ title, description, icon: Icon }, index) => (
          <li key={index} className="flex flex-col items-center">
            <InducementCard
              title={title}
              description={description}
              icon={Icon}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Inducement;
