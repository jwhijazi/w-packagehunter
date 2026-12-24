/* ==========================================================================
   PackageHunter — landing page interactions
   Vanilla JS, no dependencies. Everything degrades gracefully without it.
   ========================================================================== */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* --------------------------------------------------------------- Icons
     Font Awesome Free 7.3.1 for the package managers (CC BY 4.0), hand-drawn
     glyphs for the rest. Each entry: the SVG's viewBox plus its inner markup. */
  var ICONS = {
    npm:      { vb: '0 0 576 512', body: '<path fill="currentColor" d="M288 288l-32 0 0-64 32 0 0 64zM576 160l0 192-288 0 0 32-128 0 0-32-160 0 0-192 576 0zM160 192l-128 0 0 128 64 0 0-96 32 0 0 96 32 0 0-128zm160 0l-128 0 0 160 64 0 0-32 64 0 0-128zm224 0l-192 0 0 128 64 0 0-96 32 0 0 96 32 0 0-96 32 0 0 96 32 0 0-128z"/>' },
    bun:      { vb: '0 0 448 512', body: '<path fill="currentColor" d="M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z"/>' },
    brew:     { vb: '0 0 576 512', body: '<path fill="currentColor" d="M152-16c-13.3 0-24 10.7-24 24 0 38.9 23.4 59.4 39.1 73.1l1.1 1c16.3 14.3 23.8 21.8 23.8 37.9 0 13.3 10.7 24 24 24s24-10.7 24-24c0-38.9-23.4-59.4-39.1-73.1l-1.1-1C183.5 31.7 176 24.1 176 8 176-5.3 165.3-16 152-16zM96 192c-17.7 0-32 14.3-32 32l0 192c0 53 43 96 96 96l192 0c41.8 0 77.4-26.7 90.5-64l5.5 0c70.7 0 128-57.3 128-128S518.7 192 448 192L96 192zM448 384l0-128c35.3 0 64 28.7 64 64s-28.7 64-64 64zM288 8c0-13.3-10.7-24-24-24S240-5.3 240 8c0 38.9 23.4 59.4 39.1 73.1l1.1 1c16.3 14.3 23.8 21.8 23.8 37.9 0 13.3 10.7 24 24 24s24-10.7 24-24c0-38.9-23.4-59.4-39.1-73.1l-1.1-1C295.5 31.7 288 24.1 288 8z"/>' },
    rust:     { vb: '0 0 512 512', body: '<path fill="currentColor" d="M508.5 249.8l-21.8-13.5c-.2-2-.3-3.9-.5-5.9l18.7-17.5c.9-.9 1.6-1.9 2-3.1s.5-2.5 .2-3.7-.8-2.4-1.6-3.3-1.8-1.7-3-2.1l-24-9c-.5-1.9-1.1-3.8-1.7-5.6l15-20.8c.7-1 1.2-2.2 1.3-3.4s0-2.5-.5-3.7-1.2-2.2-2.2-2.9-2.1-1.3-3.4-1.5l-25.4-4.2c-.9-1.7-1.8-3.4-2.7-5.2l10.7-23.4c.5-1.1 .7-2.4 .6-3.6s-.5-2.4-1.2-3.5-1.6-1.9-2.8-2.5-2.4-.8-3.6-.8l-25.8 .9c-1.2-1.5-2.4-2.9-3.6-4.4L439 81.8c.3-1.2 .3-2.5-.1-3.7s-1-2.3-1.9-3.2-2-1.5-3.2-1.9-2.5-.4-3.7-.1L405 78.9c-1.4-1.2-2.9-2.4-4.4-3.6l.9-25.8c.1-1.3-.2-2.5-.8-3.6s-1.4-2.1-2.5-2.8-2.2-1.1-3.5-1.2-2.5 .1-3.7 .6L367.7 53.2c-1.7-.9-3.4-1.8-5.1-2.7l-4.2-25.4c-.2-1.2-.7-2.4-1.5-3.4s-1.8-1.7-2.9-2.2-2.4-.7-3.7-.5-2.4 .6-3.4 1.3L326 35.3c-1.9-.6-3.8-1.1-5.6-1.7l-9-24c-.4-1.2-1.2-2.2-2.1-3s-2.1-1.4-3.3-1.6-2.5-.2-3.7 .2-2.3 1.1-3.1 2L281.6 25.9c-2-.2-3.9-.4-5.9-.5L262.3 3.5c-.7-1.1-1.6-1.9-2.7-2.6s-2.3-.9-3.6-.9-2.5 .3-3.6 .9-2 1.5-2.7 2.6L236.2 25.3c-2 .2-3.9 .3-5.9 .6L212.9 7.1c-.9-.9-1.9-1.6-3.1-2s-2.5-.5-3.7-.2-2.4 .8-3.3 1.6-1.7 1.8-2.1 3l-9 24c-1.9 .6-3.8 1.1-5.7 1.7l-20.8-15c-1-.7-2.2-1.2-3.4-1.3s-2.5 0-3.7 .5-2.2 1.2-2.9 2.2-1.3 2.1-1.5 3.4l-4.2 25.4c-1.7 .9-3.4 1.8-5.2 2.7L120.9 42.6c-1.1-.5-2.4-.7-3.7-.6s-2.5 .5-3.5 1.2-1.9 1.7-2.5 2.8-.8 2.4-.8 3.6l.9 25.8c-1.5 1.2-3 2.4-4.4 3.6L81.8 73c-1.2-.3-2.5-.3-3.7 .1s-2.3 1-3.2 1.9-1.5 2-1.9 3.2-.4 2.5-.1 3.7L78.9 107c-1.2 1.4-2.4 2.9-3.6 4.4l-25.8-.9c-1.3 0-2.5 .2-3.6 .8s-2.1 1.4-2.8 2.4-1.1 2.2-1.2 3.5 .1 2.5 .6 3.6l10.7 23.4c-.9 1.7-1.8 3.4-2.7 5.2l-25.4 4.1c-1.2 .2-2.4 .7-3.4 1.5s-1.7 1.8-2.2 2.9-.7 2.4-.5 3.7 .6 2.4 1.3 3.4l15 20.8c-.6 1.9-1.1 3.8-1.7 5.7l-24 9c-1.2 .4-2.2 1.2-3 2.1s-1.4 2.1-1.6 3.3-.2 2.5 .2 3.7 1.1 2.3 2 3.1l18.7 17.5c-.2 2-.4 3.9-.6 5.9L3.5 249.8c-1.1 .7-1.9 1.6-2.6 2.7s-.9 2.3-.9 3.6 .3 2.5 .9 3.6 1.5 2 2.6 2.7l21.8 13.5c.2 2 .3 3.9 .6 5.9L7.1 299.1c-.9 .9-1.6 1.9-2 3.1s-.5 2.5-.2 3.7 .8 2.4 1.6 3.3 1.8 1.7 3 2.1l24 9c.6 1.9 1.1 3.8 1.7 5.6l-15 20.8c-.7 1-1.2 2.2-1.3 3.4s0 2.5 .5 3.7 1.2 2.2 2.2 2.9 2.1 1.3 3.4 1.5l25.4 4.2c.9 1.7 1.8 3.4 2.7 5.1L42.6 391.1c-.5 1.1-.7 2.4-.6 3.6s.5 2.5 1.2 3.5c.7 1.1 1.6 1.9 2.7 2.5s2.4 .8 3.6 .8l25.8-.9c1.2 1.5 2.4 2.9 3.6 4.4L73 430.2c-.3 1.2-.3 2.5 .1 3.7s1 2.3 1.9 3.2 2 1.5 3.2 1.9 2.5 .4 3.7 .1l25.2-5.9c1.5 1.2 2.9 2.4 4.4 3.6l-.9 25.8c0 1.3 .2 2.5 .8 3.6s1.4 2.1 2.5 2.8 2.2 1.1 3.5 1.2 2.5-.1 3.6-.6l23.4-10.7c1.7 .9 3.4 1.8 5.1 2.7l4.2 25.4c.2 1.2 .7 2.4 1.5 3.4s1.8 1.8 2.9 2.2 2.4 .7 3.7 .5 2.4-.6 3.4-1.3l20.8-15c1.9 .6 3.8 1.1 5.6 1.7l9 24c.4 1.2 1.2 2.2 2.1 3s2.1 1.4 3.3 1.6 2.5 .2 3.7-.2 2.3-1.1 3.1-2l17.5-18.7c2 .2 3.9 .4 5.9 .6l13.5 21.8c.7 1.1 1.6 1.9 2.7 2.6s2.3 .9 3.6 .9 2.5-.3 3.6-.9 2-1.5 2.7-2.6l13.5-21.8c2-.2 3.9-.3 5.9-.6l17.5 18.7c.9 .9 1.9 1.6 3.1 2s2.5 .5 3.7 .2 2.4-.8 3.3-1.6 1.7-1.8 2.1-3l9-24c1.9-.6 3.8-1.1 5.6-1.7l20.8 15c1 .7 2.2 1.2 3.4 1.3s2.5 0 3.7-.5 2.2-1.2 2.9-2.2 1.3-2.1 1.5-3.4l4.2-25.4c1.7-.9 3.4-1.8 5.1-2.7l23.4 10.7c1.1 .5 2.4 .7 3.6 .6s2.4-.5 3.5-1.2 1.9-1.6 2.5-2.8 .8-2.4 .8-3.6l-.9-25.8c1.5-1.2 2.9-2.4 4.4-3.6l25.2 5.9c1.2 .3 2.5 .3 3.7-.1s2.3-1 3.2-1.9 1.5-2 1.9-3.2 .4-2.5 .1-3.7L433.1 405c1.2-1.4 2.4-2.9 3.6-4.4l25.8 .9c1.3 .1 2.5-.2 3.6-.8s2.1-1.4 2.8-2.5c.7-1 1.1-2.2 1.2-3.5s-.1-2.5-.6-3.6l-10.7-23.4c.9-1.7 1.8-3.4 2.7-5.1l25.4-4.2c1.2-.2 2.4-.7 3.4-1.5s1.8-1.8 2.2-2.9 .7-2.4 .5-3.7-.6-2.4-1.3-3.4l-15-20.8c.6-1.9 1.1-3.8 1.7-5.6l24-9c1.2-.4 2.2-1.2 3-2.1s1.4-2.1 1.6-3.3 .2-2.5-.2-3.7-1.1-2.3-2-3.1l-18.7-17.5c.2-1.9 .4-3.9 .6-5.9l21.8-13.5c1.1-.7 1.9-1.6 2.6-2.7s.9-2.3 .9-3.6-.3-2.5-.9-3.6-1.5-2-2.6-2.7l0 0zm-151 129.1c-3.6-.8-7.4-.1-10.5 1.9s-5.3 5.2-6 8.8l-7.6 35.7c-24.6 11.1-51.3 16.8-78.3 16.7s-53.6-6.1-78.1-17.4l-7.6-35.7c-.4-1.8-1.1-3.5-2.1-5s-2.4-2.8-3.9-3.8-3.2-1.7-5-2-3.6-.3-5.4 .1l-31.5 6.8c-5.8-6-11.3-12.5-16.3-19.2l153.2 0c1.7 0 2.9-.3 2.9-1.9l0-54.2c0-1.6-1.2-1.9-2.9-1.9l-44.8 0 0-34.4 48.5 0c4.4 0 23.7 1.3 29.8 25.9 1.9 7.5 6.2 32.1 9.1 40 2.9 8.8 14.6 26.5 27.1 26.5l79 0c-5.3 7.1-11.1 13.8-17.3 20.1l-32.1-6.9zm25.8 34.5c0 3-.9 6-2.6 8.5s-4 4.5-6.8 5.6-5.8 1.5-8.8 .9-5.7-2-7.8-4.2-3.6-4.8-4.2-7.8-.3-6 .8-8.8 3.1-5.2 5.6-6.9 5.4-2.6 8.5-2.6l.4 0c4 .1 7.7 1.8 10.5 4.6s4.3 6.7 4.3 10.6l.1 0zm-225.6-.7c0 3-.9 6-2.6 8.5s-4.1 4.5-6.8 5.6-5.8 1.5-8.8 .9-5.7-2-7.8-4.2-3.6-4.8-4.2-7.8-.3-6 .9-8.8 3.1-5.2 5.6-6.8 5.4-2.6 8.5-2.6l.5 0c4 .1 7.7 1.8 10.5 4.6s4.3 6.7 4.3 10.6l.1 0zM69.6 234.2l32.8-14.6c1.7-.7 3.2-1.8 4.4-3.1s2.2-2.9 2.9-4.6 1-3.5 .9-5.3-.5-3.6-1.2-5.3l-6.8-15.2 26.6 0 0 119.7-53.6 0c-6.6-23.2-8.7-47.6-6.1-71.6zM58.3 198.1c0-2 .4-4 1.2-5.8s1.9-3.5 3.3-4.9 3.1-2.5 4.9-3.3 3.8-1.2 5.8-1.2l.5 0c3 .1 5.9 1 8.3 2.8s4.3 4.1 5.4 6.9 1.3 5.8 .7 8.8-2.1 5.6-4.3 7.7-4.9 3.5-7.8 4.1-6 .2-8.7-.9-5.1-3.1-6.8-5.6-2.5-5.4-2.5-8.4l0 0zm155.2 24.5l0-35.3 63.3 0c3.3 0 23.1 3.8 23.1 18.6 0 12.3-15.2 16.7-27.7 16.7l-58.7 0zM399 306.7c-9.8 1.1-20.6-4.1-22-10.1-5.8-32.5-15.4-39.4-30.6-51.4 18.9-12 38.5-29.6 38.5-53.3 0-25.5-17.5-41.6-29.4-49.5-16.8-11-35.3-13.2-40.3-13.2l-198.9 0c27.5-30.7 64.4-51.5 104.9-59.2l23.5 24.6c1.3 1.3 2.8 2.4 4.4 3.1s3.5 1.1 5.3 1.2 3.6-.3 5.3-.9 3.2-1.7 4.6-2.9l26.3-25c26.8 5 52.1 15.8 74.3 31.6s40.6 36.2 54.1 59.9l-18 40.6c-1.5 3.4-1.5 7.2-.2 10.6s3.9 6.2 7.3 7.7l34.6 15.3c1.1 10.8 1.2 21.7 .4 32.5l-19.3 0c-1.9 0-2.7 1.3-2.7 3.1l0 8.8c0 20.8-11.7 25.3-22 26.5zM240 60.2c0-4 1.6-7.9 4.5-10.7s6.7-4.5 10.7-4.5l.4 0c3 .1 5.9 1 8.4 2.8s4.3 4.1 5.4 6.9 1.3 5.8 .7 8.8-2.1 5.6-4.3 7.7-4.9 3.5-7.8 4-6 .2-8.7-.9-5.1-3.1-6.8-5.6-2.5-5.4-2.5-8.4zM436.8 214c-2 0-4-.4-5.8-1.2s-3.5-1.9-4.9-3.3-2.5-3.1-3.3-4.9-1.2-3.8-1.2-5.8 .4-4 1.2-5.8 1.9-3.5 3.3-4.9 3.1-2.5 4.9-3.3 3.8-1.2 5.8-1.2l.4 0c4 .1 7.9 1.7 10.7 4.6s4.4 6.8 4.3 10.8-1.7 7.9-4.6 10.7-6.8 4.4-10.8 4.3z"/>' },
    python:   { vb: '0 0 448 512', body: '<path fill="currentColor" d="M439.8 200.5c-7.7-30.9-22.3-54.2-53.4-54.2l-40.1 0 0 47.4c0 36.8-31.2 67.8-66.8 67.8l-106.8 0c-29.2 0-53.4 25-53.4 54.3l0 101.8c0 29 25.2 46 53.4 54.3 33.8 9.9 66.3 11.7 106.8 0 26.9-7.8 53.4-23.5 53.4-54.3l0-40.7-106.7 0 0-13.6 160.2 0c31.1 0 42.6-21.7 53.4-54.2 11.2-33.5 10.7-65.7 0-108.6zM286.2 444.7a20.4 20.4 0 1 1 0-40.7 20.4 20.4 0 1 1 0 40.7zM167.8 248.1l106.8 0c29.7 0 53.4-24.5 53.4-54.3l0-101.9c0-29-24.4-50.7-53.4-55.6-35.8-5.9-74.7-5.6-106.8 .1-45.2 8-53.4 24.7-53.4 55.6l0 40.7 106.9 0 0 13.6-147 0c-31.1 0-58.3 18.7-66.8 54.2-9.8 40.7-10.2 66.1 0 108.6 7.6 31.6 25.7 54.2 56.8 54.2l36.7 0 0-48.8c0-35.3 30.5-66.4 66.8-66.4zM161.2 64.7a20.4 20.4 0 1 1 0 40.8 20.4 20.4 0 1 1 0-40.8z"/>' },
    swift:    { vb: '0 0 448 512', body: '<path fill="currentColor" d="M448 156.1c0-4.5-.1-9-.2-13.5-.1-9.9-1-19.7-2.6-29.4-1.7-9.7-4.8-19.2-9.2-28-9-17.7-23.4-32.1-41.2-41.1-8.8-4.5-18.3-7.6-28-9.2-9.7-1.6-19.6-2.5-29.4-2.6-4.5-.1-9-.2-13.5-.2L124.1 32c-4.5 0-9 .1-13.5 .2-2.4 .1-4.9 .2-7.4 .3-7.4 .3-14.8 1.1-22.1 2.3-7.3 1.3-14.4 3.3-21.2 6.1-2.3 1-4.6 2-6.8 3.1-6.6 3.4-12.8 7.5-18.4 12.3-1.9 1.6-3.7 3.3-5.4 5-7 7-12.9 15-17.4 23.8-4.4 8.8-7.6 18.3-9.2 28-1.6 9.7-2.4 19.6-2.5 29.4-.1 4.5-.2 9-.2 13.5L0 355.9c0 4.5 .1 9 .2 13.5 .1 9.9 1 19.7 2.6 29.4 1.7 9.7 4.8 19.2 9.2 28 9 17.7 23.4 32.1 41.1 41.1 8.8 4.4 18.3 7.5 28 9.2 9.7 1.6 19.6 2.5 29.4 2.6 4.5 .1 9 .2 13.5 .2l199.8 0c4.5 0 9-.1 13.5-.2 9.9-.1 19.7-1 29.4-2.6 9.7-1.7 19.2-4.8 28-9.2 17.7-9 32.1-23.4 41.1-41.2 4.4-8.8 7.6-18.3 9.2-28 1.6-9.7 2.5-19.6 2.6-29.4 .1-4.5 .2-9 .2-13.5l0-183.8c0-5.4 0-10.7 0-16zm-69.9 241c-20-38.9-57.2-29.3-76.3-19.5-1.7 1-3.5 2-5.2 3l-.4 .2c-39.5 21-92.5 22.5-145.8-.4-43.4-18.8-80.1-50.3-105.3-90.4 12.3 9.1 25.4 16.9 39.2 23.4 56.4 26.4 113 24.5 153 0-57-43.8-104.6-101-141.1-147.2-7-8.1-13.2-16.8-18.8-25.9 43.7 40 112.7 90.2 137.5 104.1-52.6-55.5-98.9-123.9-96.7-121.7 82.8 83.4 159.2 130.6 159.2 130.6 2.9 1.6 5 2.8 6.7 4 1.6-4.1 3-8.2 4.2-12.5 13.2-48.3-1.7-103.6-35.3-149.2 76.8 46.1 122.2 133.7 103.6 207.8-.4 1.7-1 3.4-1.4 5.1 38.5 47.4 28 98.2 23.1 88.6l0 0z"/>' },
    terminal: { vb: '0 0 24 24', body: '<path d="M5.5 7.5 10 12l-4.5 4.5M12.5 17h6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' },
    apps:     { vb: '0 0 24 24', body: '<rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 10h17M7 7.6h.01M10 7.6h.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' }
  };

  function icon(name, size) {
    var i = ICONS[name];
    return '<svg viewBox="' + i.vb + '" width="' + size + '" height="' + size +
           '" aria-hidden="true" fill="currentColor">' + i.body + '</svg>';
  }

  /* ------------------------------------------------------------ 1. Theme */
  (function theme() {
    var root = document.documentElement;
    var saved = null;
    try { saved = localStorage.getItem('ph-theme'); } catch (e) {}
    if (saved) root.setAttribute('data-theme', saved);

    var btn = $('#themeToggle');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (current === 'system') current = prefersDark ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('ph-theme', next); } catch (e) {}
    });
  })();

  /* ------------------------------------------------- 2. Scroll progress + nav */
  (function scrollChrome() {
    var bar = $('#scrollBar');
    var nav = $('#nav');
    var last = window.scrollY;
    var ticking = false;
    var idle = null;

    function update() {
      var y = window.scrollY;
      var doc = document.documentElement;
      var max = (doc.scrollHeight - window.innerHeight) || 1;
      if (bar) bar.style.width = (Math.min(y / max, 1) * 100).toFixed(2) + '%';

      if (nav) {
        nav.classList.toggle('is-stuck', y > 12);
        var delta = y - last;
        // Hide while scrolling down past the hero, reveal on the way back up.
        if (Math.abs(delta) > 4) {
          if (delta > 0 && y > 420) nav.classList.add('is-hidden');
          else nav.classList.remove('is-hidden');
        }
        // Whatever happens, bring the nav back once scrolling settles
        // (anchor jumps would otherwise leave it hidden).
        clearTimeout(idle);
        idle = setTimeout(function () {
          if (nav) nav.classList.remove('is-hidden');
        }, 500);
      }
      last = y;
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  })();

  /* -------------------------------------------------- 3. Mobile navigation */
  (function mobileNav() {
    var burger = $('#burger');
    var links  = $('#navLinks');
    var nav    = $('#nav');
    if (!burger || !links) return;

    function setOpen(open) {
      links.classList.toggle('is-open', open);
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (nav) nav.classList.toggle('is-open', open);
      if (nav) nav.classList.remove('is-hidden');
    }

    burger.addEventListener('click', function () {
      setOpen(!links.classList.contains('is-open'));
    });

    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) setOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1000) setOpen(false);
    });
  })();

  /* ------------------------------------------------------- 4. Scroll reveal */
  (function reveal() {
    var items = $$('.reveal');
    if (!items.length) return;

    items.forEach(function (el) {
      var d = el.getAttribute('data-delay');
      if (d) el.style.setProperty('--d', d);
    });

    if (!('IntersectionObserver' in window) || reduced) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });
  })();

  /* ------------------------------------------------- 5. Animated counters */
  (function counters() {
    var nums = $$('[data-count]');
    if (!nums.length) return;

    function run(el) {
      var target = parseFloat(el.getAttribute('data-count')) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      if (reduced) { el.textContent = target + suffix; return; }
      var start = performance.now();
      var dur = 1100;
      function step(now) {
        var p = Math.min((now - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { io.observe(el); });
  })();

  /* --------------------------------------------- 6. Storage bar animations */
  (function bars() {
    var fills = $$('.bars__fill');
    if (!fills.length) return;
    function fill(el) {
      var w = el.getAttribute('style') || '';
      var m = w.match(/--w:\s*([\d.]+)%/);
      if (!m) return;
      el.style.width = '0%';
      requestAnimationFrame(function () {
        setTimeout(function () { el.style.width = m[1] + '%'; }, 90);
      });
    }
    if (!('IntersectionObserver' in window)) { fills.forEach(fill); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        fill(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    fills.forEach(function (el) { io.observe(el); });
  })();

  /* ------------------------------------------------ 7. Hero app window mock */
  var PACKAGES = [
    {
      name: 'eslint',
      source: 'npm',
      icon: 'npm',
      meta: { from: '9.0.0', to: '9.16.0', bump: 'Minor' },
      tags: ['9.0.0', 'npm', 'Node 22.22.3'],
      desc: 'The pluggable linting utility for JavaScript and JSX. ESLint analyzes your code to find problems, reports them with locations and suggested fixes, and can automatically fix many of the issues it finds.',
      actions: ['Update to 9.16.0'],
      kv: [
        ['Version', '9.0.0 → 9.16.0', 'Minor'],
        ['Latest', '9.16.0', ''],
        ['License', 'MIT', ''],
        ['Size on Disk', '25 MB', ''],
        ['Requires Node', 'Node 22.22.3', 'ok'],
        ['Installed Executables', 'eslint', '']
      ],
      deps: [
        { n: '@eslint/eslintrc', v: '3.0.0', d: 0 },
        { n: 'ajv', v: '6.12.6', d: 1 },
        { n: 'minimatch', v: 'Not installed', d: 1, miss: true }
      ]
    },
    {
      name: 'git',
      source: 'Homebrew',
      icon: 'brew',
      meta: { from: '2.48.1', to: '2.51.0', bump: 'Minor' },
      tags: ['2.48.1', 'Homebrew', 'Core'],
      desc: 'Distributed version control system. PackageHunter marks it Core: updatable through its manager, never removable from inside the app.',
      actions: ['Update to 2.51.0'],
      kv: [
        ['Version', '2.48.1 → 2.51.0', 'Minor'],
        ['Latest', '2.51.0', ''],
        ['License', 'GPL-2.0', ''],
        ['Size on Disk', '14 MB', ''],
        ['Tap', 'homebrew/core', ''],
        ['Used By', '12 packages', '']
      ],
      deps: [
        { n: 'gettext', v: '0.22.5', d: 0 },
        { n: 'pcre2', v: '10.45', d: 0 }
      ]
    },
    {
      name: 'ripgrep',
      source: 'Rust',
      icon: 'rust',
      meta: { from: '14.1.1', to: '15.1.0', bump: 'Major' },
      tags: ['14.1.1', 'Rust', 'cargo'],
      desc: 'Recursively search directories for a regex pattern. PackageHunter updates cargo binaries straight from crates.io, crossing major versions when the release requires it.',
      actions: ['Update to 15.1.0'],
      kv: [
        ['Version', '14.1.1 → 15.1.0', 'Major'],
        ['Latest', '15.1.0', ''],
        ['License', 'MIT OR Unlicense', ''],
        ['Size on Disk', '4.1 MB', ''],
        ['Installed Executables', 'rg', ''],
        ['Used By', 'Nothing', '']
      ],
      deps: []
    },
    {
      name: 'ruff',
      source: 'Python',
      icon: 'python',
      meta: { from: '0.14.0', to: '0.15.0', bump: 'Minor' },
      tags: ['0.14.0', 'Python', 'uv tool'],
      desc: 'An extremely fast Python linter and code formatter, written in Rust. Managed with uv, so PackageHunter can update and remove it like any other tool.',
      actions: ['Update to 0.15.0'],
      kv: [
        ['Version', '0.14.0 → 0.15.0', 'Minor'],
        ['Latest', '0.15.0', ''],
        ['License', 'MIT', ''],
        ['Size on Disk', '39 MB', ''],
        ['Requires Python', 'Python 3.15.0', 'ok'],
        ['Installed Executables', 'ruff', '']
      ],
      deps: []
    },
    {
      name: 'brew',
      source: 'Shell',
      icon: 'terminal',
      meta: { from: '4.6.2', to: '4.6.2', bump: '' },
      tags: ['4.6.2', 'Shell', 'Core'],
      desc: 'The missing package manager for macOS (or Linux). Marked Core — it can be updated through Homebrew itself, but PackageHunter will never remove it.',
      actions: [],
      kv: [
        ['Version', '4.6.2', ''],
        ['Latest', '4.6.2', ''],
        ['Size on Disk', '12 MB', ''],
        ['Tap', 'homebrew/core', ''],
        ['Used By', '4 packages', '']
      ],
      deps: []
    }
  ];

  (function appMock() {
    var rowsEl  = $('#heroRows');
    var detailEl = $('#heroDetailInner');
    if (!rowsEl || !detailEl) return;

    var listTitle = $('#listTitle');
    var selected = 0;
    var timer = null;

    function renderRows() {
      rowsEl.innerHTML = PACKAGES.map(function (p, i) {
        var meta = p.source + ' ';
        if (p.meta.from !== p.meta.to) {
          meta += '<span class="v-new">' + p.meta.from + ' → ' + p.meta.to + '</span> ';
        } else {
          meta += p.meta.from + ' ';
        }
        meta += p.desc.length > 30 ? p.desc.slice(0, 30) + '…' : p.desc;

        var star = (p.name === 'ruff' || p.name === 'eslint')
          ? '<svg class="row__star" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">' +
            '<path d="m12 3.5 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.9l6-.8z"/></svg>'
          : '';

        return '<li>' +
          '<button type="button" class="row' + (i === selected ? ' is-selected' : '') + '" data-index="' + i + '">' +
            '<span class="row__ico">' + icon(p.icon, 16) + '</span>' +
            '<span class="row__text">' +
              '<span class="row__name">' + p.name + '</span>' +
              '<span class="row__meta">' + meta + '</span>' +
            '</span>' + star +
          '</button></li>';
      }).join('');

      $$('.row', rowsEl).forEach(function (btn) {
        btn.addEventListener('click', function () {
          select(parseInt(btn.getAttribute('data-index'), 10), true);
        });
      });
    }

    function renderDetail() {
      var p = PACKAGES[selected];
      var kv = p.kv.map(function (row) {
        var val = row[1];
        if (row[2] === 'ok') val = '<span class="ok">✓ ' + val + '</span>';
        else if (row[2] && row[0] === 'Version') {
          var bits = val.split(' → ');
          val = '<span class="old">' + bits[0] + '</span><span class="arrow">→</span><span class="v-new">' + bits[1] + '</span>';
        }
        var badge = row[2] && row[2] !== 'ok' && row[0] === 'Version'
          ? '<span class="bump">' + row[2] + '</span>' : '';
        return '<div class="d-kv__row"><span class="d-kv__k">' + row[0] + '</span>' +
               '<span class="d-kv__v">' + val + '</span>' + badge + '</div>';
      }).join('');

      var tags = p.tags.map(function (t) {
        var cls = 'd-tag';
        if (/^Node|^Python/.test(t)) cls += ' d-tag--ok';
        return '<span class="' + cls + '">' + t + '</span>';
      }).join('');

      var actions = p.actions.map(function (a) {
        return '<span class="d-btn d-btn--primary">' +
          '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5A8 8 0 1 1 17.5 6"/><path d="M17.5 2.5V6H14"/></svg>' +
          a + '</span>';
      }).join('') +
        '<span class="d-btn" title="Reveal in Finder">' +
          '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 7.5h7l2 2h8v9a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18.5z"/></svg>' +
        '</span>' +
        '<span class="d-btn" title="More actions">···</span>' +
        '<span class="d-btn d-btn--danger" title="Remove">' +
          '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7M6.5 7l1 12.5A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5L17.5 7"/></svg>' +
        '</span>';

      var deps = '';
      if (p.deps.length) {
        deps = '<div class="d-card"><h4>Depends On</h4><ul class="d-tree">' +
          p.deps.map(function (d) {
            return '<li class="d-indent-' + d.d + '">' +
              '<span class="t-name">' + d.n + '</span>' +
              '<span class="' + (d.miss ? 't-miss' : 't-ver') + '">' + d.v + '</span></li>';
          }).join('') + '</ul></div>';
      } else {
        deps = '<div class="d-card"><h4>Dependencies</h4>' +
          '<p style="font-size:.78rem;color:var(--text-2)">No dependencies, and nothing else depends on this.</p></div>';
      }

      detailEl.innerHTML =
        '<div class="d-head"><div style="flex:1">' +
          '<h3>' + p.name + '</h3>' +
          '<p>' + p.source + ' · installed via ' + p.source + '</p>' +
        '</div></div>' +
        '<div class="d-tags">' + tags + '</div>' +
        '<p class="d-desc">' + p.desc + '</p>' +
        '<div class="d-actions">' + actions + '</div>' +
        '<div class="d-card"><h4>Details</h4><div class="d-kv">' + kv + '</div></div>' +
        deps;

      // restart the entry animation
      detailEl.style.animation = 'none';
      void detailEl.offsetWidth;
      detailEl.style.animation = '';
    }

    function select(i, manual) {
      selected = ((i % PACKAGES.length) + PACKAGES.length) % PACKAGES.length;
      $$('.row', rowsEl).forEach(function (r, idx) {
        r.classList.toggle('is-selected', idx === selected);
      });
      renderDetail();
      if (manual) restart();
    }

    function restart() {
      if (timer) clearInterval(timer);
      if (reduced) return;
      timer = setInterval(function () { select(selected + 1); }, 4200);
    }

    renderRows();
    renderDetail();
    restart();

    // Pause the rotation when the tab is hidden.
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (timer) clearInterval(timer); timer = null; }
      else restart();
    });
  })();

  /* ------------------------------------------------------- 8. Source grid */
  (function sourceGrid() {
    var grid = $('#srcGrid');
    if (!grid) return;

    var SOURCES = [
      { name: 'npm', color: '#CB3837', desc: 'Global packages, grouped by install — fnm and Homebrew stay separate.',
        meta: ['global', 'cross-major update'], icon: 'npm' },
      { name: 'Bun', color: '#F472B6', desc: 'Global Bun packages, updated and removed alongside everything else.',
        meta: ['global'], icon: 'bun' },
      { name: 'Homebrew', color: '#F97316', desc: 'Formulae and casks with dependencies, pins, caveats and services.',
        meta: ['formulae', 'casks', 'pin / unpin'], icon: 'brew' },
      { name: 'Rust', color: '#B7410E', desc: 'Cargo binaries with crate metadata and crates.io update checks.',
        meta: ['cargo', 'crates.io'], icon: 'rust' },
      { name: 'Python', color: '#3776AB', desc: 'uv tools plus uv, pyenv, mise and asdf interpreters.',
        meta: ['uv tools', 'pyenv', 'mise', 'asdf'], icon: 'python' },
      { name: 'Swift', color: '#F05138', desc: 'Swift packages via git pull, plus Swift binaries and checkouts.',
        meta: ['packages', 'binaries'], icon: 'swift' },
      { name: 'Shell commands', color: '#8E8E93', desc: 'Everything on your PATH that no package manager claims.',
        meta: ['PATH scan', 'shadow detection'], icon: 'terminal' },
      { name: 'GUI apps', color: '#0A84FF', desc: 'Applications in your folders, removable through Homebrew casks.',
        meta: ['/Applications', 'cask install'], icon: 'apps' }
    ];

    grid.innerHTML = SOURCES.map(function (s, i) {
      return '<article class="src-card reveal" data-delay="' + (i % 4) + '" style="--c:' + s.color + '">' +
        '<span class="src-card__ico">' + icon(s.icon, 21) + '</span>' +
        '<h3>' + s.name + '</h3>' +
        '<p>' + s.desc + '</p>' +
        '<div class="src-card__meta">' + s.meta.map(function (m) { return '<span>' + m + '</span>'; }).join('') + '</div>' +
      '</article>';
    }).join('');

    // The grid is filled after the reveal observer started, so observe the new cards.
    observeReveals(grid);
  })();

  /* --------------------------------------------------- 9. Marquee content */
  (function marquee() {
    var track = $('#marqueeTrack');
    if (!track) return;

    var ITEMS = [
      ['npm', 'npm', 'globals'],
      ['bun', 'Bun', 'globals'],
      ['brew', 'Homebrew', 'formulae &amp; casks'],
      ['rust', 'Rust', 'cargo binaries'],
      ['python', 'Python', 'uv tools'],
      ['swift', 'Swift', 'packages'],
      ['terminal', 'Shell', 'commands'],
      ['apps', 'GUI', 'applications'],
      ['brew', 'pyenv', 'mise'],
      ['brew', 'asdf', 'Casks'],
      ['rust', 'crates.io', 'PyPI'],
      ['python', 'npm', 'registry checks']
    ];

    function markup() {
      return ITEMS.map(function (it) {
        return '<span class="marquee__item">' + icon(it[0], 17) +
          '<b>' + it[1] + '</b> ' + it[2] + '</span>';
      }).join('');
    }

    // Duplicated once so the -50% keyframe loops seamlessly.
    track.innerHTML = markup() + markup();
  })();

  /* --------------------------------------------------------- 10. Ask AI demo */
  (function askAI() {
    var log    = $('#chatLog');
    var form   = $('#chatForm');
    var input  = $('#chatInput');
    if (!log || !form) return;

    var ANSWERS = {
      'is it safe to remove?': {
        text: 'Nothing else on this Mac depends on <strong>eslint</strong>, and it is not a Core tool — so it can be removed. Two other packages sit in the same directory and will stay.',
        verdict: 'Safe to remove',
        body: 'ESLint lints JavaScript and TypeScript, catching problems before they ship. It is installed via npm and is not marked Core.',
        conf: '92%',
        link: 'https://github.com/eslint/eslint/releases',
        btn: 'Remove…'
      },
      'should i update?': {
        text: 'The latest release is a <strong>minor</strong> bump — 9.0.0 to 9.16.0. Your Node 22.22.3 satisfies the engine requirement, so updating is safe.',
        verdict: 'Update recommended',
        body: 'ESLint 9.16.0 adds new rules and fixes. No breaking changes are required by your current configuration.',
        conf: '88%',
        link: 'https://github.com/eslint/eslint/releases/tag/v9.16.0',
        btn: 'Update…'
      },
      'what changed in the latest version?': {
        text: 'Here is what changed in <strong>9.16.0</strong>, fetched from the real release notes:',
        verdict: 'Update recommended',
        body: 'New rules for stylistic consistency, a faster parser, and fixes to the no-unused-vars rule for destructuring.',
        conf: '90%',
        link: 'https://github.com/eslint/eslint/releases/tag/v9.16.0',
        btn: 'Update…'
      },
      'default': {
        text: 'I can answer from what PackageHunter knows about <strong>eslint</strong> — version, size, license, runtime, dependents and dependencies.',
        verdict: 'Update recommended',
        body: 'The app decides, not the model: this verdict comes from PackageHunter’s own dependency data.',
        conf: '90%',
        link: 'https://github.com/eslint/eslint/releases',
        btn: 'Update…'
      }
    };

    function key(q) {
      var s = q.toLowerCase().replace(/[?.!]/g, '').trim();
      for (var k in ANSWERS) {
        if (k !== 'default' && s.indexOf(k.replace('?', '')) !== -1) return k;
      }
      return 'default';
    }

    function pushUser(text) {
      var el = document.createElement('div');
      el.className = 'bubble bubble--user';
      el.textContent = text;
      log.appendChild(el);
      scroll();
    }

    function pushTyping() {
      var el = document.createElement('div');
      el.className = 'bubble bubble--ai';
      el.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
      log.appendChild(el);
      scroll();
      return el;
    }

    function pushAnswer(ans) {
      var el = document.createElement('div');
      el.className = 'bubble bubble--ai';
      el.innerHTML =
        '<p>' + ans.text + '</p>' +
        '<div class="verdict">' +
          '<div class="verdict__title">' +
            '<span class="verdict__ico">✓</span>' + ans.verdict +
            '<span class="verdict__conf">Confidence ' + ans.conf + '</span>' +
          '</div>' +
          '<p>' + ans.body + '</p>' +
          '<div class="verdict__src">' + ans.link + '</div>' +
          '<span class="verdict__btn">' + ans.btn + '</span>' +
        '</div>';
      log.appendChild(el);
      scroll();
    }

    function scroll() {
      log.scrollTop = log.scrollHeight;
    }

    function ask(question) {
      if (busy) return;
      busy = true;
      var send = form.querySelector('button');
      if (send) send.disabled = true;

      pushUser(question);
      var typing = pushTyping();

      var wait = reduced ? 120 : 900 + Math.random() * 700;
      setTimeout(function () {
        typing.remove();
        pushAnswer(ANSWERS[key(question)]);
        busy = false;
        if (send) send.disabled = false;
      }, wait);
    }

    var busy = false;

    $$('.suggest').forEach(function (b) {
      b.addEventListener('click', function () { ask(b.getAttribute('data-q')); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) return;
      input.value = '';
      ask(v);
    });

    // Greet on load so the panel is never empty.
    setTimeout(function () {
      pushUser('Is it safe to remove?');
      var typing = pushTyping();
      setTimeout(function () {
        typing.remove();
        pushAnswer(ANSWERS['is it safe to remove?']);
      }, reduced ? 100 : 1100);
    }, reduced ? 100 : 800);
  })();

  /* ------------------------------------------------------- 11. Install tabs */
  (function tabs() {
    var list = $$('.tabs__tab');
    if (!list.length) return;

    function activate(tab) {
      list.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var pane = document.getElementById(t.getAttribute('aria-controls'));
        if (!pane) return;
        pane.hidden = !on;
        pane.classList.toggle('is-active', on);
      });
    }

    list.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(tab); });
      tab.addEventListener('keydown', function (e) {
        var dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        var next = list[(i + dir + list.length) % list.length];
        next.focus();
        activate(next);
      });
    });
  })();

  /* ------------------------------------------------------------ 12. Copy */
  (function copyButtons() {
    $$('.copy').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy') || '';
        var label = btn.querySelector('span');
        var original = label ? label.textContent : '';

        function done() {
          if (label) label.textContent = 'Copied';
          btn.classList.add('is-done');
          setTimeout(function () {
            if (label) label.textContent = original;
            btn.classList.remove('is-done');
          }, 1800);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(fallback);
        } else {
          fallback();
        }

        function fallback() {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); done(); }
          catch (err) { /* clipboard unavailable */ }
          document.body.removeChild(ta);
        }
      });
    });
  })();

  /* ------------------------------------------------ 13. FAQ single-open UX */
  (function faq() {
    var list = $('#faqList');
    if (!list) return;
    var items = $$('details', list);
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) return;
        items.forEach(function (other) { if (other !== item) other.open = false; });
      });
    });
  })();

  /* ------------------------------------------ 14. Late-added reveal observer */
  function observeReveals(scope) {
    var els = $$('.reveal', scope);
    els.forEach(function (el) {
      var d = el.getAttribute('data-delay');
      if (d) el.style.setProperty('--d', d);
    });
    if (!('IntersectionObserver' in window) || reduced) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------- 15. Pointer-tracked glow on hero */
  (function heroGlow() {
    if (reduced) return;
    var hero = $('.hero');
    var glow = $('.hero__glow');
    if (!hero || !glow) return;

    var raf = null;
    hero.addEventListener('pointermove', function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        var r = hero.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width - 0.5) * 26;
        var y = ((e.clientY - r.top) / r.height - 0.5) * 20;
        glow.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(1.05)';
        raf = null;
      });
    }, { passive: true });
  })();

})();
