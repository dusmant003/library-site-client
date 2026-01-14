import React, { useEffect } from 'react'
import AOS from "aos";
import "aos/dist/aos.css";

import ContactBanner from './ContactBanner'
import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';
import ContactMap from './ContactMap';

const ContactUs = () => {
      useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
   <>
   <ContactBanner/>
   <ContactInfo/>
   <ContactForm/>
   <ContactMap/>
   </>
  )
}

export default ContactUs