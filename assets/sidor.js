/* Cloudflare Web Analytics för startsidan och Om oss. Räknar besöken bara på den skarpa sajten
   (iter8.se); lokalt laddas ingenting. */
(function () {
  'use strict';
  var CF_TOKEN = '2cfc02183b7247e9aea6776e527540c5';
  if (!CF_TOKEN || !/^(www\.)?iter8\.se$/.test(window.location.hostname)) return;
  var cf = document.createElement('script');
  cf.type = 'module'; cf.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  cf.setAttribute('data-cf-beacon', JSON.stringify({ token: CF_TOKEN }));
  document.head.appendChild(cf);
})();
