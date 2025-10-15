import {
  Card,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useTranslation } from "react-i18next";
import { getBlogPosts } from "@/serives/blogAPi";
import Image from "next/image";

const News = () => {
  const { t } = useTranslation();
  const card = (item) => {
    return (
      <Card className="max-w-[24rem] lg:flex-1 overflow-hidden shadow-none rounded-[30px]">
        <CardHeader
          floated={false}
          shadow={false}
          className="m-0 rounded-[30px] bg-milky-white"
        >
          <div className="w-[305px] h-[200px]"></div>
        </CardHeader>
        <CardBody>
          <Typography
            variant="lead"
            color="black"
            className="mt-3 font-semibold text-lg"
          >
            {item.description}
          </Typography>
        </CardBody>
      </Card>
    );
  };

  const [isMobile, setIsMobile] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1320);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      const res = await getBlogPosts();
      if (res.status) {
        setBlogs(res.data);
      }
      setLoading(false);
    };
    fetchBlogs();
  }, []);

  return (
    <div className="max-w-[1440px] mx-auto w-full  mt-7">
      <div className="flex items-center justify-between mb-[40px]">
        <Typography
          variant="h1"
          className="font-semibold  text-2xl lg:text-[50px] font-outfit"
        >
          {t('news_title')}
        </Typography>
        <button
          className="text-base lg:text-lg font-medium text-primary px-6 py-2 rounded-full hover:bg-primary/10 transition"
          onClick={() => window.location.href = '/blog'}
        >
          {t('see_all')}
        </button>
      </div>
      {loading ? (
        <div>Загрузка...</div>
      ) : blogs.length === 0 ? (
        <div>Нет новостей</div>
      ) : isMobile ? (
          <Swiper
              modules={[Autoplay]}
              spaceBetween={12} // mobil uchun yetarli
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
                  spaceBetween: 12, // gap-3 ga teng
                },
                960: {
                  slidesPerView: 3,
                  spaceBetween: 12,
                },
              }}
              className="touch-pan-y"
          >
            {blogs.map((item) => (
                <SwiperSlide key={item.id} className="h-full">
                  <Card className="max-w-[24rem] lg:flex-1 overflow-hidden shadow-none rounded-[20px] sm:rounded-[25px] lg:rounded-[30px]">
                    <CardHeader
                        floated={false}
                        shadow={false}
                        className="m-0 rounded-[20px] sm:rounded-[25px] lg:rounded-[30px]"
                    >
                      <Image
                          src={item.featured_image}
                          alt={item.title}
                          width={500}       // Desired width
                          height={200}      // Desired height
                          className="w-full h-[200px] object-cover rounded-[20px] sm:rounded-[25px] lg:rounded-[30px]"
                          priority={true}   // Optional: for important images (above-the-fold)
                      />
                    </CardHeader>
                    <CardBody>
                      <Typography
                          variant="lead"
                          color="black"
                          className="mt-3 font-semibold text-sm sm:text-base lg:text-lg"
                      >
                        {item.short_content}
                      </Typography>
                    </CardBody>
                  </Card>
                </SwiperSlide>
            ))}
          </Swiper>
      ) : (
        <ul className="flex flex-wrap 2xl:flex-nowrap justify-center gap-5 flex-col lg:flex-row">
          {blogs.map((item) => (
            <li key={item.id} className="flex flex-col items-center">
              <Card className="max-w-[24rem] lg:flex-1 overflow-hidden shadow-none rounded-[30px]">
                <CardHeader
                  floated={false}
                  shadow={false}
                  className="m-0 rounded-[30px]"
                >
                  <Image
                      src={item.featured_image}
                      alt={item.title}
                      width={400} // approximate width
                      height={200} // keep same height ratio
                      className="w-full h-[200px] object-cover rounded-[30px]"
                      layout="responsive"
                  />
                </CardHeader>
                <CardBody>
                  <Typography
                    variant="lead"
                    color="black"
                    className="mt-3 font-semibold text-lg"
                  >
                    {item.title}
                  </Typography>
                </CardBody>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default News;
