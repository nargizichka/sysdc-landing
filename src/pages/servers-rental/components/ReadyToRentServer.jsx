import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Input,
  Checkbox,
  Button,
} from "@material-tailwind/react";
import React from "react";

function ReadyToRentServer() {
  return (
    <div className="mt-20 px-4">
      <div className="flex flex-col gap-9 justify-center">
        {/* Заголовка */}
        <div className="flex flex-col gap-3">
          <Typography
            variant="h2"
            className=" leading-10   text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-outfit font-semibold text-black text-center lg:text-left"
          >
            Maxsus serverni ijaraga olishga tayyormisiz?
          </Typography>
        </div>

        <div className="cards mt-9 w-full grid grid-cols-1 gap-y-10 lg:grid-cols-2 lg:gap-x-6 lg:gap-y-10 xl:grid-cols-3 xl:gap-6 ">
          {[1, 2, 3].map((number, index) => {
            const cardData = [
              {
                title: "So’rov qoldirish",
                text: "Server tanlang yoki maxsus qurilishni talab qiling",
                info: "Biz siz bilan bog’lanamiz va barcha texnik tafsilotlar va muddatlarni kelishib olamiz.",
              },
              {
                title: "Server buyurtma berish",
                text: "Server uchun qulay usulda to’lovni amalga oshiring yoki sinov muddatini menejerdan so’raysiz.",
                info: "Biz serverni ishga tushiramiz: biz tayyor qurilishni o’sha kuni, alohida esa bir haftada o’rnatamiz.",
              },
              {
                title: "Loyihani ishga tushirish",
                text: "Loyihangizni serverga o’tkazing yoki uni bizning jamoamizga ishonib topshiring.",
                info: "Agar bizga ishonsangiz: biz barcha fayllarni ehtiyotkorlik  bilan uzatamiz va kerakli dasturlarni serverga o’rnatamiz. ",
              },
            ];

            const { title, text, info } = cardData[index];

            return (
              <Card
                key={number}
                className="w-full md:max-w-[80%] md:mx-auto lg:max-w-[100%] xl:max-w-[400px] bg-[#F5F6FA] flex flex-col  justify-between "
              >
                <div>
                  <CardHeader className="mb-4 mx-auto bg-[#EE2F5E] grid h-20 w-20 place-items-center rounded-2xl ">
                    <Typography
                      variant="h3"
                      color="white"
                      className=" font-outfit text-4xl font-semibold"
                    >
                      {number}
                    </Typography>
                  </CardHeader>
                  <CardBody className="flex flex-col gap-4 px-5 pb-6">
                    <Typography
                      variant="h5"
                      color="black"
                      className="font-outfit font-semibold text-[24px] text-center"
                    >
                      {title}
                    </Typography>
                    <Typography
                      variant="small"
                      color="black"
                      className="font-outfit font-normal text-lg text-start"
                    >
                      {text}
                    </Typography>
                  </CardBody>
                </div>

                <CardFooter className="flex items-center justify-center ">
                  <div className="bg-white rounded-3xl w-full max-w-[360px] md:max-w-[430px] px-4 py-3">
                    <Typography
                      variant="small"
                      color="black"
                      className="font-outfit font-normal sm:text-base lg:text-lg text-center"
                    >
                      {info}
                    </Typography>
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="flex items-center justify-center">
          <Button
            className={`flex items-center justify-center normal-case font-outfit font-medium text-2xl w-[383px] h-16 bg-[#EE2F5E] text-white`}
          >
            Server buyurtma berish
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ReadyToRentServer;
