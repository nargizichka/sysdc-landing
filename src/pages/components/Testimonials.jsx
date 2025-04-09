import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Avatar,
} from "@material-tailwind/react";

const constants = [
  {
    name: "Bobur Oltiboyev",
    position: "CEO",
    body: "Hosting xizmatlari juda tez va ishonchli! Domen va SSL o'rnatish jarayoni juda oson bo'ldi. Rahmat!",
  },
  {
    name: "Jamshid Qodir",
    position: "CEO",
    body: "Bu sayt orqali domen va hosting xizmatini olish ajoyib tajriba bo'ldi. Narxlari hamyonbop, xizmat sifati yuqori darajada. SSL sertifikatni ham bir zumda o'rnatib olish mumkin ekan.",
  },
  {
    name: "Sayora Isayeva",
    position: "CEO",
    body: "Men uzoq vaqt davomida hosting va domen xizmatlari uchun ishonchli kompaniya qidirib yurdim. Bu sayt meni haqiqatan ham hayratda qoldirdi! Ularning platformasi oddiy va tushunarli qilib yaratilgan, yangi boshlovchilar uchun juda qulay. Domen ro'yxatdan o'tkazish jarayoni oson bo'ldi va SSL sertifikatini o'rnatish bir necha daqiqada amalga oshdi. Xizmat sifati juda yuqori — saytlarim tez va barqaror ishlayapti. Mijozlarga xizmat ko'rsatish guruhi doimo yordamga tayyor va ular har bir savolga tezda javob berishdi. Bu saytni barcha tanishlarimga tavsiya qilaman. Xizmatlari uchun katta rahmat!",
  },
];

function icon() {
  return (
    <svg
      width="43"
      height="36"
      viewBox="0 0 43 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M24.47 35.03V22.71C24.47 17.21 25.9733 12.4067 28.98 8.3C31.9867 4.12 36.6067 1.55333 42.84 0.599999V8.62999C39.2467 9.07 36.8633 10.2433 35.69 12.15C34.5167 14.0567 33.93 16.5867 33.93 19.74L27.44 18.42H42.62V35.03H24.47ZM0.6 35.03V22.71C0.6 17.21 2.10333 12.4067 5.11 8.3C8.11667 4.12 12.7367 1.55333 18.97 0.599999V8.62999C15.3767 9.07 12.9933 10.2433 11.82 12.15C10.6467 14.0567 10.06 16.5867 10.06 19.74L3.57 18.42H18.75V35.03H0.6Z"
        fill="#D9D9D9"
      />
    </svg>
  );
}

function Testimonials() {
  const cards = () => {
    return (
      <ul className="flex flex-wrap 2xl:flex-nowrap justify-center gap-5 flex-col lg:flex-row">
        {constants.map((item, index) => (
          <li key={index} className="flex flex-col items-center">
            <Card
              color="transparent"
              shadow={false}
              className="w-full max-w-[26rem] h-full bg-milky-white p-6 lg:px-10 lg:py-[27px] flex flex-col"
            >
              <div className="mb-[34px]">{icon()}</div>
              <CardBody className="mb-6 p-0 flex-1">
                <Typography className="font-outfit text-xs lg:text-lg font-normal text-[#020F15] line-clamp-5">
                  {item.body}
                </Typography>
              </CardBody>
              <CardHeader
                color="transparent"
                floated={false}
                shadow={false}
                className="mx-0 flex items-center gap-4 pt-0"
              >
                <Avatar
                  size="lg"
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
                  <Typography className="text-[#020F15]">
                    {item.position}
                  </Typography>
                </div>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="w-full p-6 lg:px-20 mt-7">
      <Typography
        variant="h1"
        className="font-semibold text-2xl lg:text-[50px] mb-[40px] font-outfit"
      >
        Nega aynan biz?
      </Typography>
      {cards()}
    </div>
  );
}
export default Testimonials;
