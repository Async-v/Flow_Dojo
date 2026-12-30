import Navbar from "../components/Navbar/Navbar";
import Hero from "../sections/Hero/Hero";
import SuccessStories from "../sections/SuccessStories/SuccessStories";
import Services from "../sections/Services/Services";
import Execute from "../sections/Execute/Execute";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <SuccessStories />
      <Services />
      <Execute />
    </>
  );
};

export default Home;
