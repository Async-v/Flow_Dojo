import Navbar from "../components/Navbar/Navbar";
import Hero from "../sections/Hero/Hero";
import SuccessStories from "../sections/SuccessStories/SuccessStories";
import Services from "../sections/Services/Services";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <SuccessStories />
      <Services />
    </>
  );
};

export default Home;
