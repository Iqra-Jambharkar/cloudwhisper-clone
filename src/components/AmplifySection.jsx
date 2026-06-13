import "../Styles/AmplifySection.css";
import AudioCard from "../assets/img2.avif";

function AmplifySection() {
  return (
    <section className="amplify">

      <div className="amplify-left">
        <p>
          Please let me know if you require any additional information
          to proceed. I would appreciate your help in resolving this
          matter at your earliest convenience.
        </p>

        <img
          src={AudioCard}
          alt="Audio Card"
          className="audio-floating"
        />
      </div>

      <div className="amplify-right">
        <p className="amplify-tag">Get started</p>

        <h2>
          Everything you need
          <br />
          to amplify your voice
        </h2>

        <p className="amplify-desc">
          Lorem ipsum dolor sit amet consectetur in sagittis
          ante mattis cursus dictumst aliquam convallis.
        </p>

        <button className="amplify-btn">
          Start free trial
        </button>
      </div>

    </section>
  );
}

export default AmplifySection;