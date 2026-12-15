/* Line icons, 24 by 24, stroke 2, round caps. Drawn for this repo in the Lucide style and named after the Lucide icon each one stands in for,
   so an app that already ships Lucide (the dashboard) can swap in the real set by name. window.LFIcons.svg(name) returns markup. */
(function (root) {
  'use strict';
  var P = {
    'arrow-down-up': 'M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4',
    'activity': 'M3 12h4l3-8 4 16 3-8h4',
    'smartphone': 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
    'circle-dollar-sign': 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM15 9.5c-.4-1-1.5-1.5-3-1.5c-1.7 0-3 .8-3 2s1 1.800 3 2s3 .8 3 2s-1.300 2-3 2c-1.500 0-2.600-.5-3-1.500M12 6v2M12 16v2',
    'map-pin': 'M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 7.500a2.300 2.300 0 1 0 0 4.600a2.300 2.300 0 0 0 0-4.600z',
    'building-2': 'M6 21V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v16M15 10h3a1 1 0 0 1 1 1v10M3 21h18M9 8h3M9 12h3M9 16h3',
    'handshake': 'M3 8l4-2 4 2 2-1 4-1 4 2v7l-3 1M3 8v7l3 1 4 3 3-1 3 1 2-2M11 8l-3 3 2 2 3-2 5 4',
    'radio-tower': 'M12 10v11M9 21h6M12 8a1 1 0 1 0 0 2a1 1 0 0 0 0-2zM8.500 12.500a5 5 0 0 1 0-7M15.500 5.500a5 5 0 0 1 0 7M5.800 15a9 9 0 0 1 0-12M18.200 3a9 9 0 0 1 0 12',
    'trending-up': 'M3 17l6-6 4 4 8-8M15 7h6v6',
    'trending-down': 'M3 7l6 6 4-4 8 8M15 17h6v-6',
    'lightbulb': 'M9 18h6M10 21h4M8.500 14.500A6 6 0 1 1 15.500 14.500c-.700.600-1 1.300-1 2h-5c0-.700-.300-1.400-1-2z',
    'chevron-left': 'M15 5l-7 7 7 7', 'chevron-right': 'M9 5l7 7-7 7', 'chevron-down': 'M5 9l7 7 7-7',
    'arrow-right': 'M4 12h16M14 6l6 6-6 6', 'arrow-up': 'M12 20V4M6 10l6-6 6 6', 'arrow-down': 'M12 4v16M6 14l6 6 6-6',
    'download': 'M12 4v11M7 11l5 5 5-5M4 20h16', 'check': 'M4 12l5 5L20 6', 'copy': 'M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
    'play': 'M7 4l13 8-13 8z', 'device-analytics': 'M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM7 20h10M9 16v4M15 16v4M8 12l3-3 2 2 3-3',
    'router': 'M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zM6 18h.01M10 18h.01M15 10v4M17.840 7.170a4 4 0 0 0-5.660 0M20.660 4.340a8 8 0 0 0-11.310 0',
    'briefcase': 'M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16',
    'wifi': 'M12 20h.01M2 8.820a15 15 0 0 1 20 0M5 12.860a10 10 0 0 1 14 0M8.500 16.430a5 5 0 0 1 7 0',
    'users': 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750',
    'sun': 'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600L19 19M5 19l1.400-1.400M17.600 6.400L19 5', 'moon': 'M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500z'
  };
  function svg(name, cls) {
    var d = P[name] || P['activity'];
    return '<svg class="' + (cls || 'bk-ic') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }
  function hydrate(scope) { (scope || document).querySelectorAll('[data-bk-icon]').forEach(function (el) { if (!el.firstChild) el.innerHTML = svg(el.getAttribute('data-bk-icon')); }); }
  var api = { paths: P, svg: svg, hydrate: hydrate };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.LFIcons = api;
})(typeof self !== 'undefined' ? self : this);
