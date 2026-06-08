import React from "react";
import "./Diet.css";

function Diet() {

  const weekDiet = [
    {
      day: "Monday",
      image:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
      breakfast: "Oats + Banana + Milk",
      lunch: "Brown Rice + Chicken + Vegetables",
      dinner: "Soup + Salad",
      calories: "2200 kcal",
      protein: "140g Protein",
    },
    {
      day: "Tuesday",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
      breakfast: "Eggs + Toast",
      lunch: "Chapati + Paneer",
      dinner: "Fruit Salad",
      calories: "2100 kcal",
      protein: "130g Protein",
    },
    {
      day: "Wednesday",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      breakfast: "Protein Smoothie",
      lunch: "Rice + Fish",
      dinner: "Boiled Veg + Eggs",
      calories: "2300 kcal",
      protein: "150g Protein",
    },
    {
      day: "Thursday",
      image:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      breakfast: "Oats + Apple",
      lunch: "Chapati + Chicken",
      dinner: "Soup",
      calories: "2000 kcal",
      protein: "135g Protein",
    },
    {
      day: "Friday",
      image:
        "https://images.unsplash.com/photo-1482049016688-2d3e1b311543",
      breakfast: "Egg Sandwich",
      lunch: "Rice + Dal",
      dinner: "Salad",
      calories: "2150 kcal",
      protein: "125g Protein",
    },
    {
      day: "Saturday",
      image:
        "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f",
      breakfast: "Pancakes + Honey",
      lunch: "Chapati + Paneer",
      dinner: "Fruits",
      calories: "2400 kcal",
      protein: "120g Protein",
    },
    {
      day: "Sunday",
      image:
        "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
      breakfast: "Cheat Meal 😎",
      lunch: "Light Meal",
      dinner: "Soup",
      calories: "1900 kcal",
      protein: "100g Protein",
    },
  ];

  return (
    <div className="diet-page">

      {/* HERO */}
      <div className="diet-hero">

        <div className="overlay"></div>

        <div className="hero-content">

          <h1>🥗 FitPro Nutrition Plan</h1>

          <p>
            Healthy eating is the foundation of fitness and strength.
          </p>

        <a href="#diet-plan">
  <button className="hero-btn">
    Start Healthy Eating
  </button>
</a>

        </div>

      </div>

      {/* INFO SECTION */}

      <section className="info-section">

        <div className="info-card">
          <h2>💪 Protein Rich</h2>
          <p>
            Build muscles with high protein nutrition plans.
          </p>
        </div>

        <div className="info-card">
          <h2>🔥 Fat Loss</h2>
          <p>
            Burn fat with healthy calorie-balanced foods.
          </p>
        </div>

        <div className="info-card">
          <h2>⚡ Energy Boost</h2>
          <p>
            Healthy foods improve energy and workout performance.
          </p>
        </div>

      </section>

      {/* WEEKLY PLAN */}

<div className="nutrition-container" id="diet-plan">

        <h1 className="title">
          📅 Weekly Nutrition Schedule
        </h1>

        <div className="diet-grid">

          {weekDiet.map((day, index) => (

            <div
              className="day-card"
              key={index}
              style={{ animationDelay: `${index * 0.2}s` }}
            >

              <img src={day.image} alt={day.day} />

              <div className="day-content">

                <h2>{day.day}</h2>

                <div className="meal-box">

                  <p>
                    <strong>Breakfast 🍳:</strong> {day.breakfast}
                  </p>

                  <p>
                    <strong>Lunch 🍛:</strong> {day.lunch}
                  </p>

                  <p>
                    <strong>Dinner 🌙:</strong> {day.dinner}
                  </p>

                </div>

                <div className="nutrition-stats">

                  <span>{day.calories}</span>

                  <span>{day.protein}</span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* FOOTER */}

      <footer className="diet-footer">

        <h2>🥗 Eat Healthy • Train Hard • Stay Strong</h2>

        <p>
          Good nutrition creates a healthy body 💪
        </p>

      </footer>

    </div>
  );
}

export default Diet;