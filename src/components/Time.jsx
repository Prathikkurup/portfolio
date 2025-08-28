import React from 'react'
import './time.css'

function Time() {
  return (
    <div className='main' id='experiences'>
        <h1 className='heading'> My Experiences</h1>
        <div className="container1 clearfix">
          
        <ul>{data.map((d) => (
         
            <li>
              <h3 className="title">{d.title}</h3>
              <p>{d.about}</p>
              {/* <span className='circle'></span> */}
              <span className="date">{d.date}</span>
            </li>
         
          ))}
 </ul>
        </div>

    </div>
  )
}

export default Time

const data = [
  {
    title: 'Red Team Analyst Intern - DeepCytes Cyberlabs(UK)',
    date: "Jun'24-Dec'24",
    about: 'Utilized various tools and creating scripts to stimulate and analyze DDOS attacks,Documented CVE reports, Contribution to vulnerability identification and threat analysis.'
  },
  {
    title: 'Technical Coordinator - TPC PCE',
    date: "Sep'23-Apr'24",
    about: 'Utilised web development skills mainly on React.js to design and manage the Offical website for the training and placement committee,and also collaborated with cross funtional teams to ensure seamless coordination and effective communication within the committee.'
  },
  {
    title: 'Tech Intern - V2V Ed Tech LLP',
    date: "Jun'23-Aug'23",
    about: 'Provided technial support and troubleshooting assistance to students and staff, enhancing overall user experience.'
  }
];