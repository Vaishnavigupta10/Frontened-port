
import React from "react";
import { useRef } from "react";
import { Container, Typography, TextField } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";

import Swal from 'sweetalert2';
import { ThemeToggle } from '../theme/ThemeToggle';



import './Contact.css';

const useStyles = makeStyles((theme) => ({
  main: {
    maxWidth: '100vw',
    marginTop: '3em',
    marginBottom: "3em",
  },
  form: {
    width: '100%',
  },
  formfield: {
    width: '100%',
    marginBottom: '2rem',
  },
}));



export const Contact = () => {
  const classes = useStyles();
  const greetings = "Say hello.";
  const form = useRef();
  // Import useIsMobile hook
  const useIsMobile = require('../../hooks/useIsMobile').default;
  const isMobile = useIsMobile();

  const sendEmail = async (e) => {
    e.preventDefault();
    const formData = new FormData(form.current);
    const data = Object.fromEntries(formData.entries());
    // Simple frontend validation
    if (!data.name || !data.email || !data.phone || !data.subject || !data.message) {
      Swal.fire({ icon: 'error', title: 'All fields are required!' });
      return;
    }
    try {
      const API_URL = process.env.REACT_APP_API_URL;
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (result.success) {
        Swal.fire({
          position: 'center',
          icon: 'success',
          title: 'You have sent an email!',
          showConfirmButton: false,
          timer: 1500
        });
        e.target.reset();
      } else {
        Swal.fire({ icon: 'error', title: result.error || 'Failed to send!' });
      }
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Server error. Please try again later.' });
    }
  };



  // isMobile already declared above, remove duplicate
  const style = isMobile
    ? { alignItems: 'center', justifyContent: 'center' }
    : { marginLeft: '6.5rem', marginRight: '6.5rem', alignItems: 'center', justifyContent: 'center' };
  return (
    <section id="contact">
      <Container component="main" className={classes.main} maxWidth={false} style={{ maxWidth: '100vw', padding: 0, ...style }}>
        <div className="contact">
          <div className="_form_wrapper">
            <form ref={form} onSubmit={sendEmail} className={classes.form}>
              <TextField id="outlined-name-input" label="Name" type="text" size="small" variant="filled" name="name" className={classes.formfield} />
              <TextField id="outlined-email-input" label="Email" type="email" size="small" variant="filled" name="email" className={classes.formfield} />
              <TextField id="outlined-phone-input" label="Phone Number" type="tel" size="small" variant="filled" name="phone" className={classes.formfield} />
              <TextField id="outlined-subject-input" label="Subject" type="text" size="small" variant="filled" name="subject" className={classes.formfield} />
              <TextField id="outlined-message-input" label="Message" type="textarea" size="small" multiline minRows={5} variant="filled" name="message" className={classes.formfield} />
              <button type="submit" value="Send" className="submit-btn">
                <i className="fas fa-terminal"></i>
                <Typography component='span'> Send Message</Typography>
              </button>
            </form>
          </div>
          <h1 className="contact_msg">{greetings}</h1>
        </div>
        {/* Resume and ThemeToggle: static for mobile, fixed for desktop */}
        {isMobile ? (
          <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end', position: 'static', bottom: 0, right: 0, zIndex: 1300, marginTop: '2rem' }}>
            <ThemeToggle />
          </div>
        ) : (
          <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1300 }}>
            <ThemeToggle />
          </div>
        )}
      </Container>
    </section>
  );
};
