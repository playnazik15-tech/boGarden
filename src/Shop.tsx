import {useState, type CSSProperties} from 'react'
import {rarity,seeds,gardenSource,type Garden,type Item} from './garden'
import {Icon} from './Art'

function tint(item:Item){return {'--tier':rarity[item.rarity].color} as CSSProperties}
function Packet(){return <svg className="packet" viewBox="0 0 30 30" shapeRendering="crispEdges" aria-hidden="true">
 <path fill="#1c102d" d="M4 1h22v6h-1v15h1v7H4v-7h1V7H4z"/>
 <path fill="#b46544" d="M5 2h20v4h-1v17h1v5H5v-5h1V6H5z"/>
 <path fill="#ffc578" d="M6 2h18v3H6zM7 7h15v15H7zM6 24h18v3H6z"/>
 <path fill="#fff0aa" d="M7 7h3v13H7zM6 2h16v1H6zm0 22h13v1H6z"/>
 <path fill="#693448" d="M6 5h18v1H6zm0 17h18v1H6zM9 9h12v11H9z"/>
 <path fill="currentColor" d="M10 10h10v9H10zM7 3h2v1H7zm4 0h2v1h-2zm4 0h2v1h-2zm4 0h2v1h-2z"/>
 <path fill="#61304b" d="M16 11h2v5h-1v1h-1v1h-4v-1h-1v-3h1v-1h2v-1h2z"/><path fill="#ce7942" d="M16 12h1v3h-1v1h-1v1h-3v-3h2v-1h2z"/><path fill="#fff4bd" d="M13 14h2v1h-1v1h-1z"/>
 <path fill="#fff" d="M24 9h1v2h2v1h-2v2h-1v-2h-2v-1h2zM3 17h1v1h1v1H4v1H3v-1H2v-1h1z"/>
</svg>}
function Money({value}:{value:number}){return <span className="money"><i/>{value}</span>}
export function Shop({garden,update}:{garden:Garden;update:(next:Garden)=>void}){
 const [choice,choose]=useState<Item|null>(null)
 return <section className="shop" aria-label="Магазин">
   <div className="stall"><div className="balance" aria-label={`Монеты: ${garden.coins}`}><Money value={garden.coins}/></div></div>
   <div className="stock panel">{seeds.map(item=><button className="offer" style={tint(item)} key={item.id} onClick={()=>choose(item)}>
     <Packet/><span>{rarity[item.rarity].label}<br/>семена</span><Money value={item.price}/>
   </button>)}</div>
   {choice&&<div className="overlay fixed inset-0 grid place-items-center" onClick={()=>choose(null)}><section className="panel purchase" role="dialog" aria-modal="true" aria-label={choice.name} style={tint(choice)} onClick={e=>e.stopPropagation()}>
     <button className="dismiss" aria-label="Закрыть" onClick={()=>choose(null)}><Icon name="close"/></button><Packet/>{choice.name}
     <button autoFocus className="buy" disabled={garden.coins<choice.price} onClick={async()=>{update(await gardenSource.buy(choice.id));choose(null)}}>{garden.coins<choice.price?'Не хватает монет':'Купить'} <Money value={choice.price}/></button>
   </section></div>}
 </section>
}
export function Inventory({garden,highlight}:{garden:Garden;highlight:boolean}){
 const [active,setActive]=useState<number|null>(null)
 const pick=(slot:number)=>setActive(slot===active?null:slot)
 return <aside className={`panel inventory ${highlight?'chosen':''}`} id="inventory">
   <h2><button className="flex items-center justify-center" onClick={()=>setActive(active===null?0:null)}><Icon name="bag"/>Инвентарь</button></h2>
   <div className="slots grid grid-cols-3">{Array.from({length:15},(_,i)=>{
     const stack=garden.inventory.find(v=>v.slot===i),item=seeds.find(s=>s.id===stack?.item_id)
     return <button key={i} style={item?tint(item):undefined} aria-label={item?.name??`Ячейка ${i+1}`} aria-pressed={active===i} onClick={()=>pick(i)}>
       {item&&<><Packet/><b>{stack?.quantity}</b><span>{item.name}</span></>}
     </button>
   })}</div>
 </aside>
}
