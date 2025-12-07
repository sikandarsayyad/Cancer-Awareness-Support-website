import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 py-6 mt-12">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Cancer Awareness & Support.  
          All Rights Reserved.
        </p>
        <p className="text-xs mt-2 text-gray-400">
          Created for educational awareness purposes.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
