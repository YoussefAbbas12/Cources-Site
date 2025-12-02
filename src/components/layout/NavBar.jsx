import { useEffect, useRef } from "react";
import Button from '../UI/Button'

const NavBar = () => {
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        headerRef.current.style.background = "rgba(255, 255, 255, 0.95)";
      } else {
        headerRef.current.style.background = "transparent";
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header id="header" ref={headerRef}>
        <div className="logo">
            <img src="assets/logo.png" alt="logo" loading='lazy'/>
        </div>
        <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">Courses</a></li>
            <li><a href="#services">Dashboard</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="account">
          <Button className="login" text="Login" />
          <Button className="sign-up" text="Sign Up" />
        </div>
    </header>
  )
}

export default NavBar
