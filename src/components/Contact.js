import React, { useRef } from 'react';
import emailjs from 'emailjs-com';

function ContactForm() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_w52gebq',     // Replace with your actual service ID
      'template_j5hqya9',    // Replace with your actual template ID
      form.current,
      'rj-1F4H4k56wm-4HI'      // Replace with your actual public key
    ).then(
      (result) => {
        alert('Message Sent Successfully!');
      },
      (error) => {
        alert('Message Failed. Try Again!');
        console.error(error);
      }
    );

    e.target.reset(); // Optional: Clear form after submission
  };

  return (
    <div id="contact">
      <div className="container contactmargin">
        <div className="row">
          <div className="contactleft">
            <h1 className="subtitle">Contact Me</h1>
            <p><i className="fa-solid fa-envelope"></i> prathik.kurup@gmail.com</p>
            <p><i className="fa-brands fa-square-whatsapp"></i> 9136754942</p>
            <div className="socialicon">
              <a href="https://instagram.com/prathik_kurup_"><i className="fab fa-instagram"></i></a>
              <a href="https://linkedin.com/in/prathik-kurup-a40665249"><i className="fa-brands fa-linkedin"></i></a>
              <a href="https://github.com/Prathikkurup"><i className="fa-brands fa-square-github"></i></a>
            </div>
          </div>
          <div className="contactright">
            <form ref={form} onSubmit={sendEmail}>
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="email" name="email" placeholder="Your Email" required />
              <textarea name="message" rows="6" placeholder="Your Message"></textarea>
              <button type="submit" className="button-44">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;
