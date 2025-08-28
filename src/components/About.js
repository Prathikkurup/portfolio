import React, { useState } from 'react';
import '../App.css';

function About() {
  const [activeTab, setActiveTab] = useState("Skills");

  const handleTab = (tab) => setActiveTab(tab);

  return (
    <div id="about">
      <div className="container">
        <div className="row">
          <div className="about-col1">
            <img src="../assets/bike.jpg" id="biker" alt="bike" />
          </div>
          <div className="about-col2">
            <h1>About Me</h1>
            <p>Lorem ipsum...</p>
            <div className="tabt">
              {["Skills", "Experience", "Education"].map(tab => (
                <p
                  key={tab}
                  className={`tab-links ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => handleTab(tab)}
                >
                  {tab}
                </p>
              ))}
            </div>

            <div className={`tab-contents ${activeTab === "Skills" ? 'ac' : ''}`} id="Skills">
              <ul>
                <li><span>Frontend dev</span><br />creating frontend of Website</li>
                <li><span>Musician</span><br />recreate music and entertain</li>
                <li><span>Traveller</span><br />just get up and leave for another journey</li>
              </ul>
            </div>

            <div className={`tab-contents ${activeTab === "Experience" ? 'ac' : ''}`} id="Experience">
              <ul>
                <li><span>Tech intern</span><br />Worked for 2 months at V2V Edtech LLP</li>
                ...
              </ul>
            </div>

            <div className={`tab-contents ${activeTab === "Education" ? 'ac' : ''}`} id="Education">
              <ul>
                <li><span>B Tech</span><br />Pursuing 2nd year CSE</li>
                ...
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
