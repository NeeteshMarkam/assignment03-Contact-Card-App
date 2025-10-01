import React, { createContext, useState, useEffect } from "react";

// Create Context
export const ContactContext = createContext();

// Provider Component
export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState(() => {
    // Load saved contacts from localStorage
    const saved = localStorage.getItem("contacts");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    // Save contacts whenever they change
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  return (
    <ContactContext.Provider value={{ contacts, setContacts }}>
      {children}
    </ContactContext.Provider>
  );
};
