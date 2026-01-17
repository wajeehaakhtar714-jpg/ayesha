// Footer.tsx
import React from "react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear(); // موجودہ سال

  return (
    <footer className="bg-gray-800 text-white p-4 text-center">
      <p>
        © {currentYear} MyWebsite. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
