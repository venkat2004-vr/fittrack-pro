import { useState } from "react";
import "./Training.css";

const exerciseData = {
  Chest: [
    { icon: "🏋️", name: "Barbell Bench Press", meta: "Chest · Triceps · Front Delt", sets: "4 sets", reps: "6–8 reps", rest: "3 min rest", badge: "Compound" },
    { icon: "💪", name: "Incline Dumbbell Press", meta: "Upper chest emphasis", sets: "3 sets", reps: "8–12 reps", rest: "90s rest", badge: "Compound" },
    { icon: "🔄", name: "Cable Fly", meta: "Chest stretch & peak contraction", sets: "3 sets", reps: "12–15 reps", rest: "60s rest", badge: "Isolation" },
    { icon: "⬇️", name: "Decline Bench Press", meta: "Lower chest activation", sets: "3 sets", reps: "8–10 reps", rest: "2 min rest", badge: "Compound" },
    { icon: "🤸", name: "Push-up Variations", meta: "Bodyweight finisher", sets: "3 sets", reps: "To failure", rest: "60s rest", badge: "Bodyweight" },
  ],
  Back: [
    { icon: "⚡", name: "Deadlift", meta: "Posterior chain powerhouse", sets: "4 sets", reps: "4–6 reps", rest: "3 min rest", badge: "Compound" },
    { icon: "🔙", name: "Barbell Row", meta: "Mid-back thickness", sets: "4 sets", reps: "6–8 reps", rest: "2 min rest", badge: "Compound" },
    { icon: "⬆️", name: "Pull-up / Lat Pulldown", meta: "Lat width builder", sets: "3 sets", reps: "8–12 reps", rest: "90s rest", badge: "Compound" },
    { icon: "🔄", name: "Seated Cable Row", meta: "Mid-back detail & thickness", sets: "3 sets", reps: "10–12 reps", rest: "60s rest", badge: "Isolation" },
  ],
  Legs: [
    { icon: "🦵", name: "Back Squat", meta: "King of leg exercises", sets: "5 sets", reps: "5 reps", rest: "3 min rest", badge: "Compound" },
    { icon: "💺", name: "Leg Press", meta: "Quad overload", sets: "4 sets", reps: "10–12 reps", rest: "2 min rest", badge: "Compound" },
    { icon: "🔁", name: "Romanian Deadlift", meta: "Hamstring stretch & strength", sets: "3 sets", reps: "8–10 reps", rest: "90s rest", badge: "Compound" },
    { icon: "🦿", name: "Leg Curl", meta: "Hamstring isolation", sets: "3 sets", reps: "12–15 reps", rest: "60s rest", badge: "Isolation" },
    { icon: "🐃", name: "Standing Calf Raise", meta: "Calf mass builder", sets: "4 sets", reps: "15–20 reps", rest: "60s rest", badge: "Isolation" },
  ],
  Shoulders: [
    { icon: "🔝", name: "Overhead Press", meta: "Shoulder mass builder", sets: "4 sets", reps: "6–8 reps", rest: "2 min rest", badge: "Compound" },
    { icon: "↔️", name: "Lateral Raise", meta: "Side delt isolation", sets: "4 sets", reps: "15–20 reps", rest: "60s rest", badge: "Isolation" },
    { icon: "🔄", name: "Face Pull", meta: "Rear delt health & posture", sets: "3 sets", reps: "15–20 reps", rest: "60s rest", badge: "Isolation" },
    { icon: "🏋️", name: "Arnold Press", meta: "Full delt rotation", sets: "3 sets", reps: "10–12 reps", rest: "90s rest", badge: "Compound" },
  ],
  Arms: [
    { icon: "💪", name: "Barbell Curl", meta: "Bicep mass builder", sets: "4 sets", reps: "8–10 reps", rest: "90s rest", badge: "Isolation" },
    { icon: "🔨", name: "Hammer Curl", meta: "Brachialis & forearms", sets: "3 sets", reps: "10–12 reps", rest: "60s rest", badge: "Isolation" },
    { icon: "⬇️", name: "Tricep Pushdown", meta: "Tricep isolation", sets: "4 sets", reps: "10–15 reps", rest: "60s rest", badge: "Isolation" },
    { icon: "🔄", name: "Skull Crusher", meta: "Long head tricep", sets: "3 sets", reps: "8–12 reps", rest: "90s rest", badge: "Isolation" },
  ],
  Core: [
    { icon: "🎯", name: "Plank", meta: "Anti-extension core stability", sets: "3 sets", reps: "60 sec", rest: "60s rest", badge: "Bodyweight" },
    { icon: "🔄", name: "Ab Wheel Rollout", meta: "Core strength & control", sets: "3 sets", reps: "8–12 reps", rest: "90s rest", badge: "Bodyweight" },
    { icon: "🏋️", name: "Hanging Leg Raise", meta: "Lower abs", sets: "3 sets", reps: "12–15 reps", rest: "60s rest", badge: "Bodyweight" },
    { icon: "🌀", name: "Cable Crunch", meta: "Weighted ab isolation", sets: "3 sets", reps: "15–20 reps", rest: "60s rest", badge: "Isolation" },
  ],
};

