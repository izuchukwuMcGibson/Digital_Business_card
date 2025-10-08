import Info from "./components/Info";
import AboutSection from "./components/AboutSection";
import InterestSection from "./components/InterestSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="profile-card">
      <Info />
      <AboutSection />
      <InterestSection />
      <Footer />
    </div>
  );
}
