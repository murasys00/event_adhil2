import React from 'react'
import '../App.css'


 const Header = () => {
  return (
    <section id='Home' className='Header'>
        <h1>Tech Summit 2025</h1>
        <nav>
            <a href='#Home'>Home</a>
            <a href='#About'>About</a>
            <a href='#Schedule'>Schedule</a>
            <a href='#Contact'>Contact</a>
        </nav>
    </section>
  );
}

export default Header;
