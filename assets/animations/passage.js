/* All positions and highlights are functions of time. The print renderer uses
   the same primitives, with independent data and panel order. */
function drawPanel(emit, panels, index, progress, width=224, print=false) {
  const [kind,data,label] = panels[index]
  const clamp = n => Math.min(1,Math.max(0,n))
  const ease = n => clamp(n)**2*(3-2*clamp(n))
  const t=progress, unit=(i,n,delay=0)=>ease((t-delay)*(n+1)/(1-delay)-i)
  const c=width/2, mx=width-32, cy=90, ink=print?'#000000':'#26383a'
  const white='#ffffff', blue='#92b9df', aqua='#90d6c9', gold='#f6cc77', rose='#eea191', lilac='#cbb2df', pale='#e4eef1', accent='#ffcd48'
  const colors=[blue,gold,aqua,rose,lilac,pale]
  const seqCol={A:aqua,C:blue,G:gold,T:rose,U:lilac,N:pale,'-':white}
  const typeCol={A:blue,B:gold,C:aqua,D:lilac,T:rose}
  const line=(x,y,X,Y,w=1.15,col=ink)=>emit('line',x,y,X,Y,w,col)
  const rect=(x,y,w,h,f=white,r=0,s=1)=>emit('rect',x,y,w,h,f,r,s,ink)
  const dot=(x,y,r,f,s=1)=>emit('dot',x,y,r,f,s,ink)
  const path=(d,f,s=1.2,col=ink)=>emit('path',d,f,s,col)
  function text(x,y,v,size=13,max=mx,bold=false){
    const a=String(v), est=[...a].reduce((k,ch)=>k+('.,il/()[] :′'.includes(ch)?.32:'WM@%'.includes(ch)?.94:/[A-Z]/.test(ch)?.72:.577),0)
    emit('text',x,y,a,Math.max(11,Math.min(size,max/Math.max(.1,est))),bold,ink,max)
  }
  function arrow(x,y,X,Y,phase=1,inhibit=false){
    const u=x+(X-x)*phase,v=y+(Y-y)*phase, a=Math.atan2(Y-y,X-x), co=Math.cos(a),si=Math.sin(a)
    if(phase<.02)return
    line(x,y,u,v,1.45)
    for(let k of [-1,1])line(u,v,u-(inhibit?0:6)*co+k*3.5*si,v-(inhibit?0:6)*si-k*3.5*co,1.6)
    if(phase<1)dot(u,v,4,accent)
  }
  function tag(x,y,w,h,v,f,fs=13,r=6){
    rect(x-w/2,y-h/2,w,h,f,r)
    text(x,y,v,fs,w-4)
  }
  function locus(x,y,i,n){
    if(t!==1 && Math.floor(t*n)===i)dot(x,y,3.5,accent)
  }
  const row=data.split(','), matrix=data.split('/').map(r=>r.split(','))
  const nums=row.map(Number)
  const split=d=>d.split(',').map(x=>x.split('='))
  const same=panels.filter(p=>p[0]===kind).map(p=>p[1])
  const range=arr=>[Math.min(0,...arr),Math.max(0,...arr)]
  const along=(i,n,l=18,r=width-18)=>n===1?c:l+(r-l)*i/(n-1)
  const warm=i=>i%2?gold:blue
  text(c,17,label,15,width-36)
  if(print)text(8,16,'abc'[index],11.33,13,true)
  if(kind==='bars'||kind==='solo'){
    const v=split(data)
    const [lo,hi]=range((kind==="solo"?[data]:same).flatMap(d=>split(d).map(a=>+a[1])))
    const y=x=>125-(x-lo)*72/(hi-lo||1)
    const step=(width-24)/v.length,bw=Math.min(44,step*.65)
    line(10,y(0),width-10,y(0))
    v.forEach(([k,s],i)=>{
      let x=12+step*(i+.5),p=unit(i,v.length),z=y(+s*p),base=y(0)
      if(Math.abs(z-base)>.1)rect(x-bw/2,Math.min(z,base),bw,Math.abs(z-base),k==='First'||k==='Second'?pale:v.some(a=>a[0]==='T')&&seqCol[k]?seqCol[k]:colors[i%6])
      if(p>.93)text(x,z+(+s<0?10:-10),s,12,step-1)
      text(x,149,k,12,step-1)
      locus(x,32,i,v.length)
    })
  }else if(kind==='dots'||kind==='spectrum'||kind==='line'){
    const dotPlot=kind==='dots', peak=kind==='spectrum'
    const all = dotPlot?same.flatMap(d=>d.split('/').map(r=>r.split(',').map(Number))):same.flatMap(d=>d.split(',').map((v,i)=>[i+1,+v]))
    const pairs=dotPlot?matrix.map(v=>v.map(Number)):nums.map((v,i)=>[i+1,v])
    const [a,b]=range(all.map(r=>r[0])), [lo,hi]=range(all.map(r=>r[1]))
    const x=s=>42+(s-a)*(width-68)/(b-a||1),y=s=>130-(s-lo)*83/(hi-lo||1)
    line(39,39,39,132);line(39,132,width-14,132)
    if(lo<0&&hi>0)line(39,y(0),width-14,y(0),.8)
    for(const n of new Set([a,b]))text(x(n),145,n,11,40)
    for(const n of new Set([lo,hi]))text(18,y(n),n,11,33)
    pairs.forEach(([u,v],i)=>{
      let p=unit(i,pairs.length)
      if(!p)return
      const X=x(u),Y=y(v)
      if(peak)line(X,y(0),X,y(v*p),2.8)
      else if(!dotPlot&&i) {
        const [r,s]=pairs[i-1]
        line(x(r),y(s),x(r+(u-r)*p),y(s+(v-s)*p),1.7)
      }
      if(p>.94&&!peak)dot(X,Y,dotPlot?4.5:3.25,dotPlot?blue:aqua)
      if(!dotPlot&&p>.94&&pairs.length<=6)text(X,Y-10,v,11,(width-56)/pairs.length)
      if(p<.95)dot(X,peak?y(v*p):Y,3.5,accent)
    })
  }else if(kind==='intersection'){
    const start=c-84
    for(let j=0;j<5;j++){
      text(start+34*j+17,48,'ABCDE'[j],12)
      for(let i=0;i<3;i++){
        const x=start+34*j,y=59+i*28
        rect(x,y,34,28,i===0&&j===0&&t>.65?gold:!i&&t>.05?blue:!j&&t>.32?aqua:white)
        if(!j)text(x-14,y+14,i+1,11)
        if(!j&&!i&&t>.65)text(x+18,y+14,data,13,31)
      }
    }
  }else if(kind==='grid'||kind==='profile'){
    const h=Math.min(36,116/matrix.length),w=Math.min(54,mx/matrix[0].length)
    const limit=Math.max(.000001,...same.flatMap(x=>x.split(/[\/,]/).filter(a=>a!=='.').map(v=>Math.abs(+v))))
    matrix.forEach((r,i)=>r.forEach((v,j)=>{
      const n=i*r.length+j, p=unit(n,r.length*matrix.length)
      const x=c+w*(j-(r.length-1)/2),y=92+h*(i-(matrix.length-1)/2)
      if(p>.03){
        if(v==='.')text(x,y,'×',15)
        else {
          dot(x,y-7,Math.max(1.7,Math.min(w*.36,h*.265)*Math.sqrt(Math.abs(+v)/limit)*p),+v===0?white:+v<0?rose:blue)
          if(p>.6)text(x,y+9,v,12,w-1)
        }
      }
    }))
  }else if(kind==='fraction'){
    const [a,b]=data.split('/'),show=Number.isInteger(+a)&&Number.isInteger(+b)&&+b>0&&+b<=24&&+a>=0&&+a<=+b
    const y=show?72:91
    line(c-48,y,c+48,y,1.6)
    if(t>.16)text(c,y-18,a,21,112)
    text(c,y+19,b,21,112)
    if(show){
      const n=+b>12?Math.ceil(+b/2):+b,sp=Math.min(21,mx/n)
      for(let i=0;i<+b;i++)dot(c+sp*(i%n-(n-1)/2),+b>12?119+18*Math.floor(i/n):128,Math.min(8,sp*.4),i<+a&&unit(i,+a,.16)>.6?blue:white)
    }else if(t<1)line(c-48,y+3,c-48+96*t,y+3,3,accent)
  }else if(kind==='parts'){
    let offset=0
    const sum=nums.reduce((a,b)=>a+b,0)
    nums.forEach((v,i)=>{
      let x=16+mx*offset/sum,w=mx*v/sum,p=unit(i,nums.length)
      if(p*w>0)rect(x,59,w*p,36,colors[i])
      const s=mx/nums.length,xc=16+s*(i+.5)
      rect(xc-5,112,10,10,colors[i]);text(xc,136,row[i],13,s-1)
      offset+=v
    })
  }else if(kind==='math'){
    const rows=data.split('/')
    rows.forEach((r,i)=>{
      const y=91+(i-(rows.length-1)/2)*44
      const parts=r.split(/( [=×+÷−≈→<>] )/),weights=parts.map(s=>[...s].length)
      const p=unit(i,rows.length)
      const w=Math.min(mx,r.length*11+10)
      let left=c-w/2
      if(p>0&&p<1) {
        const u=weights.findIndex((_,j)=>j===Math.min(parts.length-1,Math.floor(p*parts.length)))
        left+=weights.slice(0,u).reduce((a,b)=>a+b,0)*w/r.length
        if(parts.length===1)rect(left,y+13,w*p,3,accent,1,0)
        else rect(left,y-14,weights[u]*w/r.length,28,'#ffeaac',4,0)
      }
      if(p>0||!i)text(c,y,r,21,mx)
    })
  }else if(kind==='flow'||kind==='net'||kind==='branch'){
    const [first,...tail]=data.split('>')
    if(kind==='flow'){
      const all=[first,...tail]
      all.forEach((v,i)=>{
        const y=all.length===3?49+i*43:58+i*66
        if(i)arrow(c,y-(all.length===3?30:53),c,y-14,unit(i-1,all.length-1))
        if(!i||unit(i-1,all.length-1)>.84)tag(c,y,Math.min(mx,Math.max(104,v.length*8.5)),25,v,colors[i])
      })
    }else{
      const target=tail.join('>').split(','),h=Math.min(27,108/target.length)
      const left=.245*width,right=.755*width,w=width*.405
      tag(left,91,w,31,first,data==='C>A,G,T'?seqCol.C:blue,14)
      target.forEach((v,i)=>{
        const y=91+(i-(target.length-1)/2)*(h+5)
        const sign=kind==='net'?v[0]:'',p=unit(i,target.length)
        arrow(left+w/2,91,right-w/2-2,y,p,sign==='-'||sign==='−')
        if(p>.75)tag(right,y,w,h,sign?v.slice(1):v,data==='C>A,G,T'?seqCol[v]:sign==='-'||sign==='−'?rose:sign==='+'?aqua:colors[(i+1)%6])
      })
    }
  }else if(['dna','duplex','mismatch','lesion','reads','peptide','ion'].includes(kind)){
    const prot=kind==='peptide'||kind==='ion',paired=kind==='duplex'||kind==='mismatch'
    const comp={A:'T',G:'C',T:'A',C:'G',N:'N',W:'W'}
    const rows=kind==='ion'?['••••••']:prot?[data.replace(/[*/]/g,'')]:kind==='duplex'?[data,[...data].map(v=>comp[v]).join('')]:data.split('/')
    const n=Math.max(...rows.map(s=>s.length)),step=Math.min(prot?31:34,(mx-(paired?20:0))/n)
    const x=i=>c+(i-(n-1)/2)*step, h=Math.min(43,122/rows.length)
    const y=(i,j)=>91+h*(i-(rows.length-1)/2)+(prot?12+6*Math.sin(j*1.6):kind==='lesion'?17:0)
    const r=Math.min(13,step*.44,h*.414)
    if(paired)for(let j=0;j<n;j++){
      if(comp[rows[0][j]]===rows[1][j]){
        for(let dx of [-2,2])line(x(j)+dx,y(0,j)+r,x(j)+dx,y(1,j)-r,.9)
      }else path(`M`+(x(j)-5)+' 83 l9 4 l-9 5 l9 5',null,1.5)
    }
    rows.forEach((sequence,i)=>{
      const cut=kind==='peptide'?data.split('/')[0].replaceAll('*','').length:n
      if(cut<n)line(x(cut)-step*.5,73,x(cut)-step*.5,138,1.2)
      if(paired){
        text(x(0)-r-11,y(i,0),i?'3′':'5′',12,20)
        text(x(n-1)+r+11,y(i,n-1),i?'5′':'3′',12,20)
      }
      for(let j=1;j<sequence.length;j++)if(j!==cut)line(x(j-1),y(i,j-1),x(j),y(i,j),2.4)
      for(let j=0;j<sequence.length;j++){
        const ch=sequence[j],X=x(j),Y=y(i,j),idx=i*n+j
        const p=unit(idx,n*rows.length)
        const f=prot?aqua:seqCol[ch]||pale
        if(prot)dot(X,Y,r,p>.2?f:white)
        else rect(X-r,Y-r,r*2,2*r,p>.2?f:white,3)
        if(p>.08&&kind!=='ion')text(X,Y,ch,Math.min(16,1.5*r),2*r)
        if(p>0&&p<1)dot(X,Y-r-4,3,accent)
        if(prot&&data.replaceAll('/','').match(/[^*]\*?/g)?.[j]?.includes('*')){
          const py=Y-46+7*(j%2)-16*(1-p)
          line(X,Y-r,X,py+9);dot(X,py,9,gold);text(X,py,'P',12,17)
        }
      }
    })
    if(kind==='lesion'){
      if(n===1){line(c,95,c+12,66,2);for(let i=0;i<3;i++)dot(c+12+12*(i-1),58+6*(i%2)-15*(1-ease(t)),10,rose)}
      else {for(let i of [0,1])line(x(i),94,x(i),72,2);rect(x(0)-6,60,step+12,14,rose,6)}
    }
    if(kind==='ion')for(let i=0;i<+data;i++){
      let X=along(i,+data,c-48,c+48)
      dot(X,51+12*unit(i,+data),12,gold);text(X,51+12*unit(i,+data),'+',17)
    }
  }else if(kind==='segments'||kind==='blocks'){
    if(kind==='blocks'){
      const pairs=row.map(a=>a.split('-').map(Number))
      const lo=Math.min(...pairs.flat()),hi=Math.max(...pairs.flat())
      const h=115/row.length
      pairs.forEach(([a,b],i)=>{
        let x=16+mx*(a-lo)/(hi-lo+1),w=mx*(b-a+1)/(hi-lo+1),y=95+h*(i-(row.length-1)/2)
        line(16,y,width-16,y)
        if(t>0)rect(x,y-5,Math.max(.12,w*unit(i,row.length)),10,warm(i))
        text(Math.min(width-46,Math.max(46,x+w/2)),y-14,a+'–'+b,12,90)
      })
    }else{
      const high=Math.max(...same.flatMap(x=>x.split(',').map(Number)),1)
      const s=mx/nums.length
      line(16,136,width-16,136)
      nums.forEach((num,i)=>{
        const x=16+i*s,Y=132-76*num/high,p=unit(i,nums.length)
        if(p>0){
          if(num)rect(x,Y,s*p,136-Y,colors[Math.min(5,num)])
          line(x,Y,x+s*p,Y,2)
          if(p>.85)text(x+s/2,Y-12,num,13,s)
        }
      })
    }
  }else if(kind==='gt'||kind==='copies'||kind==='hap'){
    if(kind==='hap'){
      row.forEach((v,i)=>{
        const y=90+(i-(row.length-1)/2)*46
        rect(27,y-8,width-54,16,warm(i),8)
        ;[...v].forEach((letter,j)=>{
          const x=along(j,v.length,57,width-57)
          if(unit(i*v.length+j,row.length*v.length)>.12)tag(x,y,24,27,letter,white,16,3)
        })
      })
    }else if(kind==='gt'){
      const n=row.length>3?Math.ceil(row.length/2):row.length, w=Math.min(65,(mx-10)/n)
      row.forEach((v,i)=>{
        const x=c+(i%n-(n-1)/2)*(w+5),y=91+(Math.floor(i/n)-(row.length>3?.5:0))*48
        const p=unit(i,row.length)
        tag(x,y,w,35,p>.25?v:'',v.includes('.')?pale:p>.25?warm(i):white,16)
        locus(x,y+24,i,row.length)
      })
    }else{
      const sp=Math.min(39,mx/data.length)
      ;[...data].forEach((ch,i)=>{
        const x=c+(i-(data.length-1)/2)*sp,p=unit(i,data.length)
        if(!p)return
        const y=84-17*(1-p), f=data.match(/[TC]/)?seqCol[ch]:typeCol[ch]
        rect(x-8,y-40,16,33,f,8);rect(x-8,y-5,16,47,f,8)
        dot(x,y-6,4,white)
        text(x,y+56,ch,13)
      })
    }
  }else if(kind==='mixture'||kind==='loss'){
    const loss=kind==='loss', x=u=>c+u*(mx-16)/2
    const val=u=>loss?(3+4*(u*1.5)**2)/12:
      [...data].reduce((s,v)=>s+.5*Math.exp(-.5*(u*4+(v==='A'?1.25:-1.25))**2),0)/.6
    const y=u=>130-89*val(u)
    line(x(-1),130,x(1),130)
    if(loss){
      line(x(-1),39,x(-1),130)
      for(let v of [0,3,12])text(x(-1)-10,130-v*89/12,v,12)
      for(let u of [-1,0,1])text(x(u),146,(1+u)*1.5,12)
      text(c+mx*.25,146,'b',12)
    }else text(c,146,'Abundance',12)
    const a=Array.from({length:81},(_,i)=>-1+i*t/40)
    if(t>0)path(a.map((u,i)=>(i?'L':'M')+x(u)+' '+y(u)).join(' ')+' L'+x(a[80])+' 130 L'+x(-1)+' 130 Z',loss?pale:data==='A'?blue:data==='B'?gold:aqua)
    if(loss&&t>=.5)dot(c,y(0),5,rose)
  }else if(kind==='ruler'){
    const k=data==='cm'?2:10, w=mx-30
    rect(c-w/2,79,w,34,pale,2)
    for(let i=0;i<=k;i++){
      const x=c+w*(i/k-.5)
      line(x,79,x,i%(k/2)===0?106:94)
      if(i%(k/2)===0)text(x,129,(data==='cm'?i/2:i)+' '+data)
    }
    line(c-w/2,66,c-w/2+w*ease(t)/2,66,5)
    dot(c-w/2+w*ease(t)/2,66,5,gold)
  }else if(kind==='paired'){
    const sp=Math.min(85,mx/row.length)
    row.forEach((v,i)=>{
      let x=c+sp*(i-(row.length-1)/2)
      dot(x,91,sp*.465,pale)
      if(unit(i,row.length)>.3)for(let j=0;j<v.length;j++){
        let a=x+(j-(v.length-1)/2)*18
        rect(a-6,70,12,16,j?gold:blue,6);rect(a-6,88,12,24,j?gold:blue,6)
      }
    })
  }else if(kind==='tree'){
    const y=h=>129-90*h/nums[2],w=Math.min(41,(width-64)/4)
    const x=i=>c+w*(i-1.5)
    for(let i=0;i<4;i++)text(x(i),144,'ABCD'[i],13)
    for(let i=0;i<3;i++){
      const p=unit(i,3), Y=y(nums[i])
      const a=i===2?.5:2*i,b=i===2?2.5:2*i+1
      if(!p)continue
      for(const k of [a,b]){
        const base=i===2?y(nums[k===a?0:1]):129
        line(x(k),base,x(k),base+(Y-base)*clamp(1.6*p),1.7)
        if(p>.625)line(x(k),Y,x(k)+(x((a+b)/2)-x(k))*clamp((p-.625)/.375),Y,1.7)
      }
      if(p>.92)text(x((a+b)/2)+(i===2?0:i?16:-16),Y-11,nums[i],12,45)
    }
  }else if(kind==='pedigree'){
    const [a,b]=data.split('>'),parents=a.split(',')
    parents.forEach((s,i)=>{
      let x=i?width-57:57
      line(x,55,c,55);line(c,55,c,99)
      tag(x,55,68,29,s,warm(i),14,14)
      if(t<.83){
        const u=ease((t-.34*i)*2.1)
        dot(x+(c-x)*clamp(u*2),55+50*clamp(2*u-1),5,warm(i))
      }
    })
    if(t>.71)tag(c,120,75,34,b,aqua,15,16)
  }else if(kind==='droplet'||kind==='cells'||kind==='tissue'||kind==='clone'){
    function cell(x,y,r,v,p){
      if(!p)return
      const color=({A:aqua,B:lilac,C:rose,D:gold,T:blue})[v]||aqua
      x+=(1-p)*8;y+=(1-p)*9
      let d=''
      for(let j=0;j<=24;j++){
        const a=2*Math.PI*j/24,R=r*(1+.052*Math.sin(4*a)+.08*Math.sin(3*a+v.charCodeAt(0)))
        d+=(j?'L':'M')+(x+R*Math.cos(a))+' '+(y+R*Math.sin(a))
      }
      path(d+'Z',color,1.3)
      dot(x-1,y,r*.61,white,.9)
      text(x-1,y,v,Math.min(r,15),r)
    }
    if(kind==='clone'){
      const [a,b]=data.split('>')
      cell(c-57,90,29,a,1)
      ;[...b].forEach((v,i)=>{
        const y=57+66*i
        arrow(c-23,90,c+29,y,ease(t*2))
        cell(c+58,y,24,v,ease((t-.4)*1.7))
      })
    }else{
      const n=Math.min(data.length,Math.ceil(Math.sqrt(data.length*1.25))),h=Math.ceil(data.length/n),r=Math.min(31,54/h,(kind==="droplet"?53:90)/n)
      if(kind==='droplet')dot(c,91,60,pale)
      if(kind==='tissue')path('M'+(c-90)+' 100 q-9 -59 72 -64 q94 -19 111 44 q16 75 -76 70 q-111 13 -107 -50Z','#f6e5db',1.2)
      ;[...data].forEach((v,i)=>cell(c+(i%n-(Math.min(n,data.length)-1)/2)*r*2.15,91+(Math.floor(i/n)-(h-1)/2)*r*2.1,r*.9,v,unit(i,data.length)))
    }
  }else if(kind==='enzyme'||kind==='phosphatase'||kind==='binding'||kind==='protein'||kind==='rna'||kind==='specimen'){
    const [name,target]=data.split('>')
    if(kind==='rna'){
      for(let i=0;i<16;i++){
        const x=c-82+11*i,y=79+17*Math.sin(i*.69)
        if(i>0&&unit(i,16)>0)line(x-11,79+17*Math.sin((i-1)*.69),x,y,2.2)
        if(unit(i,16)>.3)rect(x-3,y-7,6,14,colors[i%4],3)
      }
      text(c,128,name,15)
    }else if(kind==='specimen'){
      path('M'+(c-25)+' 52 v46 l25 23 l25 -23 v-46Z',white)
      const h=19*ease(t)
      path('M'+(c-20)+' '+(96-h)+'h40v'+h+'l-20 18l-20 -18Z',blue,.8)
      rect(c-31,38,62,14,aqua,4)
      text(c,142,name,14)
    }else if(kind==='protein'){
      const knots=[]
      for(let j=0;j<=55;j++){
        const a=j*.18
        knots.push([c+55*Math.cos(a)*Math.sin(2.5*a),82+34*Math.sin(a)+11*Math.cos(4*a)])
      }
      for(let k=0;k<2;k++)for(let j=1;j<knots.length&&j<=55*t;j++)line(...knots[j-1],...knots[j],k?6:8,k?(j<28?aqua:blue):ink)
      text(c,144,name,14)
    }else if(kind==='binding'){
      for(let i=0;i<16;i++){
        const x=c-88+11*i
        line(x,102,x,116,1.5)
      }
      line(c-95,102,c+92,102,2);line(c-95,116,c+92,116,2)
      rect(c-67,99,46,20,gold,2)
      const y=49+31*ease(t*1.6)
      path('M'+(c-76)+' '+y+'c-1 -25 60 -28 64 -5 q12 25 -19 23 l-16 -7 l-12 8 q-22 -5 -17 -19Z',aqua)
      text(c-43,y,name,13,61)
      tag(c+44,109,79,27,target,blue,13,2)
      arrow(c+4,94,c+4,74,ease((t-.6)*2.5));if(t>.85)arrow(c+4,74,c+54,74,ease((t-.85)*7))
    }else{
      const dy=15*Math.sin(Math.PI*t), y=68+dy
      path('M'+(c-51)+' '+y+'c-7 -45 98 -49 102 -9 q5 24 -22 29 l-17 -10 q-11 -7 -22 0 l-17 10 q-22 -2 -24 -20Z',aqua)
      text(c,y-11,name,14,75)
      line(c-71,126,c+71,126,2)
      for(let j=-2;j<=2;j++)dot(c+31*j,126,13,j?blue:rose)
      text(c,126,target,13,24)
      const p=kind==='enzyme'?ease((t-.22)*1.8):1-ease((t-.22)*1.8)
      const X=c+(1-p)*(kind==='enzyme'?-19:53),Y=84+17*p
      if(p>.98)line(c,113,c,110)
      dot(X,Y,10,gold);text(X,Y,'P',13,16)
    }
  }else throw Error('Unrecognized panel '+kind)
}

