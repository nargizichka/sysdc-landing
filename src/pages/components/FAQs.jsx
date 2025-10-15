import { Typography } from "@material-tailwind/react";
import { DownArrowIcon } from "../../main-components/icons";
import FAQsCard from "@/components/ui/FAQsCard";
import { useTranslation } from "react-i18next";

const FAQs = () => {
  const { t } = useTranslation();
  const faqData = [
    { question: t('faqs_1_q'), answer: t('faqs_1_a') },
    { question: t('faqs_2_q'), answer: t('faqs_2_a') },
    { question: t('faqs_3_q'), answer: t('faqs_3_a') },
    { question: t('faqs_4_q'), answer: t('faqs_4_a') },
  ];

  return (
    <div className="max-w-[1440px] mx-auto w-full py-3  mt-3">
      <Typography
        variant="h1"
        className="font-semibold text-2xl lg:text-[40px] mb-[35px] font-outfit"
      >
        {t('faqs_title')}
      </Typography>
      <ul className="flex 2xl:flex-nowrap justify-center flex-col lg:flex-row">
        <li className="flex flex-col">
          {faqData.map((faq, index) => (
            <FAQsCard
              key={index}
              question={faq.question}
              answer={faq.answer}
              icon={DownArrowIcon}
            />
          ))}
        </li>
      </ul>
    </div>
  );
};

export default FAQs;
