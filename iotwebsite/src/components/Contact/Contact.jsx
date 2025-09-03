import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import contactImage from "../../assets/contact-img.svg";
import AOS from "aos";
import "aos/dist/aos.css";
import BgVideo1 from "../../assets/hero111.mp4";

const ContactUs = () => {
  const form = useRef();

    // State for controlling popup visibility
    const [isPopupVisible, setPopupVisible] = useState(false);

  // Handle form submission
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_diueczu', 'template_77amn5p', form.current, {
        publicKey: '6T-5N0iAwApR3PDTf',
      })
      .then(
        () => {
          console.log('SUCCESS!');
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );

    setPopupVisible(true);
  };


  // Close popup handler
  const closePopup = () => {
    setPopupVisible(false);
  };

  React.useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: "ease-in-out",
    });
  });

  return (


    <div className="overflow-x-hidden">
      <div className="relative">
        <Navbar />
      </div>
      <div className="grid  grid-cols-1 gap-8 px-8 py-16 mx-auto  md:grid-cols-2 md:px-12 lg:px-16 xl:px-32 dark:text-gray-100">
      <video
          autoPlay
          loop
          muted
          className="fixed right-0 top-0 h-[700px] w-full object-cover z-[-1]"
        >
          <source src={BgVideo1} type="video/mp4" />
        </video>
        <div className="flex flex-col justify-between">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold leading-tight lg:text-5xl text-blue-200">Let's Contact Us!</h2>
            <div className="dark:text-gray-300">If you have any questions about our wearable sensor with AI for fall prevention, feel free to reach out to us.</div>
          </div>
          <img data-aos="zoom-in" src={contactImage} alt="" className=" h-52 md:h-64" />
        </div>

        <form data-aos="slide-left" ref={form} onSubmit={sendEmail} className="space-y-6 text-gray-900">
          <div>
            <label htmlFor="name" className="text-sm">Full name</label>
            <input id="name" type="text" name="from_name" placeholder="" required className="w-full border-4 text-black border-blue-400 p-3 rounded dark:bg-gray-100" fdprocessedid="eufi4o" />
          </div>
          <div>
            <label htmlFor="email" className="text-sm">Email</label>
            <input id="email" type="email" name="from_email" required className="w-full border-4 text-black border-blue-400 p-3 rounded dark:bg-gray-100" fdprocessedid="b9llud" />
          </div>
          <div>
            <label htmlFor="message" className="text-sm">Message</label>
            <textarea id="message" name="message" rows="3" required className="w-full border-4 text-black border-blue-400 p-3 rounded dark:bg-gray-100"></textarea>
          </div>
          <button type="submit" className="w-full border-4 border-white p-3 text-sm font-bold tracking-wide uppercase rounded dark:bg-violet-600 dark:text-gray-100" style={styles.button} fdprocessedid="r3tj5">Send Message</button>
        </form>

        {/* Submit Popup */}
        {isPopupVisible && (
          <div style={styles.popupOverlay}>
            <div style={styles.popup}>
              <h2>Thank you!</h2>
              <p>Your message has been submitted successfully.</p>
              <button style={styles.closeButton} onClick={closePopup}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
      <div>
      <Footer />
      </div>
    </div>
  );
}
const styles = {

  popupOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popup: {
    backgroundColor: '#1182c5',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
  },
  closeButton: {
    marginTop: '10px',
    padding: '10px 20px',
    backgroundColor: 'black',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default ContactUs;


