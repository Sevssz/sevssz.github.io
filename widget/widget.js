/* Widget wydarzeń Gdzieś Tu. Wstawia ramkę w miejscu, w którym stoi ten skrypt, i dopasowuje jej wysokość. */
(function () {
  var NAMES = ['widok', 'motyw', 'ile', 'miejscowosc', 'nazwa', 'kolor', 'bez-napisu'];
  var scripts = document.querySelectorAll('script[data-gdziestu]:not([data-gotowe])');
  Array.prototype.forEach.call(scripts, function (script) {
    script.setAttribute('data-gotowe', '1');
    var query = 'o=' + encodeURIComponent(script.getAttribute('data-gdziestu')) + '&auto=1';
    NAMES.forEach(function (name) {
      var value = script.getAttribute('data-' + name);
      if (value) query += '&' + name + '=' + encodeURIComponent(value);
    });
    var frame = document.createElement('iframe');
    frame.src = script.src.replace(/widget\.js.*$/, '') + '?' + query;
    frame.title = 'Wydarzenia z Gdzieś Tu';
    frame.loading = 'lazy';
    frame.style.cssText = 'display:block;width:100%;height:480px;border:0;border-radius:12px;margin:0';
    window.addEventListener('message', function (event) {
      var height = event.source === frame.contentWindow && event.data && event.data.gdziestu;
      if (typeof height === 'number' && height > 0) frame.style.height = Math.min(Math.ceil(height), 20000) + 'px';
    });
    script.parentNode.insertBefore(frame, script.nextSibling);
  });
})();
