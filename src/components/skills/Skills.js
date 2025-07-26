import React from "react";
import { Container, useTheme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";


import './Skills.css';

const useStyles = makeStyles((theme) => ({
  main: {
    maxWidth: '100vw',
    marginTop: '3em',
    marginBottom: "auto",
  },
}));

function Skills() {
  const classes = useStyles();
  const theme = useTheme();

  const skillCategories = [
    {
      id: 1,
      title: 'Languages and Programming',
      skills: ['C', 'C++ (with DSA)', 'JavaScript', 'Python']
    },
    {
      id: 2,
      title: 'Frontend Technologies',
      skills: ['HTML', 'CSS', 'Bootstrap 5', 'Tailwind CSS', 'React.js', 'Figma']
    },
    {
      id: 3,
      title: 'Backend and Databases',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'SQL', 'Firebase', 'Compass']
    },
    {
      id: 4,
      title: 'Tools and Platforms',
      skills: ['Git', 'Postman', 'VirtualBox', 'Windows']
    },
    {
      id: 5,
      title: 'Core CS Concepts',
      skills: ['Data Structures & Algorithms', 'OOP', 'OS', 'DBMS', 'CN', 'Compiler Design', 'COA']
    }
  ];

  const isMobile = window.innerWidth <= 1024;
  const style = isMobile
    ? { alignItems: 'center', justifyContent: 'center' }
    : { marginLeft: '6.5rem', marginRight: '6.5rem', alignItems: 'center', justifyContent: 'center' };
  return (
    <section id="skills">
      <Container component="main" className={classes.main} maxWidth="md" style={style}>
        {skillCategories.map((category) => (
          <div className="skill-card" key={category.id}>
            <div className="skill-content">
              <h3 className="skill-title">
                {category.title}
              </h3>
              <div className="skills-list">
                {category.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="skill-tag"
                    style={{ color: theme.palette.foreground?.default || (theme.palette.type === 'dark' ? '#fafafa' : '#111111') }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}

export default Skills;
