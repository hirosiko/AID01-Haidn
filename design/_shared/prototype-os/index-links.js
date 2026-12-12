/* Nạp ở mục lục flow (design/features/<ID>/prototype/index.html): đổi link tới màn thành link mở màn đó trong prototype viewer.
   Trong file, link vẫn trỏ thẳng screens/<file>#state=…; không nạp script này thì link mở riêng màn. */
(function () {
  var m = location.pathname.match(/\/features\/(F\d{3}-[a-z0-9-]+)\/prototype\//);
  if (!m) return;
  var viewer = "../../../_shared/prototype-os/viewer.html";
  var links = document.querySelectorAll('a[href^="screens/"]');
  for (var i = 0; i < links.length; i++) {
    var parts = links[i].getAttribute("href").match(/^screens\/([a-z0-9-]+\.html)(?:[#?](.*))?$/);
    if (!parts) continue;
    links[i].setAttribute("href", viewer + "#feature=" + m[1] + "&screen=" + parts[1] + (parts[2] ? "&" + parts[2] : ""));
  }
})();
