import {useEffect,useRef} from 'react'

// Project a moving, folded grid onto the portrait in perspective.
// The grid freezes offscreen and renders just one frame on small screens.
export default function Wave(){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
  const el=ref.current!,ctx=el.getContext('2d')
  if(!ctx)return
  const media=matchMedia('(prefers-reduced-motion: reduce), (max-width: 760px)')
  let frame=0,time=0,visible=false,x=0,y=0,w=0,h=0,last=0
  const move=(e:PointerEvent)=>{x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5}
  function render(){
   const c=ctx!
   c.clearRect(0,0,w,h)
   const n=Math.max(110,Math.floor(w/5.1))
   for(let row=0;row<48;row++){
    const v=row/47
    c.fillStyle=row%6===0?'#b7e5ff':row%3===0?'#609aff':'#2862ff'
    c.globalAlpha=.34+.63*Math.sin(v*Math.PI)
    c.beginPath()
    for(let i=0;i<n+12;i++){
     const u=(i-5)/n, phase=u*8+time+x*.65
     const z=1.15+.27*Math.cos(phase+v*3)
     const px=u*w+14*v*Math.sin(phase)
     const py=h*(.55+(.32*Math.sin(phase+v*1.75)+(v-.5)*.34+.11*Math.cos(phase*1.7-v*2)+y*.19)/z)
     const r=(row%6===0?1.2:.84)/z
     c.moveTo(px+r,py);c.arc(px,py,r,0,Math.PI*2)
    }
    c.fill()
   }
  }
  function tick(t:number){
   if(t-last>40){time+=Math.min(65,t-last)*.00018;last=t;render()}
   frame=requestAnimationFrame(tick)
  }
  function resize(){
   cancelAnimationFrame(frame)
   w=el.clientWidth;h=el.clientHeight
   const d=Math.min(1.5,devicePixelRatio)
   el.width=w*d;el.height=h*d;ctx!.setTransform(d,0,0,d,0,0);render()
   if(visible&&!media.matches&&!document.hidden)frame=requestAnimationFrame(tick)
  }
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;resize()})
  io.observe(el);resize()
  window.addEventListener('resize',resize);window.addEventListener('pointermove',move)
  document.addEventListener('visibilitychange',resize);media.addEventListener('change',resize)
  return ()=>{io.disconnect();cancelAnimationFrame(frame);window.removeEventListener('resize',resize);window.removeEventListener('pointermove',move);media.removeEventListener('change',resize);document.removeEventListener('visibilitychange',resize)}
 },[])
 return <canvas ref={ref} aria-hidden="true"/>
}
