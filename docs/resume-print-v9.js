const button = document.querySelector('#print-resume');
button.addEventListener('click', () => window.print());
// The portfolio export link opens the resume and requests printing.
if (new URLSearchParams(window.location.search).get('print') === '1') {
  window.addEventListener('load', () => {
    window.setTimeout(() => window.print(), 250);
  }, {once:true});
}
