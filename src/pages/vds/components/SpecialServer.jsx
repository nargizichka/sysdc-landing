import { Card, CardBody, Typography, Button } from "@material-tailwind/react";
function SpecialServer() {
  return (
    <Card className=" bg-black flex flex-col items-center justify-between py-8 md:flex-row md:p-[60px] w-full mx-auto rounded-[30px]">
      <CardBody className="flex flex-col">
        <Typography
          variant="h5"
          color="white"
          className="font-semibold text-[50px]"
        >
          Katta loyihangiz bormi?
        </Typography>
        <Typography color="white" className="text-lg mt-1">
          Maxsus serverlarimizni tekshiring. <br /> Alohida jismoniy server -
          faqat bulutda.
        </Typography>
      </CardBody>
      <Button size="lg" className="text-lg bg-[#EE2F5E] rounded-[40px]">
        Qarang
      </Button>
    </Card>
  );
}

export default SpecialServer;
