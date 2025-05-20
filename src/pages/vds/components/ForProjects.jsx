import { Carousel, Typography } from "@material-tailwind/react";
import Title from "./Title";

function ForProjects() {
  return (
    <div>
      <Title
        text={"Bizning VDS va VPS qaysi loyihalar uchun mos keladi?"}
        className={"lg:mb-5"}
      />
      <Typography variant="small" className=" text-lg">
        Moslashuvchan resurslarni boshqarish va virtual server ustidan to'liq
        nazoratni talab qiladigan har qanday kichik va o'rta loyihalarni qabul
        qiling .
      </Typography>
      <Carousel className="rounded-xl h-[368px] mt-10">
        <img
          src="https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2560&q=80"
          alt="image 1"
          className="h-full w-full object-cover"
        />
        <img
          src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2940&q=80"
          alt="image 2"
          className="h-full w-full object-cover"
        />
        <img
          src="https://images.unsplash.com/photo-1518623489648-a173ef7824f3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2762&q=80"
          alt="image 3"
          className="h-full w-full object-cover"
        />
      </Carousel>
    </div>
  );
}

export default ForProjects;
