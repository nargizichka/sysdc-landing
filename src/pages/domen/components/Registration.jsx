// UI komponentlari (Material Tailwind)
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  Typography,
} from "@material-tailwind/react";

// Next.js optimizatsiya qilingan komponentlar
import Image from "next/image";
import Link from "next/link";

/**
 * BigCard component
 * Reusable card with title, description, optional subdesc, CTA button and background image
 */
const BigCard = ({ title, desc, subdesc, imgSettings, link }) => {
  return (
    <Card className="relative overflow-hidden w-full shadow-none bg-milky-white rounded-[30px] p-6 lg:p-[30px] min-h-[400px] lg:min-h-[500px] flex flex-col justify-between">
      <CardBody className="text-black p-0 z-10">
        {/* Title */}
        <Typography
          variant="h1"
          className="mb-6 font-semibold text-xl lg:text-[32px] font-outfit"
        >
          {title}
        </Typography>

        {/* Main description */}
        <Typography variant="paragraph" className="text-base lg:text-2xl font-outfit">
          {desc}
        </Typography>

        {/* Optional sub-description */}
        {subdesc && (
          <Typography
            variant="paragraph"
            className="text-base lg:text-xl font-outfit line-clamp-3 text-custom-pink mt-6"
          >
            {subdesc}
          </Typography>
        )}
      </CardBody>

      {/* CTA button (optional) */}
      <CardFooter className="p-0 mt-auto flex items-center gap-4 z-10">
        {link && (
          <Link href={link.href}>
            <Button className="text-sm lg:text-lg px-6 py-3 inline-block rounded-full bg-custom-pink font-semibold border-none shadow-none normal-case">
              {link.title}
            </Button>
          </Link>
        )}
      </CardFooter>

      {/* Background image (absolute positioned) */}
      <Image
        src={imgSettings.src}
        alt="Background Image"
        width={imgSettings.size}
        height={imgSettings.size}
        className={`absolute ${imgSettings.position} z-0 pointer-events-none`}
      />
    </Card>
  );
};

/**
 * OvalCard component
 * Promotional card with fixed content and CTA
 */
const OvalCard = () => {
  return (
    <Card className="w-full col-span-1 lg:col-span-2 shadow-none bg-milky-white rounded-[30px] p-6 lg:p-[30px]">
      <CardBody className="text-black p-0 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div className="flex flex-col">
          {/* Heading */}
          <Typography
            variant="h1"
            className="mb-4 font-semibold text-xl lg:text-[32px] font-outfit text-custom-pink"
          >
            yoki. RF 1 yil davomida xosting uchun to'lashda
          </Typography>

          {/* Description */}
          <Typography
            variant="paragraph"
            className="font-normal text-sm lg:text-lg font-outfit"
          >
            12 oylik har qanday xosting tarifini va domenni to'lang <br />
            bepul ro'yxatdan o'tkaziladi yoki yangilanadi.
          </Typography>
        </div>

        {/* CTA button */}
        <Link href="#">
          <Button className="text-sm lg:text-lg px-6 py-3 inline-block rounded-full bg-custom-pink font-semibold border-none shadow-none normal-case">
            Xostingni sotib olish
          </Button>
        </Link>
      </CardBody>
    </Card>
  );
};

/**
 * Registration section
 * Container with heading and multiple cards (OvalCard + BigCard instances)
 */
const Registration = () => {
  return (
    <div className="max-w-[1440px] mx-auto w-full p-6 lg:px-20 mb-6 lg:mb-[120px]">
      {/* Section heading */}
      <Typography
        variant="h1"
        className="font-semibold text-2xl lg:text-[50px] leading-[100%] mb-[40px] font-outfit"
      >
        Bepul ro'yxatdan o'tish <br />
        va domenni yangilash
      </Typography>

      {/* Cards grid */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-5">
        <OvalCard />

        {/* SSL certificate card */}
        <BigCard
          title="Domen uchun SSL sertifikati"
          desc="Saytingizni himoya qilish va serp pozitsiyalarini yaxshilash uchun SSL-ni domenga o'rnating. Tegishli SSL - ni tanlang — bepul Let's Encrypt-dan Rapid CA tomonidan moliyaviy kafolatlangan sertifikatlargacha."
          subdesc="Va SSL Timeweb Pro sertifikatiga buyurtma berishda biz barcha o'rnatish va sozlashni o'zimizga olamiz."
          imgSettings={{
            src: "/images/domain_lock.png",
            size: 458,
            position: "-bottom-40 -right-20 scale-[120%]",
          }}
          link={{
            href: "#",
            title: "Sertifikatni tanlang",
          }}
        />

        {/* Control panel card */}
        <BigCard
          title="Universal boshqarish paneli"
          desc="Sizning barcha xizmatlaringiz bitta boshqaruv panelida. Bizning panelimizning qulay interfeysida domenlar, xosting, saytlar, pochta, SSL va boshqa xizmatlar bilan ishlang."
          imgSettings={{
            src: "/images/domain_folder.png",
            size: 458,
            position: "-bottom-32 -right-12",
            className: "object-fit",
          }}
        />
      </div>
    </div>
  );
};

export default Registration;
