import Footer from "@/src/components/Footer";
import Navbar from "@/src/components/Navbar/Navbar";
import NewsLetter from "@/src/components/NewsLetter";
import React from "react";
// import "slick-carousel/slick/slick.css"; // react-slick
// import "slick-carousel/slick/slick-theme.css"; // react-slick

const Layout = ({ children }) => {
  return (
    <main>
      <Navbar />
      {children}
      <NewsLetter/>
      <Footer />
    </main>
  );
};


export default Layout;
