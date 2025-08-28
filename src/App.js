import React from 'react';
import './App.css';
import Header from './components/Header';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Project from './components/project';
import Time from './components/Time';

import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  return (
    <>
     <div className="app-background" />
     <div className="content">
      <Navbar/>
      <Header />
      <Project />
      <Time/>
      <Contact />
    </div>
    </>
  );
}

export default App;
