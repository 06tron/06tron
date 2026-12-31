const main = document.querySelector(":root > body > main");

function display(feedElement) {
	try {
		feedElement.querySelectorAll("[type='html']").forEach(text => {
			const parsed = Document.parseHTMLUnsafe(text.textContent).body;
			while (text.hasChildNodes()) {
				text.firstChild.remove();
			}
			while (parsed.hasChildNodes()) {
				text.appendChild(parsed.firstChild);
			}
		});
		while (main.hasChildNodes()) {
			main.firstChild.remove();
		}
		main.appendChild(feedElement);
		if (location.hash) {
			document.querySelector(decodeURIComponent(location.hash))?.scrollIntoView();
		}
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

load(location.search ? decodeURIComponent(location.search.slice(1)) : undefined);

console.log(`Call 'load' to display another feed. Example:
load("https://home.6t.lt/677/test-internal-entity.atom")
The specified resource should be XML with a CORS policy allowing [${origin}].`);
