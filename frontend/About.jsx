function About() {
  return (
    <section className="about">

      <h2>About PredictX</h2>

      <p>
        PredictX is an AI-powered educational diabetes
        classification system that analyzes health
        parameters using machine learning algorithms.
      </p>

      <h3>Project Objectives</h3>

      <ul>
        <li>Identify possible diabetes patterns.</li>
        <li>Apply machine learning classification.</li>
        <li>Compare GNB and ANN algorithms.</li>
        <li>Provide a user-friendly interface.</li>
      </ul>

      <h3>Machine Learning Algorithms</h3>

      <div className="model-grid">

        <div className="model-card">
          <h3>Gaussian Naive Bayes</h3>
          <p>
            A probabilistic classification algorithm
            based on Bayes' theorem and Gaussian
            distributions.
          </p>
        </div>

        <div className="model-card">
          <h3>Artificial Neural Network</h3>
          <p>
            A neural network that learns nonlinear
            relationships between health parameters
            using interconnected neurons.
          </p>
        </div>

      </div>

      <h3>Technology Stack</h3>

      <div className="tech-stack">
        {[
          "React.js",
          "Python",
          "Flask",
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

      <h3>Limitations</h3>

      <p>
        The PIMA diabetes dataset represents a specific
        population of adult women. Model results may not
        generalize to other populations. This application
        is an educational prototype, not a medical
        diagnosis or validated future-risk calculator.
      </p>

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

      <p>
        Department of Computer Science and Engineering,
        Siddaganga Institute of Technology, Tumakuru.
      </p>

      <p>Under the guidance of Dr. M.B. Nirmala</p>

    </section>
  );
}

export default About;