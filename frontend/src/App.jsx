import { useState } from "react";
import "./App.css";
import About from "./About.jsx";
import Performance from "./Performance";
function App() {

  const fields = {
    Pregnancies: "Number of Pregnancies",
    Glucose: "Glucose Level",
    BloodPressure: "Blood Pressure",
    SkinThickness: "Skin Thickness",
    Insulin: "Insulin Level",
    BMI: "Body Mass Index",
    DiabetesPedigreeFunction: "Diabetes Pedigree Function",
    Age: "Age"
  };

  const [form, setForm] = useState({
    Pregnancies: "",
    Glucose: "",
    BloodPressure: "",
    SkinThickness: "",
    Insulin: "",
    BMI: "",
    DiabetesPedigreeFunction: "",
    Age: ""
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {

    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/predict`,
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
        throw new Error(data.error || "Prediction failed");
      }

      setResult(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function loadSample() {
    setForm({
      Pregnancies: 2,
      Glucose: 145,
      BloodPressure: 80,
      SkinThickness: 25,
      Insulin: 110,
      BMI: 32.5,
      DiabetesPedigreeFunction: 0.45,
      Age: 45
    });

    setResult(null);
    setError("");
  }

  return (
    <>
      <nav>
        <h2>PredictX</h2>
        <span>AI Healthcare</span>
      </nav>

      <main className="container">

        <h1>Diabetes Risk Warning</h1>

        <p className="subtitle">
          Powered by Gaussian Naive Bayes and
          Artificial Neural Network
        </p>

        <button
          className="sample-btn"
          type="button"
          onClick={loadSample}
        >
          Load Sample Data
        </button>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            {Object.entries(fields).map(([key, label]) => (

              <div className="field" key={key}>

                <label htmlFor={key}>{label}</label>

                <input
                  id={key}
                  type="number"
                  name={key}
                  value={form[key]}
                  onChange={handleChange}
                  min={key === "Age" ? 21 : 0}
                  step={
                    key === "Age" || key === "Pregnancies"
                      ? 1 : "any"
                  }
                  placeholder={`Enter ${label}`}
                  required
                />

              </div>

            ))}

          </div>

          <button type="submit" disabled={loading}>
            {loading
              ? "Analyzing..."
              : "Analyze Diabetes Risk"}
          </button>

        </form>

        {error && (
          <p className="error">{error}</p>
        )}

        {result && (

          <section className="results">

            <div className="result-card">

              <h3>Gaussian Naive Bayes</h3>

              <p className={
                result.GNB === 1 ? "high" : "low"
              }>
                {result.GNB_Result}
              </p>

            </div>

            <div className="result-card">

              <h3>Artificial Neural Network</h3>

              <p className={
                result.ANN === 1 ? "high" : "low"
              }>
                {result.ANN_Result}
              </p>

            </div>

          </section>

        )}
      
        <Performance />
<About />

        <footer>
          Educational prototype only. Use sample data.
          This model is not a medical diagnosis or
          validated future-risk calculator.
        </footer>

      </main>
    </>
  );
}

export default App;