

export default function GameBoard({ onSelectSquare, board }) {
	//this is caled a "derived state" because we are deriving the game board from the turns that have been taken
	//we should try to do this as much as possible
	// let gameBoard = initialGameBoard;
	// for (const turn of turns) {
	// 	const { square, player } = turn;
	// 	const { row, col } = square;
	// 	gameBoard[row][col] = player;
	// }
	return (
		<ol id="game-board">
			{board.map((row, rowIndex) => (
				<li key={rowIndex}>
					<ol>
						{row.map((playerSymbol, colIndex) => (
							<li key={colIndex}>
								<button
									onClick={() =>
										onSelectSquare(rowIndex, colIndex)
									}
									disabled={playerSymbol !== null}
								>
									{playerSymbol}
								</button>
							</li>
						))}
					</ol>
				</li>
			))}
		</ol>
	);
}
