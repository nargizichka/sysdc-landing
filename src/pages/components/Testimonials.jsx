import {
  Card,
  CardHeader,
  CardBody,
  Typography,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Quotation } from "../../main-components/icons";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useTranslation } from "react-i18next";

const constants = [
  {
    name: "Oybek",
    body: "Botim doimiy ravishda onlayn turishi kerak edi. Shu hostingga o‘tgach, uzilishlar deyarli bo‘lmadi. Barqarorlik va tezlik bo‘yicha juda qoniqaman.",
  },
  {
    name: "Dilshod",
    body: "Avval boshqa hosting ishlatgandim, bot tez-tez o‘chib qolardi. Bu provayderda esa 24/7 ishlayapti, mijozlarim ham xursand. Ishonchli hosting!",
  },
  {
    name: "Husan",
    body: "Telegram botim ko‘p foydalanuvchiga xizmat qiladi, shuning uchun kuchli server kerak edi. Bu yerda tariflar hamyonbop, tezligi esa juda yaxshi. Tavsiya qilaman.",
  },
  {
    name: "Rustam",
    body: "Eng yaxshi tomoni — texnik yordam tezkor. Botim ishlamay qolganida, support bir necha daqiqa ichida muammoni hal qilib berdi. Juda mamnunman.",
  },
  {
    name: "Zarina",
    body: "Bot loyihalarim uchun doimiy va tezkor hosting izlagan edim. Shu xizmat orqali bir nechta botimni muammosiz ishlatyapman. Sifat va narx juda yaxshi.",
  },

  // Karusel kutilganidek ishlashi uchun eng kamida 4 ta karta kerak, shuning uchun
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
        <div
          className={
            (isMobile ? "w-[30px] h-[30px]" : "w-[63px] h-[63px]") +
            " flex items-center justify-center shrink-0 rounded-full bg-gradient-to-br from-[#A7BFE8] to-[#6190E8] text-white font-bold text-lg lg:text-2xl select-none"
          }
          style={{
            width: isMobile ? "30px" : "63px",
            height: isMobile ? "30px" : "63px",
            borderRadius: "50%",
            userSelect: "none",
          }}
        >
          {item.name?.charAt(0)?.toUpperCase()}
        </div>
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
function Testimonials() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 960);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const { t } = useTranslation();

  return (
    <div className="mx-auto w-full py-6  mt-7">
      <Typography
        variant="h1"
        className="font-semibold px-6 lg:px-0 text-2xl lg:text-[50px] mb-[40px] font-outfit"
      >
        {t('testimonials_title')}

      </Typography>
      {/*{isMobile ? (*/}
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
          className="touch-pan-y"
      >
            {constants.map((item, index) => (
                <SwiperSlide key={index} className="h-full">
                  {card(item)}
                </SwiperSlide>
            ))}
          </Swiper>
      {/*) : (*/}
      {/*  <ul className="flex  md:flex-nowrap 2xl:flex-nowrap justify-center gap-5 flex-col lg:flex-row">*/}
      {/*    {constants.map(*/}
      {/*      (item, index) =>*/}
      {/*        index !== 3 && (*/}
      {/*          <li key={index} className="flex flex-col items-center">*/}
      {/*            {card(item)}*/}
      {/*          </li>*/}
      {/*        )*/}
      {/*    )}*/}
      {/*  </ul>*/}
      {/*)}*/}
    </div>
  );
}
export default Testimonials;
