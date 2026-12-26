import '../styles/Card.css'

export default function({ character, cardDimensions, handleClick }) {
  return (
    <div className="card" onClick={handleClick}>
      <img src={character.url} style={{width: cardDimensions[0], height: cardDimensions[1]}}></img>
      <span>{character.name}</span>
    </div>
  )
}