'use client';

import { useEffect, useRef } from 'react';
import { hasConsent } from '@/lib/cookies';
import { mountSeries } from './episode-player';

const videos = ['9ny5jGz4hWs','7tmwEpLK4bA','o5ThbD6bNi0','m1rV-_l_QRQ','3pSz7-TCE-U'];
const number = (i:number)=>String(i+1).padStart(2,'0');
export function Series({chapters}:{chapters:string[][]}) {
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const node=root.current!;
    let once=false;
    const enable=()=>{once=true;window.dispatchEvent(new Event('seriesConsent'));};
    const reset=()=>{once=false;window.dispatchEvent(new Event('seriesConsent'));};
    const gate=node.querySelector('button[data-gate]')!;
    gate.addEventListener('click',enable);
    window.addEventListener('cookieConsentChanged',reset);
    const cleanup=mountSeries(node,()=>once || hasConsent('marketing'),'seriesConsent');
    return ()=>{cleanup();gate.removeEventListener('click',enable);window.removeEventListener('cookieConsentChanged',reset);};
  },[]);
  return <div data-series ref={root} className="mt-10 grid items-center gap-8 md:grid-cols-[.8fr_1.2fr] lg:gap-16">
    <div className="mx-auto w-full max-w-[clamp(210px,37svh,425px)]">
      <div data-screen className="relative aspect-[9/16] overflow-hidden bg-[#171612] text-white">
        <img src="/miniseries/01.webp" alt={chapters[0][0]} loading="lazy" className="absolute inset-0 h-full w-full object-cover"/>
        <div data-frame className="[&_iframe]:absolute [&_iframe]:inset-0 [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:border-0" />
        <button type="button" data-gate className="absolute inset-0 cursor-pointer bg-gradient-to-t from-black via-black/40 to-transparent p-6 text-left">
          <span className="absolute inset-x-6 bottom-7">
            <strong className="block text-xl font-black tracking-tight">Ver la serie</strong>
            <span className="mt-2 block text-sm">Permitir YouTube solo en esta página</span>
          </span>
        </button>
      </div>
      <div data-player-controls hidden className="bg-[#171612] text-sm font-bold text-white [&:not([hidden])]:flex">
        <button type="button" data-play className="min-h-11 flex-1 cursor-pointer hover:bg-[#ff5a2a] hover:text-black">Pausar</button>
        <button type="button" data-sound className="min-h-11 flex-1 cursor-pointer border-l border-white/30 hover:bg-[#ff5a2a] hover:text-black">Activar sonido</button>
      </div>
      <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm">
        <strong data-now aria-live="polite">01 / 05 · {chapters[0][0]}</strong>
        <a data-youtube-link className="underline underline-offset-4" href={'https://youtu.be/'+videos[0]} target="_blank" rel="noopener noreferrer">Abrir en YouTube ↗</a>
      </div>
    </div>
    <div className="border-b border-[#171612]/20">{chapters.map(([name, lesson, text], i) =>
      <button key={name} type="button" data-chapter={i} data-title={name} data-video={videos[i]} data-poster={'/miniseries/'+number(i)+'.webp'}
        aria-pressed={i===0}
        className="group grid w-full cursor-pointer grid-cols-[52px_1fr] items-center gap-4 border-t border-[#171612]/20 px-3 py-4 text-left hover:outline-2 hover:outline-[#ff5a2a] aria-pressed:bg-[#171612] aria-pressed:text-[#f2eee5] sm:grid-cols-[78px_1fr] lg:gap-6 lg:p-5">
        <img src={'/miniseries/'+number(i)+'.webp'} alt="" loading="lazy" width="810" height="1440" className="aspect-[3/4] w-full object-cover"/>
        <span>
          <span className="block font-mono text-[11px] font-bold uppercase tracking-[.08em] text-[#ab3012] group-aria-pressed:text-[#ff825b]">▶ {number(i)} / {name}</span>
          <strong className="mt-1 block text-xl font-black leading-tight tracking-[-.04em] lg:text-2xl">{lesson}</strong>
          <span className="mt-1 block text-sm leading-5 opacity-80 lg:text-base">{text}</span>
        </span>
      </button>)}</div>
  </div>;
}
