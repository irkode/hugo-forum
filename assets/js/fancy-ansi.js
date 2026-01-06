import { FancyAnsi } from 'fancy-ansi';
var fancyAnsi = new FancyAnsi();
document.querySelectorAll(`[id^="fancy-ansi-"]`).forEach(
  function (block) {
  block.innerHTML = fancyAnsi.toHtml(block.innerHTML);
});
