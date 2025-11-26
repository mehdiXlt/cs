import { useState, useRef, useEffect } from "react";
import DecryptedText from "../../components/ui/shadcn-io/decrypted-text";
import Spline from "@splinetool/react-spline";
import Loader from "../../components/Elements/Loader";
import "./Home.css";
import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
import CourseCard from "../../components/Elements/CourseCard";

export default function Home() {
  const [loaderDone, setLoaderDone] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);

  // NEW ➜ ref for the Spline wrapper
  const splineRef = useRef<HTMLDivElement>(null);

  // FIX ➜ allow scroll even when mouse is on top of Spline
  useEffect(() => {
    const el = splineRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      window.scrollBy(0, e.deltaY); // forward scroll to page
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  // Manual horizontal scroll
  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -330, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 330, behavior: "smooth" });
    }
  };

  return (
    <div className="hero__wrapper">
      {/* Loader */}
      {!loaderDone && <Loader onFinish={() => setLoaderDone(true)} />}

      {/* Hero */}
      <div className={`hero__container ${loaderDone ? "" : "opacity-50"}`}>
        <div className="hero__text pline-container">
          <DecryptedText
            text="THE RIGHT SKILL THE RIGHT WAY"
            speed={10}
            maxIterations={20}
            sequential={true}
            className="text-6xl font-bold text-white"
            encryptedClassName="text-6xl font-bold text-white/50"
            animateOn="view"
            style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.7)" }}
          />
        </div>

        {/* WRAPPER AROUND SPLINE WITH SCROLL FIX */}
        <div className="spline-wrapper" ref={splineRef}>
          <Spline scene="https://prod.spline.design/zrYKtu8NVscEIQUu/scene.splinecode" />
        </div>
      </div>

      {/* Course Section */}
      <section className="cours__wrapper">
        <div className="cours__header">
          <div className="cours__title">
            <DecryptedText
              text="Conçu pour vous aider à obtenir de vrais résultats de carrière"
              speed={6}
              maxIterations={20}
              sequential={true}
              className="w-1/2 whitespace-pre-line text-5xl font-bold text-black leading-tight cours__title"
              encryptedClassName="text-gray-400"
              animateOn="view"
            />
          </div>

          <div className="switch__button">
            <button onClick={scrollLeft} className="switch__btn--in-active">
              <IoMdArrowBack size={20} />
            </button>
            <button onClick={scrollRight} className="switch__btn--active">
              <IoMdArrowForward size={20} />
            </button>
          </div>
        </div>

        <div ref={sliderRef} className="cours__card-slider">
          <div className="cours__card-track">
            <CourseCard />
            <CourseCard />
            <CourseCard />
          </div>
        </div>

        <button className="seemore__btn">
          Voir plus <IoMdArrowForward size={20} />
        </button>
      </section>

      <section className="partners"></section>
    </div>
  );
}
