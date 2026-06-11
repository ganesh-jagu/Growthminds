import HeroSection from "../components/HeroSection";
import WhyGrowthMindsSection from "../components/WhyGrowthMindsSection";
import CoursesSection from "../components/CoursesSection";
import JourneySection from "../components/JourneySection";
import PlacementsSection from "../components/PlacementsSection";
import ReviewsSection from "../components/ReviewsSection";
import FaqSection from "../components/FaqSection";
import ContactSection from "../components/ContactSection";

export default function Index() {
  return (
    <div data-cmp="IndexPage">
      <HeroSection />
      <WhyGrowthMindsSection />
      <CoursesSection />
      <JourneySection />
      <PlacementsSection />
      <ReviewsSection />
      <FaqSection />
      <ContactSection />
    </div>
  );
}
