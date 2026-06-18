document.addEventListener("DOMContentLoaded", function () {
	const toggle = document.querySelector(".sp-menu-toggle");
	const nav = document.querySelector(".mainNav ul");
	if (!toggle || !nav) return;

	toggle.addEventListener("click", function (e) {
		e.stopPropagation();
		nav.classList.toggle("sp-nav-open");
		toggle.classList.toggle("sp-toggle-hidden");
		document.body.classList.toggle("sp-menu-open");
	});

	document.addEventListener("click", function (e) {
		if (!nav.classList.contains("sp-nav-open")) return;
		if (nav.contains(e.target) || toggle.contains(e.target)) return;
		nav.classList.remove("sp-nav-open");
		toggle.classList.remove("sp-toggle-hidden");
		document.body.classList.remove("sp-menu-open");
	});
});

function placePankuzu() {
	const pankuzu = document.querySelector(".pankuzu");
	const main = document.querySelector("main");
	const header = document.querySelector("header");
	if (!pankuzu || !main || !header) return;

	if (window.matchMedia("(max-width:750px)").matches) {
		main.insertBefore(pankuzu, main.firstChild);
	} else {
		header.appendChild(pankuzu);
	}
}
window.addEventListener("DOMContentLoaded", placePankuzu);
window.addEventListener("resize", placePankuzu);
