(function () {
	const headerScript = document.querySelector('script[src*="general/header.js"]');
	const scriptSrc = headerScript ? headerScript.getAttribute("src") : "general/header.js";
	const rootPrefix = scriptSrc.replace(/general\/header\.js.*$/, "");

	const headerHTML = `
		<header class="site-header">
			<a href="${rootPrefix || "/"}" class="brand-link">
				<img src="${rootPrefix}assets/photos/favicon.png" alt="" class="nav-favicon">
				<span class="brand-text">
					<span class="my-name">Savannah Balistreri</span>
					<span class="my-title">Gameplay Programmer and Technical Producer</span>
				</span>
			</a>
			<nav class="nav-links">
				<a href="${rootPrefix}projects">Projects</a>
				<a href="${rootPrefix}about">About Me</a>
			</nav>
		</header>
	`;

	function renderHeader() {
		const placeholder = document.getElementById("header-placeholder");
		if (placeholder) {
			placeholder.innerHTML = headerHTML;
		}
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", renderHeader);
	} else {
		renderHeader();
	}
})();