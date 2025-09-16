import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Avatar,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Quotation } from "./icons";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useTranslation } from "react-i18next";

function Testimonials() {
  const { t } = useTranslation();
  const constants = [
    {
      name: t('testimonials_1_name'),
      position: t('testimonials_1_position'),
      body: t('testimonials_1_body'),
    },
    {
      name: t('testimonials_2_name'),
      position: t('testimonials_2_position'),
      body: t('testimonials_2_body'),
    },
    {
      name: t('testimonials_3_name'),
      position: t('testimonials_3_position'),
      body: t('testimonials_3_body'),
    },
    {
      name: t('testimonials_1_name'),
      position: t('testimonials_1_position'),
      body: t('testimonials_1_body'),
    },
  ];

  const card = (item, isMobile) => {
    return (
      <Card
        color="transparent"
        shadow={false}
        className="w-full max-w-[26rem] h-full bg-milky-white p-6 lg:px-10 lg:py-[27px] flex flex-col rounded-[40px]"
      >
        <div className="mb-[34px]">
          <Quotation classNmae="scale-50 lg:scale-100" />
        </div>
        <CardBody className="p-0 pb-4 flex-1 border-b border-[#CFD3E6]">
          <Typography className="font-outfit text-xs lg:text-lg font-normal text-[#020F15] line-clamp-5">
            {item.body}
          </Typography>
        </CardBody>
        <CardHeader
          color="transparent"
          floated={false}
          shadow={false}
          className="mx-0 flex items-center gap-4 pt-0 "
        >
          <Avatar
            className={isMobile ? "w-[30px] h-[30px]" : "w-[63px] h-[63px]"}
            variant="circular"
            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1480&q=80"
            alt="tania andrew"
          />
          <div className="flex w-full flex-col gap-0.5 ">
            <Typography
              variant="h5"
              className="text-xs lg:text-lg text-[#020F15]"
            >
              {item.name}
            </Typography>
            <Typography className="text-[#020F15]">{item.position}</Typography>
          </div>
        </CardHeader>
      </Card>
    );
  };

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 960);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="max-w-[1440px] mx-auto w-full py-6  mt-7">
      <Typography
        variant="h1"
        className="font-semibold px-6 lg:px-0 text-2xl lg:text-[50px] mb-[40px] font-outfit"
      >
        {t('testimonials_title')}
      </Typography>
      {isMobile ? (
        <Swiper
          modules={[Autoplay]}
          spaceBetween={12}
          slidesPerView={1.5}
          centeredSlides={true}
          loop={true}
          speed={4000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            960: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          className="h-[296px] touch-pan-y"
        >
          {constants.map((item, index) => (
            <SwiperSlide key={index} className="h-full">
              {card(item)}
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <ul className="flex flex-wrap md:flex-nowrap 2xl:flex-nowrap justify-center gap-5 flex-col lg:flex-row">
          {constants.map(
            (item, index) =>
              index != 3 && (
                <li key={index} className="flex flex-col items-center">
                  {card(item)}
                </li>
              )
          )}
        </ul>
      )}
    </div>
  );
}
export default Testimonials;
