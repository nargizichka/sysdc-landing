import Navigation from "@/components/Navigation";
import Offers from "../components/Offers";
import ComDomainHeader from "./components/ComDomainHeader";
import ComSearchBar from "./components/ComSearchBar";
import RegistrationGuide from "./components/RegistrationGuide";
import RegistrationTerms from "./components/RegistrationTerms";

export default function Domen() {
  return (
    <>
      <ComDomainHeader />
      <ComSearchBar />
      <Navigation />
      <RegistrationGuide />
      <Offers />
      <RegistrationTerms />
      {/* <Solutions /> */}
      {/* <Registration /> */}
      {/* <Inducement /> */}
    </>
  );
}
