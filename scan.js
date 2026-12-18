(()=>{
  const scan=document.querySelector('.scan');
  if(!scan)return;
  const cv=document.createElement('canvas');
  cv.style.cssText='position:absolute;left:0;top:0';
  scan.prepend(cv);
  scan.style.backgroundImage='none';
  function draw(){
    const cs=getComputedStyle(document.documentElement);
    const d=devicePixelRatio||1;
    const w=Math.round(innerWidth*d),h=Math.round(innerHeight*d);
    const gap=parseFloat(cs.getPropertyValue('--scan-gap'))||3;
    const step=Math.max(2,Math.round(gap*d)),line=Math.max(1,Math.round(d));
    cv.width=w;cv.height=h;
    cv.style.width=w/d+'px';cv.style.height=h/d+'px';
    const x=cv.getContext('2d');
    x.fillStyle=`rgba(${cs.getPropertyValue('--scan-rgb')},${cs.getPropertyValue('--scan-dark')})`;
    for(let y=0;y<h;y+=step)x.fillRect(0,y,w,line);
  }
  draw();
  addEventListener('resize',draw);
})();
