import React from 'react'
import ReactDOM from 'react-dom'
import './App.css'

function App() {
    return <>
           <button id='home'>Home page</button>
           <div id="head">
            <h1>Clean Web design and intuitive user experience<br/>
            that reflects the club's dynamic spirit<br/>
            and premium feel.</h1>
           </div>
           <div id="body">
              <div id="heading">
                <h1>Horizon Courts</h1>
                <button id='about-us'>About us</button>
                <h2>Services Coaches Events Cobtacts</h2>
                <button id='book'>Book now</button>
              </div>
              <div id="journey">
                <h1 id='unleash'>Unleash Your Inner Champion Today</h1>
                <h1 id='all'>All in one Place</h1>
                <p id='join'>Join the ultimate tennis experience - where passion meets performance</p> 
                <p id='and'>and every swing brings you closer to victory.</p>
                <button id="journeybtn">Start Your Own Journey</button>
              </div>
           </div>
           </>
}

export default App