function passageAnimation({title, panels, notes}) {
  const n=panels.length
  const seconds=30
  const step=t=>Math.min(n-1,Math.floor(n*t/seconds))
  const W=722,H=190
  function paint(ctx,time,v){
    const i=step(time),u=time*n/seconds-i
    const w=v.narrow?350:W, h=v.narrow?n*(H-6)+8:H, col=v.narrow?334:(W-8)/n-8
    ctx.fillStyle='#e9eeee'
    ctx.fillRect(0,0,w,h)
    for(let j=0;j<n;j++){
      const y=v.narrow?8+(H-6)*j:8,x=v.narrow?8:8+j*(col+8)
      ctx.save();ctx.translate(x,y)
      ctx.shadowColor='rgba(29,57,57,.12)';ctx.shadowBlur=5;ctx.shadowOffsetY=2
      ctx.beginPath();ctx.roundRect(0,0,col,H-16,9);ctx.fillStyle='#ffffff';ctx.fill()
      ctx.shadowColor='transparent'
      const now=time<seconds&&i===j
      const p=j<i?1:j>i?0:Math.min(1,u*1.19)
      if(now){
        ctx.fillStyle='#ffcd48'
        ctx.beginPath();ctx.roundRect(12,31,(col-24)*u,3,1.5);ctx.fill()
      }
      if(j>i)ctx.globalAlpha=.52
      ctx.translate(0,5)
      function paintMark(type,...a){
        const [x,y]=a
        ctx.lineCap=ctx.lineJoin='round'
        ctx.beginPath()
        if(type==='text'){
          const [,,value,size,tag,ink,limit]=a
          const heading=y===17
          ctx.fillStyle=heading?'#2d6a6a':ink
          ctx.font=(heading?'600 ':'')+size+'px '+v.font
          ctx.textAlign='center';ctx.textBaseline='middle'
          ctx.fillText(value,x,y,limit)
          return
        }
        if(type==='line'){
          ctx.moveTo(x,y);ctx.lineTo(a[2],a[3])
          ctx.lineWidth=a[4];ctx.strokeStyle=a[5];ctx.stroke()
          return
        }
        let fill,weight,stroke,shape
        if(type==='dot'){
          ctx.arc(x,y,a[2],0,Math.PI*2)
          ;[fill,weight,stroke]=a.slice(3)
        }else if(type==='rect'){
          ctx.roundRect(x,y,a[2],a[3],a[5])
          fill=a[4];weight=a[6];stroke=a[7]
        }else{
          shape=new Path2D(a[0])
          ;[fill,weight,stroke]=a.slice(1)
        }
        if(fill){ctx.fillStyle=fill;shape?ctx.fill(shape):ctx.fill()}
        if(weight){ctx.strokeStyle=stroke;ctx.lineWidth=weight;shape?ctx.stroke(shape):ctx.stroke()}
      }
      drawPanel(paintMark,panels,j,p,col)
      ctx.restore()
    }
  }
  conceptAnimation({seconds,setup(){},paint,
    alt:()=>title+'. '+notes.join(' '),
    size:v=>v.narrow?[350,n*(H-6)+8]:[W,H],
    caption:t=>notes[step(t)]})
}
