import "./Home.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../component/Navbar";
const HERO_PHOTOS = [
  { url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1400&q=80", label: "Strength Training" },
  { url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1400&q=80", label: "Cardio & Running" },
  { url: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=1400&q=80", label: "HIIT Workouts" },
  { url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1400&q=80", label: "Yoga & Flexibility" },
];

const WORKOUT_PHOTOS = [
  { url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80", label: "Cardio", desc: "Burn fat & boost endurance", color: "#f97316" },
  { url: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80", label: "Strength", desc: "Build muscle & power", color: "#7c3aed" },
  { url: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80", label: "Flexibility", desc: "Stretch, recover & breathe", color: "#0891b2" },
  { url: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80", label: "HIIT", desc: "Max results, minimum time", color: "#e11d48" },
];

const features = [
  { icon: "📊", title: "Smart Tracking", desc: "Log workouts, meals & progress in one place" },
  { icon: "🎯", title: "Personalized Plans", desc: "AI-driven plans that adapt to your goals" },
  { icon: "🥗", title: "Nutrition Insights", desc: "Macros, calories & diet plans built for you" },
  { icon: "📈", title: "Progress Charts", desc: "Visualize your improvement over time" },
];

const testimonials = [
  { name: "Sarah K.", role: "Lost 12 kg in 3 months", quote: "FitTrack Pro changed my life. The meal plans and workout tracking kept me on point every single day.", avatar: "SK" },
  { name: "Rajan M.", role: "Gained muscle mass", quote: "The personalized strength plans are insane. I went from beginner to lifting 100kg in 6 months.", avatar: "RM" },
  { name: "Priya L.", role: "Marathon runner", quote: "The cardio tracking helped me shave 8 minutes off my marathon time. Incredible app!", avatar: "PL" },
];

function Home() {
  const navigate = useNavigate();
  const [heroIndex, setHeroIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [bmi, setBmi] = useState(null);
  const [bmiCategory, setBmiCategory] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      goToSlide((heroIndex + 1) % HERO_PHOTOS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [heroIndex]);

  const goToSlide = (idx) => {
    if (animating || idx === heroIndex) return;
    setPrevIndex(heroIndex);
    setHeroIndex(idx);
    setAnimating(true);
    setTimeout(() => { setPrevIndex(null); setAnimating(false); }, 800);
  };

  const calculateBMI = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) return;
    const result = (w / (h * h)).toFixed(1);
    setBmi(result);
    if (result < 18.5) setBmiCategory("Underweight");
    else if (result < 25) setBmiCategory("Healthy Weight");
    else if (result < 30) setBmiCategory("Overweight");
    else setBmiCategory("Obese");
  };

  const getBmiColor = () => {
    if (!bmi) return "#a78bfa";
    if (bmi < 18.5) return "#60a5fa";
    if (bmi < 25) return "#34d399";
    if (bmi < 30) return "#fbbf24";
    return "#f87171";
  };

  return (
    <div className="welcome-section">
    
      {/* HERO — animated photo slideshow */}
      <section className="hero-section">
        {prevIndex !== null && (
          <div className="hero-slide hero-slide-exit" style={{ backgroundImage: `url(${HERO_PHOTOS[prevIndex].url})` }} />
        )}
        <div className="hero-slide hero-slide-enter" style={{ backgroundImage: `url(${HERO_PHOTOS[heroIndex].url})` }} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-tag anim-fade-up" style={{ animationDelay: "0.1s" }}>
            🔥 {HERO_PHOTOS[heroIndex].label}
          </div>
          <h1 className="anim-fade-up" style={{ animationDelay: "0.2s" }}>Welcome to FitTrack Pro 💪</h1>
          <p className="anim-fade-up" style={{ animationDelay: "0.3s" }}>
            Track workouts, plan meals, and crush your goals — all in one place.
          </p>
          <div className="hero-btns anim-fade-up" style={{ animationDelay: "0.4s" }}>
            <button className="btn-primary pulse-btn" onClick={() => navigate("/training")}>
              <span>Get Started</span><span className="btn-arrow">→</span>
            </button>
            <button className="btn-ghost" onClick={() => navigate("/about")}>Learn More</button>
          </div>
          <div className="hero-dots">
            {HERO_PHOTOS.map((_, i) => (
              <button key={i} className={`hero-dot ${i === heroIndex ? "active" : ""}`} onClick={() => goToSlide(i)} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1 */}
      <section className="life-section">
        <div className="life-text">
          <h1>Built around your real life</h1>
          <p>Fit Track Pro adapts to your daily routine. Whether you're at home, gym, or traveling — stay consistent and achieve your fitness goals.</p>
          <button className="btn-primary slide-btn" onClick={() => navigate("/about")}>
            <span>Learn More</span><span className="btn-arrow">→</span>
          </button>
        </div>
        <div className="life-image img-float">
          <img src="https://images.unsplash.com/photo-1554284126-aa88f22d8b74?w=800&q=80" alt="Person staying fit in daily life" />
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="next-section">
        <div className="next-text">
          <h1>Know what to train nexts 💪</h1>
          <p>Get personalized workout suggestions based on your progress.</p>
          <button className="btn-primary bounce-btn" onClick={() => navigate("/training")}>
            <span>Start Training</span><span className="btn-arrow">→</span>
          </button>
        </div>
        <div className="next-image img-zoom-wrap">
          <img src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80" alt="Person training at the gym" className="img-zoom" />
        </div>
      </section>

      {/* SECTION 3 — Workout Photo Cards + Features */}
      <section className="fitness-section">
        <div className="fitness-header">
          <span className="section-tag">What we offer</span>
          <h2>Everything you need to get fit</h2>
          <p>From cardio to strength — we have a plan for every goal and every body.</p>
        </div>

        <div className="workout-photos-grid">
          {WORKOUT_PHOTOS.map((cat, i) => (
            <div
              key={cat.label}
              className="workout-photo-card"
              style={{ animationDelay: `${i * 0.1}s` }}
              onClick={() => navigate("/training")}
            >
              <img src={cat.url} alt={cat.label} className="workout-photo-img" />
              <div className="workout-photo-overlay" style={{ background: `${cat.color}bb` }} />
              <div className="workout-photo-content">
                <h3>{cat.label}</h3>
                <p>{cat.desc}</p>
                <button
                  className="workout-photo-btn"
                  style={{ background: cat.color }}
                  onClick={(e) => { e.stopPropagation(); navigate("/training"); }}
                >
                  Explore {cat.label} →
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div key={f.title} className="feature-item" style={{ animationDelay: `${i * 0.08}s` }}>
              <span className="feature-icon">{f.icon}</span>
              <div><h4>{f.title}</h4><p>{f.desc}</p></div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <button className="btn-primary glow-btn" onClick={() => navigate("/training")}>
            <span>View All Workouts</span><span className="btn-arrow">→</span>
          </button>
        </div>
      </section>

      {/* SECTION 4 — BMI + Testimonials */}
      <section className="social-section">
        <div className="bmi-card">
          <span className="section-tag">Free tool</span>
          <h2>Check your BMI</h2>
          <p>Find out where you stand and what goal to set.</p>
          <div className="bmi-inputs">
            <div className="bmi-field">
              <label>Height (cm)</label>
              <input type="number" placeholder="e.g. 175" value={height} onChange={(e) => setHeight(e.target.value)} />
            </div>
            <div className="bmi-field">
              <label>Weight (kg)</label>
              <input type="number" placeholder="e.g. 72" value={weight} onChange={(e) => setWeight(e.target.value)} />
            </div>
          </div>
          <button className="btn-primary shake-btn" style={{ width: "100%", marginTop: "0.75rem" }} onClick={calculateBMI}>
            <span>Calculate BMI</span><span className="btn-arrow">⚡</span>
          </button>
          {bmi && (
            <div className="bmi-result">
              <div className="bmi-number" style={{ color: getBmiColor() }}>{bmi}</div>
              <div className="bmi-label" style={{ color: getBmiColor() }}>{bmiCategory}</div>
              <div className="bmi-scale">
                <span style={{ color: "#60a5fa" }}>Underweight &lt;18.5</span>
                <span style={{ color: "#34d399" }}>Healthy 18.5–24.9</span>
                <span style={{ color: "#fbbf24" }}>Overweight 25–29.9</span>
                <span style={{ color: "#f87171" }}>Obese 30+</span>
              </div>
            </div>
          )}
        </div>

        <div className="testimonials-col">
          <span className="section-tag">Success stories</span>
          <h2>Real people, real results</h2>
          <div className="testimonials-list">
            {testimonials.map((t, i) => (
              <div key={t.name} className="testimonial-card" style={{ animationDelay: `${i * 0.12}s` }}>
                <p className="testimonial-quote">"{t.quote}"</p>
                <div className="testimonial-author">
                  <div className="avatar">{t.avatar}</div>
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — animated photo background */}
      <section className="cta-section">
        <div className="cta-bg-photos">
          {WORKOUT_PHOTOS.map((p, i) => (
            <div key={i} className="cta-bg-photo" style={{ backgroundImage: `url(${p.url})`, animationDelay: `${i * 1.5}s` }} />
          ))}
          <div className="cta-overlay" />
        </div>
        <div className="cta-content">
          <h2>Ready to transform your body? 🚀</h2>
          <p>Join thousands of people already crushing their goals with FitTrack Pro.</p>
          <div className="cta-btns">
            <button className="btn-white pop-btn" onClick={() => navigate("/training")}>Start For Free →</button>
            <button className="btn-ghost-white" onClick={() => navigate("/nutrition")}>View Nutrition Plans</button>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
