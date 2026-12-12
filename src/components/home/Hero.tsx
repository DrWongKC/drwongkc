import profilePic from "../../assets/images/KAI_2459.jpg";

const Hero = () => {
  return (
    <section id="wrapper--hero" className="section--page">
      <img id="profile-pic" src={profilePic} />
      <div>
        <h1 id="user-name">
          <span className="no-break">WONG, Kai Chong</span>{" "}
          <span className="no-break">(黄恺聪)</span>
        </h1>
        <div id="profile-subheading">
          <span>
            🧑🏻‍💻&nbsp;
            <span id="hero-profile-subheading">
              <span className="no-break">AI-Amplified ReactJS</span>{" "}
              <span className="no-break">Frontend Software Engineer</span>
            </span>
          </span>
          <br />
        </div>
        <br />
        <div id="profile-sub-sub-heading">
          <span>
            I've been obsessed with technology since building my first robot at
            age seven and writing code for the web in 2012. Today, I'm a
            Software Engineer and former Programming Educator who loves breaking
            down complex ideas and sharing knowledge across schools and
            communities. When I'm not coding, you'll find me traveling,
            capturing moments through photography, or refining my hi-fi audio
            setup.
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
