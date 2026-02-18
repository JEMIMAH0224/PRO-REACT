import "./Hero.css";
import HeroHeadline from "./HeroHeadline";
import HeroTitle from "./HeroTitle";
import HeroSubTitle from "./HeroSubTitle";
import HeroPatP from "./HeroPatP";
import HeroCTA from "./HeroCTA";
import HeroPatners from "./HeroPatners";

export default function Hero() {
  return (
    <div className="hero">
      <HeroHeadline />
      <HeroTitle />
      <HeroSubTitle />
      <HeroCTA />
      <HeroPatP />
      <HeroPatners />
    </div>
  );
}
