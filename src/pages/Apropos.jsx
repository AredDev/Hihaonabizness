import AuthenticConnections from "../components/AuthenticConnexion";
import ContactSection from "../components/ContactSection";
import Headerpros from "../components/HeaderProps";
import PlatformFeatures from "../components/PlateformeFeature";
import TeamSection from "../components/TeamSection";


const Apropos = () => {
  return (
    <div>
      <Headerpros/>
      <AuthenticConnections/>
      <PlatformFeatures/>
      {/* <TeamSection/> */}
      <ContactSection/>
    </div>
  );
};

export default Apropos;
