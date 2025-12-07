import React from "react";
import Header from "./components/Header";
import Landing from "./components/Landing";
import Quotes from "./components/Quotes";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <section id="home">
        <Landing />
      </section>

      <section id="quotes">
        <Quotes />
      </section>

      <section id="contact">
        <ContactForm />
      </section>

      <Footer />
    </div>
  );
}

export default App;
