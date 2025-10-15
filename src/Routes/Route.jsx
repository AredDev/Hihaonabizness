import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Apropos from "../pages/Apropos";
import Blog from "../pages/Blog";
import Contact from "../pages/Contact";
import InfluencerRegistration from "../components/InfluencerRegistration";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/apropos" element={<Apropos />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/contact" element={<Contact />} />
       <Route 
              path="/inscription/influenceur" 
              element={<InfluencerRegistration />} 
            />
    </Routes>
  );
};

export default Router;
