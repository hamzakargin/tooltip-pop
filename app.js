$(function () {
  var box = $('#tipbox');
  var gap = 8;

  function show(target) {
    var rect = target.getBoundingClientRect();
    box.text($(target).data('tip')).show();
    $(target).attr('aria-describedby', 'tipbox');

    var left = rect.left + rect.width / 2 - box.outerWidth() / 2;
    var maxLeft = document.documentElement.clientWidth - box.outerWidth() - gap;
    var above = rect.top - box.outerHeight() - gap;

    box.css({
      left: Math.max(gap, Math.min(left, maxLeft)),
      top: above > gap ? above : rect.bottom + gap,
    });
  }

  function hide() {
    box.hide();
    $('.tip').removeAttr('aria-describedby');
  }

  $('.tip')
    .on('mouseenter focus click', function () {
      show(this);
    })
    .on('mouseleave blur', hide);

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') hide();
  });
  $(window).on('scroll resize', hide);
});
