import { useState, useEffect } from 'react'
import Game from './components/Game.jsx';
import './App.css'

const cardDimensions = [240, 240]

const titles = ["Tony_Soprano", "Silvio_Dante", "Christopher_Moltisanti", "Paulie_Gualtieri", "Jennifer_Melfi", "Ralph_Cifaretto", "Johnny_Sacrimoni", "Adriana_La_Cerva", "Richie_Aprile", "Tony_Blundetto", "Salvatore_Bonpensiero", "Meadow_Soprano"]

async function createCharacters(){
  let characters = [];

  for (const title of titles){
    const response = await fetch(`/sopranos/api.php?action=query&titles=${title}&prop=pageimages&piprop=original&format=json`);

    const data = await response.json();

    const page = Object.values(data.query.pages)[0];

    characters.push({
      name: page.title, 
      url: `/wikia${page.original.source.split("https://static.wikia.nocookie.net")[1].split('latest')[0]}latest/smart/width/${cardDimensions[0]}/height/${cardDimensions[1]}`,
      id: crypto.randomUUID()
    });
  }

  return characters;
}


function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    createCharacters().then(setCharacters)
  }, [])

  return (
    <>
      <header> how well are you to remember italians? </header>
      {
        (characters.length !== 12)
        ? <div>Loading...</div>
        : <Game characters={characters} cardDimensions={cardDimensions}/>
      }
    </>
  )
}

export default App