const categories = [
  { name: "Chest", icon: "💪", count: 5 },
  { name: "Back", icon: "🔙", count: 4 },
  { name: "Legs", icon: "🦵", count: 5 },
  { name: "Shoulders", icon: "🔝", count: 4 },
  { name: "Arms", icon: "💪", count: 4 },
  { name: "Core", icon: "🎯", count: 4 },
];

const weekPlan = [
  { day: "Mon", label: "Push", exercises: ["Bench press", "OHP", "Triceps"], rest: false },
  { day: "Tue", label: "Pull", exercises: ["Deadlift", "Rows", "Biceps"], rest: false },
  { day: "Wed", label: "Legs", exercises: ["Squat", "Leg press", "Calves"], rest: false },
  { day: "Thu", label: "Rest", exercises: [], rest: false },
  { day: "Fri", label: "Push", exercises: ["Incline DB", "Lateral raise", "Cable fly"], rest: true },
  { day: "Sat", label: "Pull", exercises: ["Pull-ups", "Face pulls", "Hammer curl"], rest: false },
  { day: "Sun", label: "Rest", exercises: [], rest: true },
];

const demoData = {
  bench: {
    icon: "🏋️",
    name: "Barbell Bench Press",
    steps: [
      "Lie flat on the bench. Plant feet firmly on the floor, shoulder-width apart.",
      "Grip bar just outside shoulder width. Retract and depress your shoulder blades.",
      "Unrack bar. Lower it slowly to mid-chest with elbows at 45°.",
      "Drive bar up explosively. Lock out at top. Reset and repeat.",
    ],
  },
  squat: {
    icon: "🦵",
    name: "Back Squat",
    steps: [
      "Bar on upper traps. Stand shoulder-width apart, toes slightly turned out.",
      "Take a big breath in, brace core hard and create full-body tension.",
      "Break at hips and knees simultaneously — squat to parallel or below.",
      "Drive through heels, extend hips and knees to lockout.",
    ],
  },
  deadlift: {
    icon: "⚡",
    name: "Deadlift",
    steps: [
      "Stand with bar over mid-foot. Hip-width stance. Grip just outside legs.",
      "Hinge at hip, grab bar. Straighten back, lift chest, push floor away.",
      "Bar stays in contact with legs the entire way — no looping out.",
      "Lock out hips at top. Lower with control. Reset each rep.",
    ],
  },
  ohp: {
    icon: "🔝",
    name: "Overhead Press",
    steps: [
      "Bar in front rack. Grip shoulder-width, elbows slightly in front of bar.",
      "Stand tall, core braced. Press bar vertically overhead.",
      "Push head slightly through arms at top — bar over mid-foot.",
      "Lower bar back to clavicle under control. Repeat.",
    ],
  },
};

const weeklyVolume = [22, 28, 25, 0, 30, 27, 0];
const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];

