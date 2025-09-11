import Navigation from "@/components/Navigation";
import Accessory from "./components/Accessory";
import FilterData from "./components/FilterData";
import ForBusnes from "./components/ForBusnes";
import ForProjects from "./components/ForProjects";
import Price from "./components/Price";
import SpecialServer from "./components/SpecialServer";
import WhyVds from "./components/WhyVds";
export default function VDS() {
  return (
    <div className="align-content">
      <h1 className="lg:text-[70px] lg:leading-[88px]  font-semibold max-w-[787px] w-full mx-auto mb-[63px] text-center">
        SSD disklarida VPS/VDS hosting
        
      </h1>
      <div className="flex flex-col gap-[120px]">
        <FilterData />
        <Price />
        <Navigation />
        <ForBusnes />
        <WhyVds />
        <ForProjects />
        <SpecialServer />
        <Accessory />
        <WhyVds />
      </div>
    </div>
  );
}
