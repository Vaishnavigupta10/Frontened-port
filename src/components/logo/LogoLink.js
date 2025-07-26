import React from "react";
import { Tooltip, Zoom } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Resume from "../../settings/resume.json";
import { Logo } from "./Logo";

const useStyles = makeStyles((theme) => ({
  svg: {
    width: "50px",
    height: "50px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2500,
  },
  desktop: {
    position: "fixed",
    top: theme.spacing(6),
    left: theme.spacing(6),
    transform: 'none',
  },
}));

export const LogoLink = () => {
  const classes = useStyles();
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  // Do not render anything in mobile view, only desktop
  if (isMobile) {
    return null;
  }

  return (
    <Tooltip
      title={Resume.basics.name}
      placement="right"
      TransitionComponent={Zoom}
    >
      <a href="https://portfoliovishu.netlify.app/" target="_blank" rel="noopener noreferrer" className={`${classes.svg} ${classes.desktop}`}> 
        <Logo />
      </a>
    </Tooltip>
  );
};
