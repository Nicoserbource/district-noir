import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>District noir</h1>
      <div className="player">
        <div className="hand">Main du joueur 1</div>
        <div className="picked-cards">Cartes prises par le joueur 1</div>
      </div>
      <div className="table">
        <div className="draw-pile">Pioche</div>
        <div className="drawn-cards">Cartes tirées</div>
      </div>
      <div className="player">
        <div className="picked-cards">Cartes prises par le joueur 2</div>
        <div className="hand">Main du joueur 2</div>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
