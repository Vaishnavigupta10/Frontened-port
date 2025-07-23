/* eslint-disable no-unused-vars */
import React from "react";
import { useState } from "react";
import { Container } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { TextDecrypt } from "../content/TextDecrypt";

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
  const classes = useStyles();
  const [projects, setProjects] = useState([
  { 
    id: 1,
    title: 'Portfolio Website', 
    description: `Built a personal portfolio using HTML, CSS, and JavaScript 
    featuring responsive design, interactive sections, and smooth animations 
    to showcase projects and achievements.`,
    alter: 'HTML Portfolio',
    image: `${Portfolio}`,
  },
  { 
    id: 2,
    title: 'React Portfolio', 
    description: `Developed an advanced portfolio using React.js, integrating 
    modular components, project filtering, certification timeline, and an animated 
    contact form with backend support.`,
    alter: 'React Portfolio',
    image: `${ReactPortfolio}`,
  },
  { 
    id: 3,
    title: 'CareSync - Doctor Appointment System', 
    description: `A React.js-based telehealth platform enabling 500+ virtual 
    consultations with real-time booking and secure patient-doctor interactions.`,
    alter: 'CareSync Project',
    image: `${CareSync}`,
  },
  { 
    id: 4,
    title: 'GreenCart - Grocery Delivery App', 
    description: `Real-time grocery ordering application built with React.js 
    and Firebase featuring cart sync, product listings, and secure user 
    authentication.`,
    alter: 'GreenCart Project',
    image: `${GreenCart}`,
  },
  { 
    id: 5,
    title: 'SafeDrive - File Storage System', 
    description: `A secure cloud-based file upload and storage platform 
    created using HTML, CSS, JavaScript, and Firebase with login and 
    real-time access functionality.`,
    alter: 'SafeDrive Project',
    image: `${SafeDrive}`,
  },
]
);

  return (
    <section id="works">
      <Container component="main" className={classes.main} maxWidth="md">
        {projects.map((project) => (
          <div className="project" key={ project.id }>
            <div className="__img_wrapper">
              <img src={ project.image } alt={ project.alter }/>
            </div>
            <div className="__content_wrapper">
              <h3 className="title">
                <TextDecrypt text={ project.id + '. ' + project.title } />
              </h3>
              <p className="description">
                { project.description }
              </p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
};
