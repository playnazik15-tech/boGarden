const icons = {
  shop:['..#########..','.#aabbabb aa#.'.replace(' ',''),'#eaabbaabbae#','#eaabbaabbae#','#ffaaccaacff#','.##.##.##.##.','.#e#.....#e#.','.#f#.....#f#.','#############','#eeeeeeeeeee#','.#fffffffff#.','.#dddeeeddd#.','.###########.'],
  sprout: ['.............','.........###.','.......##aa##','......#abbcb#','.####.#bbcc#.', '#aaab##bcdd#.','#bbbcc#cd##..','.#ccd##c#....','..###.#b#....','......#b#....','.....##c##...','...##eeeff##.','..##########.'],
  bag: ['.....###.....','....#...#....','...#######...','..#aabbbbc#..','.#abbbbbccc#.','.#bbcccccdd#.','.#bccaeacdd#.','##c#######d##','#c#aaaabbb#d#','#c#bbbeccc#d#','#d#bccfccc#d#','.##cdddddd##.','..#########..'],
  gear: ['.....###.....','..##.#a# .##..'.replace(' ',''),'.#aa#bb b#aa#.'.replace(' ',''),'.#abbbbbbbc#.','..#bb###bc#..','##bb#...#bc##','#aab#...#bcc#','##cb#...#bc##','..#cb###bc#..','.#acbbbbbbc#.','.#cc#ccc#cc#.','..##.#c#.##..','.....###.....'],
  sound:['.............','......#......','.....##...#..','....###....#.','.######..#..#','.######...#.#','.######...#.#','.######...#.#','.######..#..#','....###....#.','.....##...#..','......#......','.............'],
  full:['.............','.####...####.','.#.........#.','.#.........#.','.#.........#.','.............','.............','.............','.#.........#.','.#.........#.','.#.........#.','.####...####.','.............'],
  close:['#.......#','.#.....#.','..#...#..','...#.#...','....#....','...#.#...','..#...#..','.#.....#.','#.......#']
}
export function Icon({name}:{name:keyof typeof icons}) {
 const colors:Record<string,string>={'#':['sound','full','close'].includes(name)?'currentColor':'#190d35', ...(name==='sprout'?{a:'#e3ff95',b:'#91f778',c:'#3ed47e',d:'#1b9172',e:'#e89869',f:'#955377'}:name==='bag'?{a:'#ffd0ee',b:'#fa8dd6',c:'#d85cbd',d:'#943c99'}:{a:'#fff0ff',b:'#d5b6ff',c:'#a17ae4',d:'#65439f',e:'#ffdf75',f:'#d08041'})}
 return <svg aria-hidden="true" viewBox={`0 0 ${icons[name].length} ${icons[name].length}`} shapeRendering="crispEdges">{icons[name].map((row,y)=>[...row].map((p,x)=>p!=='.'&&<rect key={`${x}:${y}`} x={x} y={y} width="1" height="1" fill={colors[p]}/>))}</svg>
}
export function PotArt(){return <svg className="pot" viewBox="0 0 42 34" shapeRendering="crispEdges" aria-hidden="true">
 <path fill="#200e35" d="M6 1h30v1h3v2h2v9h-2v2h-2v5h-1v5h-1v5h-2v2h-3v1H12v-1H9v-2H7v-5H6v-5H5v-5H3v-2H1V4h2V2h3z"/>
 <path fill="#8c365b" d="M7 12h28v8h-1v5h-1v4h-2v1H11v-1H9v-4H8v-5H7z"/>
 <path fill="#d95950" d="M8 15h23v6h-1v5h-1v3H12v-1h-2v-5H9v-5H8z"/>
 <path fill="#f68255" d="M9 16h16v11H13v-1h-2v-5h-1v-3H9z"/>
 <path fill="#ffac66" d="M10 16h4v4h-1v3h-2v-4h-1zM14 22h1v2h-1z"/>
 <path fill="#9e3952" d="M6 12h29v4H7z"/>
 <path fill="#b3495d" d="M3 6h36v6h-3v2H6v-1H3z"/>
 <path fill="#f5805c" d="M3 6h31v6H8v-1H3z"/>
 <path fill="#ffb06b" d="M4 7h7v4H5zM12 9h2v2h-2z"/>
 <path fill="#ffc488" d="M7 2h28v1h3v2h1v2h-3v1h-6v1H12V8H6V7H3V5h1V3h3z"/>
 <path fill="#fff1b0" d="M4 5h5v1H6v1H4zM8 7h8v1H8zM28 7h4v1h-4z"/>
 <path fill="#391935" d="M10 3h22v1h4v2h-4v1H10V6H6V4h4z"/>
 <path fill="#78384a" d="M8 5h4V4h3v1h3V3h5v2h5V4h3v1h3v1h-5v1H13V6H8z"/>
 <path fill="#bc6b56" d="M11 5h2v1h-2zM19 4h3v1h-3zM26 6h2v1h-2zM30 5h1v1h-1z"/>
 <path fill="#ad4351" d="M20 17h2v2h2v1h2v3h-2v2h-2v2h-2v-2h-2v-2h-2v-3h2v-1h2z"/>
 <path fill="#ffdb71" d="M20 17h2v2h1v1h2v2h-2v1h-1v2h-2v-2h-1v-1h-2v-2h2v-1h1z"/><path fill="#fff4bf" d="M20 19h2v3h-2z"/>
</svg>}
export function Shelf(){return <svg className="shelf" viewBox="0 0 240 40" shapeRendering="crispEdges" aria-hidden="true">
 <path fill="#180d31" d="M6 0h228v2h2v2h2v2h2v8h-3v2H3v-2H0V6h2V4h2V2h2z"/>
 <path fill="#b367db" d="M7 1h226v2h2v2h2v2H3V5h2V3h2z"/>
 <path fill="#8245a9" d="M8 3h224v2H8z"/>
 <path fill="#542666" d="M2 7h236v6H2z"/><path fill="#8b438b" d="M2 8h236v2H2zM6 11h27v1H6zM74 12h48v1H74zM147 11h28v1h-28zM205 12h24v1h-24z"/>
 <path fill="#ffafed" d="M2 6h236v1H2z"/><path fill="#d073df" d="M4 7h232v1H4z"/>
 {[0,1].map(i=><g key={i} transform={i?'translate(240 0) scale(-1 1)':''}>
 <path fill="#211638" d="M6 12h9v7h8v3h-4v3h-4v3H6z"/><path fill="#693577" d="M8 15h4v11H8zM12 16h7v3h-4v3h-3z"/>
 <path stroke="#3c2970" strokeWidth="2" fill="none" d="M1 35V14L7 6h13l4 6v12"/>
 {[[0,12],[5,7],[10,6],[16,7],[20,10],[23,15],[22,21],[2,18],[0,24],[2,30],[0,35],[28,9],[33,7]].map(([x,y],n)=><g key={n} transform={`translate(${x} ${y}) scale(${n%2?-1:1} 1)`}>
 <path fill="#21113e" d="M-1 0h6v2h2v5H2V5h-3z"/><path fill={n%3?'#7549bc':'#ac64e5'} d="M0 1h4v1h2v4H3V4H0z"/><path fill="#e095ff" d="M1 1h3v1H1zM4 2h1v1H4z"/>
 </g>)}
 </g>)}
</svg>}
