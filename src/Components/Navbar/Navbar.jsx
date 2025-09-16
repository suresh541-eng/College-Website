import React, { useEffect, useState } from "react";
import './Navbar.css'
import logo from "../../assets/logo.png";
import menu_icon from '../../assets/menu-icon.png'

const Navbar = () => {
  const [nav, setNav] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 50 ? setNav(true) : setNav(false);
    });
  }, []);

  const [mobileMenu,setMobileMenu]=useState(false);
  const toggleMenu = ()=>{
    mobileMenu ? setMobileMenu(false): setMobileMenu(true);
  }

  return (
    <nav className={`conatainer ${nav ? "dark-nav" : ""}`}>
      <img src={logo} alt="logo" className="logo" />
      <ul className={mobileMenu?'':'hide-mobile-menu'}>
        <li> <a href="#hero">Home</a></li>
        <li> <a href="#programs">Program</a></li>
        <li><a href="#aboutdiv">About Us</a></li>
        <li><a href="#campus">Campus</a></li>
        <li><a href="#testimonials">Testimonials</a></li>
        <li><a href="#contact">Contact Us</a></li>
      </ul>
      <img src={menu_icon} alt="" className="menu-icon" onClick={toggleMenu}/>
    </nav>
  );
};

export default Navbar;
