var canvas = document.getElementById("list");
var ctx    = canvas.getContext("2d");

var bieu_do = document.getElementById("bieu-do");
var bdo     = bieu_do.getContext("2d");

const crtCanvas = document.getElementById("lop-phu-crt");
const crtCtx = crtCanvas.getContext("2d");
const nutCRT = document.getElementById("nut-crt");

crtCanvas.width = window.innerWidth;
crtCanvas.height = window.innerHeight;

let vachQuetY = 0; 
const tocdovachQuet = 2;


function xoa_ctx() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
}

function xoa_bdo() {
  bdo.clearRect(0,0,bieu_do.width,bieu_do.height);
} 

function xoa_het() {
  xoa_ctx();
  xoa_bdo();
}

function canvasing() {
  canvas.width = canvas.clientWidth;
  
  bieu_do.width = canvas.clientWidth;
  
}

function font_loading() {
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#38bdf8";
  ctx.font = "50px sans-serif";
  
  bdo.textAlign = "center";
  bdo.textBaseline = "middle";
  bdo.fillStyle = "#38bdf8";
  bdo.font = "50px sans-serif";
}

function loading_list(t){
  xoa_ctx();
  ctx.fillText(`LOADING...${t}%`,canvas.width/2,canvas.height/2);
} 

function loading_bdo(d){
  xoa_bdo();
  bdo.fillText(`LOADING...${d}%`,bieu_do.width/2,bieu_do.height/2);
} 

function font_inralist() {
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#38bdf8";
  ctx.font = "30px sans-serif";
}

function inralist(i,h,m,x,y){
  const t = tuDien[ngonnguhientai];
  ctx.fillText(`${t.canva_chuki} ${i}: ${h}:${m<10 ? '0' : ''}${m}`,x,y);
}

function inraTong(T,x,y) {
  const u = tuDien[ngonnguhientai];
  ctx.fillText(`${u.canva_tong} ${(T-(T%60))/60} ${u.canva_gio} ${(T%60)<10 ? '0' : ''}${T%60} ${u.canva_phut}`,x,y);
}

function font_ve_bdo() {
  bdo.textAlign = "center";
  bdo.textBaseline = "middle";
  bdo.fillStyle = "#38bdf8";
  bdo.font = "50px sans-serif";
}

function ve_bdo(x,y) {
  xoa_bdo();
  bdo.fillText(`•`,(bieu_do.width/2)+x,(bieu_do.height/2)+ y);
}

let batCRT= true;
let vachChay = null;

function veHieuUngCRT() {
  if (!batCRT) return;
  crtCtx.clearRect(0, 0, crtCanvas.width, crtCanvas.height);

  const daiSang = crtCtx.createLinearGradient(0, vachQuetY - 40, 0, vachQuetY);
  daiSang.addColorStop(0, "rgba(56, 189, 248, 0)");
  daiSang.addColorStop(1, "rgba(56, 189, 248, 0.2)");

  crtCtx.fillStyle = daiSang;
  crtCtx.fillRect(0, vachQuetY - 40, crtCanvas.width, 40);

  vachQuetY += tocdovachQuet;
  if (vachQuetY > crtCanvas.height + 40) vachQuetY = 0;
  vachChay= requestAnimationFrame(veHieuUngCRT);
}

function batTatCRT() {
  batCRT=!batCRT;
  if(batCRT){
    crtCanvas.classList.remove("tat-crt");
    nutCRT.style.backgroundColor= "#0284c7";
    cancelAnimationFrame(vachChay);
    veHieuUngCRT();
  }
  else{
    crtCanvas.classList.add("tat-crt");
    nutCRT.style.backgroundColor= "#475569";
    cancelAnimationFrame(vachChay);
    crtCtx.clearRect(0,0,crtCanvas.width,crtCanvas.height);
  }
}

veHieuUngCRT();


