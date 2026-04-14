document.addEventListener('DOMContentLoaded', function() {
	const header = document.querySelector('.l-header').offsetHeight;

	// smoothscroll
	document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
		anchor.addEventListener('click', function(e) {
			e.preventDefault();
			const href = this.getAttribute('href');
			const target = document.querySelector(href === '#' || href === '' ? 'html' : href);
			const position = target.getBoundingClientRect().top + window.scrollY - header;
			window.scrollTo({ top: position, behavior: 'smooth' });
		});
	});

	// SP header menu
	document.querySelector('.l-header-menu').addEventListener('click', function() {
		this.classList.toggle('_active_');
		document.body.classList.toggle('_gnav-show_');
	});
});

// アンカーリンク スクロール位置補正
window.addEventListener('load', function() {
	const urlHash = location.hash;
	if (urlHash) {
		const header = document.querySelector('.l-header').offsetHeight;
		const position = document.querySelector(urlHash).getBoundingClientRect().top + window.scrollY - header;
		document.documentElement.scrollTop = position;
	}
});

