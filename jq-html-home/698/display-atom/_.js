const main = document.querySelector(":root > body > main");
const base = document.head.appendChild(document.createElement("base"));

function display(feedElement) {
	feedElement.querySelectorAll("[type=html]").forEach(text => {
		const parsed = new DOMParser().parseFromString(text.textContent, "text/html").body;
		while (text.hasChildNodes()) {
			text.firstChild.remove();
		}
		while (parsed.hasChildNodes()) {
			text.appendChild(parsed.firstChild);
		}
	});
	feedElement.querySelectorAll("[*|href^=\\#]").forEach(link => {
		for (const attr of link.attributes) {
			if (attr.localName === "href" && attr.value[0] === "#") {
				attr.value = location.href.split("#")[0] + attr.value;
			}
		}
	});
	while (main.hasChildNodes()) {
		main.firstChild.remove();
	}
	main.appendChild(feedElement);
	if (location.hash.length > 1) {
		const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
		!target || target.scrollIntoView();
	}
}

function load(feedURL = "https://home.6t.lt/atom.xml") {
	const req = new XMLHttpRequest();
	req.onload = () => display(req.responseXML.documentElement);
	req.open("GET", feedURL);
	req.send();
	base.href = feedURL;
}

load(location.search ? decodeURIComponent(location.search.slice(1)) : undefined);

console.log(`Call 'load' to display another feed. Example:
load("https://home.6t.lt/677/test-internal-entity.atom")
The specified resource should be XML with a CORS policy allowing ${JSON.stringify(origin)}.`);
