/* Project a synthetic elevation grid. Draw back-to-front, including the valley floor. */
const pt=(u:number,v:number)=>{
 const peak=(x:number,y:number,w:number)=>Math.exp(-((u-x)**2+(v-y)**2)/w)
 const z=122*peak(.28,.25,.039)+88*peak(.17,.52,.019)+158*peak(.69,.21,.037)+78*peak(.83,.43,.021)+51*peak(.68,.8,.025)+35*peak(.36,.88,.014)+5*Math.sin(27*u+4*v)*Math.cos(17*v+3*u)+3*Math.sin(u*40+v*21)
 return [(320+302*(u-v)).toFixed(1),(143+161*(u+v)-z).toFixed(1)].join(',')
}
const lines=Array.from({length:53},(_,i)=>{
 const path=Array.from({length:65},(_,k)=>pt(k/64,i/52))
 const down=Array.from({length:33},(_,k)=>'M'+pt(k/32,i/52)+'L'+pt(k/32,(i+1)/52)).join('')
 return {path:path.join(' '),down,i}
})

export function GET(){
 const layers=[66,42,20].map(h=>'<g transform="translate(0 '+h+')"><path d="M18 304 320 143 622 304 320 465Z" fill="#09282f" stroke="#328f88"/><path d="M18 304 320 143 622 304 320 465Z" fill="url(#grid)"/></g>').join('')
 const mesh=lines.map(({path,down,i})=>{
  const bottom=(320+302*(1-i/52)).toFixed(1)+','+(312+161*i/52).toFixed(1)+' '+(320-302*i/52).toFixed(1)+','+(151+161*i/52).toFixed(1)
  return '<path d="M'+path+' '+bottom+'Z" fill="url(#face)" stroke="'+(i%5?'#46c5b3':'#a0ffe0')+'" stroke-width="'+(i%5?'.77':'1.35')+'"/>'+(i<52?'<path d="'+down+'" stroke="#74e6cf" opacity=".6" stroke-width=".65"/>':'')
 }).join('')
 const defs=`<defs>
 <linearGradient id="face" x2="0" y2="1"><stop stop-color="#146565"/><stop offset="1" stop-color="#071c27"/></linearGradient>
 <pattern id="grid" width="40" height="21.33" patternUnits="userSpaceOnUse"><path d="M0 0L40 21.33M0 21.33L40 0" stroke="#5bcbb9" stroke-width=".6" opacity=".55"/></pattern>
 </defs>`
 return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 550">'+defs+layers+mesh+'</svg>',{headers:{'Content-Type':'image/svg+xml'}})
}
