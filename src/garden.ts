export const rarity = {
 common: {label:'Обычные',color:'#65f692'},
 rare: {label:'Редкие',color:'#55aaff'},
 epic: {label:'Эпические',color:'#c679ff'},
 legendary: {label:'Легендарные',color:'#ffdc48'},
 divine: {label:'Божественные',color:'#ffffff'}
}
export type Item = {id:string; rarity:keyof typeof rarity; price:number; name:string}
export const seeds:Item[] = (Object.keys(rarity) as (keyof typeof rarity)[]).map((key,i)=>({id:`seed_${key}`,rarity:key,price:[10,35,90,220,500][i],name:`${rarity[key].label} семена`}))
export type Pot = {slot: number; plant_id: string | null; planted_at: string | null}
export type InventoryItem = {slot: number; item_id: string; quantity: number}
export type Garden = {pots: Pot[]; inventory: InventoryItem[]; coins:number}
export interface GardenSource { load(): Promise<Garden>; buy(item_id:string):Promise<Garden> }
const key='bo-garden-v1'
function read():Garden {
 const stored=localStorage.getItem(key)
 return stored?JSON.parse(stored):{pots:Array.from({ length: 6 }, (_, slot) => ({slot, plant_id: null, planted_at: null})),inventory:[],coins:1000}
}
export const gardenSource: GardenSource = {
 async load(){return read()},
 async buy(item_id){
   const garden=read(), item=seeds.find(s=>s.id===item_id)
   if(!item || garden.coins<item.price)return garden
   const stack=garden.inventory.find(v=>v.item_id===item_id)
   if(stack) stack.quantity++
   else {
     const slot=Array.from({length:15},(_,i)=>i).find(i=>!garden.inventory.some(v=>v.slot===i))
     if(slot===undefined)return garden
     garden.inventory.push({slot,item_id,quantity:1})
   }
   garden.coins-=item.price
   localStorage.setItem(key,JSON.stringify(garden))
   return garden
 }
}
