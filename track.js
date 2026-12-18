/* track.js - นับการกดโทรและไลน์ (Google Ads conversion "กดโทร") */
(function () {
  // ===== ตั้งค่า: เปลี่ยนตรงนี้ถ้าใช้บัญชี Google Ads อื่น =====
  var AW_ID = 'AW-18501026471';
  var AW_LABEL = '5NJqCOn0h50dEKeF_fVE';
  // ==========================================================

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + AW_ID;
  document.head.appendChild(s);

  gtag('js', new Date());
  gtag('config', AW_ID);

  function isContact(a) {
    var h = (a.getAttribute('href') || '').toLowerCase();
    if (h.indexOf('tel:') === 0) return 'call';
    if (h.indexOf('line.me') > -1 || h.indexOf('lin.ee') > -1) return 'line';
    return '';
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var kind = isContact(a);
    if (!kind) return;
    gtag('event', 'conversion', {
      send_to: AW_ID + '/' + AW_LABEL,
      event_category: 'contact',
      event_label: kind
    });
  }, true);
})();
