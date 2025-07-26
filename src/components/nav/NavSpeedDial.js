import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { SpeedDial, SpeedDialAction } from "@material-ui/lab";
import { Home, Build, Work, Info, ContactMail } from "@material-ui/icons";



const navActions = [
  { icon: <Home />, name: "Home", href: "#" },
  { icon: <Build />, name: "Skills", href: "#skills" },
  { icon: <Work />, name: "Projects", href: "#works" },
  { icon: <Info />, name: "About", href: "#about" },
  { icon: <ContactMail />, name: "Contact", href: "#contact" },
];


const useStyles = makeStyles((theme) => ({
  speedDial: {
    position: "absolute",
    top: theme.spacing(6),
    left: theme.spacing(6),
    zIndex: 1300,
  },
}));

export const NavSpeedDial = () => {
  const [open, setOpen] = React.useState(false);
  const classes = useStyles();

  return (
    <SpeedDial
      ariaLabel="Navigation SpeedDial"
      icon={<Home />}
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      open={open}
      direction="right"
      className={classes.speedDial}
    >
      {navActions.map((action) => (
        <SpeedDialAction
          key={action.name}
          icon={action.icon}
          tooltipTitle={action.name}
          onClick={() => {
            setOpen(false);
            const targetId = action.href.replace('#', '');
            if (targetId) {
              const el = document.getElementById(targetId);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.location.hash = action.href;
              }
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.location.hash = action.href;
            }
          }}
        />
      ))}
    </SpeedDial>
  );
};
