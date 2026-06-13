import "../Styles/PhoneSection.css";
import PhoneImg from "../assets/img3.avif"; 
import WaveImg from "../assets/wave.png";

function PhoneSection() {
  return (
    <section className="phone-section">
        <img
        src={WaveImg}
        alt=""
        className="wave"
      />
      <img
        src={PhoneImg}
        alt="Phone"
        className="phone-img"
      />
    </section>
  );
}

export default PhoneSection;