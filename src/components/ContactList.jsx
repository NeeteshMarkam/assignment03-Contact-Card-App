import React, { useContext } from "react";
import { ContactContext } from "../context/ContactContext";
import ContactCard from "./ContactCard";

const ContactList = () => {
  const { contacts } = useContext(ContactContext);

  return (
    <div className="contact-list">
      {contacts.length === 0 ? (
        <p>No contacts added yet.</p>
      ) : (
        contacts.map((contact, index) => (
          <ContactCard key={index} contact={contact} />
        ))
      )}
    </div>
  );
};

export default ContactList;
