import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import logoSvg from "../../assets/logo.svg";

const useStyles = makeStyles((theme) => ({
  logoContainer: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoSvg: {
    width: "60px",
    height: "60px",
    background: "transparent",
  },
}));

export const Logo = () => {
    const classes = useStyles();

    return (
      <div className={classes.logoContainer}>
        <img src={logoSvg} alt="VG Logo" className={classes.logoSvg} />
      </div>
    );
};
