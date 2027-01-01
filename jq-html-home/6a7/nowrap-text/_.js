// cssDL: (...rules: CSSStyleRule[]) => HTMLDListElement
function cssDL(...rules) {
	const dl = document.createElement("dl");
	rules.forEach(rule => {
		newDefinition(dl, rule.selectorText).append(propertiesDL(rule));
	});
	return dl;
}

// propertiesDL: (rule: CSSStyleRule) => HTMLDListElement
function propertiesDL(rule) {
	const dl = document.createElement("dl");
	const body = rule.cssText.split(/\s*[{}]\s*/)[1];
	const matchPairs = /([a-z-]+):\s*([^;]*);\s*/g;
	let pair;
	while (pair = matchPairs.exec(body)) {
		newDefinition(dl, pair[1]).textContent = pair[2];
	}
	return dl;
}

// newDefinition: (dl: HTMLDListElement, term: string) => HTMLElement
function newDefinition(dl, term) {
	dl.appendChild(document.createElement("dt")).textContent = term;
	return dl.appendChild(document.createElement("dd"));
}

const rules = document.querySelector("style").sheet.cssRules;
document.getElementById("after_general_css").before(cssDL(rules[0], rules[1], rules[2]));
document.getElementById("after_pre_a_css").before(cssDL(rules[3]));
document.getElementById("after_pre_b_css").before(cssDL(rules[4]));
document.getElementById("after_pre_c_css").before(cssDL(rules[5], rules[6]));
