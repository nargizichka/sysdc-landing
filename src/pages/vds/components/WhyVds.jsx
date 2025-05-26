import { Card, CardBody, Typography } from "@material-tailwind/react";
import Title from "./Title";

const data = [
  {
    title: "Server ustidan to’liq nazorat",
    description:
      "Siz har qanday operatsion tizim va dasturiy ta'minotni o'rnatishingiz va ularni ehtiyojlaringizga mos ravishda sozlashingiz mumkin.",
    image: "/images/vds/like.png",
  },
  {
    title: "Resurslar izolatsiyasi va xafsizligi",
    description:
      "Sizga faqat o'zingiz foydalanishingiz mumkin bo'lgan aniq miqdordagi protsessor yadro va disk maydoni ajratiladi. Izolyatsiya qilingan resurslar – loyihangizning barqaror ishlashini ta'minlaydi.",
    image: "/images/vds/frame.png",
  },
  {
    title: "Talab bo’yicha masshtablash",
    description:
      "Proyekt o‘sib borishi bilan bir klik bilan quvvat qo‘shing. Va kerak bo‘lmaganda quvvatni kamaytiring.",
    image: "/images/vds/flag.png",
  },
  {
    title: "Server ustidan to’liq nazorat",
    description:
      "Siz har qanday operatsion tizim va dasturiy ta'minotni o'rnatishingiz va ularni ehtiyojlaringizga mos ravishda sozlashingiz mumkin.",
    image: "/images/vds/call.png",
  },
];

function VhyVds() {
  return (
    <div>
      <Title text={"Nima uchun xosting emas VPS va VDS"} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {data.map((item, index) => (
          <Card key={index} className="p-[6px]  bg-[#F5F6FA] rounded-[30px]">
            <CardBody className="flex flex-col gap-[30px] ">
              <div className="bg-[#EE2F5E] rounded-full w-[90px] h-[90px] flex items-center justify-center">
                <img
                  src={item.image}
                  alt="Logo"
                  className=" h-[50px] w-[50px] "
                />
              </div>
              <div>
                <Typography variant="h6" color="black" className="text-[32px]">
                  {item.title}
                </Typography>
                <Typography
                  variant="small"
                  color="black"
                  className="mt-2.5 text-lg"
                >
                  {item.description}
                </Typography>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default VhyVds;
