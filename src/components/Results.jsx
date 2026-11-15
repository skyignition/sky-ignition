const results = [
  {
    image: "https://framerusercontent.com/images/AMFThDoNPWPusJqErRvuXGkxQ.png?width=904&height=1200",
    title: "Nostalgie",
    stat1: "4.8x ROAS",
    stat2: "+210% Revenue",
  },
  {
    image: "https://framerusercontent.com/images/mEIBGBqwotHJ35YaPhM5ljuLc2U.png",
    title: "Theo & Co",
    stat1: "6.2x ROAS",
    stat2: "+$420k/mo",
  },
  {
    image: "https://framerusercontent.com/images/B9ROL6BhEMArgbWauFiEj7UZZJY.png",
    title: "Savannah",
    stat1: "5.1x ROAS",
    stat2: "-42% CPA",
  },
  {
    image: "https://framerusercontent.com/images/AMFThDoNPWPusJqErRvuXGkxQ.png?width=904&height=1200",
    title: "Nostalgie",
    stat1: "4.8x ROAS",
    stat2: "+210% Revenue",
  },
];

export default function Results() {
  return (
    <section id="results">
      <div className="container">
        <div className="section-header">
          <span className="badge">Results</span>
          <h2>
            Results speak for <span className="serif">themselves.</span>
          </h2>
          <p className="subtext">
            We&apos;ve worked across a number of industries and have achieved some incredible results with some incredible people and brands.
          </p>
        </div>
      </div>

      <div className="marquee-mask" style={{ maxWidth: 1200 }}>
        <div className="results-track">
          {results.map((res, idx) => (
            <div className="result-card" key={idx}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={res.image} alt={res.title} />
              <div className="result-overlay"></div>
              <div className="result-info">
                <p className="result-title">{res.title}</p>
                <div className="result-stats">
                  <span className="stat-pill">{res.stat1}</span>
                  <span className="stat-pill">{res.stat2}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
