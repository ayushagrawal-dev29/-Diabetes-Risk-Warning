import performance from "./performance.json";

function Performance() {
  return (
    <section className="performance">

      <h2>Model Performance Analysis</h2>

      <div className="stats-grid">

        <div className="stat-card">
          <h2>{performance.dataset_size}</h2>
          <p>Total Records</p>
        </div>

        <div className="stat-card">
          <h2>{performance.training_size}</h2>
          <p>Training Records</p>
        </div>

        <div className="stat-card">
          <h2>{performance.testing_size}</h2>
          <p>Testing Records</p>
        </div>

      </div>

      <div className="model-grid">

        {performance.metrics.map((model) => (

          <div className="model-card"
               key={model.Algorithm}>

            <h3>
              {model.Algorithm === "GNB"
                ? "Gaussian Naive Bayes"
                : "Artificial Neural Network"}
            </h3>

            {Object.entries(model)
              .filter(([key]) => key !== "Algorithm")
              .map(([key, value]) => (

                <div className="metric" key={key}>

                  <p>
                    {key}: {(value * 100).toFixed(2)}%
                  </p>

                  <progress value={value} max="1" />

                </div>

              ))}

          </div>

        ))}

      </div>

      <h2>Confusion Matrix</h2>

      <div className="model-grid">

        {Object.entries(
          performance.confusion_matrices
        ).map(([name, matrix]) => (

          <div className="model-card" key={name}>

            <h3>{name} Confusion Matrix</h3>

            <div className="matrix">

              <div className="correct">
                True Negative
                <h2>{matrix[0][0]}</h2>
              </div>

              <div className="incorrect">
                False Positive
                <h2>{matrix[0][1]}</h2>
              </div>

              <div className="incorrect">
                False Negative
                <h2>{matrix[1][0]}</h2>
              </div>

              <div className="correct">
                True Positive
                <h2>{matrix[1][1]}</h2>
              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Performance;