import { useState } from "react";

interface SkillItem {
  name: string;
  description?: string;
}

interface RoleProgression {
  period: string;
  title: string;
  focus: string;
  skills: SkillItem[];
}

interface ResponsibilityCard {
  label: string;
  text: string;
}

interface WorkEntry {
  id: string;
  icon: string;
  title: string;
  company: string;
  period: string;
  variant?: "sabbatical" | "featured" | "default";
  summary?: string;
  bullets?: string[];
  footerNote?: string;
  skills?: SkillItem[];
  progression?: RoleProgression[];
  responsibilityCards?: ResponsibilityCard[];
  reflectionNote?: string;
  progress?: {
    title: string;
    tags?: string[];
  }[];
}

const workEntries: WorkEntry[] = [
  {
    id: "career-break",
    icon: "🌱",
    title: "Career break",
    company: "Health and well-being",
    period: "Jul 2025 – Sep 2026",
    variant: "sabbatical",
    summary:
      "Took an intentional sabbatical to recharge, pursue personal milestones, and deepen my technical expertise.",
  },
  {
    id: "accenture",
    icon: "💼",
    title: "Software Engineer",
    company: "Accenture",
    period: "Sep 2020 – Jun 2025",
    variant: "featured",
    progression: [
      {
        period: "Apr 2023 – Jun 2025",
        title: "Packaged App Development Associate",
        focus: "Frontend Engineer",
        skills: [
          { name: "React", description: "Open-Source JavaScript Library" },
          {
            name: "Redux",
            description:
              "JavaScript Library Used for Managing the State of Applications",
          },
          {
            name: "TypeScript",
            description:
              "Adds Static Typing With Optional Type Annotations to JavaScript",
          },
          { name: "JavaScript", description: "Programming Language" },
          {
            name: "Ant Design",
            description:
              "Enterprise-Class React UI Design System and Component Library",
          },
          {
            name: "Material UI",
            description:
              "React Component Library Implementing Google's Material Design",
          },
          {
            name: "HTML5",
            description: "Standard Language Used to Create Web Pages",
          },
          {
            name: "CSS3",
            description: "Used to Style and Layout Web Pages",
          },
          {
            name: "Visual Studio Code",
            description: "Integrated Development Environment",
          },
          {
            name: "Postman",
            description:
              "Test and Manage API Responses While Developing or Modifying an API",
          },
        ],
      },
      {
        period: "Jun 2022 – Mar 2023",
        title: "Software Engineering Associate",
        focus: "Backend & Platform Engineer",
        skills: [
          { name: "Spring MVC", description: "Model-View-Controller" },
          {
            name: "Grafana",
            description:
              "Analytics and Interactive Visualization Web Application",
          },
          {
            name: "MySQL",
            description: "Open-source Relational Database Management System",
          },
          {
            name: "Kibana",
            description: "Data Visualization and Exploration Tool",
          },
          {
            name: "Gauge",
            description: "Open Source Test Automation Framework",
          },
          {
            name: "GoCD",
            description:
              "Open Source Continuous Delivery and Release Automation",
          },
          { name: "Maven", description: "Build Automation Tool" },
          { name: "Gradle", description: "Build Automation Tool" },
          { name: "Java 11", description: "Programming Language" },
          { name: "Java 8", description: "Programming Language" },
        ],
      },
      {
        period: "Nov 2020 – Jun 2022",
        title: "Software Engineering New Associate",
        focus: "Backend Engineer",
        skills: [
          {
            name: "Hibernate ORM",
            description:
              "Object–relational Mapping Tool for the Java Programming Language",
          },
          {
            name: "IBM Security Access Manager",
            description: "Identity & Access Management",
          },
          {
            name: "Java 7 Spring MVC",
            description: "Model-View-Controller",
          },
        ],
      },
      {
        period: "Sep 2020 – Nov 2020",
        title: "Software Engineering Intern",
        focus: "Platform Engineer",
        skills: [
          {
            name: "GoCD",
            description:
              "Open Source Continuous Delivery and Release Automation",
          },
          {
            name: "IBM Security Access Manager",
            description: "Identity & Access Management",
          },
          { name: "Helm", description: "Kubernetes Package Manager" },
          {
            name: "AWS Cloud",
            description: "Amazon Web Services Cloud Computing",
          },
          { name: "Ansible", description: "Application Deployment Automation" },
          {
            name: "SAML",
            description:
              "Security Assertion Markup Language (Authentication & Authorization Protocol)",
          },
          {
            name: "OpenID Connect",
            description: "OIDC Authentication & Authorization Protocol",
          },
        ],
      },
    ],
    responsibilityCards: [
      {
        label: "Architecture & Component Engineering",
        text: "Focused on building reusable UI components in React and TypeScript, accelerating rollout cycles across enterprise projects while ensuring strict visual and functional consistency.",
      },
      {
        label: "Performance & State Optimization",
        text: "Improved client-side state management and front-end data layer flow to cut unnecessary re-renders and keep dynamic UI updates responsive across complex workflows.",
      },
      {
        label: "Design System & UI Standards",
        text: "Translated design mockups into reusable, responsive React components to standardize UI patterns across web interfaces and streamline design-to-dev handoffs.",
      },
      {
        label: "Cross-Functional Collaboration",
        text: "Partnered closely with backend engineers, UX designers, and product stakeholders to translate business requirements into cohesive, single-page applications built with React, TypeScript, and HTML & CSS.",
      },
    ],
    reflectionNote:
      "I didn't get the chance to capture hard metrics on this project, but my main focus was on smoothing out dev workflows, raising our code quality bar, and helping the team get back on track to hit our deadlines.",
    progress: [
      {
        title:
          "Completed 14/14 available courses on Pluralsight's Technology Quotient (TQ).",
        tags: [
          "Quantum Computing",
          "XR and the Metaverse",
          "Security",
          "Data",
          "Sustainability & Technology",
          "5G & Edge Computing",
          "Enterprise Platforms",
          "Agile & DevOps",
          "Cloud",
          "Blockchain",
          "Automation",
          "AI",
          "Generative AI",
          "Gen AI 2.0",
        ],
      },
      {
        title:
          "Completed A Cloud Guru's AWS Certified Cloud Practitioner (CLF-C01)",
      },
      {
        title: "Completed A Cloud Guru's Introduction to AWS",
      },
    ],
  },
  {
    id: "grabjobs",
    icon: "💼",
    title: "Full-stack Software Engineering Intern",
    company: "GrabJobs",
    period: "Jan 2020 – Apr 2020",
    bullets: [
      "Built advanced data filtering and interactive features for an internal Angular web tool using JavaScript, HTML & CSS, cutting data lookup and analysis time.",
      "Upgraded core internal tool functionality by building reusable UI components and implementing UI testing, significantly boosting system stability and team efficiency.",
      "Created client-facing analytics reports using Python, delivering actionable HR insights and improved performance tracking.",
    ],
    skills: [
      { name: "JavaScript" },
      { name: "Bootstrap" },
      { name: "AngularJS" },
      { name: "HTML5/CSS3" },
      { name: "MySQL" },
      { name: "Python" },
      { name: "PHP" },
      { name: "Visual Studio Code" },
    ],
  },
  {
    id: "eat-launchpad",
    icon: "💼",
    title: "Program Manager",
    company: "EAT Launchpad",
    period: "Feb 2019 – Jul 2019",
    bullets: [
      "Directed high-impact events that significantly expanded brand visibility and audience reach.",
      "Generated new business opportunities through strategic outreach and client relationship building.",
      "Grew social media engagement, building stronger online brand awareness.",
      "Simplified administrative workflows to boost overall operational productivity and efficiency.",
    ],
  },
  {
    id: "startup-sg",
    icon: "💼",
    title: "Co-Founder & Content Manager",
    company: "Startup Singapore Google+",
    period: "Jan 2015 – Apr 2019",
    bullets: [
      "Founded and grew a Singapore-based startup community on Google+ from scratch to 7,500+ global members.",
      "Scaled an online platform into a recognized hub for entrepreneurs and tech enthusiasts across Asia.",
      "Curated essential resources and guides to help founders navigate the Singaporean startup ecosystem.",
    ],
    footerNote:
      "Built an independent community platform on Google+ specifically designed to support the local startup ecosystem.",
  },
  {
    id: "dell-emc",
    icon: "💼",
    title: "Engineering Technician",
    company: "Dell EMC",
    period: "Jul 2018 – Jan 2019",
    bullets: [
      "Created and deployed hardware driver packages and documentation, ensuring seamless setup for new systems.",
      "Tested SSDs (M.2, PCIe NVMe, SATA) and HDDs (SATA3) through data analysis and bench testing to guarantee reliability.",
      "Built and maintained key vendor relationships to streamline communication and cross-company collaboration.",
    ],
  },
  {
    id: "uob",
    icon: "💼",
    title: "React Native Mobile App Development Intern",
    company: "United Overseas Bank Limited (UOB)",
    period: "Oct 2017 – Feb 2018",
    bullets: [
      "Authored comprehensive user guides and technical documentation for the UOB TMRW (Mighty) app, improving user onboarding and support.",
      "Built reusable TypeScript and React Native UI components for real-time price indicators and validated interface behaviour through UI testing to ensure reliable live market updates.",
    ],
  },
  {
    id: "code-gakko",
    icon: "💼",
    title: "Workshop Facilitator",
    company: "Code Gakko",
    period: "Jul 2017 – Feb 2018",
    bullets: [
      "Taught hands-on programming lessons that encouraged interactive learning and practical application.",
      "Built students' coding confidence and problem-solving skills to help them tackle complex programming challenges.",
      "Explained computational and algorithmic concepts using real-world examples to bridge theory and practice.",
    ],
  },
  {
    id: "witty-mitty",
    icon: "💼",
    title: "Workshop Facilitator",
    company: "Witty Mitty",
    period: "Jul 2017 – Feb 2018",
    bullets: [
      "Guided students through project-based challenges to build practical software development and problem-solving skills.",
      "Mentored students in algorithmic logic and computational thinking through hands-on coding exercises.",
      "Demystified complex programming theories using interactive lessons and real-world examples.",
    ],
  },
  {
    id: "kai-studio",
    icon: "💼",
    title: "Co-Founder & Project Coordinator",
    company: "KAI Studio",
    period: "Jan 2017 – Jul 2017",
    bullets: [
      "Led a cross-functional team of artists, developers, and coordinators to hit key project milestones on schedule.",
      "Spearheaded the rapid prototyping of a Unity 3D game using Agile methodologies.",
      "Navigated cross-cultural and language barriers to deliver a unified Game Design Document (GDD).",
    ],
  },
];

