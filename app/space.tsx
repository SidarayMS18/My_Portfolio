'use client';
import {useEffect,useRef} from 'react';
export default function Space({paused}:{paused:boolean}){
const ref=useRef<HTMLCanvasElement>(null);
useEffect(()=>{const canvas=ref.current;if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;const media=window.matchMedia('(prefers-reduced-motion: reduce)');let w=0,h=0,frame=0,t=0,last=0;let mx=0,my=0;let visible=true;
const points=Array.from({length:90},(_,i)=>({x:Math.sin(i*127.1)*1400,y:Math.cos(i*73.7)*1000,z:100+(i*137)%1000}));
const resize=()=>{w=canvas.clientWidth;h=canvas.clientHeight;const d=Math.min(window.devicePixelRatio,1.5);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)};
const draw=(now:number)=>{ctx.clearRect(0,0,w,h);if(!paused&&!media.matches)t+=Math.min(now-last,40)*.012;last=now;for(const p of points){const z=100+((p.z-t)%1000+1000)%1000;const s=550/(550+z);const x=w/2+(p.x+mx*25)*s,y=h/2+(p.y+my*20)*s;if(x<0||x>w||y<0||y>h)continue;ctx.fillStyle=`rgba(181,211,161,${.12+s*.28})`;ctx.beginPath();ctx.arc(x,y,s*1.5,0,Math.PI*2);ctx.fill()}if(!paused&&!media.matches&&visible)frame=requestAnimationFrame(draw)};
const pointer=(e:PointerEvent)=>{mx=e.clientX/window.innerWidth-.5;my=e.clientY/window.innerHeight-.5};const visibility=()=>{visible=!document.hidden;cancelAnimationFrame(frame);if(visible){last=performance.now();draw(last)}};const change=()=>{cancelAnimationFrame(frame);draw(performance.now())};const observer=new ResizeObserver(()=>{resize();if(paused||media.matches)draw(performance.now())});observer.observe(canvas);resize();draw(performance.now());window.addEventListener('pointermove',pointer,{passive:true});document.addEventListener('visibilitychange',visibility);media.addEventListener('change',change);return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',visibility);media.removeEventListener('change',change)};
},[paused]);return <canvas className="space-background" ref={ref} aria-hidden="true"/>;
}
