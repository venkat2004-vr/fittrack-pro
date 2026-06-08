import "./Nutrition.css";

function Nutrition() {

  return (

    <div className="nutrition-page">

      <div className="nutrition-hero">

        <h1>Healthy Nutrition Plans 🥗🔥</h1>

        <p>
          Eat healthy, stay strong and achieve your dream body.
        </p>

      </div>

      {/* Articles */}

      <div className="nutrition-articles">

        <h1 className="article-title">
          Daily Nutrition Tips 🥗
        </h1>

        <div className="article-grid">

          <div className="article-card">

            <img
              src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=700&q=80"
              alt=""
            />

            <h2>Protein is Important 💪</h2>

            <p>
              Protein helps build muscles, repair tissues,
              and improve recovery after workouts.
            </p>

          </div>

          <div className="article-card">

            <img
              src="https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=700&q=80"
              alt=""
            />

            <h2>Drink More Water 💧</h2>

            <p>
              Staying hydrated improves digestion,
              energy levels and workout performance.
            </p>

          </div>

          <div className="article-card">

            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=80"
              alt=""
            />

            <h2>Eat Vegetables 🥦</h2>

            <p>
              Vegetables provide vitamins, minerals,
              antioxidants and fiber.
            </p>

          </div>

        </div>

      </div>

      {/* Daily Routine */}

      <div className="routine-section">

        <h1>Perfect Daily Nutrition Routine ⏰</h1>

        <div className="routine-card">

          <div className="routine-item">
            🌅 Morning:
            <span> Oats + Banana + Milk</span>
          </div>

          <div className="routine-item">
            🍛 Lunch:
            <span> Rice + Chicken + Vegetables</span>
          </div>

          <div className="routine-item">
            🥜 Evening:
            <span> Nuts + Smoothie</span>
          </div>

          <div className="routine-item">
            🌙 Dinner:
            <span> Soup + Salad</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Nutrition;