const DEFAULT_EXPANDED = new Set(["accenture"]);

const WorkHistory = () => {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(DEFAULT_EXPANDED),
  );
  const [activeAccentureRole, setActiveAccentureRole] = useState(0);

  const toggleEntry = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const allExpanded = expandedIds.size === workEntries.length;

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(workEntries.map((e) => e.id)));
    }
  };

  return (
    <section id="work-history-wrapper" className="section--page">
      <div className="wh-ledger-header">
        <div>
          <h2 className="wh-ledger-title">EXPERIENCE</h2>
          <p className="wh-ledger-subtitle">
            {workEntries.length} roles · 2015 – 2026
          </p>
        </div>
        <button type="button" className="wh-ledger-action" onClick={toggleAll}>
          {allExpanded ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <div className="wh-ledger">
        {workEntries.map((entry) => {
          const isOpen = expandedIds.has(entry.id);
          const hasDetails = Boolean(
            entry.summary ||
            entry.bullets ||
            entry.progression ||
            entry.responsibilityCards ||
            entry.skills ||
            entry.progress,
          );
          const selectedStep = entry.progression?.[activeAccentureRole];

          return (
            <div
              key={entry.id}
              className={`wh-row ${isOpen ? "wh-row--open" : ""} ${
                entry.variant === "sabbatical" ? "wh-row--muted" : ""
              }`}
            >
              <div className="wh-row-date">
                <span className="wh-row-period">{entry.period}</span>
              </div>

              <div className="wh-row-content">
                <button
                  type="button"
                  className="wh-row-trigger"
                  onClick={() => hasDetails && toggleEntry(entry.id)}
                  aria-expanded={isOpen}
                >
                  <div className="wh-row-heading">
                    <span className="wh-row-icon" aria-hidden="true">
                      {entry.icon}
                    </span>
                    <span className="wh-row-title">{entry.title}</span>
                    <span className="wh-row-company">@ {entry.company}</span>
                  </div>
                  {hasDetails && (
                    <span className="wh-row-caret" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  )}
                </button>

                {isOpen && (
                  <div className="wh-row-body">
                    {entry.summary && (
                      <p className="wh-ledger-text">{entry.summary}</p>
                    )}

                    {entry.progression && selectedStep && (
                      <div className="wh-acc-tabs-block">
                        <div
                          className="wh-acc-tabs"
                          role="tablist"
                          aria-label="Accenture role progression"
                        >
                          {entry.progression.map((step, idx) => (
                            <button
                              key={step.title}
                              type="button"
                              role="tab"
                              aria-selected={activeAccentureRole === idx}
                              className={`wh-acc-tab ${
                                activeAccentureRole === idx
                                  ? "wh-acc-tab--active"
                                  : ""
                              }`}
                              onClick={() => setActiveAccentureRole(idx)}
                            >
                              <span className="wh-acc-tab-period">
                                {step.period}
                              </span>
                              <span className="wh-acc-tab-focus">
                                {step.focus}
                              </span>
                            </button>
                          ))}
                        </div>

                        <div className="wh-acc-panel" role="tabpanel">
                          <div className="wh-acc-panel-title">
                            {selectedStep.title}{" "}
                            <span className="wh-acc-panel-meta">
                              ({selectedStep.focus})
                            </span>
                          </div>
                          <div className="wh-tag-row">
                            {selectedStep.skills.map((skill) => (
                              <span
                                key={skill.name}
                                className="wh-tag"
                                title={skill.description}
                              >
                                {skill.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {entry.responsibilityCards && (
                      <ul className="wh-ledger-list">
                        {entry.responsibilityCards.map((item) => (
                          <li key={item.label}>
                            <strong>{item.label}:</strong> {item.text}
                          </li>
                        ))}
                      </ul>
                    )}

                    {entry.reflectionNote && (
                      <p className="wh-ledger-italic">{entry.reflectionNote}</p>
                    )}

                    {entry.bullets && (
                      <ul className="wh-ledger-list">
                        {entry.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {entry.skills && (
                      <div className="wh-tag-row">
                        {entry.skills.map((skill) => (
                          <span key={skill.name} className="wh-tag">
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    )}

                    {entry.progress && (
                      <div className="wh-ledger-progress">
                        <div className="wh-ledger-subhead">
                          Progress &amp; Learning
                        </div>
                        <ul className="wh-ledger-list">
                          {entry.progress.map((item) => (
                            <li key={item.title}>
                              {item.title}
                              {item.tags && (
                                <div className="wh-tag-row wh-tag-row--tight">
                                  {item.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="wh-tag wh-tag--plain"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {entry.footerNote && (
                      <p className="wh-ledger-italic">{entry.footerNote}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WorkHistory;
