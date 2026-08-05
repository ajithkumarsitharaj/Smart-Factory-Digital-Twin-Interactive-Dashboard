const ids=['temp','vib','press','rpm'];let hist=[];
const el=id=>document.getElementById(id);
function evaluate(){
 let t=+el('temp').value,v=+el('vib').value,p=+el('press').value,r=+el('rpm').value;
 el('tempVal').textContent=t;el('vibVal').textContent=v.toFixed(1);el('pressVal').textContent=p.toFixed(1);el('rpmVal').textContent=r;
 let points=0,reasons=[];
 if(t>=90){points+=3;reasons.push('high temperature')}else if(t>=70){points+=1;reasons.push('temperature rising')}
 if(v>=8){points+=3;reasons.push('severe vibration')}else if(v>=4.5){points+=1;reasons.push('elevated vibration')}
 if(p<2||p>8){points+=3;reasons.push('unsafe pressure')}else if(p<3||p>7){points+=1;reasons.push('pressure deviation')}
 if(r>3500){points+=1;reasons.push('high spindle speed')}
 let status=points>=5?'CRITICAL':points>=2?'WARNING':'NORMAL';
 let health=Math.max(15,100-points*11);
 el('health').textContent=health+'%';el('risk').textContent=status==='NORMAL'?'LOW':status==='WARNING'?'MEDIUM':'HIGH';
 el('maint').textContent=status==='NORMAL'?'Not Required':status==='WARNING'?'Inspect Soon':'Maintenance Required';
 el('state').textContent=status==='NORMAL'?'Healthy':status==='WARNING'?'Degrading':'At Risk';
 el('machineStatus').textContent=status;el('machineStatus').className='status '+status.toLowerCase();
 el('alert').className='alert '+(status==='NORMAL'?'ok':status==='WARNING'?'warn':'bad');
 el('alert').textContent=status==='NORMAL'?'All monitored parameters are within the normal operating range.':
 status==='WARNING'?'Early warning: '+reasons.join(', ')+'. Observe the trend and plan inspection.':
 'Predictive-maintenance alert: '+reasons.join(', ')+'. Stop/inspect the machine according to laboratory or plant safety procedure.';
 el('spindle').style.animationDuration=Math.max(.15,4000/(r||1))+'s';
 hist.push({t,v,p});if(hist.length>35)hist.shift();draw();
}
function draw(){
 let c=el('chart'),x=c.getContext('2d'),w=c.width,h=c.height;x.clearRect(0,0,w,h);
 x.strokeStyle='#31576d';x.lineWidth=1;for(let y=25;y<h;y+=50){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}
 [['t',120],['v',12],['p',10]].forEach((s,k)=>{x.beginPath();x.lineWidth=3;x.strokeStyle=['#e8f4ff','#9fc6db','#708fa0'][k];hist.forEach((d,i)=>{let px=i*(w/34),py=h-(d[s[0]]/s[1])*h;i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()});
 x.fillStyle='#e8f4ff';x.font='14px Arial';x.fillText('Temperature / Vibration / Pressure trend (normalized)',15,20);
}
ids.forEach(i=>el(i).addEventListener('input',evaluate));
function preset(s){let a=s==='normal'?[45,2,5,1800]:s==='warning'?[76,5.2,6.8,2500]:[102,9.2,8.8,3600];ids.forEach((id,i)=>el(id).value=a[i]);evaluate()}
function resetTwin(){hist=[];preset('normal')}
const challenges=[
 'Create a WARNING condition using vibration while keeping temperature below 70 °C.',
 'Create a CRITICAL condition by combining high temperature and vibration.',
 'Keep the machine NORMAL while increasing spindle speed above 2500 rpm.',
 'Create a WARNING condition using pressure deviation.'
];
function newChallenge(){el('challenge').innerHTML='<div class="alert warn">'+challenges[Math.floor(Math.random()*challenges.length)]+'</div>'}
setInterval(()=>el('clock').textContent=new Date().toLocaleTimeString(),1000);newChallenge();evaluate();