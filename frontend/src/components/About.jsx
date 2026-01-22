import React from 'react'
import { Link } from 'react-scroll'
import { HiOutlineArrowNarrowRight } from 'react-icons/hi'

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container"> 
        <div className="banner">
          <div className="top">
            <h1 className="heading">ABOUT US</h1>
            <p>The only thing we are serious about is food!</p>
          </div>
          <p className="mid">
            Every great meal starts behind the scenes. We're here to ensure your kitchen runs smoothly, your staff stays organized, and your guests leave with smiles. Welcome to effortless restaurant management – where passion meets precision
          </p>
          <Link to="menu" smooth={true} duration={500}>Explore Menu
            <span><HiOutlineArrowNarrowRight /></span>
          </Link>
        </div>
        <div className="banner">
          <img src="/about.png" alt="about" />
        </div>
      </div>
    </section>
  )
}

export default About
