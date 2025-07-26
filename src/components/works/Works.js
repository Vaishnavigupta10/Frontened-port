
import React from "react";
import { useState } from "react";
import { Container } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";


import './Works.css';

// Import ../../assets/recentprojects/
import Portfolio from '../../assets/recentprojects/Portfolio2.png';
import ReactPortfolio from '../../assets/recentprojects/Portfolio.png';
import CareSync from '../../assets/recentprojects/CareSync.png';
import GreenCart from '../../assets/recentprojects/GreenCart.png';
import SafeDrive from '../../assets/recentprojects/SafeDrive.png';

const useStyles = makeStyles((theme) => ({
  main: {
    maxWidth: '100vw',
    marginTop: '3em',
    marginBottom: "auto",
  },
}));

export const Works = () => {
  const isMobile = window.innerWidth <= 1024;
  const classes = useStyles();
  const [projects] = useState([
  { 
    id: 1,
    title: 'Portfolio Website', 
    description: `Built a personal portfolio using HTML, CSS, and JavaScript 
    featuring responsive design, interactive sections, and smooth animations 
    to showcase projects and achievements.`,
    techStack: ['HTML', 'CSS', 'JavaScript'],
    alter: 'HTML Portfolio',
    image: `${Portfolio}`,
    liveDemo: 'https://portfoliovishu.netlify.app/',
    github: 'https://portfoliovishu.netlify.app/',
  },
  { 
    id: 2,
    title: 'React Portfolio', 
    description: `Developed an advanced portfolio using React.js, integrating 
    modular components, project filtering, certification timeline, and an animated 
    contact form with backend support.`,
    techStack: ['React.js', 'Material-UI', 'CSS'],
    alter: 'React Portfolio',
    image: `${ReactPortfolio}`,
    liveDemo: 'https://portfoliovishu.netlify.app/',
    github: 'https://portfoliovishu.netlify.app/',
  },
  { 
    id: 3,
    title: 'CareSync', 
    description: `A React.js-based telehealth platform enabling 500+ virtual 
    consultations with real-time booking and secure patient-doctor interactions.`,
    techStack: ['React.js', 'Firebase', 'CSS'],
    alter: 'CareSync Project',
    image: `${CareSync}`,
    liveDemo: '#',
    github: '#',
  },
  { 
    id: 4,
    title: 'GreenCart', 
    description: `Real-time grocery ordering application built with React.js 
    and Firebase featuring cart sync, product listings, and secure user 
    authentication.`,
    techStack: ['React.js', 'Firebase', 'CSS'],
    alter: 'GreenCart Project',
    image: `${GreenCart}`,
    liveDemo: '#',
    github: '#',
  },
  { 
    id: 5,
    title: 'SafeDrive', 
    description: `A secure cloud-based file upload and storage platform 
    created using HTML, CSS, JavaScript, and Firebase with login and 
    real-time access functionality.`,
    techStack: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    alter: 'SafeDrive Project',
    image: `${SafeDrive}`,
    liveDemo: '#',
    github: '#',
  },
]
);

  const style = isMobile
    ? { alignItems: 'center', justifyContent: 'center' }
    : { alignItems: 'center', justifyContent: 'center' };
  return (
    <section id="works">
      <Container component="main" className={classes.main} maxWidth="md" style={style}>
        {projects.map((project) => (
          <div className="project" key={ project.id }>
            <div className="__img_wrapper">
              <img src={ project.image } alt={ project.alter }/>
            </div>
            <div className="__content_wrapper">
              <h3 className="title">
                { project.id + '. ' + project.title }
              </h3>
              <p className="description">
                { project.description }
              </p>
              <div className="tech-stack">
                {project.techStack.map((tech, index) => (
                  <span key={index} className="tech-tag">
                    #{tech}
                  </span>
                ))}
              </div>
              <div className="project-buttons">
                <a href={project.liveDemo} className="demo-btn" target="_blank" rel="noopener noreferrer">
                  Live Demo
                </a>
                <a href={project.github} className="github-btn" target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
};
