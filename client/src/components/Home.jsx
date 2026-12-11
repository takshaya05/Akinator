import {
  Play,
  Brain,
  Sparkles,
  Lightbulb,
  CircleHelp,
  Stars,
  WandSparkles
} from "lucide-react";

function Home() {
  const startGame = () =>
    document.getElementById("dashboard")?.scrollIntoView({
      behavior: "smooth"
    });

  const floatingIcons = [
    { Icon: Brain, className: "float-icon icon-one" },
    { Icon: CircleHelp, className: "float-icon icon-two" },
    { Icon: Sparkles, className: "float-icon icon-three" },
    { Icon: Lightbulb, className: "float-icon icon-four" },
    { Icon: Stars, className: "float-icon icon-five" },
    { Icon: WandSparkles, className: "float-icon icon-six" },
    { Icon: CircleHelp, className: "float-icon icon-seven" },
    { Icon: Brain, className: "float-icon icon-eight" }
  ];

  return (
    <section className="home section" id="home">
      <div className="home-background-glow glow-blue" />
      <div className="home-background-glow glow-purple" />

      <div className="floating-icons">
        {floatingIcons.map(({ Icon, className }, index) => (
          <div className={className} key={index}>
            <Icon />
          </div>
        ))}
      </div>

      <div className="home-particles">
        {Array.from({ length: 18 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>

      <div className="home-container">
        <div className="home-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>THE MIND-READING GAME</span>
          </div>

          <h1>
            <span>AKINATOR</span>
          </h1>

          <h2>THINK OF A CHARACTER</h2>

          <p className="home-description">
            Have someone in mind? A real person, a fictional hero,
            or even your favourite character? Answer a few clever
            questions and watch Akinator work its magic.
          </p>

          <div className="hero-actions">
            <button className="primary-button" onClick={startGame}>
              <Play size={18} fill="currentColor" />
              Play Now
            </button>

            <button
              className="secondary-button"
              onClick={() =>
                document.getElementById("about")?.scrollIntoView({
                  behavior: "smooth"
                })
              }
            >
              Discover How
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <Sparkles size={17} />
              <span>Think freely</span>
            </div>
            <div>
              <Brain size={17} />
              <span>Answer questions</span>
            </div>
            <div>
              <WandSparkles size={17} />
              <span>Reveal the magic</span>
            </div>
          </div>
        </div>

        <div className="home-logo-container">
          <div className="logo-orbit orbit-one" />
          <div className="logo-orbit orbit-two" />
          <div className="logo-orbit orbit-three" />

          <div className="orbit-dot dot-one" />
          <div className="orbit-dot dot-two" />
          <div className="orbit-dot dot-three" />

          <div className="home-logo-card">
            <div className="logo-card-glow" />
            <div className="logo-inner-ring" />
            <img
              src="/Akinator.png"
              alt="Akinator"
              className="hero-logo"
            />
          </div>

          <div className="logo-floating-badge badge-top">
            <Sparkles size={15} />
            <span>Think. Imagine.</span>
          </div>

          <div className="logo-floating-badge badge-bottom">
            <Brain size={16} />
            <span>Guess. Discover.</span>
          </div>
        </div>
      </div>

      <div className="home-bottom-fade" />
    </section>
  );
}

export default Home;