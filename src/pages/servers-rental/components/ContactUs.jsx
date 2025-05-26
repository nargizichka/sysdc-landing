import {
  Card,
  Input,
  Checkbox,
  Button,
  Typography,
  Textarea,
} from "@material-tailwind/react";
import React from "react";

function ContactUs() {
  return (
    <div className="mt-20 px-4">
      <div className="flex flex-col lg:flex-row gap-10 justify-between items-center lg:items-start">
        {/* Header */}
        <div className="flex flex-col gap-3 max-w-xl text-center lg:text-left">
          <Typography
            variant="h2"
            className="leading-10 text-3xl sm:text-[35px] md:text-[43px] lg:text-[46px] font-outfit font-semibold text-black"
          >
            Qo‘shimcha savollaringiz <br /> bormi?
          </Typography>

          <Typography
            variant="lead"
            className="leading-8 text-base sm:text-lg lg:text-xl font-outfit font-normal text-black"
          >
            Savollaringizni qoldiring o‘zimiz aloqaga chiqamiz.
          </Typography>
        </div>

        {/* Form */}
        <div className="w-full max-w-[630px]">
          <Card color="transparent" shadow={false} className="w-full px-4 py-8">
            <form className="w-full flex flex-col gap-6 ">
              {/* Ism va Familiya */}
              <div className="flex flex-col sm:flex-row  sm:w-full gap-4">
                <input
                  type="text"
                  placeholder="Ism"
                  className="w-full h-[70px] rounded-3xl font-inter text-lg bg-[#F5F6FA] text-black placeholder:text-gray-500 px-4 "
                />
                <input
                  type="text"
                  placeholder="Familiya"
                  className="w-full  h-[70px] font-inter text-lg rounded-3xl bg-[#F5F6FA] text-black placeholder:text-gray-500 px-4"
                />
              </div>

              {/* Telefon raqam */}
              <input
                type="tel"
                placeholder="Telefon raqam"
                className="w-full h-[70px] font-inter  rounded-3xl bg-[#F5F6FA] text-black placeholder:text-gray-500 px-4 text-lg "
              />

              {/* Savolingizni qoldiring */}
              <textarea
                placeholder="Savolingizni shu yerga yozing"
                className="w-full h-[70px] rounded-3xl bg-[#F5F6FA] font-inter text-lg text-black placeholder:text-gray-500 px-4 py-3  resize-none"
              ></textarea>

              {/* Button */}
              <div className="flex justify-end">
                <Button className="mt-2 bg-[#020F15] font-outfit font-normal text-white text-xl py-3 rounded-full w-full sm:w-[147px] h-[64px] normal-case">
                  Jo‘natish
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
