const Projects = () => {
  return (
    <div>
      <h2 className="heading">Software Projects</h2>
      <h3 className="sub-heading">Priority 1: HiFiAsia.net</h3>
      <p>
        <strong>Status:</strong> Still in Development
      </p>
      <p>
        <img
          height="19"
          width="19"
          src="https://img.icons8.com/ios-filled/100/github.png"
          alt="GitHub"
          style={{
            transform: "translateY(4px)",
            backgroundColor: "white",
            borderRadius: "50%",
          }}
        />{" "}
        GitHub:{" "}
        <a
          href="https://github.com/DrWongKC/HiFiAsia.net"
          target="_blank"
          rel="noopener noreferrer"
        >
          HiFiAsia.net
        </a>
        <br />
        <iframe
          src="https://www.hifiasia.net/"
          title="HiFiAsia.net"
          width="800"
          height="500"
          loading="lazy"
          referrerPolicy="no-referrer"
        ></iframe>
      </p>
      <p>
        <h3 className="sub-heading">Priority 2: Yishun.asia</h3>
        <p>
          <strong>Status:</strong> Still in Development
        </p>
        <img
          height="19"
          width="19"
          src="https://img.icons8.com/ios-filled/100/github.png"
          alt="GitHub"
          style={{
            transform: "translateY(4px)",
            backgroundColor: "white",
            borderRadius: "50%",
          }}
        />{" "}
        GitHub:{" "}
        <a
          href="https://github.com/DrWongKC/Yishun.asia"
          target="_blank"
          rel="noopener noreferrer"
        >
          Yishun.asia
        </a>
        <br />
        <iframe
          src="https://yishunasia.netlify.app/"
          title="Yishun.asia"
          width="800"
          height="500"
          loading="lazy"
          referrerPolicy="no-referrer"
        ></iframe>
      </p>
    </div>
  );
};

export default Projects;
