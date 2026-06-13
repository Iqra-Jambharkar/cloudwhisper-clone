import { useState } from "react";
import "../Styles/Process.css";

import Step1 from "../assets/process1.avif";
import Step2 from "../assets/process2.avif";
import Step3 from "../assets/process3.avif";

function Process() {
  const [slides, setSlides] = useState([
    {
      image: Step1,
      step: "Step 1",
      title: "Tap and speak",
      desc: "Lorem ipsum dolor sit amet consectetur in.",
    },
    {
      image: Step2,
      step: "Step 2",
      title: "AI works its magic",
      desc: "Lorem ipsum dolor sit amet consectetur in.",
    },
    {
      image: Step3,
      step: "Step 3",
      title: "Edit, save and share",
      desc: "Lorem ipsum dolor sit amet consectetur in.",
    },
  ]);

  const nextSlide = () => {
    setSlides((prev) => {
      const newSlides = [...prev];
      const first = newSlides.shift();

      newSlides.push(first);

      return newSlides;
    });
  };

  const prevSlide = () => {
    setSlides((prev) => {
      const newSlides = [...prev];
      const last = newSlides.pop();

      newSlides.unshift(last);

      return newSlides;
    });
  };

  return (
    <section className="process">
      <div className="process-header">
        <p>Our simple process</p>

        <div className="process-top">
          <h2>Get started in three simple steps</h2>

          <button>Start free trial</button>
        </div>
      </div>

      <div className="process-cards">
        {slides.map((slide, index) => (
          <div className="process-card" key={index}>
            <img src={slide.image} alt="" />

            <span>{slide.step}</span>

            <h3>{slide.title}</h3>

            <p>{slide.desc}</p>
          </div>
        ))}
      </div>

      <div className="process-controls">
        <button onClick={prevSlide}>‹</button>

        <button onClick={nextSlide}>›</button>
      </div>
    </section>
  );
}

export default Process;