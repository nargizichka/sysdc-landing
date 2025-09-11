import React from "react";
import ServerRentalButtons from "./components/ServerRentalButtons";

import ServerRentalFilters from "./components/ServerRentalFilters";
import OrderRequest from "./components/OrderRequest";
import UnlimitedDedicatedServers from "./components/UnlimitedDedicatedServers";
import DeploymentAdvantages from "./components/DeploymentAdvantages";
import FiveDayFreeTrial from "./components/FiveDayFreeTrial";
import TotalServerControl from "./components/TotalServerControl";
import DeploymentHelp from "./components/DeploymentHelp";
import TrustedEquipment from "./components/TrustedEquipment";
import DataResponsibility from "./components/DataResponsibility";
import ServerIncludes from "./components/ServerIncludes";
import FreeRemoteITTeam from "./components/FreeRemoteITTeam";
import CustomServerDeployment from "./components/CustomServerDeployment";
import ReadyToRentServer from "./components/ReadyToRentServer";
import FAQs from "./components/FAQs";
import ContactUs from "./components/ContactUs";
import PartnerBrands from "./components/PartnerBrands";
import Navigation from "@/components/Navigation";

function ServersRental() {
  return (
    <div className="container w-full md:max-w-[1282px] mx-auto">
      <ServerRentalButtons />
      <ServerRentalFilters />
      <OrderRequest />
      <Navigation />
      <UnlimitedDedicatedServers />
      <DeploymentAdvantages />
      <FiveDayFreeTrial />{}
      <TotalServerControl />
      <DeploymentHelp />
      <TrustedEquipment />
      <DataResponsibility />
      <ServerIncludes />
      <FreeRemoteITTeam />
      <CustomServerDeployment />
      <ReadyToRentServer />
      <PartnerBrands />
      <FAQs />
      <ContactUs />
    </div>
  );
}

export default ServersRental;
