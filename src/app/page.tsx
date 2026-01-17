import React from "react";

const HomePage: React.FC = () => {
  const currentYear = new Date().getFullYear(); // موجودہ سال

  return (
    <div className="min-h-screen flex flex-col justify-end bg-gray-200">
      {/* Main content */}
      <main className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Welcome to Home Page</h2>
        <p className="text-gray-700">
          this is home page 
        </p>
      </main>

      {/* Footer */}
      <footer className="bg-blue-400 text-white p-4 text-center">
        © {currentYear} MyWebsite. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;
