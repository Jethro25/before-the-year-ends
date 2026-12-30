'use strict';

/* vinyl player */
const DISC=`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#15131a"/><g fill="none" stroke="#3a3641" stroke-width=".7"><circle cx="50" cy="50" r="45.500"/><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="38.500"/><circle cx="50" cy="50" r="35"/><circle cx="50" cy="50" r="31.500"/><circle cx="50" cy="50" r="28"/><circle cx="50" cy="50" r="24.500"/></g><path d="M50 50 24 9A48.500 48.500 0 0 1 42 2.200zM50 50 76 91A48.500 48.500 0 0 1 58 97.800z" fill="#fff" opacity=".13"/><circle cx="50" cy="50" r="17" fill="#b3372f"/><circle cx="50" cy="50" r="15" fill="none" stroke="#f0d9b5" stroke-width=".6" opacity=".55"/><circle cx="50" cy="50" r="5.500" fill="none" stroke="#7d231e" stroke-width=".7"/><circle cx="50" cy="50" r="1.900" fill="#f3ead8"/></svg>`;
const ARM=`<svg viewBox="0 0 100 100"><path d="M91 13 89 50 71 68" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3.400" transform="translate(1.500 2)"/><path d="M91 13 89 50 71 68" fill="none" stroke="#e9dfcb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="m75 61 4.500 5-9 8-4.500-5z" fill="#c9a25e"/><circle cx="91" cy="13" r="7" fill="#c9a25e"/><circle cx="91" cy="13" r="3" fill="#6d4a2c"/></svg>`;
document.querySelectorAll('#gate .vinyl').forEach(v=>v.innerHTML=`<span class="disc">${DISC}</span><span class="arm">${ARM}</span>`);
$('#snd').innerHTML=`<span class="vinyl"><span class="disc">${DISC}</span><span class="arm">${ARM}</span></span>`;
function vinylButton(){
  const b=el('button','spin big'); b.setAttribute('aria-label','Music and sound'); b.setAttribute('aria-pressed',$('#snd').getAttribute('aria-pressed'));
  b.innerHTML=`<span class="vinyl deck"><span class="disc">${DISC}</span><span class="arm">${ARM}</span></span>`; b.onclick=flip; return b;
}
