/*
* Greedy Navigation
*
* Links that do not fit in the masthead move into the menu behind the button.
*
* Based on http://codepen.io/lukejacksonn/pen/PwmwWV, without the recursion:
* every update starts from the full list, so the result depends only on the
* current width.
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav button');
var $vlinks = $('#site-nav .visible-links');
var $hlinks = $('#site-nav .hidden-links');

function toggleMenu(open) {
  $hlinks.toggleClass('hidden', !open);
  $btn.toggleClass('close', open).attr('aria-expanded', open ? 'true' : 'false');
}

function updateNav() {

  // Start with every link visible
  $vlinks.append($hlinks.children());
  $btn.addClass('hidden');

  // Move links into the menu, last one first, until the rest fit
  if ($vlinks.width() > $nav.width()) {
    $btn.removeClass('hidden');
    while ($vlinks.children().length && $vlinks.width() > $nav.width() - $btn.outerWidth() - 8) {
      $vlinks.children().last().prependTo($hlinks);
    }
  }

  if (!$hlinks.children().length) {
    toggleMenu(false);
  }

}

$btn.on('click', function() {
  toggleMenu($hlinks.hasClass('hidden'));
});

// Close the menu with Escape or a click elsewhere
$(document).on('click keydown', function(event) {
  if (event.type === 'keydown' ? event.key === 'Escape' : !$(event.target).closest('#site-nav').length) {
    toggleMenu(false);
  }
});

$(window).resize(updateNav);

updateNav();

// The web font changes the width of the links once it has loaded
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(updateNav);
}
