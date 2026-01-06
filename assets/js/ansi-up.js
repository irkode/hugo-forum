import { AnsiUp } from 'ansi_up';
var ansiUp = new AnsiUp();
document.querySelectorAll(`[id^="ansi-up-"]`).forEach(
  function (block) {
  block.innerHTML = ansiUp.ansi_to_html(block.innerHTML);
});
