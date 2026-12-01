import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const V=c=>{throw[c]},Q={},E2=Date.UTC(1899,11,30);
const N=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?+v:(t=>/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/.test(t)?t.endsWith('%')?Number(t.slice(0,-1))/100:Number(t):V('#VALUE!'))(v.trim());
const T=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!=0:(u=>u=='TRUE'?true:u=='FALSE'?false:V('#VALUE!'))(v.toUpperCase());
const J=v=>Math.trunc(N(v));
const K=(a,b)=>{if(a==null)a={boolean:false,number:0}[typeof b]??'';if(b==null)b={boolean:false,number:0}[typeof a]??'';let x='nsb'.indexOf((typeof a)[0]),y='nsb'.indexOf((typeof b)[0]);if(x!=y)return x<y?-1:1;if(!x)return a<b?-1:a>b?1:0;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a==b?0:a?1:-1};
const L=(v,g,n,t)=>{let b=-1;for(let k=0;k<n;k++){let c=g(k);if(c==null||typeof c!=typeof v)continue;let d=K(c,v);if(!t){if(!d)return k}else{if(t>0?d>0:d<0)break;b=k}}return b};
const $=x=>Array.isArray(x)&&(x[0]=='r'||x[0]=='R');
const Z=x=>x[0]=='r'?[x[1],x[2],x[1],x[2]]:[x[1],x[2],x[3],x[4]];
const R=(c,r)=>String.fromCharCode(64+c)+r;
const AC=(a,x,y)=>{if(a.length<x||a.length>y)V('#VALUE!')};
const SR=s=>{if(s<61||s>2958465)V('#NUM!');return s};
const TB=t=>{if(!$(t))V('#VALUE!');return Z(t)};
const FI=y=>{if(!isFinite(y))V('#NUM!');return y};
let cells,S;
const G=f=>{let v=S[f];if(v!==undefined)return v;let z=cells[f];if(z===undefined)v=null;else if(!Array.isArray(z))v=z;else if(z[2])V('#CIRC!');else v=e(z[0]);S[f]=v;return v};
const Y=f=>{try{return G(f)}catch(o){return Q}};
const W=(a,f)=>{for(let x of a){if($(x)){let r=Z(x);for(let j=r[1];j<=r[3];j++)for(let c=r[0];c<=r[2];c++){let v;try{v=G(R(c,j))}catch(o){v=o}f(v,1)}}else{let v;try{v=e(x)}catch(o){v=o}f(v,0)}}};
const e=n=>{if(!Array.isArray(n))return n;let o=n[0];if(o=='r')return G(R(n[1],n[2]));if(o=='R')V('#VALUE!');if(o=='p')return e(n[1]);if(o=='f')return F(n[1],n[2]);if(o=='u-')return FI(-N(e(n[1])));if(o=='%')return FI(N(e(n[1]))/100);if(o=='&')return T(e(n[1]))+T(e(n[2]));if(o=='c'){let d=K(e(n[2]),e(n[3]));return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[n[1]]}let a=N(e(n[1])),b=N(e(n[2]));if(o=='/'&&!b)V('#DIV/0!');if(o=='^'&&!a){if(!b)V('#NUM!');if(b<0)V('#DIV/0!')}return FI({'+':a+b,'-':a-b,'*':a*b,'/':a/b,'^':Math.pow(a,b)}[o])};
const F=(m,a)=>{
if(m=='SUM'||m=='AVERAGE'||m=='MIN'||m=='MAX'){if(!a.length)V('#VALUE!');let s=[];W(a,(v,r)=>{if(Array.isArray(v))V(v[0]);r?typeof v=='number'&&s.push(v):s.push(N(v))});let t=0;for(let v of s)t+=v;if(!isFinite(t))V('#NUM!');if(m=='SUM')return t;if(m=='AVERAGE'){if(!s.length)V('#DIV/0!');return t/s.length}return s.length?Math[m=='MIN'?'min':'max'](...s):0}
if(m=='COUNT'){if(!a.length)V('#VALUE!');let n=0;W(a,(v,r)=>{if(Array.isArray(v))return;if(r){if(typeof v=='number')n++}else if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){try{N(v);n++}catch(o){}}});return n}
if(m=='IF'){AC(a,2,3);if(B(e(a[0])))return e(a[1]);return a.length==3?e(a[2]):false}
if(m=='VLOOKUP'){AC(a,3,4);let v=e(a[0]);if(v==null)V('#N/A');let r=TB(a[1]),w=r[2]-r[0]+1;let n=J(e(a[2])),p=a.length==4?B(e(a[3])):true;if(n<1)V('#VALUE!');if(n>w)V('#REF!');let k=L(v,j=>Y(R(r[0],r[1]+j)),r[3]-r[1]+1,p?1:0);if(k<0)V('#N/A');return G(R(r[0]+n-1,r[1]+k))}
if(m=='INDEX'){AC(a,2,3);let r=TB(a[0]),w=r[2]-r[0]+1,h=r[3]-r[1]+1,j=J(e(a[1])),q;if(a.length==2){if(h==1&&w>1){q=j;j=1}else q=1}else q=J(e(a[2]));if(j<1||q<1)V('#VALUE!');if(j>h||q>w)V('#REF!');return G(R(r[0]+q-1,r[1]+j-1))}
if(m=='MATCH'){AC(a,2,3);let v=e(a[0]);if(v==null)V('#N/A');let r=TB(a[1]),w=r[2]-r[0]+1,h=r[3]-r[1]+1,y=1;if(a.length==3){let n=J(e(a[2]));y=n>0?1:n<0?-1:0}if(h>1&&w>1)V('#N/A');let k=L(v,j=>Y(R(r[0]+j%w,r[1]+(j/w|0))),w*h,y);if(k<0)V('#N/A');return k+1}
if(m=='CONCAT'){if(!a.length)V('#VALUE!');let s='';W(a,v=>{if(Array.isArray(v))V(v[0]);s+=T(v)});return s}
if(m=='LEFT'||m=='RIGHT'){AC(a,1,2);let s=T(e(a[0])),n=1;if(a.length==2)n=J(e(a[1]));if(n<0)V('#VALUE!');return m=='LEFT'?s.slice(0,n):n?s.slice(-n):''}
if(m=='LEN'){AC(a,1,1);return T(e(a[0])).length}
if(m=='DATE'){AC(a,3,3);let y=J(e(a[0])),o=J(e(a[1])),d=J(e(a[2]));if(y<1900||y>9999)V('#NUM!');return SR((Date.UTC(y,o-1,d)-E2)/864e5)}
if(m=='YEAR'||m=='MONTH'||m=='DAY'){AC(a,1,1);let y=new Date(E2+SR(Math.floor(N(e(a[0]))))*864e5);return m=='YEAR'?y.getUTCFullYear():m=='MONTH'?y.getUTCMonth()+1:y.getUTCDate()}
V('#NAME?')};
const LV=[['<=','>=','<>','=','<','>'],['&'],['+','-'],['*','/'],['^']];
const P=s=>{
let t=s.match(/"([^"]|"")*"|(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?|\$?[A-Za-z]\$?\d+|[A-Za-z_$][A-Za-z0-9_$]*|<=|>=|<>|[()&+\-*/^%,:=<>]/g),i=0,DE=[];
const A=()=>{let c=t[i++];if(!c)return['f','',[]];
if(c=='('){let x=X(0);i++;return['p',x]}
if(c[0]=='"')return c.slice(1,-1).replace(/""/g,'"');
if(/^\d|^\./.test(c))return Number(c);
if(/^\$?[A-Za-z]\$?\d/.test(c)){let m=/^\$?([A-Za-z])\$?(\d+)/.exec(c),a=m[1].charCodeAt(0)&31,b=+m[2];if(t[i]==':'){i++;let n=/^\$?([A-Za-z])\$?(\d+)/.exec(t[i++]),y=n[1].charCodeAt(0)&31,z=+n[2],r=[Math.min(a,y),Math.min(b,z),Math.max(a,y),Math.max(b,z)];DE.push(r);return['R',...r]}DE.push([a,b,a,b]);return['r',a,b]}
let u=c.toUpperCase();
if(u=='TRUE'||u=='FALSE')return u=='TRUE';
if(t[i]=='('){i++;let g=[];if(t[i]!=')')for(;;){g.push(X(0));if(t[i]==','){i++;continue}break}i++;return['f',u,g]}
return['f','',[]]};
const U2=()=>{let c=t[i];if(c=='-'){i++;return['u-',U2()]}if(c=='+'){i++;return U2()}let l=A();for(;;){if(t[i]!='%')return l;i++;l=['%',l]}};
const X=p=>{let l=p==5?U2():X(p+1);for(;;){let o=p<5?LV[p].find(o=>t[i]==o):0;if(!o)return l;i++;let r=X(p+1);l=p?[o,l,r]:['c',o,l,r]}};
return[X(0),DE]};
const EX=d=>{let o=[];for(let q of d)for(let j=q[1];j<=q[3];j++)for(let c=q[0];c<=q[2];c++){let z=R(c,j);if(Array.isArray(cells[z]))o.push(z)}return o};
function solve(t){
cells={};S={};
let f=[];
for(let l of t.split('\n')){
if(!l)continue;
let b=l.indexOf('\t'),r=l.slice(0,b),c=l.slice(b+1);
if(c[0]=='='){let[A2,D2]=P(c.slice(1));cells[r]=[A2,D2];f.push(r)}
else cells[r]=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}
let dm={};
for(let s of f)dm[s]=EX(cells[s][1]);
for(let s of f){let seen=new Set([s]),st=[...dm[s]],cy=false;while(st.length){let x=st.pop();if(x==s){cy=true;break}if(seen.has(x))continue;seen.add(x);st.push(...dm[x])}if(cy)cells[s][2]=1}
return f.map(r=>{let v;try{v=G(r)}catch(o){v=o}return r+'\t'+(v==null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v[0])+'\n'}).join('')}
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OU=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let d of readdirSync(IN)){let o=OU+'/'+d;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',solve(readFileSync(IN+'/'+d+'/workbook.txt','utf8')))}
