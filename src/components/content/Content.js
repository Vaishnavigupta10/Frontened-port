import React from "react";
import { Typography, Container } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";

import { FirstName, LastName } from "../../utils/getName";
import { ThemeToggle } from "../theme/ThemeToggle";
import Resume from '../resume/Resume';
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
    flexDirection: 'column',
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
                className={classes.jobs}
                style={{ marginBottom: '1.5rem' }}
              >
                <span>Full Stack +</span><br />
                <span>Developer</span>
              </Typography>
          <Resume />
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
            <Typography
              variant="h1"
              component="h1"
              className={classes.jobs}
            >
              <span>Full Stack +</span><br />
              <span>Developer</span>
            </Typography>
                </Typography>
          </div>
          <div style={{ position: 'fixed', bottom: 24, left: 24, zIndex: 1300, display: 'flex', alignItems: 'center' }}>
            <Resume />
          </div>
          <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1300 }}>
            <ThemeToggle />
          </div>
        </>
      )}
    </Container>
  );
};
