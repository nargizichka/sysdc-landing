import {
    OsonIcon,
    PaymeIcon,
    PaynetIcon,
    UpayIcon,
    UzumIcon,
    ClickIcon,
} from "../../main-components/icons";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useTranslation } from "react-i18next";
import { Typography } from "@material-tailwind/react";

const icons = [
    ClickIcon,
    PaymeIcon,
    UzumIcon,
    PaynetIcon,
    UpayIcon,
    OsonIcon,
];

function Clients() {
    const { t } = useTranslation();

    return (
        <div>
            <Typography
                variant="h1"
                className="font-semibold mt-6 px-6 lg:px-0 text-2xl lg:text-[50px] mb-[40px] font-outfit"
            >
                {t("clients_title")}
            </Typography>
            <Swiper
                modules={[Autoplay]}
                spaceBetween={12}
                slidesPerView={3}
                centeredSlides={true}
                loop={true}
                speed={4000}
                autoplay={{
                    delay: 0,
                    disableOnInteraction: false,
                }}
                breakpoints={{
                    640: {
                        slidesPerView: 4,
                        spaceBetween: 30,
                    },
                    960: {
                        slidesPerView: 5.2,
                        spaceBetween: 50,
                    },
                }}
                className="mt-[120px] touch-pan-y max-w-[1440px] mx-auto"
            >
                {icons.map((Icon, index) => (
                    <SwiperSlide key={index} className="flex items-center justify-center">
                        {/* Har bir iconni markazlash va bir xil balandlik berish */}
                        <div className="flex items-center justify-center h-[80px] md:h-[100px] scale-[60%] md:scale-100">
                            <Icon />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
export default Clients;
