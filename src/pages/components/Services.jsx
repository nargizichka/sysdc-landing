import {
  Card,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { UpArrowIcon } from "./icons";
import { useTranslation } from "react-i18next";
function Services() {
  const { t } = useTranslation();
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
    <div className="mx-auto w-full  mt-6">
      <Typography
        variant="h1"
        className="font-semibold text-2xl lg:text-[40px] mb-[20px] font-outfit"
      >
        {t('services_title')}
      </Typography>
      <div className="flex flex-wrap 2xl:flex-nowrap flex-col justify-center gap-2">
        <ul className="flex justify-center gap-5 flex-col xl:flex-row">
          <li className="flex flex-col items-center">
            <Card
              shadow={false}
              className="relative grid h-[375px] lg:h-[600px] w-full xl:max-w-[600px] items-end justify-center overflow-hidden rounded-[40px] cursor-pointer"
              onClick={() => window.open('https://my.sysdc.uz/', '_blank')}
            >
              <CardHeader
                floated={false}
                shadow={false}
                color="transparent"
                className="absolute inset-0 m-0 h-full w-full rounded-none bg-[url('/images/serverBackground.jpeg')] bg-cover bg-center"
              >
                <div className="to-bg-black-10 absolute inset-0 h-full w-full bg-[#020F15]/20" />
              </CardHeader>

              <CardBody className="relative p-3 md:py-14 md:px-12 mb-4 ml-2 ">
                {/*<Button className=" font-inter text-xs mb-4 lg:text-xl capitalize inline-block w-[120px] lg:w-[133px] h-[36px] lg:h-[60px]  rounded-full bg-white text-black font-semibold border-none shadow-none">*/}
                {/*  <span>{t('services_more')}</span>*/}
                {/*</Button>*/}
                <Typography
                  variant="h2"
                  className="mb-4 text-white text-2xl text-[20px]"
                >
                  {t('services_server_title')}
                </Typography>
                <Typography
                  variant="paragraph"
                  color="white"
                  className=" text-md lg:text-xl font-extralight leading-[1.5] "
                >
                  {t('services_server_desc')}
                </Typography>
              </CardBody>
            </Card>
          </li>
          <ul className="flex flex-col items-center gap-3 xl:gap-5">
            <div className="flex gap-3 xl:gap-5 w-full xl:w-fit">
              <Card
                  className="lg:max-w-[500px] xl:max-w-[738px] 2xl:max-w-[414px]
    min-h-[138px] xl:h-[290px] shadow-none bg-custom-pink group
    cursor-pointer rounded-[25px] lg:rounded-[40px]"
                  onClick={() => window.open('https://my.sysdc.uz/', '_blank')}
              >
                <CardBody
                    className="h-full text-white p-3 lg:p-[40px] flex flex-col
      items-center justify-center text-center
      lg:items-start lg:justify-end lg:text-left relative"
                >
                  {/* UpArrowIcon */}
                  <div
                      className="absolute right-0 top-0 lg:right-7 lg:top-7
        group-hover:translate-x-1 group-hover:-translate-y-1
        lg:group-hover:translate-x-3 lg:group-hover:-translate-y-3
        transition-all"
                  >
                    <UpArrowIcon
                        color="#020F15"
                        classNmae="scale-50 lg:scale-100"
                    />
                  </div>

                  <Typography
                      variant="h1"
                      className="mb-2.5 mt-[25px] font-semibold
        text-base lg:text-[40px] font-outfit leading-[100%]"
                  >
                    {t('services_vps_title')}
                  </Typography>
                  <Typography
                      variant="paragraph"
                      className="text-xs lg:text-xl font-outfit line-clamp-3"
                  >
                    {t('services_vps_desc')}
                  </Typography>
                </CardBody>
              </Card>

              <Card
                  className="min-w-[100px] lg:max-w-[500px] min-h-[138px] h-full shadow-none bg-milky-white group
    cursor-pointer rounded-[25px] lg:rounded-[40px]"
                  onClick={() => window.open('https://my.sysdc.uz/', '_blank')}
              >
                <CardBody
                    className="relative p-3 lg:p-[40px] h-full
    flex flex-col
    items-center justify-center text-center
    lg:items-start lg:justify-end lg:text-left"
                >
                  {/* UpArrowIcon */}
                  <div className="absolute right-0 top-0 lg:right-7 lg:top-7
      group-hover:translate-x-1 group-hover:-translate-y-1 lg:group-hover:translate-x-3 lg:group-hover:-translate-y-3
      transition-all">
                    <UpArrowIcon
                        color="#020F15"
                        classNmae="scale-50 lg:scale-100"
                    />
                  </div>

                  <Typography
                      variant="h1"
                      className="mb-2 mt-[25px] font-semibold
        text-base lg:text-[40px] font-outfit leading-[100%]"
                  >
                    {t('services_hosting_title')}
                  </Typography>
                  <Typography
                      variant="paragraph"
                      className="text-xs lg:text-xl font-outfit line-clamp-3"
                  >
                    {t('services_hosting_desc')}
                  </Typography>
                </CardBody>
              </Card>

            </div>
            <Card
                className="xl:max-w-[800px] h-full max-h-[290px] shadow-none
    bg-milky-white group cursor-pointer
    rounded-[25px] lg:rounded-[40px]"
                onClick={() => window.open('https://my.sysdc.uz/', '_blank')}
            >
              <CardBody
                  className="h-full text-black p-3 lg:p-[40px] flex flex-col
      items-center justify-center text-center
      lg:items-start lg:justify-end lg:text-left relative"
              >
                {/* UpArrowIcon */}
                <div
                    className="absolute right-0 top-0 lg:right-7 lg:top-7
        group-hover:translate-x-1 group-hover:-translate-y-1
        lg:group-hover:translate-x-3 lg:group-hover:-translate-y-3
        transition-all"
                >
                  <UpArrowIcon
                      color="#020F15"
                      classNmae="scale-50 lg:scale-100"
                  />
                </div>

                <Typography
                    variant="h1"
                    className="mb-2.5 mt-[25px] font-semibold
        text-base lg:text-[40px] font-outfit leading-[100%]"
                >
                  {t('services_domen_title')}
                </Typography>
                <Typography
                    variant="paragraph"
                    className="text-xs lg:text-xl font-outfit"
                >
                  {t('services_domen_desc')}
                </Typography>
              </CardBody>
            </Card>

          </ul>
        </ul>
        <ul className="flex justify-center gap-3 xl:gap-5 flex-col lg:flex-row">
          <li className="flex items-center gap-3 xl:gap-5">
            {/* SSL Card */}
            <Card
                className="max-w-[500px] flex-1 h-full shadow-none bg-milky-white group
        cursor-pointer rounded-[25px] lg:rounded-[40px]"
                onClick={() => window.open('https://my.sysdc.uz/', '_blank')}
            >
              <CardBody
                  className="h-full text-black p-3 lg:p-[40px] flex flex-col
          items-center justify-center text-center
          lg:items-start lg:justify-end lg:text-left relative"
              >
                <div
                    className="absolute right-0 top-0 lg:right-7 lg:top-7
            group-hover:translate-x-1 group-hover:-translate-y-1
            lg:group-hover:translate-x-3 lg:group-hover:-translate-y-3
            transition-all"
                >
                  <UpArrowIcon
                      color="#020F15"
                      classNmae="scale-50 lg:scale-100"
                  />                </div>

                <Typography
                    variant="h1"
                    className="mb-2.5 mt-[25px] font-semibold
            text-base lg:text-[40px] font-outfit leading-[100%] line-clamp-2"
                >
                  {t('services_ssl_title')}
                </Typography>
                <Typography
                    variant="paragraph"
                    className="text-xs lg:text-xl font-outfit line-clamp-2"
                >
                  {t('services_ssl_desc')}
                </Typography>
              </CardBody>
            </Card>

            {/* Support Card - faqat mobile */}
            {isMobile && (
                <Card
                    className="flex-1 h-full shadow-none bg-black group
          cursor-pointer rounded-[25px] lg:rounded-[40px]"
                    onClick={() => window.open('https://my.sysdc.uz/', '_blank')}
                >
                  <CardBody
                      className="h-full text-white p-3 lg:p-[40px] flex flex-col
            items-center justify-center text-center
            lg:items-start lg:justify-end lg:text-left relative"
                  >
                    <div
                        className="absolute right-0 top-0 lg:right-7 lg:top-7
              group-hover:translate-x-1 group-hover:-translate-y-1
              lg:group-hover:translate-x-3 lg:group-hover:-translate-y-3
              transition-all"
                    >
                      <UpArrowIcon
                          color="#020F15"
                          classNmae="scale-50 lg:scale-100"
                      />                    </div>

                    <Typography
                        variant="h1"
                        className="mb-2.5 mt-[25px] font-semibold
              text-base lg:text-[40px] font-outfit leading-[100%]"
                    >
                      {t('services_support_title')}
                    </Typography>
                    <Typography
                        variant="paragraph"
                        className="text-xs lg:text-xl font-outfit line-clamp-2"
                    >
                      {t('services_support_desc')}
                    </Typography>
                  </CardBody>
                </Card>
            )}
          </li>

          {/* SMS Card */}
          <li className="flex flex-col items-center">
            <Card
                className="lg:max-w-[500px] h-full shadow-none bg-milky-white group
        cursor-pointer rounded-[25px] lg:rounded-[40px]"
                onClick={() => window.open('https://my.sysdc.uz/', '_blank')}
            >
              <CardBody
                  className="h-full text-black p-3 lg:p-[40px] flex flex-col
          items-center justify-center text-center
          lg:items-start lg:justify-end lg:text-left relative"
              >
                <div
                    className="absolute right-0 top-0 lg:right-7 lg:top-7
            group-hover:translate-x-1 group-hover:-translate-y-1
            lg:group-hover:translate-x-3 lg:group-hover:-translate-y-3
            transition-all"
                >
                  <UpArrowIcon
                      color="#020F15"
                      classNmae="scale-50 lg:scale-100"
                  />                </div>

                <Typography
                    variant="h1"
                    className="mb-2.5 mt-[25px] font-semibold
            text-base lg:text-[40px] font-outfit leading-[100%]"
                >
                  {t('services_sms_title')}
                </Typography>
                <Typography
                    variant="paragraph"
                    className="text-xs lg:text-xl font-outfit line-clamp-4"
                >
                  {t('services_sms_desc')}
                </Typography>
              </CardBody>
            </Card>
          </li>

          {/* Support Card - faqat desktop */}
          {!isMobile && (
              <li className="flex flex-col items-center">
                <Card
                    className="max-w-[500px] h-full shadow-none bg-black group
          cursor-pointer rounded-2xl lg:rounded-[40px]"
                    onClick={() => window.open('https://my.sysdc.uz/', '_blank')}
                >
                  <CardBody
                      className="h-full text-white p-3 lg:p-[40px] flex flex-col
            items-center justify-center text-center
            lg:items-start lg:justify-end lg:text-left relative"
                  >
                    <div
                        className="absolute right-3 top-3 lg:right-7 lg:top-7
              group-hover:translate-x-1 group-hover:-translate-y-1
              lg:group-hover:translate-x-3 lg:group-hover:-translate-y-3
              transition-all"
                    >
                      <UpArrowIcon color="white" className="w-4 h-4 lg:w-7 lg:h-7" />
                    </div>

                    <Typography
                        variant="h1"
                        className="mb-2.5 mt-[25px] font-semibold
              text-base lg:text-[40px] font-outfit leading-[100%] line-clamp-2"
                    >
                      {t('services_support_title')}
                    </Typography>
                    <Typography
                        variant="paragraph"
                        className="text-xs lg:text-xl font-outfit line-clamp-3"
                    >
                      {t('services_support_desc')}
                    </Typography>
                  </CardBody>
                </Card>
              </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default Services;
