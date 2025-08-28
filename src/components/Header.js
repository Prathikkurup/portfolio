import React from 'react';
import '../App.css';

function Header() {
  return (
    <div id="header">

      <div className="container">
        <div className="row">
          <div className="about-col1">
          <div className="headertext">
        
        <h1 >Well Hello!<br/>I'm <span>Prathik Kurup</span><br /></h1>
        <br/>
        <p>Turning Digital Dreams into Secure Realities</p>
      </div>
      <a style={{color:"white",   textDecoration:"none"}} href="#contact">
      <button style={{ marginTop:"40px"}} className="button-head">Contact Me !</button></a>

           
          </div>
          <div className="about-col2">
          <img  style={{height:"auto",width:"100%",borderRadius:'1rem'}}src="../assets/hacker1.png" id="hacker" alt="bike" />
          </div>
        </div>

      </div>
    </div>
  );
}

export default Header;
