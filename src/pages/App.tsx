import { Menu } from "antd";
import "../styles/app.css";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { useState, useEffect, lazy, Suspense } from "react";

import Footer from "../components/Footer";

const routeLoaders = {
  drwongkc: () => import("./Home"),
  about: () => import("./About"),
  professionalbiography: () => import("./ProfessionalBiography"),
  portfolio: () => import("./Portfolio"),
  coding: () => import("./Coding"),
  statementofconcern: () => import("./StatementOfConcern"),
  questionsandanswers: () => import("./QuestionsAndAnswers"),
  intellifindlaptopguide: () => import("./IntelliFindLaptopGuide"),
} as const;

const Home = lazy(routeLoaders.drwongkc);
const About = lazy(routeLoaders.about);
const ProfessionalBiography = lazy(routeLoaders.professionalbiography);
const Portfolio = lazy(routeLoaders.portfolio);
const Coding = lazy(routeLoaders.coding);
const StatementOfConcern = lazy(routeLoaders.statementofconcern);
const QuestionsAndAnswers = lazy(routeLoaders.questionsandanswers);
const IntelliFindLaptopGuide = lazy(routeLoaders.intellifindlaptopguide);
const NoMatch = lazy(() => import("./NoMatch"));

const items = [
  {
    key: "drwongkc",
    label: <Link to="/drwongkc">Home(📄)™</Link>,
  },
  {
    key: "about",
    label: <Link to="/about">About(🧑🏻‍💻)™</Link>,
  },
  /* {
    key: "professionalbiography",
    label: <Link to="/professionalbiography">Wiki</Link>,
  }, */
  {
    key: "portfolio",
    label: <Link to="/portfolio">Portfolio</Link>,
  },
  {
    key: "coding",
    label: <Link to="/coding">HackerRank</Link>,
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

  // Preload the active route chunk while the typing intro plays
  useEffect(() => {
    if (selectedKey in routeLoaders) {
      routeLoaders[selectedKey as keyof typeof routeLoaders]();
    }
  }, [selectedKey]);

  // to create an effect where page unlocks after the typing of "welcome admin"
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowMenu(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="main-container">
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
            <Suspense
              fallback={<p style={{ textAlign: "center" }}>Loading...</p>}
            >
              <Routes>
                <Route path="/drwongkc" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route
                  path="/professionalbiography"
                  element={<ProfessionalBiography />}
                />
                <Route path="/portfolio" element={<Portfolio />} />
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
            </Suspense>
            <Footer />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
