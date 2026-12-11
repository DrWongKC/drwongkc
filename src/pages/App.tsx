import { Menu } from "antd";
import "../styles/app.css";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./Home";
import About from "./About";
import ProfessionalBiography from "./ProfessionalBiography";
import Coding from "./Coding";
import StatementOfConcern from "./StatementOfConcern";
import QuestionsAndAnswers from "./QuestionsAndAnswers";
import IntelliFindLaptopGuide from "./IntelliFindLaptopGuide";
import Footer from "../components/Footer";
import NoMatch from "./NoMatch";

const items = [
  {
    key: "drwongkc",
    label: <Link to="/drwongkc">Home</Link>,
  },
  {
    key: "about",
    label: <Link to="/about">About</Link>,
  },
  /* {
    key: "professionalbiography",
    label: <Link to="/professionalbiography">Wiki</Link>,
  }, */
  {
    key: "coding",
    label: <Link to="/coding">Coding</Link>,
  } /* 
  {
    key: "statementofconcern",
    label: <Link to="/statementofconcern">SoC</Link>,
  },
  {
    key: "questionsandanswers",
    label: <Link to="/questionsandanswers">Q&A</Link>,
  }, */,
];

function App() {
  const location = useLocation();
  const selectedKey = location.pathname.split("/")[1] || "drwongkc";

  const [showMenu, setShowMenu] = useState(false);

  // to create an effect where page unlocks after the typing of "welcome admin"
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowMenu(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="terminal-line">
        <span className="prompt">drwongkc@unix: ~/ </span>
        <span className="typing-text">
          Welcome admin
          <span className="cursor">_</span>
        </span>
      </div>
      {showMenu && (
        <>
          <div id="container--main">
            {/* Navigation */}
            <Menu
              className="main-navigation"
              mode="horizontal"
              triggerSubMenuAction="click"
              theme="light"
              disabledOverflow
              items={items}
              selectedKeys={[selectedKey]}
            />
            {/* <nav>
          <Link to="/drwongkc">Home</Link> ⧸ <Link to="/about">About</Link> ⧸{" "}
          <Link to="/coding">Coding</Link> ⧸{" "}
          <Link to="/statementofconcern">SoC</Link> ⧸{" "}
          <Link to="/questionsandanswers">Q&A</Link> ⧸{" "}
          <Link to="/intellifindlaptopguide">IntelliFind</Link>
        </nav> */}
            {/* Routes */}
            <Routes>
              <Route path="/drwongkc" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route
                path="/professionalbiography"
                element={<ProfessionalBiography />}
              />
              <Route path="/coding" element={<Coding />} />
              <Route
                path="/statementofconcern"
                element={<StatementOfConcern />}
              />
              <Route
                path="/questionsandanswers"
                element={<QuestionsAndAnswers />}
              />
              <Route
                path="/intellifindlaptopguide"
                element={<IntelliFindLaptopGuide />}
              />
              <Route path="*" element={<NoMatch />} />
            </Routes>
            <Footer />
          </div>
        </>
      )}
    </>
  );
}

export default App;
