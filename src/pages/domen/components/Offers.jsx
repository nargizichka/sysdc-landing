import AddsCard from "./AddsCard";
import { Button } from "@material-tailwind/react";
import DomainCard from "./DomainCard";

const Offers = () => {
  const domains = [
    { id: 1, name: ".uz", price_rub: null, price_som: "30.000.00", outstandsing: true },
    { id: 2, name: ".site", price_rub: "3.920.35", price_som: "58.8052.50", outstandsing: false },
    { id: 3, name: ".space", price_rub: "150.45", price_som: "22.597.50", outstandsing: false },
    { id: 4, name: ".ru", price_rub: "180.00", price_som: "27.000.00", outstandsing: false },
    { id: 5, name: ".рф", price_rub: "178.25", price_som: "26.737.50", outstandsing: false },
    { id: 6, name: ".website", price_rub: "186.60", price_som: "28.290.00", outstandsing: false },
    { id: 7, name: ".fun", price_rub: "186.60", price_som: "28.290.00", outstandsing: false },
    { id: 8, name: ".mum", price_rub: "194.35", price_som: "29.152.50", outstandsing: false },
    { id: 9, name: ".lol", price_rub: "195.50", price_som: "29.325.00", outstandsing: false },
    { id: 10, name: ".pics", price_rub: "213.90", price_som: "32.085.00" , outstandsing: false},
    { id: 11, name: ".monster", price_rub: "213.90", price_som: "32.085.00", outstandsing: false },
    { id: 12, name: ".website", price_rub: "186.60", price_som: "28.290.00", outstandsing: false },
    { id: 13, name: ".fun", price_rub: "186.60", price_som: "28.290.00", outstandsing: false },
    { id: 14, name: ".mum", price_rub: "194.35", price_som: "29.152.50", outstandsing: false },
  ];

  const filterBy = [
    { name: "Barcha zonalar", isActive: false },
    { name: "Ommabop", isActive: true },
    { name: "Mintaqaviy", isActive: false },
    { name: "Talim, Biznes", isActive: false },
    { name: "Turmush tarzi", isActive: false },
    { name: "IT, OAV", isActive: false },
    { name: "Koproq", isActive: false },
  ];

  return (
    <div className="max-w-[1440px] mx-auto my-6 lg:mb-[120px] lg:mt-[42px] lg:px-20 w-full">
      <div className="w-full mb-[42px] flex gap-6">
        {filterBy.map((link, index) => (
          <Button
            key={index}
            className={` flex-1 p-[10px] font-medium text-outfit text-lg transition-all rounded-[10px] capitalize shadow-none ${
              link.isActive
                ? "bg-custom-pink text-white"
                : "hover:text-blue-500 focus:text-blue-500 bg-milky-white"
            }`}
          >
            {link.name}
          </Button>
        ))}
      </div>
      <div className="w-full flex justify-between items-center flex-wrap gap-5">
        {domains.map((domain) => (
          <div className="flex gap-5" key={Math.random()}>
            <DomainCard
              name={domain.name}
              priceRubl={domain.price_rub}
              priceSom={domain.price_som}
            />
            {domain.id == 10 && <AddsCard />}
          </div>
        ))}
      </div>
    </div>
  );
};
export default Offers;
