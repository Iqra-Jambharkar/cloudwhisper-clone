import "../Styles/Hero.css";
import Navbar from "./Navbar";
import HeroImg from "../assets/heroimg.avif";
import AudioCard from "../assets/img2.avif";

function Hero() {
  return (
    <section className="hero">
      <Navbar />

      <div className="hero-left">
        <h1>
          Unleash the <span>power</span> of your voice
        </h1>

        <p>
          Lorem ipsum dolor sit amet consectetur in sagittis ante mattis cursus
          dictumst aliquam convallis ut nam est.
        </p>

        <button className="hero-btn">Start free trial</button>
      </div>

      <div className="hero-right">
        <img src={HeroImg} alt="Hero" />
      </div>

      <div className="bottom-card">
        <p>Experience the future of communication with CloudWhisper!</p>

        <div className="avatars">
          <img src="https://i.pravatar.cc/50?img=1" alt="" />
          <img src="https://i.pravatar.cc/50?img=2" alt="" />
          <img src="https://i.pravatar.cc/50?img=3" alt="" />
          <img src="https://i.pravatar.cc/50?img=4" alt="" />
        </div>
      </div>

      <div className="audio-card">
        <img src={AudioCard} alt="Audio Card" />
      </div>
    </section>
  );
}

export default Hero;
