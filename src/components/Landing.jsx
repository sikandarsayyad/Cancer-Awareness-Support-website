import React from "react";

const Landing = () => {
  return (
    <section className="w-full h-screen bg-pink-200 py-16 px-6 text-center">
      <div className="max-w-2xl mx-auto">
        <img
          src="https://images.unsplash.com/photo-1554774853-aae0a22c8aa4"
          alt="Cancer Awareness"
          className="w-full rounded-xl shadow-md mb-5"
        />
        <h1 className="text-4xl font-bold text-pink-700">
          Cancer Awareness & Support
        </h1>
        <p className="text-gray-700 mt-4 text-lg">
          Spreading hope, strength, and courage to those fighting cancer.  
          Together, we can create awareness and support every warrior.
        </p>
      </div>
    </section>
  );
};

export default Landing;
