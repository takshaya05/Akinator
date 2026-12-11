import {
  Brain,
  MessageCircleQuestion,
  MousePointerClick,
  Trophy,
  Sparkles,
  ArrowRight
} from "lucide-react";

function About() {
  const instructions = [
    {
      number: "01",
      Icon: Brain,
      title: "Think",
      subtitle: "Choose your character",
      description:
        "Think of any real or fictional character. It could be a celebrity, superhero, anime character or someone from your imagination."
    },
    {
      number: "02",
      Icon: MessageCircleQuestion,
      title: "Answer",
      subtitle: "Follow the questions",
      description:
        "Akinator will ask you a series of interesting questions to understand the character you have in mind."
    },
    {
      number: "03",
      Icon: MousePointerClick,
      title: "Choose",
      subtitle: "Make your selections",
      description:
        "Select Yes or No according to your character. Every answer helps narrow down the possible matches."
    },
    {
      number: "04",
      Icon: Trophy,
      title: "Get the Guess",
      subtitle: "Discover the answer",
      description:
        "Watch Akinator analyse your answers and reveal its final guess. Will it get your character right?"
    }
  ];

  const startGame = () =>
    document.getElementById("dashboard")?.scrollIntoView({
      behavior: "smooth"
    });

  return (
    <section className="about section" id="about">
      <div className="about-background-glow" />

      <div className="floating-icons about-floating-icons">
        <div className="float-icon about-icon-one">
          <Sparkles />
        </div>
        <div className="float-icon about-icon-two">
          <Brain />
        </div>
        <div className="float-icon about-icon-three">
          <MessageCircleQuestion />
        </div>
        <div className="float-icon about-icon-four">
          <Trophy />
        </div>
      </div>

      <div className="section-container">
        <div className="section-heading">
          <div className="hero-badge about-badge">
            <Sparkles size={14} />
            <span>FOUR SIMPLE STEPS</span>
          </div>

          <h2>
            How Does <span>Akinator</span> Work?
          </h2>

          <p>
            It's simple, fun and a little mysterious. Follow these
            four steps and see whether Akinator can read your mind.
          </p>
        </div>

        <div className="instructions-grid">
          {instructions.map(({ number, Icon, title, subtitle, description }) => (
            <div className="instruction-card" key={number}>
              <div className="instruction-top">
                <span className="instruction-number">{number}</span>

                <div className="instruction-icon">
                  <Icon size={25} />
                </div>
              </div>

              <div className="instruction-line" />

              <h3>{title}</h3>

              <span className="instruction-subtitle">
                {subtitle}
              </span>

              <p>{description}</p>

              <div className="instruction-card-bottom">
                <span>STEP {number}</span>
                <ArrowRight size={17} />
              </div>
            </div>
          ))}
        </div>

        <div className="about-cta">
          <div className="about-cta-content">
            <div className="about-cta-icon">
              <Brain size={26} />
            </div>

            <div>
              <h3>Ready to test your mind?</h3>
              <p>
                Think of a character. Let the guessing adventure begin!
              </p>
            </div>
          </div>

          <button className="about-play-button" onClick={startGame}>
            Start Playing
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default About;