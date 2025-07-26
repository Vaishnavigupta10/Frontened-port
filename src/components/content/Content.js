import React from "react";
import { Typography, Container } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";

import Resume from "../../settings/resume.json";
import { FirstName, LastName } from "../../utils/getName";
import { ThemeToggle } from "../theme/ThemeToggle";
import GetAppIcon from '@material-ui/icons/GetApp';
import useIsMobile from '../../hooks/useIsMobile';

const useStyles = makeStyles((theme) => ({
  nameLine: {},
  main: {
    width: '100vw',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 0,
    padding: 0,
    boxSizing: 'border-box',
    '@media (min-width: 1025px)': {
      marginLeft: '0',
      marginRight: '1rem',
    },
    '@media (max-width: 1024px)': {
      marginLeft: 0,
      marginRight: 0,
    },
  },
  heading: {
    width: '100%',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 0,
    padding: 0,
    '@media (min-width: 1025px)': {
      alignItems: 'center',
      textAlign: 'center',
    },
    '@media (max-width: 1024px)': {
      alignItems: 'center',
      textAlign: 'center',
      margin: '0 auto',
      maxWidth: '100vw',
      minHeight: '40vh',
      justifyContent: 'center',
      display: 'flex',
      flexDirection: 'column',
    },
  },
  jobs: {
    '@media (max-width: 1024px)': {
      fontSize: '3rem',
    },
  },
}));

export const Content = () => {
  const classes = useStyles();
  const isMobile = useIsMobile(1024);

  return (
    <Container component="main" className={classes.main} maxWidth={false}>
      {isMobile ? (
        <div style={{ width: '100%', minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
          <Typography
            variant="h5"
            component="h2"
            className={classes.nameLine}
            style={{ marginBottom: '0.5rem' }}
          >
            {`${FirstName} ${LastName}`}
          </Typography>
          <Typography
            variant="h1"
            component="h1"
            className={`${classes.jobs} ${classes.nameLine}`}
            style={{ marginBottom: '1.5rem' }}
          >
            {`${Resume.basics.job1} +`}
            <br />
            {`${Resume.basics.job2}`}
          </Typography>
          <a
            href="https://portfolio-tbd0.onrender.com/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            style={{
              textDecoration: 'none',
              padding: '1rem 2.5rem',
              background: 'linear-gradient(90deg, #ff512f 0%, #ff914d 100%)',
              color: '#fff',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '1.25rem',
              boxShadow: '0 6px 24px rgba(255,81,47,0.15)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              border: 'none',
              letterSpacing: '0.03em',
              transition: 'background 0.3s, box-shadow 0.3s',
            }}
            onMouseOver={e => {
              e.currentTarget.style.background = 'linear-gradient(90deg, #ff914d 0%, #ff512f 100%)';
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(255,81,47,0.25)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.background = 'linear-gradient(90deg, #ff512f 0%, #ff914d 100%)';
              e.currentTarget.style.boxShadow = '0 6px 24px rgba(255,81,47,0.15)';
            }}
          >
            <GetAppIcon style={{ fontSize: '1.7rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }} /> Download
          </a>
          <ThemeToggle />
        </div>
      ) : (
        <>
          <div className={classes.heading}>
            <Typography
              variant="h5"
              component="h2"
              className={classes.nameLine}
            >
              {`${FirstName} ${LastName}`}
            </Typography>
            <Typography
              variant="h1"
              component="h1"
              className={`${classes.jobs} ${classes.nameLine}`}
            >
              {`${Resume.basics.job1} +`}
              <br />
              {`${Resume.basics.job2}`}
            </Typography>
          </div>
          <div style={{ position: 'fixed', bottom: 24, left: 24, zIndex: 1300, display: 'flex', alignItems: 'center' }}>
            <a
              href="https://portfolio-tbd0.onrender.com/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              style={{
                textDecoration: 'none',
                padding: '0.5rem 1rem',
                background: '#222',
                color: '#fff',
                borderRadius: '4px',
                fontWeight: 600,
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <GetAppIcon style={{ fontSize: '1.2rem' }} /> Download
            </a>
          </div>
          <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1300 }}>
            <ThemeToggle />
          </div>
        </>
      )}
    </Container>
  );
};
