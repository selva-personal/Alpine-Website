"use client";

import { Breadcrumb } from "../common/Breadcrumb";

import Loader from "../common/Loader";
import useLoader from "../../hooks/useLoader";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => {
  const loading = useLoader();

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <Breadcrumb title="Contact" />

      <div className="py-14">
        <div className="container">
          {/* CONTACT INFO & FORM */}
          <div className="grid lg:grid-cols-2 gap-20">
            {/* CONTACT INFO */}
            <ContactInfo />
            {/* CONTACT INFO */}

            {/* CONTACT FORM */}
            <ContactForm />
            {/* CONTACT FORM */}
          </div>
          {/* CONTACT DETAILS & FORM */}
        </div>

        {/* GOOGLE MAPS */}
        <div className="pt-20 -mb-14">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.5075484029953!2d80.21120111482227!3d13.03023999082201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267f82871dbf3%3A0x36bfb2c3fb36e5bb!2s97%2C%2098%2C%201st%20floor%2C%20Jawaharlal%20Nehru%20Rd%2C%20Ashok%20Nagar%2C%20Kasi%20Estate%2C%20West%20Jafferkhanpet%2C%20Chennai%2C%20Tamil%20Nadu%20600083!5e0!3m2!1sen!2sin!4v1709527044371!5m2!1sen!2sin"
            width="1000"
            height="600"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
