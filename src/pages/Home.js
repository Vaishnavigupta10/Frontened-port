import React from 'react';
import { LogoLink } from '../components/logo/LogoLink';
import { NavSpeedDial } from '../components/nav/NavSpeedDial';
import { SpeedDials } from '../components/speedDial/SpeedDial';
import { Content } from '../components/content/Content';
import { Hidden } from '@material-ui/core';
import useIsMobile from '../hooks/useIsMobile';
import { makeStyles } from '@material-ui/core/styles';
import DisplacementSphere from '../components/background/DisplacementSphere';
import { SocialIcons } from '../components/content/SocialIcons';
import { SideNavbar } from '../components/nav/SideNavbar';
import Skills from '../components/skills/Skills';
import { Works } from '../components/works/Works';
import { About } from '../components/about/About';
import { Contact } from '../components/contact/Contact';

const useStyles = makeStyles(() => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
}));

export const Home = () => {
  const classes = useStyles();
  const isMobile = useIsMobile(1024);
  return (
    <>
      {isMobile ? (
        <>
          {/* Mobile view: show Home button, hide VG logo, Resume, ThemeToggle */}
          <div style={{ position: 'absolute', top: 24, left: 16, zIndex: 4000 }}>
            <NavSpeedDial />
          </div>
          <div style={{ position: 'absolute', top: 16, right: 16, zIndex: 4000 }}>
            <SpeedDials />
          </div>
          <div className={classes.root} id="home" style={{ alignItems: 'center', justifyContent: 'center' }}>
            <DisplacementSphere />
            <Content />
            <Skills />
            <Works />
            <About />
            <Contact />
            {/* Footer area for Resume and ThemeToggle on mobile removed. Now only in Contact.js. */}
          </div>
        </>
      ) : (
        <>
          {/* Desktop view: show VG logo and sidebar, hide Home button */}
          <Hidden smDown>
            <div style={{ position: 'fixed', top: 24, left: 24, zIndex: 4000 }}>
              <LogoLink />
            </div>
            <SideNavbar />
          </Hidden>
          {/* Tablet/mobile view: show Home button, hide VG logo and sidebar */}
          <Hidden mdUp>
            <div style={{ position: 'absolute', top: 24, left: 16, zIndex: 4000 }}>
              <NavSpeedDial />
            </div>
          </Hidden>
          <div className={classes.root} id="home" style={{ width: '100vw', maxWidth: '100%', alignItems: 'center', justifyContent: 'center', marginLeft: '6.5rem', marginRight: '6.5rem' }}>
            <DisplacementSphere />
            <Content />
            {/* Resume removed from desktop view. Now only in Contact.js. */}
            <Skills />
            <Works />
            <About />
            <Contact />
          </div>
          {/* ThemeToggle removed from desktop view. Now only in Contact.js. */}
          <Hidden smDown>
            <SocialIcons />
          </Hidden>
        </>
      )}
    </>
  );
};