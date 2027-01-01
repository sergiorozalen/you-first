// Irreflection Games: the ink look, drawing side. Everything is printed twice, in pink and in blue.
const INK=(()=>{
const PINK='#ff4f7b',BLUE='#1f49d8',SKY='#6d8cf0';
// Rough edges, dots and pinholes, shared by every drawing on the page.
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="4" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="5" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="9" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 9 0 0 0 -1.9" result="h"/><feComposite in="d" in2="h" operator="in"/></filter>
<pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="3.5" cy="3.5" r="2.2" fill="${BLUE}"/></pattern>
<pattern id="dots2" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="3.5" cy="3.5" r="2.9" fill="${BLUE}"/></pattern></defs></svg>`);
const blot=c=>`<g fill="${c}"><path d="M0-44Q22-52 30-34 54-34 46-10 66 6 42 18 44 44 18 38 4 58-12 40-40 48-36 20-62 10-42-8-52-36-24-34-16-52 0-44Z"/><circle cx="66" cy="-30" r="6"/><circle cx="78" cy="-14" r="3"/><circle cx="-60" cy="38" r="7"/><circle cx="-74" cy="52" r="3.5"/><circle cx="26" cy="60" r="5"/><circle cx="58" cy="44" r="3"/><circle cx="-20" cy="-66" r="4"/></g>`;
// 64 by 64. a: the shape, pink inside and outlined in blue. b: details, blue only.
const ICON={
Medicine:['M10 38 38 10Q46 4 54 10 60 18 54 26L26 54Q18 60 10 54 4 46 10 38Z','M24 24 40 40M40 18Q45 15 48 18'],
Psychology:['M22 60V48Q8 42 8 26 10 6 32 6 52 6 54 24L60 34 54 37V46Q52 51 42 49V60Z','M30 32Q24 26 30 20 38 16 42 23 43 31 35 31 31 27 36 25'],
Society:['M4 58Q4 38 16 38 24 38 26 44 30 34 40 36 60 36 60 58ZM16 18A8 8 0 1 1 16 34 8 8 0 1 1 16 18ZM42 10A10 10 0 1 1 42 30 10 10 0 1 1 42 10Z','M28 58V48'],
History:['M6 22 32 6 58 22V28H6ZM12 28H22V50H12ZM27 28H37V50H27ZM42 28H52V50H42ZM6 50H58V58H6Z',''],
Justice:['M29 10H35V50H46V58H18V50H29ZM4 36H26Q24 46 15 46 6 46 4 36ZM38 36H60Q58 46 49 46 40 46 38 36Z','M10 16H54M15 16 6 36M15 16 24 36M49 16 40 36M49 16 58 36'],
'Tech and AI':['M10 20H54V54H10ZM20 32A5 5 0 1 0 20 42 5 5 0 1 0 20 32ZM44 32A5 5 0 1 0 44 42 5 5 0 1 0 44 32Z','M32 20V8M27 7H37M24 48H40M4 32V42M60 32V42'],
Couples:['M22 22A17 17 0 1 0 22 56 17 17 0 1 0 22 22ZM22 30A9 9 0 1 1 22 48 9 9 0 1 1 22 30ZM44 22A17 17 0 1 0 44 56 17 17 0 1 0 44 22ZM44 30A9 9 0 1 1 44 48 9 9 0 1 1 44 30Z','M38 14 44 6 50 14 44 21Z'],
Family:['M4 32 32 8 60 32H52V58H12V32Z','M26 58V42H38V58M44 18V8H51V24'],
Money:['M32 6A26 26 0 1 1 32 58 26 26 0 1 1 32 6Z','M40 22Q34 16 27 20 23 26 32 31 42 36 38 43 31 48 23 41M32 12V52'],
Friends:['M6 12H28L25 56H9ZM36 12H58L55 56H39Z','M8 26H26M38 34H56M30 6 32 1M36 7 41 3'],
Love:['M32 56Q4 38 6 20 10 6 22 8 30 10 32 18 34 10 42 8 54 6 58 20 60 38 32 56Z','M16 22Q17 16 22 16'],
'Study and work':['M8 56 12 40 44 8Q48 4 54 10 60 16 56 20L24 52Z','M12 40 24 52M39 13 51 25']};
// The games
ICON.mic=['M44 4A16 16 0 1 1 44 36 16 16 0 1 1 44 4ZM29 27 37 35 13 58Q9 61 6 58 3 55 6 51Z','M32 12 52 32M44 4 60 20M29 20 44 35'];
ICON.book=['M12 6H52V58H12Q6 58 6 52V12Q6 6 12 6Z','M6 52Q6 46 12 46H52M20 17H42M20 26H34'];
ICON.clap=['M6 28H58V58H6ZM5 16 54 5 57 15 8 27Z','M17 14 25 23M31 10 39 19M44 8 51 16M27 37 38 43 27 50Z'];
ICON.rings=['M22 24A17 17 0 1 0 22 58 17 17 0 1 0 22 24ZM22 32A9 9 0 1 1 22 50 9 9 0 1 1 22 32ZM44 24A17 17 0 1 0 44 58 17 17 0 1 0 44 24ZM44 32A9 9 0 1 1 44 50 9 9 0 1 1 44 32Z','M37 14 41 7H47L51 14 44 23Z'];
const icon=k=>{const [a,b]=ICON[k];return`<svg class="icon" viewBox="-4 -4 74 74" aria-hidden="true"><path d="${a}" fill="${PINK}" fill-rule="evenodd" transform="translate(4 4)"/><path d="${a}${b}" fill="none" stroke="${BLUE}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" style="mix-blend-mode:multiply"/></svg>`};
const HEAD='M-10 262-6 208Q-70 190-74 112-76 20 20 14 92 12 104 72L108 96 132 126Q136 134 122 137L118 138 126 150 98 158 122 176 112 188Q112 212 84 212L70 210 78 262Z';
const head=(c,d)=>`<path d="${HEAD}" fill="${c}"/><path d="M-10 262-6 208Q-70 190-74 112-76 60-40 34-44 120 8 150 40 170 34 262Z" fill="url(#${d})"/><circle cx="80" cy="88" r="13" fill="#f3f5f1"/><circle cx="86" cy="89" r="6" fill="${c}"/>`;
const heads=`<svg class="heads" viewBox="0 0 390 370" role="img" aria-label="Two people arguing, printed one over the other"><g filter="url(#rough)" style="mix-blend-mode:multiply"><g transform="translate(112 -4) scale(1.32)">${head(PINK,'dots')}</g></g><g filter="url(#rough)" style="mix-blend-mode:multiply"><g transform="translate(284 18) scale(-1.32 1.32)">${head(SKY,'dots2')}</g></g></svg>`;
// Titles are printed twice: the second pass reads its words from data-t.
const twice=()=>{for(const e of document.querySelectorAll('h1,h2,.dbl'))if(e.dataset.t!==e.textContent)e.dataset.t=e.textContent};
twice();new MutationObserver(twice).observe(document.body,{childList:true,subtree:true,characterData:true});
return{PINK,BLUE,blot,icon,heads};
})();
