import React from 'react';
import ProfileCard from './ProfileCard';
import './App.css'
function App() {
  return (
    <div className="app-container">
      <ProfileCard
        name="David Omenka"
        image="https://via.placeholder.com/640x480.png/a59090/000000?Text=640x480"
        description="A paaionate inventory asscociate."
        />
        <ProfileCard 
        name="Almut G Winterstein"
        image="https://via.placeholder.com/640x480.png/a59090/000000?Text=640x480"
        description="A leading voice in pharmacoepidemiology research."
        />
        <ProfileCard
        name="Richard Seigal"
        image="https://via.placeholder.com/640x480.png/a59090/000000?Text=640x480"
        description="A world-class clinical trials proffessor."
        />

    </div>
  );
}

export default App;