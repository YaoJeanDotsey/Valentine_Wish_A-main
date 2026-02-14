import { useState, useRef } from "react";
import FallingHearts from "@/components/FallingHearts";
import HeroSection from "@/components/HeroSection";
import ReasonsSection from "@/components/ReasonsSection";
import QuestionSection from "@/components/QuestionSection";

const Index = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const goToSection = (index: number) => {
    setCurrentSection(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sections = [
    <HeroSection key="hero" onContinue={() => goToSection(1)} />,
    <ReasonsSection key="reasons" onContinue={() => goToSection(2)} />,
    <QuestionSection key="question" />,
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen bg-background">
      <FallingHearts />
      <div className="relative z-10">{sections[currentSection]}</div>
    </div>
  );
};

export default Index;
