const q = s => document.querySelector(s)
const notes=[
 ['How does such a small surfer catch my eye?','Give the subject a patch of contrast.','Try a dark silhouette against the foam. Shrink the photo to thumbnail size and check if the surfer still stands out.'],
 ['How do I make text slow down before it stops?','Ease out the last frames.','Keep the same distance. Slow the title near the end, then compare both versions.'],
 ['How do I make a flat print feel like it moves?','Shift the centre of the pattern.','Draw alternating dark and light wedges. Move their meeting point off centre and compare the rhythm on both sides.']
]
let index=0,opened=false
const options=[...document.querySelectorAll('.choices button')]
function paint(){
 const [question,title,answer]=notes[index]
 q('.work').dataset.mode=index
 q('#tag').textContent=opened?'Example study brief':'Your question'
 q('#question').textContent=opened?title:question
 q('#answer').textContent=answer
 q('#answer').hidden=!opened
 q('#open').textContent=opened?'Replay example':'Open study brief'
 q('#open').setAttribute('aria-pressed',String(opened))
 options.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  q('.stack article').animate([{transform:'translateY(12px) rotate(2deg)'},{transform:'translateY(0) rotate(0deg)'}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'})
  if(index===1)q('.sun').animate([{textIndent:'-55%'},{textIndent:'0%'}],{duration:900,easing:opened?'cubic-bezier(.16,1,.3,1)':'linear'})
 }
}
options.forEach((b,i)=>b.onclick=()=>{index=i;opened=false;paint()})
q('#open').onclick=()=>{opened=!opened;paint()}
