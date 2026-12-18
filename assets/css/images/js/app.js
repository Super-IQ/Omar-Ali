(()=>{const $=s=>document.querySelector(s),T=$('#toast'),N='+964 780 093 5945';let tm;
const toast=m=>{T.textContent=m;T.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>T.classList.remove('on'),2200)};
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(N)}catch{const r=document.createRange();r.selectNode(b.parentNode.querySelector('i'));getSelection().removeAllRanges();getSelection().addRange(r);document.execCommand('copy')}
b.classList.add('done');navigator.vibrate&&navigator.vibrate(12);toast('تم نسخ الرقم · Number copied');setTimeout(()=>b.classList.remove('done'),1800)};
$('#vcf').onclick=()=>{const v='BEGIN:VCARD\r\nVERSION:3.0\r\nFN:عمر علي (Omar Ali)\r\nN:علي;عمر;;;\r\nTEL;TYPE=CELL:+9647800935945\r\nURL:https://www.instagram.com/o.f16_r\r\nEND:VCARD';
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([v],{type:'text/vcard'}));a.download='omar-ali.vcf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3);toast('تم حفظ جهة الاتصال · Contact saved')};
$('#share').onclick=async()=>{const d={title:'عمر علي | Omar Ali',url:location.href};if(navigator.share){try{await navigator.share(d)}catch{}}else{await navigator.clipboard.writeText(d.url);toast('تم نسخ الرابط · Link copied')}};
$('#theme').onclick=()=>{const r=document.documentElement,d=(r.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))==='dark'?'light':'dark';r.dataset.theme=d;try{localStorage.setItem('theme',d)}catch{}}})();
