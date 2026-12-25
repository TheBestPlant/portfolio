(function () {
	const headerScript = document.querySelector('script[src*="general/header.js"]');
	const scriptSrc = headerScript ? headerScript.getAttribute("src") : "general/header.js";
	const rootPrefix = scriptSrc.replace(/general\/header\.js.*$/, "");

	const headerHTML = `
		<header class="site-header">
			<nav class="nav-links">
				<a href="${rootPrefix || "/"}">
					<img src="${rootPrefix}assets/photos/favicon.png" alt="" class="nav-favicon" style="max-width: 200px; max-height: 200px; width: auto; height: auto;">
					<span class="my-name">Savannah Balistreri</span><br>
					Gameplay Programmer and Technical Producer
				</a>
			</nav>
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