export default function Training() {
  const [activeTab, setActiveTab] = useState("workouts");
  const [activeCat, setActiveCat] = useState("Chest");
  const [activeDemo, setActiveDemo] = useState("bench");

  const maxVol = Math.max(...weeklyVolume);

  return (
    <div className="training-page">
      {/* Hero */}
      <div className="training-hero">
        <div>

          <h1 className="training-hero-title">🏋️ Training</h1>
          <p className="training-hero-sub">Your personalized workout hub</p>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="training-tabs">
        {["workouts", "planner", "progress", "demos"].map((tab) => (
          <button
            key={tab}
            className={`training-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* ── WORKOUTS TAB ── */}
      {activeTab === "workouts" && (
        <div className="training-section">
          <p className="section-label">Muscle groups</p>
          <div className="cat-grid">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className={`cat-card ${activeCat === cat.name ? "active" : ""}`}
                onClick={() => setActiveCat(cat.name)}
              >
                <div className="cat-icon">{cat.icon}</div>
                <div className="cat-name">{cat.name}</div>
                <div className="cat-count">{cat.count} exercises</div>
              </div>
            ))}
          </div>

          <p className="section-label">{activeCat} exercises</p>
          <div className="ex-list">
            {exerciseData[activeCat].map((ex, i) => (
              <div className="ex-item" key={i}>
                <div className="ex-thumb">{ex.icon}</div>
                <div className="ex-info">
                  <div className="ex-name">{ex.name}</div>
                  <div className="ex-meta">{ex.meta}</div>
                  <div className="sets-row">
                    <span className="set-pill">{ex.sets}</span>
                    <span className="set-pill">{ex.reps}</span>
                    <span className="set-pill">{ex.rest}</span>
                  </div>
                </div>
                <span className={`ex-badge badge-${ex.badge.toLowerCase()}`}>{ex.badge}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── PLANNER TAB ── */}
      {activeTab === "planner" && (
        <div className="training-section">
          <p className="section-label">This week — PPL split</p>
          <div className="week-grid">
            {weekPlan.map((d, i) => (
              <div key={i} className={`day-col ${d.rest ? "rest" : ""} ${i === 0 ? "today" : ""}`}>
                <div className="day-name">{d.day}</div>
                {d.rest ? (
                  <div className="day-rest-text">Rest</div>
                ) : (
                  <>
                    <div className="day-label">{d.label}</div>
                    <div className="day-exercises">
                      {d.exercises.map((ex, j) => (
                        <div className="day-ex" key={j}>{ex}</div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="planner-actions">
            <button className="btn-red">🔄 Change split</button>
            <button className="btn-ghost">Export plan</button>
          </div>
        </div>
      )}

      {/* ── PROGRESS TAB ── */}
      {activeTab === "progress" && (
        <div className="training-section">
          <p className="section-label">Personal records</p>
          <div className="prog-cards">
            {[
              { val: "120", unit: "kg", label: "Bench press", delta: "+5kg this month" },
              { val: "180", unit: "kg", label: "Deadlift", delta: "+10kg this month" },
              { val: "140", unit: "kg", label: "Back squat", delta: "+7.5kg this month" },
              { val: "18", unit: "wks", label: "Training streak", delta: "🔥 Personal best" },
            ].map((p, i) => (
              <div className="prog-card" key={i}>
                <div className="prog-val">{p.val}<span className="prog-unit">{p.unit}</span></div>
                <div className="prog-label">{p.label}</div>
                <div className="prog-delta">↑ {p.delta}</div>
              </div>
            ))}
          </div>

          <p className="section-label">Weekly volume — sets completed</p>
          <div className="bar-chart">
            <div className="bars">
              {weeklyVolume.map((v, i) => (
                <div className="bar-wrap" key={i}>
                  <div
                    className="bar"
                    style={{ height: v > 0 ? `${Math.round((v / maxVol) * 100)}%` : "4px", opacity: v > 0 ? 0.85 : 0.15 }}
                  />
                  <div className="bar-day">{dayLabels[i]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── DEMOS TAB ── */}
      {activeTab === "demos" && (
        <div className="training-section">
          <p className="section-label">Exercise form guides</p>
          <div className="demo-select-row">
            {Object.entries(demoData).map(([key, d]) => (
              <button
                key={key}
                className={`demo-btn ${activeDemo === key ? "active" : ""}`}
                onClick={() => setActiveDemo(key)}
              >
                {d.icon} {d.name}
              </button>
            ))}
          </div>
          <div className="demo-card">
            <div className="demo-gif">{demoData[activeDemo].icon}</div>
            <div className="demo-steps">
              <h3 className="demo-title">{demoData[activeDemo].name} — form guide</h3>
              {demoData[activeDemo].steps.map((step, i) => (
                <div className="demo-step" key={i}>
                  <div className="step-num">{i + 1}</div>
                  <div className="step-text">{step}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
