import {CanvasTexture,SRGBColorSpace} from 'three/webgpu';
import areas from '../data/areas.json';
export function makeDisplay(booth,edge,kind='poster') {
  const canvas=document.createElement('canvas');canvas.width=edge;canvas.height=kind==='fascia'?Math.round(edge/4):Math.round(edge*.625);
  const context=canvas.getContext('2d'),texture=new CanvasTexture(canvas);texture.colorSpace=SRGBColorSpace;
  texture.userData.estimatedBytes=canvas.width*canvas.height*4*4/3;
  const w=canvas.width,h=canvas.height;
  function draw(time=0){
    const c=context;c.fillStyle='#0b1019';c.fillRect(0,0,w,h);
    const glow=c.createRadialGradient(w*.75,h*.5,0,w*.75,h*.5,w*.7);glow.addColorStop(0,booth.color+'55');glow.addColorStop(1,'#0b101900');c.fillStyle=glow;c.fillRect(0,0,w,h);
    c.strokeStyle=booth.color;c.lineWidth=Math.max(1,w*.003);
    if(kind!=='fascia'){
      c.save();c.translate(w*.73,h*.48);c.rotate(time*.1);
      for(let i=0;i<5;i++){const r=w*(.06+i*.03);c.globalAlpha=.6-i*.08;
        if(['after-vespers','the-lethecary','plain-hunt'].includes(booth.id)){c.beginPath();c.ellipse(0,0,r,r*.7,0,0,Math.PI*2);c.stroke();}
        else if(['narrowgate','absolution','open-source'].includes(booth.id)){c.beginPath();c.moveTo(-r,r);c.lineTo(-r,-r);c.lineTo(r,-r);c.lineTo(r,r);c.stroke();}
        else if(booth.id==='daily-verse'){c.beginPath();c.moveTo(-r,-r*.4);c.lineTo(0,0);c.lineTo(r,-r*.4);c.moveTo(0,0);c.lineTo(0,r);c.stroke();}
        else c.strokeRect(-r,-r,r*2,r*2);
      }c.restore();
      c.globalAlpha=1;c.fillStyle=booth.color;c.font=`600 ${w*.025}px Arial`;c.fillText('MINNSACE / '+booth.position.toUpperCase(),w*.06,h*.12);
    }
    c.fillStyle='#f4f1e8';let size=w*.075;c.font=`700 ${size}px Arial`;
    while(c.measureText(booth.title.toUpperCase()).width>w*.88){size--;c.font=`700 ${size}px Arial`;}
    c.fillText(booth.title.toUpperCase(),w*.06,kind==='fascia'?h*.63:h*.63);
    if(kind!=='fascia'){c.fillStyle=booth.color;c.font=`${w*.028}px Arial`;c.fillText(booth.status.toUpperCase(),w*.06,h*.84);}
    c.fillStyle=booth.color;c.fillRect(w*.06,h*.95,w*.88,Math.max(2,h*.007));texture.needsUpdate=true;
  }
  draw();return {texture,draw,dispose:()=>texture.dispose()};
}
export function makeDirectory(booths,edge=1024){
  const canvas=document.createElement('canvas');canvas.width=edge;canvas.height=edge;
  const c=canvas.getContext('2d');c.fillStyle='#0b1019';c.fillRect(0,0,edge,edge);
  c.fillStyle='#f4f1e8';c.font=`700 ${edge*.052}px Arial`;c.fillText('THE CONVENTION',edge*.06,edge*.09);
  c.fillStyle='#75dfe8';c.font=`${edge*.023}px Arial`;c.fillText('WEST / GAMES    EAST / MOBILE    NORTH / FORGE',edge*.06,edge*.135);
  booths.forEach((b,i)=>{const y=edge*(.20+i*.053);c.fillStyle=b.color;c.fillRect(edge*.06,y-edge*.022,edge*.008,edge*.035);c.fillStyle='#f4f1e8';c.font=`600 ${edge*.025}px Arial`;c.fillText(b.title,edge*.09,y);c.fillStyle='#a8b5c8';c.font=`${edge*.019}px Arial`;c.fillText(b.position,edge*.55,y);});
  c.fillStyle='#75dfe8';c.font=`600 ${edge*.022}px Arial`;c.fillText('AREAS / TELEPORT FROM THE DIRECTORY',edge*.06,edge*.79);
  areas.forEach((a,i)=>{c.fillStyle='#c6d4e6';c.font=`${edge*.018}px Arial`;c.fillText(a.title,edge*(i%2?.52:.06),edge*(.835+Math.floor(i/2)*.04));});
  c.fillStyle='#f4f1e8';c.font=`${edge*.02}px Arial`;c.fillText('E / TAP TO OPEN   ·   EXPLORE / EXHIBITORS / STUDIO',edge*.06,edge*.975);
  const texture=new CanvasTexture(canvas);texture.colorSpace=SRGBColorSpace;texture.userData.estimatedBytes=edge*edge*4*4/3;
  return{texture,dispose:()=>texture.dispose()};
}
