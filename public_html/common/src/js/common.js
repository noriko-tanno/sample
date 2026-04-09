const $ = require("jquery");

//smoothscroll
const header = $('.l-header').outerHeight();
$('a[href^="#"]').on('click', function() {
		const speed = 500,
				href = $(this).attr("href"),
				target = $(href == "#" || href == "" ? "html" : href),
				position = target.offset().top - header;
	$("html, body").animate({ scrollTop: position }, speed, "swing");
	return false;
});
$(window).on('load', function() {
	let urlHash = location.hash;
	if (urlHash) {
		let position = $(urlHash).offset().top - header;
		$('html, body').animate({ scrollTop: position }, 0);
	}
});

// SP header menu
$(function() {
	$('.l-header-menu').click(function() {
		$(this).toggleClass('_active_');
		$('body').toggleClass('_gnav-show_');
	});
});

