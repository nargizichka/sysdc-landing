import { Button, Typography } from "@material-tailwind/react";

export const subDesc = () => {
  return (
    <Typography
      as="h3"
      className="font-normal lg:font-medium font-outfit text-xl lg:text-2xl text-center"
    >
      Domenni royxatdan otkazish sizning onlayn mavjudligingiz uchun birinchi
      <br className="hidden md:block" />
      qadamdir.
      <span className="hidden md:block">
        Veb-saytingizni joylashtirish uchun domen sotib oling va Internetda
        yangi mijozlarni jalb qilishni boshlang.
      </span>
    </Typography>
  );
};

const SearchBar = ({ subInfo = subDesc() }) => {
  return (
    <div className="max-w-[1440px] mx-auto mb-6 lg:mb-[90px] px-4 lg:px-20 w-full flex justify-center flex-col gap-5 md:gap-[30px]">
      <form
        action=""
        className="w-full flex flex-col sm:flex-row items-center gap-2 sm:gap-3 p-2 sm:pr-6 border border-[#C7C6D2] focus:!border-b-gray-900 focus:!border-b-2 rounded-[10px] hover:!border-gray-900"
      >
        <input
          type="text"
          placeholder="Domen yoki so'zni kiriting"
          className="
            h-10 sm:h-11 lg:h-12
            w-full 
            rounded-[8px] 
            px-3 py-1.5 
            outline-none 
            placeholder:text-[#ADA6A6] 
            placeholder:text-sm sm:placeholder:text-base lg:placeholder:text-base 
            text-sm sm:text-base
          "
        />
        <Button
          className="
            w-full sm:w-[110px] lg:w-[140px] 
            h-10 sm:h-11 lg:h-12
            rounded-[8px] 
            bg-custom-pink 
            font-medium 
            text-sm sm:text-base 
            border-none 
            shadow-none 
            capitalize
          "
        >
          Tekshirish
        </Button>
      </form>
      <>{subInfo}</>
    </div>
  );
};


export default SearchBar;
