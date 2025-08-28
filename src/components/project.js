import React from 'react';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import './project.css';
import { HiH1 } from 'react-icons/hi2';
export default function Project() {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 2500,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 768, // tablets and below
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };


  

  return (
    <div className="project-section" id='projects'>
      <h1 className='project-head'>Projects</h1>
      <Slider {...settings} className="project-carousel">
      {data.map((d) => (<>
        
        <div className="card" key={d.name}>
          <img src={d.img} id="hacker" alt="bike" />
          <div className="card__content">
            <p className="card__title">{d.name}</p>
            <p className="card__description">{d.about}</p>
            <a href={d.link}> <button className="card__button"><h3><i style={{margin:"5px"}} className="fa-brands fa-square-github"></i>Github</h3></button></a>
            {/* <button className="card__button secondary">Source Code</button> */}
          </div>
        </div>
      </>
      ))}
      </Slider>
    </div>
  );
}
const data = [
    {
      img: '../assets/Netflix.png',
      name: 'Netflix Homepage Clone',
      about: 'A responsive and pixel-perfect clone of the Netflix homepage built using React and styled-components, showcasing UI/UX replication skills and component reusability.'
      ,link:'https://github.com/Prathikkurup/netflixcopy-'
    },
    {
      img: '../assets/stego.png',
      name: 'Steganography Detector',
     link:'https://github.com/Prathikkurup/Steganography-detector',
    about: 'A machine learning-powered web app that detects hidden messages in images using steganalysis techniques. Built with Python, TensorFlow, and integrated into a React frontend.'
    },
    {
      img: '../assets/dashboard.png',
      name: 'Inventory Management Dashboard',
      link:'https://github.com/Prathikkurup/Inventory-dashboard',
      
    about: 'An interactive and real-time inventory dashboard built with React and Chart.js to visualize stock levels, sales data, and alerts for low inventory.'
    }
  ];
