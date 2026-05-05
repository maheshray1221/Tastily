import React from "react";
import HeroSection from "./HeroSection";
import WhyChooseUs from "./WhyChooseUs";
import RegularFoodSection from "./Regularfoodsection";
import Chef from "./Chef";
import ShareFoodSection from "./Sharefoodsection";
import FoodHeroSection from "./FoodHeroSection";
import AboutSection from "./FoodHeroSection";

function LandingPage() {
  return (
    <div>
      <HeroSection />
      <AboutSection/>
      <WhyChooseUs />
      <RegularFoodSection />
      <ShareFoodSection />
      <Chef />
    </div>
  );
}

export default LandingPage;
