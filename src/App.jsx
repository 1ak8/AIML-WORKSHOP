import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Foundations from "./components/Foundations";
import Demo from "./components/Demo";
import Lessons from "./components/Lessons";
import Recommender from "./components/Recommender";
import Approaches from "./components/Approaches";
import Problems from "./components/Problems";
import Roadmap from "./components/Roadmap";
import Faq from "./components/Faq";
import AboutCta from "./components/AboutCta";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Foundations />
        <Demo />
        <Lessons />
        <Recommender />
        <Approaches />
        <Problems />
        <Roadmap />
        <Faq />
        <AboutCta />
      </main>
      <Footer />
    </>
  );
}
