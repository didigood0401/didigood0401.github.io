// Ёлка как виброграмма: ось времени идёт вниз, амплитуда растёт ярусами
function treePath(w,h){let s='',N=1500,c=w/2;for(let i=0;i<=N;i++){const t=i/N;let a;
 if(t<.06)a=0;else if(t<.9){const u=(t-.06)/.84,k=Math.min(3,Math.floor(u*4)),q=u*4-k;a=(.10+.17*k)+q*(.24+.055*k)}else a=.05;
 const y=h*t,x=c+Math.min(1,a)*w*.5*Math.sin(t*2*Math.PI*46);s+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}return s}
