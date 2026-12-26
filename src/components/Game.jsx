import Card from './Card';
import { useState } from 'react';
import "../styles/Game.css";

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export default function({characters, cardDimensions}){
  const [shuffledCharacters, setShuffledCharacters] = useState(() => shuffle(characters));

  function handleClick(character){
    setShuffledCharacters((prev) => [...prev.filter((x) => x.id !== character.id), character])
  }

  return (
    <div className="game-container">
      <div className="card-holder">
        {shuffledCharacters.map((character) => 
          <Card key={character.id} 
            character={character}   
            cardDimensions={cardDimensions}
            handleClick={() => handleClick(character)}>
          </Card>)
        }
      </div>
    </div>
  )
}