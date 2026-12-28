const main = document.querySelector(":root > body > main");

function display(feedElement) {
	try {
		feedElement.querySelectorAll("[type='html']").forEach(text => {
			const div = document.createElement("div");
			const parsed = Document.parseHTMLUnsafe(text.textContent).body;
			while (parsed.hasChildNodes()) {
				div.appendChild(parsed.firstChild);
			}
			text.replaceChildren(div);
		});
		main.replaceChildren(feedElement);
	} catch (ex) {
		main.textContent = ex.message;
	}
}

function load(feedURL = "https://home.6t.lt/atom.xml") {
	const req = new XMLHttpRequest();
	req.onload = () => display(req.responseXML.documentElement);
	req.open("GET", feedURL);
	req.send();
}

load();
console.log(`Call 'load' to display another feed. Example:
load("https://home.6t.lt/677/test-internal-entity.atom")
The specified resource should be XML with a CORS policy allowing [${location.origin}].`);
