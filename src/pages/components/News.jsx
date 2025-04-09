import {
  Card,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";

const constants = [
  {
    description: "Bizda katta chegirmalar shoshiling",
  },
  {
    description: "Jamoamiz nomidan barchani bayram bilan tabriklaymiz.",
  },
  {
    description: "Eng ishonchli serverlar",
  },
  {
    description: "SMS xizmatlari bo'yicha tariflar o'zgardi",
  },
];

function News() {
  return (
    <div className="w-full p-6 lg:px-20 mt-7">
      <Typography
        variant="h1"
        className="font-semibold text-2xl lg:text-[50px] mb-[40px] font-outfit"
      >
        Yangiliklar
      </Typography>
      <ul className="flex flex-wrap 2xl:flex-nowrap justify-center gap-5 flex-col lg:flex-row">
        {constants.map((item, index) => (
          <li key={index} className="flex flex-col items-center">
            <Card className="max-w-[24rem] lg:flex-1 overflow-hidden shadow-none">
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
          </li>
        ))}
      </ul>
    </div>
  );
}

export default News;
