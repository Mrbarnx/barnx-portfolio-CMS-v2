/** A series of cut-paper studies drawn in the same ink as the portrait. */
export function EditionArt({kind}:{kind:string}){
  const modes=['stack','ribbon','iris','stair','fan','print'];
  const series:Record<string,string>={projects:'stack',services:'ribbon',skills:'fan',impact:'stair',experience:'stair',quote:'print',capabilities:'iris','barnx-studio':'fan',prompts:'print','automation-systems':'ribbon','learning-paths':'stack',resources:'iris','not-found':'iris',demo:'ribbon'};
  const mode=Object.prototype.hasOwnProperty.call(series,kind)?series[kind]:modes[Array.from(kind).reduce((n,c)=>n+c.charCodeAt(0),0)%modes.length];
  const ink='#0b0c10', paper='#fafafa',blue='#153ff2';
  const count=({stack:9,ribbon:26,iris:22,stair:8,fan:16,print:5})[mode]??9;
  return <svg className="bxPlate" viewBox={mode==='ribbon'?'-45 -12 510 360':'0 0 420 330'} fill="none" aria-hidden="true" focusable="false">
    <g strokeWidth="1.5" strokeLinejoin="round">
      {Array.from({length:count},(_,i)=>{
        const t=i/(count-1);
        const color=i===count-1?blue:i%3===0?ink:paper;
        switch(mode){
          case 'stack': return <g key={i} transform={`translate(210 ${245-i*20})`}>
            <path d="M-158 0 0-71 158 0 158 6 0 78-158 6Z" fill={ink} stroke={ink}/>
            <path d="M-158 0 0-71 158 0 0 71Z" fill={color} stroke={ink}/>
            <path d="M-55 0 0-25 55 0 0 25Z" fill={color===paper?blue:paper}/>
          </g>;
          case 'ribbon': return <rect key={i} width="112" height="183" x="-56" y="-92" rx="15" transform={`translate(${67+t*286} ${163+Math.sin(t*6.28)*49}) rotate(${t*180-42})`} stroke={ink} fill={i<8?ink:i<17?blue:paper} style={{stroke:i<8?paper:ink}}/>;
          case 'stair': return <g key={i} transform={`translate(${70+i*39} ${213-i*24})`} stroke={ink}>
            <path fill={i>4?blue:ink} d="M-42 0 0-21 42 0 42 59 0 80-42 59Z"/>
            <path fill={i>4?paper:blue} d="M-42 0 0-21 42 0 0 21Z"/><path stroke={paper} d="M0 22v56"/>
          </g>;
          case 'fan': return <path key={i} transform={`rotate(${i*12-90} 210 244)`} d="M210 244 182 79 238 47 235 244Z" fill={t<.32?ink:t<.68?blue:paper} stroke={t<.65?paper:ink}/>;
          case 'print': return <g key={i} transform={`translate(${172+i*18} ${142+i*12}) rotate(${-21+8*i})`} stroke={ink}>
            <rect x="-88" y="-110" width="176" height="220" rx="8" fill={color}/>
            <path d="M-59-79h112M-59-65h70M-59 76h112" stroke={paper} strokeWidth="4"/>
            <path d="M-41 44 39-36m-60 0h60v60" stroke={paper} strokeWidth="14"/>
          </g>;
          default:return <path key={i} transform={`rotate(${360*t*(count-1)/count} 210 165)`} d="M211 113 154 36 200 13 237 112Z" fill={i%6===0?ink:blue} stroke={paper}/>;
        }
      })}
    </g>
  </svg>;
}
