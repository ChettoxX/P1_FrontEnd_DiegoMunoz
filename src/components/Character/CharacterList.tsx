import CharacterCard from "./CharacterCard";
import type { Character } from "../../types";

type CharacterListProps = {
  characters: Character[]; 
};

const CharacterList = ({ characters }: CharacterListProps) => {
  return (
    <div className="character-list">
      {characters.map((char) => (
        <CharacterCard key={char.name} character={char} />
      ))}
    </div>
  );
};

export default CharacterList;