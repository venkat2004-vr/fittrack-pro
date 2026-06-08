import React from "react";

function About() {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="overlay"></div>

        <div className="hero-content">
          <h1 className="hero-title">🏋️ Welcome to FitPro</h1>

          <p className="hero-text">
            Your complete fitness companion designed to help you build strength,
            improve endurance, burn fat, and create a healthier lifestyle.
          </p>

         <a href="/training">
  <button className="hero-btn">
    Start Training
  </button>
</a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">

        <div className="about-left">
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
            alt="gym"
          />
        </div>

        <div className="about-right">
          <h2>💪 About FitPro</h2>

          <p>
            FitPro is a modern fitness platform created for people who want to
            transform their body and improve their health. Whether your goal is
            muscle building, weight loss, or increasing strength, FitPro gives
            you everything you need.
          </p>

          <p>
            Our platform provides workout routines, exercise guidance, progress
            tracking, and motivational tools that help users stay consistent and
            disciplined throughout their fitness journey.
          </p>

          <div className="stats-container">

            <div className="stat-card">
              <h3>500+</h3>
              <p>Workout Plans</p>
            </div>

            <div className="stat-card">
              <h3>10K+</h3>
              <p>Happy Users</p>
            </div>

            <div className="stat-card">
              <h3>24/7</h3>
              <p>Fitness Support</p>
            </div>

          </div>
        </div>

      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">

        <h2 className="section-title">
          🔥 Why Choose FitPro?
        </h2>

        <div className="feature-grid">

          <div className="feature-card">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
              alt="workout"
            />

            <h3>🏋️ Professional Workouts</h3>

            <p>
              Explore high-quality training routines designed by fitness experts
              for beginners and advanced athletes.
            </p>
          </div>

          <div className="feature-card">
            <img
              src="https://images.unsplash.com/photo-1518611012118-696072aa579a"
              alt="fitness"
            />

            <h3>📈 Progress Tracking</h3>

            <p>
              Track your daily performance, calories burned, strength gains, and
              workout consistency easily.
            </p>
          </div>

          <div className="feature-card">
            <img
              src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd"
              alt="healthy"
            />

            <h3>🥗 Healthy Lifestyle</h3>

            <p>
              Stay healthy with disciplined habits, workout planning, and
              positive motivation every single day.
            </p>
          </div>

        </div>

      </section>

      {/* TRAINING SECTION */}
      <section className="training-section">

        <div className="training-content">

          <div className="training-text">
            <h2>🚀 Transform Your Body</h2>

            <p>
              Build confidence, gain strength, and improve your physical and
              mental health with smart fitness routines and workout schedules.
            </p>

            <ul>
              <li>✔ Strength Training</li>
              <li>✔ Muscle Building</li>
              <li>✔ Fat Loss Programs</li>
              <li>✔ Daily Workout Motivation</li>
              <li>✔ Exercise Demonstrations</li>
            </ul>
          </div>

          <div className="training-image">
            <img
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"
              alt="training"
            />
          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <h2>🔥 Become The Best Version Of Yourself</h2>

        <p>
          Stay strong • Stay disciplined • Stay motivated with FitPro 💪
        </p>

      </footer>

      {/* CSS */}
      <style>{`

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        body{
          font-family:sans-serif;
        }

        .about-page{
          background:#0f172a;
          color:white;
          overflow:hidden;
        }

        /* HERO SECTION */

        .hero-section{
          height:100vh;
          background-image:url('https://images.unsplash.com/photo-1518611012118-696072aa579a');
          background-size:cover;
          background-position:center;
          position:relative;
          display:flex;
          justify-content:center;
          align-items:center;
          text-align:center;
        }

        .overlay{
          position:absolute;
          inset:0;
          background:rgba(0,0,0,0.65);
        }

        .hero-content{
          position:relative;
          z-index:2;
          animation:fadeIn 2s ease;
          padding:20px;
        }

        .hero-title{
          font-size:70px;
          margin-bottom:20px;
          color:#ef4444;
          animation:slideDown 1.5s ease;
        }

        .hero-text{
          font-size:22px;
          max-width:800px;
          line-height:1.8;
          color:#e2e8f0;
          margin:auto;
        }

        .hero-btn{
          margin-top:30px;
          padding:15px 40px;
          border:none;
          border-radius:40px;
          background:#ef4444;
          color:white;
          font-size:18px;
          cursor:pointer;
          transition:0.4s;
        }

        .hero-btn:hover{
          transform:scale(1.1);
          background:#dc2626;
        }

        /* ABOUT SECTION */

        .about-section{
          display:flex;
          gap:50px;
          padding:100px 10%;
          align-items:center;
          flex-wrap:wrap;
        }

        .about-left img{
          width:500px;
          border-radius:30px;
          transition:0.5s;
          animation:float 4s infinite ease-in-out;
        }

        .about-left img:hover{
          transform:scale(1.05);
        }

        .about-right{
          flex:1;
        }

        .about-right h2{
          font-size:45px;
          margin-bottom:20px;
          color:#38bdf8;
        }

        .about-right p{
          font-size:18px;
          line-height:1.9;
          color:#cbd5e1;
          margin-bottom:20px;
        }

        .stats-container{
          display:flex;
          gap:20px;
          flex-wrap:wrap;
          margin-top:30px;
        }

        .stat-card{
          background:#1e293b;
          padding:25px;
          border-radius:20px;
          min-width:150px;
          text-align:center;
          transition:0.4s;
        }

        .stat-card:hover{
          transform:translateY(-10px);
          background:#ef4444;
        }

        .stat-card h3{
          font-size:35px;
          margin-bottom:10px;
        }

        /* FEATURES */

        .features-section{
          padding:80px 10%;
        }

        .section-title{
          text-align:center;
          font-size:50px;
          margin-bottom:50px;
          color:#f59e0b;
        }

        .feature-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
          gap:30px;
        }

        .feature-card{
          background:#1e293b;
          border-radius:25px;
          overflow:hidden;
          transition:0.5s;
        }

        .feature-card:hover{
          transform:translateY(-15px) scale(1.03);
        }

        .feature-card img{
          width:100%;
          height:250px;
          object-fit:cover;
        }

        .feature-card h3{
          padding:20px;
          font-size:28px;
        }

        .feature-card p{
          padding:0 20px 30px;
          line-height:1.8;
          color:#cbd5e1;
        }

        /* TRAINING SECTION */

        .training-section{
          padding:100px 10%;
        }

        .training-content{
          display:flex;
          align-items:center;
          gap:50px;
          flex-wrap:wrap;
        }

        .training-text{
          flex:1;
        }

        .training-text h2{
          font-size:50px;
          margin-bottom:20px;
          color:#22c55e;
        }

        .training-text p{
          font-size:18px;
          line-height:1.8;
          color:#cbd5e1;
          margin-bottom:20px;
        }

        .training-text ul{
          line-height:2.2;
          font-size:18px;
          color:#e2e8f0;
        }

        .training-image img{
          width:500px;
          border-radius:30px;
          animation:float 5s infinite ease-in-out;
        }

        /* FOOTER */

        .footer{
          text-align:center;
          padding:80px 20px;
          background:#020617;
        }

        .footer h2{
          font-size:45px;
          margin-bottom:20px;
          color:#ef4444;
        }

        .footer p{
          font-size:20px;
          color:#cbd5e1;
        }

        /* ANIMATIONS */

        @keyframes fadeIn{
          from{
            opacity:0;
          }
          to{
            opacity:1;
          }
        }

        @keyframes slideDown{
          from{
            transform:translateY(-100px);
            opacity:0;
          }
          to{
            transform:translateY(0);
            opacity:1;
          }
        }

        @keyframes float{
          0%{
            transform:translateY(0px);
          }
          50%{
            transform:translateY(-15px);
          }
          100%{
            transform:translateY(0px);
          }
        }

        /* RESPONSIVE */

        @media(max-width:768px){

          .hero-title{
            font-size:45px;
          }

          .hero-text{
            font-size:18px;
          }

          .about-left img,
          .training-image img{
            width:100%;
          }

          .about-right h2,
          .section-title,
          .training-text h2,
          .footer h2{
            font-size:35px;
          }

        }

      `}</style>

    </div>
  );
}

export default About;