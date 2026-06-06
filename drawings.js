(function () {
  var stroke = '#0E0D0B';

  function svg(viewBox, width, height, body) {
    return '<svg viewBox="' + viewBox + '" width="' + (width || 80) + '" height="' + (height || 80) + '" aria-hidden="true">' + body + '</svg>';
  }

  function group(body) {
    return '<g fill="none" stroke="' + stroke + '" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">' + body + '</g>';
  }

  window.Drawings = {
    cabinet: function (width, height) {
      return svg('0 0 80 80', width, height, group(
        '<rect x="12" y="20" width="56" height="44"></rect>' +
        '<line x1="12" y1="20" x2="20" y2="14"></line><line x1="68" y1="20" x2="76" y2="14"></line><line x1="20" y1="14" x2="76" y2="14"></line>' +
        '<line x1="40" y1="20" x2="40" y2="64" stroke-dasharray="2 3" stroke-width="0.8"></line>' +
        '<line x1="35" y1="40" x2="35" y2="48" stroke-width="2"></line><line x1="45" y1="40" x2="45" y2="48" stroke-width="2"></line>' +
        '<line x1="14" y1="36" x2="38" y2="36" stroke-dasharray="1 2" stroke-width="0.6"></line><line x1="42" y1="50" x2="66" y2="50" stroke-dasharray="1 2" stroke-width="0.6"></line>' +
        '<line x1="18" y1="64" x2="18" y2="70"></line><line x1="62" y1="64" x2="62" y2="70"></line><line x1="10" y1="72" x2="70" y2="72" stroke-width="0.5"></line>'
      ));
    },
    toolbox: function (width, height) {
      return svg('0 0 80 80', width, height, group(
        '<path d="M 18 14 L 18 32 L 24 36 L 30 30 L 30 14 Q 24 18 24 22 Q 24 26 22 26 Q 18 26 18 22 Z"></path>' +
        '<line x1="24" y1="36" x2="50" y2="62" stroke-width="2"></line>' +
        '<circle cx="56" cy="64" r="10"></circle><path d="M 50 60 L 56 64 L 50 68"></path>'
      ));
    },
    recycle: function (width, height) {
      return svg('0 0 80 80', width, height, group(
        '<path d="M 20 26 L 24 64 L 56 64 L 60 26 Z"></path>' +
        '<line x1="18" y1="26" x2="62" y2="26" stroke-width="2"></line><line x1="32" y1="20" x2="48" y2="20" stroke-width="2"></line>' +
        '<line x1="32" y1="32" x2="33" y2="58" stroke-width="0.7"></line><line x1="40" y1="32" x2="40" y2="58" stroke-width="0.7"></line><line x1="48" y1="32" x2="47" y2="58" stroke-width="0.7"></line>' +
        '<line x1="14" y1="70" x2="66" y2="70" stroke-width="0.5"></line>'
      ));
    }
  };
})();
