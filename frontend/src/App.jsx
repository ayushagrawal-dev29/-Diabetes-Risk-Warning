import { useState } from "react";
import Performance from "./Performance.jsx";
import About from "./About.jsx";
import "./App.css";

const initialData = {
  gender: "Female",
  age: "",
  hypertension: "0",
  heart_disease: "0",
  smoking_history: "never",
  bmi: "",
  HbA1c_level: "",
  blood_glucose_level: ""
};

function App() {

  const [form, setForm] = useState(initialData);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = import.meta.env.VITE_API_URL;

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setResult(null);
    setError("");
  };

  // Load sample patient data
  const loadSample = () => {
    setForm({
      gender: "Female",
      age: "55",
      hypertension: "1",
      heart_disease: "0",
      smoking_history: "never",
      bmi: "32.5",
      HbA1c_level: "7.5",
      blood_glucose_level: "220"
    });

    setResult(null);
    setError("");
  };

  // Reset form
  const resetForm = () => {
    setForm(initialData);
    setResult(null);
    setError("");
  };

  // Send data to Flask backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {

      const response = await fetch(
        `${API_URL}/predict`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Prediction failed"
        );
      }

      setResult(data);

    } catch (err) {
      setError(err.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">

      <header className="header">

        <h1>PredictX 2.0</h1>

        <p>AI-Powered Diabetes Risk Warning System</p>

        <nav>
          <a href="#home">Home</a>
          <a href="#prediction">Prediction</a>
          <a href="#performance">Performance</a>
          <a href="#about">About</a>
        </nav>

      </header>

      <section className="hero" id="home">

        <h1>Diabetes Risk Warning System</h1>

        <p>
          Machine learning classification using
          Gaussian Naive Bayes and Artificial Neural
          Network, trained and evaluated using a
          dataset of 5,000 records.
        </p>

        <div className="stats-grid">

          <div className="stat-card">
            <h2>5,000</h2>
            <p>Dataset Records</p>
          </div>

          <div className="stat-card">
            <h2>2</h2>
            <p>ML Algorithms</p>
          </div>

          <div className="stat-card">
            <h2>8</h2>
            <p>Input Features</p>
          </div>

        </div>

      </section>

      <section className="prediction" id="prediction">

        <h2>Diabetes Risk Assessment</h2>

        <p>Enter the health parameters below.</p>

        <form onSubmit={handleSubmit}>

          <div className="input-grid">

            <div className="input-group">
              <label>Gender</label>

              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="input-group">
              <label>Age (years)</label>

              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                min="0"
                max="120"
                step="any"
                required
              />
            </div>

            <div className="input-group">
              <label>Hypertension</label>

              <select
                name="hypertension"
                value={form.hypertension}
                onChange={handleChange}
              >
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
            </div>

            <div className="input-group">
              <label>Heart Disease</label>

              <select
                name="heart_disease"
                value={form.heart_disease}
                onChange={handleChange}
              >
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
            </div>

            <div className="input-group">
              <label>Smoking History</label>

              <select
                name="smoking_history"
                value={form.smoking_history}
                onChange={handleChange}
              >
                <option value="never">Never</option>
                <option value="current">Current</option>
                <option value="former">Former</option>
                <option value="ever">Ever</option>
                <option value="not current">
                  Not Current
                </option>
                <option value="No Info">
                  No Information
                </option>
              </select>
            </div>

            <div className="input-group">
              <label>BMI (kg/m²)</label>

              <input
                type="number"
                name="bmi"
                value={form.bmi}
                onChange={handleChange}
                min="0.01"
                step="any"
                required
              />
            </div>

            <div className="input-group">
              <label>HbA1c Level (%)</label>

              <input
                type="number"
                name="HbA1c_level"
                value={form.HbA1c_level}
                onChange={handleChange}
                min="0.01"
                step="any"
                required
              />
            </div>

            <div className="input-group">
              <label>Blood Glucose Level (mg/dL)</label>

              <input
                type="number"
                name="blood_glucose_level"
                value={form.blood_glucose_level}
                onChange={handleChange}
                min="1"
                step="any"
                required
              />
            </div>

          </div>

          <div className="button-group">

            <button
              type="button"
              onClick={loadSample}
              disabled={loading}
            >
              Load Sample Data
            </button>

            <button
              type="button"
              onClick={resetForm}
              disabled={loading}
            >
              Reset
            </button>

            <button type="submit" disabled={loading}>
              {loading
                ? "Analyzing..."
                : "Analyze Diabetes Risk"}
            </button>

          </div>

        </form>

        {error && (
          <p className="error">{error}</p>
        )}

        {result && (

          <div className="results">

            <h2>Prediction Results</h2>

            <div className="model-grid">

              <div className="model-card">

                <h3>Gaussian Naive Bayes</h3>

                <div className={
                  result.GNB === 1
                    ? "high-risk"
                    : "low-risk"
                }>
                  {result.GNB_Result}
                </div>

              </div>

              <div className="model-card">

                <h3>Artificial Neural Network</h3>

                <div className={
                  result.ANN === 1
                    ? "high-risk"
                    : "low-risk"
                }>
                  {result.ANN_Result}
                </div>

              </div>

            </div>

            <p className="disclaimer">
              {result.disclaimer}
            </p>

          </div>

        )}

      </section>

      <div id="performance">
        <Performance />
      </div>

      <div id="about">
        <About />
      </div>

      <footer>
        <p>PredictX 2.0 | AIML Mini Project</p>

        <p>
          Educational purposes only.
          Not a medical diagnosis.
        </p>
      </footer>

    </div>
  );
}

export default App;