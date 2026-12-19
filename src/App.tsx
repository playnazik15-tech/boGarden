import {useEffect, useState} from 'react'
import {Shop,Inventory} from './Shop'
import {Icon, PotArt, Shelf} from './Art'
import {gardenSource, type Garden} from './garden'

const stars = Array.from({length: 95},(_,i)=>({left:`${(i*61.943)%100}%`,top:`${(i*36.387)%100}%`,animationDelay:`-${i%7}s`,animationDuration:`${3+i%5}s`,width: i%4===0?'10px':'5px'}))
let audio: AudioContext | undefined
function chime(){
 if(!window.AudioContext) return
 audio ??= new AudioContext()
 const note=audio.createOscillator(), volume=audio.createGain(), now=audio.currentTime
 note.frequency.value=660
 note.frequency.setValueAtTime(880,now+.06)
 volume.gain.setValueAtTime(.045,now)
 volume.gain.exponentialRampToValueAtTime(.0001,now+.22)
 note.connect(volume).connect(audio.destination);note.start();note.stop(now+.23)
}
export default function App(){
 const [garden,setGarden]=useState<Garden>({pots:[], inventory:[],coins:0})
 const [selected,select]=useState<number|null>(null)
 const [settings,showSettings]=useState(false)
 const [tab,setTab]=useState('Сад')
 const [sound,setSound]=useState(localStorage.getItem('bo-sound')!=='off')
 const [motion,setMotion]=useState((localStorage.getItem('bo-motion')??(matchMedia('(prefers-reduced-motion: reduce)').matches?'off':'on'))==='on')
 const [expanded,expand]=useState(false)
 useEffect(()=>{gardenSource.load().then(setGarden)
 const reset=(e:KeyboardEvent)=>{if(e.key==='Escape'){if(settings)showSettings(false);else if(document.querySelector('.purchase'))document.querySelector<HTMLButtonElement>('.dismiss')?.click();else {select(null);setTab('Сад');expand(false)}}}
 window.addEventListener('keydown',reset);return ()=>window.removeEventListener('keydown',reset)},[settings])
 function navigate(next:string,slot:number|null=null){
   setTab(next);select(slot)
   if(next==='Инвентарь'&&innerWidth<=760) document.getElementById('inventory')?.scrollIntoView({behavior:motion?'smooth':'instant',block:'center'})
 }
 function toggleSound(){localStorage.setItem('bo-sound',sound?'off':'on');if(!sound)chime();setSound(!sound)}
 async function fullscreen(){
   if(expanded){expand(false);return}
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{expand(true)}
 }
 return <main className={`${motion?'':'still'} ${expanded?'expanded':''}`} onClickCapture={e=>{if(sound&&(e.target as Element).closest('button'))chime()}}>
   <div className="stars" aria-hidden="true">{stars.map((style,i)=><i key={i} style={style}/>)}</div>
   <div className="layout">
    <aside className="controls">
     <h1>bo<span>Garden</span></h1>
     <nav className="panel">
      {(['Сад','Магазин','Настройки'] as const).map((label,i)=><button key={label} className="nav flex items-center" aria-label={label} aria-pressed={label==='Сад'?tab!=='Магазин':tab===label} onClick={()=>label==='Настройки'?showSettings(true):navigate(label)}><Icon name={(['sprout','shop','gear'] as const)[i]}/><span>{label}</span></button>)}
      <div className="tools flex justify-center">
       <button aria-label="Звук" title="Звук" aria-pressed={sound} onClick={toggleSound} className={!sound?'mute':''}><Icon name="sound"/></button>
       <button aria-label="Полный экран" title="Полный экран" onClick={fullscreen}><Icon name="full"/></button>
      </div>
     </nav>
    </aside>
    {tab==='Магазин'?<Shop garden={garden} update={setGarden}/>:<section className="garden" aria-label="Сад">
      {[0,1].map(row=><div className="row" key={row}>
       <Shelf/>
       <div className="pots flex justify-around">{garden.pots.slice(row*3,row*3+3).map(p=><button key={p.slot} className="pot-button" aria-label={`Горшок ${p.slot+1}`} aria-pressed={selected===p.slot} onClick={()=>selected===p.slot?navigate('Сад'):navigate('Инвентарь',p.slot)}>
        <span className="plus" style={{animationDelay:`-${p.slot*.41}s`}}/><PotArt/>
       </button>)}</div>
      </div>)}
    </section>}
    <Inventory garden={garden} highlight={selected!==null}/>
   </div>
   {settings&&<div className="overlay fixed inset-0 grid place-items-center" onClick={()=>showSettings(false)}><section role="dialog" aria-modal="true" aria-label="Настройки" className="panel settings" onClick={e=>e.stopPropagation()}>
     <h2 className="flex items-center justify-between">Настройки<button autoFocus onClick={()=>showSettings(false)} aria-label="Закрыть"><Icon name="close"/></button></h2>
     <button className="setting" role="switch" aria-checked={sound} onClick={toggleSound}>Звук<i/></button>
     <button className="setting" role="switch" aria-checked={motion} onClick={()=>{localStorage.setItem('bo-motion',motion?'off':'on');setMotion(!motion)}}>Анимация<i/></button>
   </section></div>}
 </main>
}
