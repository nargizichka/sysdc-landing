import FAQ from "./components/FAQ";
import HostingPlanCards from "./components/HostingPlanCards";
import UniversalFeatures from "./components/UniversalFeatures";
import WebAssetsAndHostingInfo from "./components/WebAssetsAndHostingInfo";
import WebsiteMigrationAndCMS from "./components/WebsiteMigrationAndCMS";
import PowerfulHostingAndService from "./components/PowerfulHostingAndService";
import SupportAndInterface from "./components/SupportAndInterface";
import TariflarButtons from "./components/TariflarButtons";
import Navigation from "@/components/Navigation";

export default function Hosting() {
  return (
    <>
      <div className="container w-[85%] mx-auto">
        <TariflarButtons />
        <Navigation />
        <HostingPlanCards />
        <WebAssetsAndHostingInfo />
        <UniversalFeatures />
        <WebsiteMigrationAndCMS />
        <PowerfulHostingAndService />
        <SupportAndInterface />
        <FAQ />
      </div>
    </>
  );
}
