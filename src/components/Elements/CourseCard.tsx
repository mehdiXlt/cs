// src/components/CourseCard.tsx
import React from "react";
import "./CourseCard.css";
import coursesData from "../../Data/courses.json";

type Course = {
  id: number;
  duration: string;
  frequency: string;
  title: string;
  description: string;
  image: string;
  price: string;
  priceSub?: string;
  category: string;
};

const truncateText = (text: string, maxLength: number = 62) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "...";
};

const CourseCard: React.FC = () => {
  console.log("CourseCard rendered once", coursesData.length, "courses"); // ← remove later

  return (
    <>
      {coursesData.map((course: Course) => {
        // THIS IS THE KEY FIX — normalize category exactly like CSS expects
        const normalizedCategory = course.category
          .toLowerCase()
          .trim()
          .replace(/\s+/g, "-"); // "Cyber Security" → "cyber-security"

        const panelClass = `price-panel price-panel--${normalizedCategory}`;

        return (
          <article key={course.id} className="course-card">
            <div className="capsules">
              <span className="capsule">{course.duration}</span>
              <span className="capsule">{course.frequency}</span>
            </div>

            <h2 className="title">{course.title}</h2>
            <p className="description">{truncateText(course.description)}</p>

            <div className="image">
              <img src={course.image} alt={course.title} loading="lazy" />
            </div>

            {/* DYNAMIC COLOR PANEL */}
            <div className={panelClass}>
              <p className="price">{course.price}</p>
              <p className="price-sub">
                {course.priceSub || "One-time payment"}
              </p>
              <button className="cta-button">INSCRIVEZ-VOUS</button>
            </div>
          </article>
        );
      })}
    </>
  );
};

export default CourseCard;
