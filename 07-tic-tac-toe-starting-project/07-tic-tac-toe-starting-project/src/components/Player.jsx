import { useState } from "react";

export default function Player({ initialName, symbol, isActive, onNameChange }) {
	const [isEditing, setIsEditing] = useState(false);
	const [playerName, setPlayerName] = useState(initialName);

	function handleEditClick() {
		setIsEditing((editing) => !editing);
		if(isEditing){
			onNameChange(symbol, playerName);
		}
	
		}
	

	function handleChange(e) {

		//.target refers to the element that triggered the event
		setPlayerName(e.target.value);
	}

	const buttonText = isEditing ? "Save" : "Edit";
	const editablePlayerName = isEditing ? (
		<input type="text" value={playerName} onChange={handleChange}></input>
	) : (
		<span className="player-name">{playerName}</span>
	);

	return (
		<li className={isActive ? 'active' : undefined}>
			<span className="player">
				{editablePlayerName}
				<span className="player-symbol">{symbol}</span>
			</span>
			<button onClick={handleEditClick}>{buttonText}</button>
		</li>
	);
}
//onChange={(e) => setName(e.target.value)
