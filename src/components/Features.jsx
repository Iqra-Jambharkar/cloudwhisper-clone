import "../Styles/Features.css";

import Card1 from "../assets/card1.avif";
import Card2 from "../assets/card2.avif";
import Card3 from "../assets/card3.avif";
import Card4 from "../assets/card4.avif";
import Card5 from "../assets/card5.avif";

function Features() {
  return (
    <section className="features">

  <div className="features-box">

    <div className="features-header">
      <p>Our core features</p>

      <h2>
        Everything you need
        <br />
        to amplify your voice
      </h2>
    </div>

    <div className="features-layout">

        <div className="left-column">
          <img className="left1" src={Card1} alt="" />
          <img className="left2" src={Card4} alt="" />
        </div>

        <div className="center-column">
          <img src={Card2} alt="" />
        </div>

        <div className="right-column">
          <img className="right1" src={Card3} alt="" />
          <img className="right2" src={Card5} alt="" />
        </div>

      </div>

      <div className="features-buttons">
  <button className="trial-btn">Start free trial</button>
  <button className="learn-btn">Learn more</button>
</div>

  </div>

</section>
  );
}

export default Features;


