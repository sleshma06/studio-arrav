import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SelectedWorks from "./components/SelectedWorks";
import Philosophy from "./components/Philosophy";
import PressAwards from "./components/PressAwards";
import InquiryForm from "./components/InquiryForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SelectedWorks />
        <Philosophy />
        <PressAwards />
        <InquiryForm />
      </main>
      <Footer />
    </>
  );
}
