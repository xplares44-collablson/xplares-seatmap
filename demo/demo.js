import {normalizeSeatMap,summarizeSeatMap,exportSeatMap} from '../src/index.js';
const $=id=>document.getElementById(id);
const sample=()=>Array.from({length:40},(_,i)=>({row:String.fromCharCode(65+Math.floor(i/8)),number:i%8+1,status:i%5===0?'occupied':'available',kind:i===0?'wheelchair':i===1?'companion':'standard'}));
let seats=normalizeSeatMap(sample());
function render(focusId){
 const grid=$('grid');grid.replaceChildren();
 for(const seat of seats){
  const b=document.createElement('button');b.textContent=seat.id+(seat.kind==='wheelchair'?' ♿':'');b.setAttribute('aria-pressed',String(seat.status==='occupied'));b.setAttribute('aria-label',seat.id+' '+seat.kind+' '+seat.status);
  b.addEventListener('click',()=>{seat.status=seat.status==='available'?'occupied':'available';render(seat.id);});grid.append(b);if(focusId===seat.id)b.focus();
 }
 const s=summarizeSeatMap(seats);$('stats').textContent=s.available+' available / livres · '+s.occupied+' occupied / ocupados · '+(s.occupancyRate*100).toFixed(1)+'% occupancy / ocupação';$('input').value=exportSeatMap(seats);$('output').textContent='';
}
$('reset').onclick=()=>{seats=normalizeSeatMap(sample());$('error').textContent='';render();};
$('export').onclick=()=>{$('output').textContent=exportSeatMap(seats);};
$('load').onclick=()=>{try{if($('input').value.length>200000)throw Error('Input too large');const next=normalizeSeatMap(JSON.parse($('input').value));if(next.length>200)throw Error('Demo supports up to 200 seats');seats=next;$('error').textContent='';render();}catch(e){$('error').textContent=e.message;}};
render();
