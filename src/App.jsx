import React from "react";
import { ContactProvider } from "./context/ContactContext";
import ContactForm from "./components/ContactForm.jsx";

import ContactList from "/src/components/ContactList";

import "./App.css";

function App() {
  return (
    <ContactProvider>
      <div className="app-container">
        <h1>Contact Card App</h1>
        <ContactForm />
        <ContactList />
      </div>
    </ContactProvider>
  );
}

export default App;
