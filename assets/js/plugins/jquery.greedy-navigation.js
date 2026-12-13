/*
* Masthead sizing
*
* The masthead is position: fixed, so push the page body (and sidebar) down by
* its height. Recomputed on resize/orientation change as the nav can wrap.
*/

var $mastheadNav = $('#site-nav');

function updateNav() {
  var mastheadHeight = $('.masthead').height();
  $('body').css('padding-top', mastheadHeight + 'px');
  if ($(".author__urls-wrapper button").is(":visible")) {
    $(".sidebar").css("padding-top", "");
  } else {
    $(".sidebar").css("padding-top", mastheadHeight + "px");
  }
}

$(window).on('resize', function () {
  updateNav();
});
screen.orientation.addEventListener("change", function () {
  updateNav();
});

updateNav();
