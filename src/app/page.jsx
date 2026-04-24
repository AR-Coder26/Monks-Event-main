import Hero from "@/components/Hero";
import AboutPage from "./about/page";
import Eventboasts from "@/components/Eventboasts";
import SpeakersPage from "./speakers/page";
import Schedule from "@/components/Schedule";
import MonksEvent from "@/components/MonksEvent";
import GalleryPage from "./gallery/page";
import LetsJoin from "@/components/LetsJoin";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
   <>
     <Navbar/>
      <Hero/>
      <AboutPage/>
      <Eventboasts/>
      <SpeakersPage/>
      <Schedule/>
      <MonksEvent/>
      <GalleryPage/>
      <LetsJoin/>
      <Footer/>
   </>
  );
}
