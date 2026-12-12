function About() {
  return (
    <section className="about">

      <h2>About PredictX</h2>

      <p>
        PredictX is an AIML-based educational web application
        that uses machine learning to classify diabetes
        patterns from health parameters.
      </p>

      <h3>Algorithms Used</h3>

      <div className="model-grid">

        <div className="model-card">
          <h3>Gaussian Naive Bayes</h3>
          <p>
            Uses Bayes' theorem and Gaussian probability
            distributions for classification.
          </p>
        </div>

        <div className="model-card">
          <h3>Artificial Neural Network</h3>
          <p>
            Uses interconnected neurons and hidden layers
            to learn complex patterns in data.
          </p>
        </div>

      </div>
      <h3>Dataset Information</h3>

<p>
  The project uses a 5,000-record sample from
  the Diabetes Prediction Dataset.
  4,000 records are used for training and
  1,000 records for testing.
</p>

<h3>Data Preprocessing</h3>

<p>
  One-Hot Encoding, StandardScaler and
  SimpleImputer are used to prepare data
  for Gaussian Naive Bayes and Artificial
  Neural Network models.
</p>

      <h3>Technology Stack</h3>

      <div className="tech-stack">

        {[
          "React.js",
          "Flask",
          "Python",
          "Scikit-learn",
          "Pandas",
          "NumPy",
          "Google Colab",
          "Render",
          "GitHub"
        ].map((tech) => (
          <span key={tech}>{tech}</span>
        ))}

      </div>

      <h3>Developed By</h3>

      <div className="team-grid">

        <div className="model-card">
          <h4>Ayush Agrawal</h4>
          <p>1SI24CS025</p>
        </div>

        <div className="model-card">
          <h4>Babul Kumar</h4>
          <p>1SI24CS029</p>
        </div>

        <div className="model-card">
          <h4>Adarsh Raj</h4>
          <p>1SI24CS005</p>
        </div>

      </div>

      <h3>Faculty Guide</h3>

      <p>Dr. M.B. Nirmala</p>

      <p>
        Department of Computer Science and Engineering,
        Siddaganga Institute of Technology, Tumakuru.
      </p>

      <h3>Limitations</h3>

      <p>
        The dataset represents a specific population of
        adult women. This project is for educational purposes,
        not medical diagnosis or validated future-risk prediction.
      </p>

    </section>
  );
}

export default About;