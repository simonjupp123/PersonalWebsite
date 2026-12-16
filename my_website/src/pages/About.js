// src/pages/About.js
import React from 'react';

function About() {
  return (
    <section id="about">
      <p class="section__text__p1">Get To Know More</p>
      <h1 class="title">About Me</h1>
      
        <div class="aboutme-details-container">
          <div class="about-containers">
            <div class="details-container">
              <h3>Experience</h3>
              <p>Software Engineer at VetsEZ<br />2 internships at Enrich Biosystems<br />APIs &amp; Backend Development<br />Machine Learning &amp; Computer Vision</p>
            </div>
            <div class="details-container">
              <h3>Education</h3>
              <p>Yale University, May 2025<br />B.S. in Computer Science with Distinction</p>
            </div>
          </div>
        </div>
      
      <div >
        <div>
          <div class="text-container2">
            <p>
            I’m a Software Engineer at VetsEZ, where I build APIs that support VA healthcare integration. I designed and developed a stateless REST API platform in InterSystems ObjectScript that modernized access to over 4,000 legacy VistA Remote Procedure Calls, along with Spring Boot REST and OData services that expose relational healthcare data through secure, standardized APIs. I’ve also mentored a team of 15 intern developers while driving architecture decisions and code reviews.
            </p>
            <p>
            I graduated from Yale University in 2025 with a degree in Computer Science with Distinction. Before VetsEZ, I interned at Enrich Biosystems, where I developed deep learning models for cell image segmentation and a machine learning pipeline for integrating new training data. I also enjoy building graphics and game engine projects, from real-time terrain rendering to a custom rhythm game engine.
            </p>
            <p>
            Outside of coding, I competed in the 400m for the Yale Track and Field team and served on the Yale Student Athlete Advisory Committee. More recently, I’ve started getting into triathlon. In my free time, I love hiking, trail running, gaming, and immersing myself in the world of electronic music.
            </p>
          </div>
        </div>
      </div>
        

    </section>
  );
}

export default About;
