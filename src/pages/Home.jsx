import { useState } from "react";
import Button from "../components/Button";
import ProjectCard from "../components/ProjectCard";
import ContactForm from "../components/ContactForm";
function Home({ darkMode }) {
  const [headline, setHeadline] = useState("CSE Student | Web & ML Learner");
  const [showProjects, setShowProjects] = useState(true);
  const [showSkills, setShowSkills] = useState(true);
  const [showContact, setShowContact] = useState(true);
  const [skillInput, setSkillInput] = useState("");
  const [projectInput, setProjectInput] = useState("");
  const [skills, setSkills] = useState([
    "Python",
    "C/C++",
    "JavaScript",
    "React",
    "Node.js",
    "Express",
    "PostgreSQL",
    "MySQL",
    "Linux",
    "GitHub"
  ]);
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "AI Multilingual Modular Chatbot",
      description:
        "A chatbot project with multilingual dialogue, math solving, semantic search, and TF-IDF based retrieval.",
      technology: "Python, NLP"
    },
    {
      id: 2,
      title: "MediNear Secure Doctor Platform",
      description:
        "A doctor appointment platform focused on scheduling logic, role-based access, and secure data handling.",
      technology: "Node.js, PostgreSQL"
    },
    {
      id: 3,
      title: "Linux Multi-Service Secure Server",
      description:
        "A Linux server setup with SSH key login, firewall rules, Apache service, and basic server hardening.",
      technology: "Linux, Apache"
    },
    {
      id: 4,
      title: "Lamp Shade Stories Bookstore",
      description:
        "A full-stack bookstore project with product browsing, checkout logic, live search, and database integration.",
      technology: "PHP, MySQL"
    }
  ]);
  const changeHeadline = () => {
    if (headline === "CSE Student | Web & ML Learner") {
      setHeadline("React Learner | Problem Solver");
    } else {
      setHeadline("CSE Student | Web & ML Learner");
    }
  };
  const addSkill = () => {
    const newSkill = skillInput.trim();
    if (!newSkill) {
      alert("Please write a skill first");
      return;
    }
    setSkills([...skills, newSkill]);
    setSkillInput("");
  };
  const removeSkill = (index) => {
    setSkills(skills.filter((skill, i) => i !== index));
  };
  const addProject = () => {
    const title = projectInput.trim();
    if (!title) {
      alert("Please write a project title first");
      return;
    }
    const newProject = {
      id: Date.now(),
      title,
      description: "This project was added dynamically using React state.",
      technology: "React State"
    };
    setProjects([...projects, newProject]);
    setProjectInput("");
  };
  const removeProject = (id) => {
    setProjects(projects.filter((project) => project.id !== id));
  };
  return (
    <div>
      <section className="heroAcademic" id="home">
        <div className="heroText">
          <p className="eyebrow">Computer Science & Engineering Student</p>
          <h1>Zawed Bin Tariq</h1>
          <h2>{headline}</h2>
          <p>
            I am an undergraduate CSE student at North South University, Dhaka.
            I am interested in web development, backend systems, databases,
            Linux, and applied machine learning.
          </p>
          <div className="heroButtons">
            <Button text="Change Title" onClick={changeHeadline} />
            <Button
              text="Contact"
              variant="secondary"
              onClick={() => alert("Email: zawed.tariq@northsouth.edu")}
            />
          </div>
          <div className="socialLine">
            <span>Dhaka, Bangladesh</span>
            <span>zawed.tariq@northsouth.edu</span>
            <span>github.com/zrohan-enter</span>
          </div>
        </div>
        <div className="profileCircle">
          <img src="/profile/Rohan.png" alt="Zawed Bin Tariq" />
        </div>
      </section>
      <section className="aboutSection" id="about">
        <div>
          <h2>About</h2>
          <p>
            I enjoy learning by building practical projects. My current focus is
            improving my React, backend, database, and machine learning skills
            through academic and personal projects.
          </p>
        </div>
        <div className="statGrid">
          <div className="statCard">
            <h3>5+</h3>
            <p>Projects</p>
          </div>
          <div className="statCard">
            <h3>10+</h3>
            <p>Skills</p>
          </div>
          <div className="statCard">
            <h3>2027</h3>
            <p>Expected Graduation</p>
          </div>
        </div>
      </section>
      <section className="sectionHeader">
        <div>
          <h2>Projects</h2>
          <p>Some academic and personal projects I have worked on.</p>
        </div>
        <Button
          text={showProjects ? "Hide Projects" : "Show Projects"}
          variant="secondary"
          onClick={() => setShowProjects(!showProjects)}
        />
      </section>
      {showProjects && (
        <section className="projects" id="projects">
          <div className="addBox">
            <input
              type="text"
              placeholder="Add new project title"
              value={projectInput}
              onChange={(e) => setProjectInput(e.target.value)}
            />
            <Button text="Add Project" onClick={addProject} />
          </div>
          <div className="cardGrid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                technology={project.technology}
                onRemove={() => removeProject(project.id)}
              />
            ))}
          </div>
        </section>
      )}
      <section className="sectionHeader">
        <div>
          <h2>Skills</h2>
          <p>A simple list of tools and technologies I am learning or using.</p>
        </div>
        <Button
          text={showSkills ? "Hide Skills" : "Show Skills"}
          variant="secondary"
          onClick={() => setShowSkills(!showSkills)}
        />
      </section>
      {showSkills && (
        <section className="skills" id="skills">
          <div className="addBox">
            <input
              type="text"
              placeholder="Add new skill"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
            />
            <Button text="Add Skill" onClick={addSkill} />
          </div>
          <div className="skillList">
            {skills.map((skill, index) => (
              <span key={index} onClick={() => removeSkill(index)}>
                {skill}
              </span>
            ))}
          </div>
          <p className="hint">Click any skill to remove it.</p>
        </section>
      )}
      <section className="education" id="education">
        <h2>Education</h2>
        <div className="timelineCard">
          <div>
            <h3>North South University</h3>
            <p>B.Sc. in Computer Science and Engineering</p>
            <span>2023 - 2027</span>
          </div>
        </div>
        <div className="timelineCard">
          <div>
            <h3>RAJUK Uttara Model College</h3>
            <p>Higher Secondary Certificate, Science</p>
            <span>GPA 5.00 / 5.00</span>
          </div>
        </div>
      </section>
      <section className="sectionHeader">
        <div>
          <h2>Contact</h2>
          <p>Send a simple message using this controlled React form.</p>
        </div>
        <Button
          text={showContact ? "Hide Contact" : "Show Contact"}
          variant="secondary"
          onClick={() => setShowContact(!showContact)}
        />
      </section>
      {showContact && (
        <section className="contact" id="contact">
          <ContactForm />
        </section>
      )}
    </div>
  );
}
export default Home;
