// <![CDATA[

function modulo(n, k) {
	return (n % k + k) % k;
}

function intSequence(pairId) {
	const out = [];
	for (let diag = 0; diag < 6; ++diag) {
		for (let c = 0; c <= diag; ++c) {
			out.push(pairId(diag - c, c));
		}
	}
	return out.join(",<wbr/>");
}

let d = 5000; // duration
let w = 900; // wavelength
let pairings = {
	"A061579": (n, k) => (n + k)**2 + 3 * n + k >> 1,
	"A220508": (n, k) => n < k ? (k + 2) * k - n : n**2 + k,
	"A075300": function (n, k) {
		// (n, k) => (2 * k + 1 << n) - 1
		const factor = 2 * k + 1;
		if (n === 0) {
			return factor - 1;
		}
		if (n >= 31) {
			return -1;
		}
		return factor >= 1 << 31 - n ? -1 : (factor << n) - 1;
	},
	"Custom": () => 0
};

function grayLevel(id, timestamp) {
	const t = modulo(timestamp - (id * d / w), d) / d;
	return (256 << 3) * t - 256;
}

const canvas = document.querySelector("canvas");
let rows = canvas.height;
let cols = canvas.width;

function pixelIds(pairId) {
	const idTable = [];
	for (let r = 0; r < rows; ++r) {
		const idRow = [];
		for (let c = 0; c < cols; ++c) {
			idRow.push(pairId(r, c));
		}
		idTable.push(idRow);
	}
	return idTable;
}

const ctx = canvas.getContext("2d");
const p = document.querySelector("p");
let pixelData = new Uint8ClampedArray(rows * cols * 4);
let idTable;

function drawTable(timestamp) {
	for (let r = 0; r < rows; ++r) {
		for (let c = 0; c < cols; ++c) {
			const i = (r * cols + c) * 4;
			if (idTable[r][c] < 0) {
				pixelData[i + 3] = 0;
				continue;
			}
			pixelData[i] = pixelData[i + 1] = pixelData[i + 2] = grayLevel(idTable[r][c], timestamp);
			pixelData[i + 3] = 255;
		}
	}
	ctx.putImageData(new ImageData(pixelData, cols), 0, 0);
	requestAnimationFrame(drawTable);
}

const tables = new Map();
const figcaption = document.querySelector("figcaption");

function displayPairing(name) {
	rows = canvas.height;
	cols = canvas.width;
	const key = [rows, cols, pairings[name]].join();
	if (!tables.has(key)) {
		tables.set(key, pixelIds(pairings[name]));
		pixelData = new Uint8ClampedArray(rows * cols * 4);
	}
	idTable = tables.get(key);
	figcaption.innerHTML = name + ": " + intSequence(pairings[name]);
}

const pairingNames = Object.keys(pairings);
displayPairing(pairingNames[0]);
requestAnimationFrame(drawTable);
const nav = document.querySelector("nav");
pairingNames.forEach(s => nav.insertAdjacentHTML("beforeend", `<label><input
name='choose_pairing'
value='${s}'
type='radio'/>${s}</label>`));
document.querySelector(`input[value="${pairingNames[0]}"]`).checked = true;
nav.addEventListener("change", event => displayPairing(event.target.value));

// ]]>
