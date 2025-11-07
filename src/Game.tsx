import { useState } from 'react'

const DECK = [-3,-3,-2,-2,-2,-2,-1,-1,-1,0,0,0,2,2,2,2,3,3,4,5,5,5,5,5,6,6,6,6,6,6,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8];

export default function Game() {
    const [deckState, setDeckState] = useState(DECK);

    return (
    <>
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
    </>
  )
}