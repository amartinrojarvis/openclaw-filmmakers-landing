// One player per page. Keep all remote resources behind the site's consent manager.
type Player = { pauseVideo():void; playVideo():void; isMuted():boolean; mute():void; unMute():void; getPlayerState():number; destroy():void };
type Api = { Player: new (frame: HTMLIFrameElement, options: {
  events: { onReady: (e:{target:Player})=>void; onStateChange:(e:{data:number})=>void }
}) => Player };
type Host = Window & {YT?: Api; onYouTubeIframeAPIReady?:()=>void};
let loading: Promise<Api> | undefined;
function api() {
  const host = window as Host;
  if (host.YT?.Player) return Promise.resolve(host.YT);
  return loading ??= new Promise<Api>((resolve,reject)=>{
    const earlier = host.onYouTubeIframeAPIReady;
    host.onYouTubeIframeAPIReady = () => {
      if (host.YT?.Player) resolve(host.YT);
      earlier?.();
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => { loading = undefined; reject(new Error('YouTube API')); };
    document.head.append(script);
  });
}

export function mountSeries(root:HTMLElement, allowed:()=>boolean, consentEvent:string) {
  const screen = root.querySelector<HTMLElement>('[data-screen]')!;
  const mount = root.querySelector<HTMLElement>('[data-frame]')!;
  const poster = screen.querySelector('img')!;
  const gate = root.querySelector<HTMLButtonElement>('[data-gate]')!;
  const link = root.querySelector<HTMLAnchorElement>('[data-youtube-link]')!;
  const rows = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-chapter]'));
  const signal = new AbortController();
  const options = {signal:signal.signal};
  let active = 0, visible = false, playing = false, resume = false;
  let player: Player | undefined;
  const controls = root.querySelector<HTMLElement>('[data-player-controls]')!;
  const sound = root.querySelector<HTMLButtonElement>('[data-sound]')!;
  const play = root.querySelector<HTMLButtonElement>('[data-play]')!;
  let timer: number | undefined;
  function labels(){
    if (!player) return;
    const state=player.getPlayerState();
    const audioLabel=player.isMuted() ? 'Activar sonido' : 'Silenciar';
    const playLabel=state===1 || state===3 ? 'Pausar' : 'Reproducir';
    if (sound.textContent!==audioLabel) sound.textContent=audioLabel;
    if (play.textContent!==playLabel) play.textContent=playLabel;
  }
  play.addEventListener('click',()=>{
    if (!player) return;
    resume=false;
    if ([1,3].includes(player.getPlayerState())) player.pauseVideo();
    else player.playVideo();
  },options);
  sound.addEventListener('click',()=>{
    if (!player) return;
    if (player.isMuted()) player.unMute();
    else player.mute();
  },options);
  const onscreen = () => visible && !document.hidden;
  function clear(){
    window.clearInterval(timer);
    controls.hidden=true;
    playing = resume = false;
    player?.destroy();
    player = undefined;
    mount.replaceChildren();
  }
  function sync(){
    const consent = allowed();
    gate.hidden = consent;
    if (!consent) { clear(); return; }
    if (!onscreen()) {
      if (playing && player) { resume = true; player.pauseVideo(); }
      return;
    }
    if (mount.firstChild) {
      if (resume && player) { resume = false; player.playVideo(); }
      return;
    }
    const row = rows[active];
    const frame = document.createElement('iframe');
    const params = new URLSearchParams({autoplay:'1',mute:'1',controls:'1',playsinline:'1',rel:'0',enablejsapi:'1',origin:location.origin});
    frame.title = 'Fuera de plano · '+row.dataset.title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/'+row.dataset.video+'?'+params;
    mount.append(frame);
    // The native controls remain available if a browser blocks the optional API.
    api().then(YT=>{
      if (!frame.isConnected || !allowed()) return;
      new YT.Player(frame,{events:{
        onReady:({target})=>{
          if (!frame.isConnected) return;
          player=target;
          controls.hidden=false;
          labels();
          // YouTube does not provide a public volume change event.
          timer=window.setInterval(labels,400);
          if (!onscreen()) {resume=true;target.pauseVideo();}
        },
        onStateChange:({data})=>{
          if (!frame.isConnected) return;
          playing=data===1;
          labels();
          if (playing && !onscreen()) sync();
          if (data===0 && active+1<rows.length && onscreen()) select(active+1);
        }
      }});
    }).catch(()=>{ /* The iframe works independently. */ });
  }
  function select(index:number){
    clear();
    active=index;
    const row=rows[index];
    rows.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    poster.src = row.dataset.poster!;
    poster.alt = row.dataset.title!;
    link.href = 'https://youtu.be/'+row.dataset.video;
    root.querySelector<HTMLElement>('[data-now]')!.textContent = String(index+1).padStart(2,'0')+' / 05 · '+row.dataset.title;
    sync();
  }
  rows.forEach((row,i)=>row.addEventListener('click',()=>{
    select(i);
    const box=screen.getBoundingClientRect();
    if (box.top<90 || box.bottom>innerHeight-65) screen.scrollIntoView({block:'center',behavior:'instant'});
  },options));
  const observer = new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=0.5;
    sync();
  },{threshold:[0,0.5,1]});
  window.addEventListener(consentEvent,sync,options);
  window.addEventListener('pageshow',sync,options);
  document.addEventListener('visibilitychange',sync,options);
  select(0);
  observer.observe(screen);
  return ()=>{signal.abort();observer.disconnect();clear();};
}
