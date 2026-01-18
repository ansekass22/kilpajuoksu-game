const board = document.querySelector("#board")
const playerDisplay = document.querySelector("#player")
const width = 8

const bp = '<div class="piece" id="black"></div>'
const wp = '<div class="piece" id="white"></div>'

const startPieces = [
	wp, bp, wp, bp, wp, bp, wp, bp, 
	bp, wp, bp, wp, bp, wp, bp, wp, 
	wp, bp, wp, bp, wp, bp, wp, bp, 
	bp, wp, bp, '', '', wp, bp, wp, 
	'', '', '', '', '', '', '', '', 
	'', '', '', '', '', '', '', '', 
	'', '', '', '', '', '', '', '', 
	'', '', '', '', '', '', '', ''
]

function createBoard() {
	startPieces.forEach((startPiece) => {
		const square = document.createElement('div')
		square.classList.add('square')
		board.append(square);
	})
}