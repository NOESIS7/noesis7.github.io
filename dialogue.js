/* Original RPG-style dialogue renderer. */
(()=>{"use strict";
let mode="normal";try{const p=sessionStorage.getItem("zenithDialogueSpeed");if(["normal","fast","instant"].includes(p))mode=p}catch{}
const style=document.createElement("style");style.textContent=".zenith-dialogue-controls{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:8px;margin:8px 0;font:11px/1.5 monospace;color:#bfaad8}.zenith-dialogue-controls button,.zenith-dialogue-controls select{font:inherit;border:1px solid #634c80;background:#130d1d;color:#e2d3f6;padding:7px 10px;cursor:pointer}.zenith-dialogue-controls button[hidden]{display:none!important}.zenith-speaking::after{content:'▌';color:#c6a0ef;margin-left:3px}.zenith-dialogue-controls label{display:flex;align-items:center;gap:8px}.zenith-dialogue-controls [data-next]{color:#d7bcf5}";document.head.append(style);
const bar=document.createElement("div");bar.className="zenith-dialogue-controls";bar.innerHTML='<label>TEXTO <select aria-label="Velocidade do diálogo"><option value="normal">Normal</option><option value="fast">Rápido</option><option value="instant">Instantâneo</option></select></label><button type="button" data-skip hidden>REVELAR TEXTO</button>';
const host=document.querySelector("#messages")||document.querySelector("#voice");if(!host)return;host.after(bar);const speed=bar.querySelector("select"),skip=bar.querySelector("[data-skip]");speed.value=mode;
let current=null;
function finish(job,complete){if(current!==job)return;clearTimeout(job.timer);job.node.classList.remove("zenith-speaking");if(complete){job.node.textContent=job.text;if(job.scroll)job.scroll();}current=null;skip.hidden=true;job.resolve(complete)}
function cancel(){if(current)finish(current,false)}
function reveal(){if(current)finish(current,true)}
speed.onchange=()=>{mode=speed.value;try{sessionStorage.setItem("zenithDialogueSpeed",mode)}catch{}if(mode==="instant")reveal()};
skip.onclick=reveal;
document.addEventListener("keydown",e=>{if(!current||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.closest?.("input,textarea,select,button,a,[contenteditable]"))return;if(e.key===" "||e.key==="Enter"){e.preventDefault();reveal()}});
function delay(ch){if(/[.!?…\n]/u.test(ch))return mode==="fast"?100:310;if(/[,;:]/u.test(ch))return mode==="fast"?50:160;return mode==="fast"?21:ch===" "?29:48}
function play(node,text,scroll){cancel();text=String(text);node.textContent="";if(mode==="instant"){node.textContent=text;if(scroll)scroll();return Promise.resolve(true)}return new Promise(resolve=>{const job={node,text,letters:Array.from(text),i:0,timer:0,scroll,resolve};current=job;node.classList.add("zenith-speaking");skip.hidden=false;function tick(){if(current!==job)return;if(job.i>=job.letters.length){finish(job,true);return}const ch=job.letters[job.i++];node.textContent+=ch;window.ZenithAudio?.voice(ch);if(scroll)scroll();job.timer=setTimeout(tick,delay(ch))}job.timer=setTimeout(tick,180)})}
window.ZenithDialogue={play,cancel,reveal};
})();