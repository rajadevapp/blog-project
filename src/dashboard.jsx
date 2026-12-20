import React, {useState } from 'react'
const heroImage = "/heroImage.png";
function Dashboard() {
  
  return (
    <section id="hero" style={{ backgroundImage: `url(${heroImage})` }}>
            <div className="hero container">
                <div>
                    <h1>
                        Hello, <span></span>
                    </h1>

                    <h1>
                        I'm Raja <span></span>
                    </h1>
                </div>
            </div>
        </section>
  )
}

export default Dashboard
