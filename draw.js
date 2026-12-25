const StartOy = 40;
const StartOx = 20;
const WAIT_list = 0;
const WAIT_bdo = 0;
const waitAsed = 400;

let vachQuetY = 0; 
const tocdovachQuet = 2; 
const tocDoVongLoadingXoayTron = 360 * 3;
const banKinhVongLoadingXoayTron = 30; 

function run() {
  dungLoading()
  nut.disabled = true;
  nut.innerText = "(￣ρ￣)..zzZZ";
  canvasing();
  let t = WAIT_list;
  font_loading();
  const dem_list = setInterval(() => {
    if(t===101){
    clearInterval(dem_list);
    Uocluong();
    nut.disabled = false;
    nut.innerText = "(－ω－) zzZ";
    }
    else {
      loading_list(t);
    }
  t++;
  }, 1000/waitAsed);
  let d = WAIT_bdo;
  const dem_bdo = setInterval(() => {
    if(d===101){
      clearInterval(dem_bdo);
      font_ve_bdo();
      batDauLoading();
    }
    else {
      loading_bdo(d);
    }
  d++;
  }, 1000/waitAsed);
}

function Uocluong() {
  xoa_ctx();
  const nhap = {
    h: Number(document.getElementById("H").value),
    m: Number(document.getElementById("M").value),
    n: Number(document.getElementById("N").value)
  };
  const Hangso = {
    Chuki: Number(document.getElementById("Chuki").value),
    Vaogiac: Number(document.getElementById("Vaogiac").value)
  };
  let x=StartOx;
  let y=StartOy;
  let N = 60*(nhap.h % 24) + (nhap.m % 60);
  let T = Hangso.Vaogiac + N;
  canvas.height = Math.max(300, nhap.n * StartOy + 55);
  font_inralist();
  for(let i=1;i<=nhap.n;i++){
    T+=Hangso.Chuki;
    let m=T%60;
    let h=((T-m)/60)%24;
    inralist(i,h,m,x,y);
    y+=StartOy;
  }
  T -= N
  inraTong(T,x,y);
}

const nut = document.getElementById("nut-sleep"); 

var canvas = document.getElementById("list");
var ctx    = canvas.getContext("2d");

var bieu_do = document.getElementById("bieu-do");
var bdo     = bieu_do.getContext("2d");

const crtCanvas = document.getElementById("lop-phu-crt");
const crtCtx = crtCanvas.getContext("2d");
const nutCRT = document.getElementById("nut-crt");

crtCanvas.width = window.innerWidth;
crtCanvas.height = window.innerHeight;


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

let idLoading = null;
let goc = 0;
let mocThoiGianCu = 0;

function xoayLoading(thoiGianHienTai) {
  if (!mocThoiGianCu) mocThoiGianCu = thoiGianHienTai;
  const delta = (thoiGianHienTai - mocThoiGianCu) / 1000; // số giây giữa 2 khung hình
  mocThoiGianCu = thoiGianHienTai;

  const tocDo = tocDoVongLoadingXoayTron;
  goc = (goc + tocDo * delta) % 360;

  const banKinh = banKinhVongLoadingXoayTron;
  const radian = (goc * Math.PI) / 180;
  ve_bdo(Math.cos(radian) * banKinh, Math.sin(radian) * banKinh);

  idLoading = requestAnimationFrame(xoayLoading);
}

function batDauLoading() {
  dungLoading();
  goc = 0;
  mocThoiGianCu = 0;
  idLoading = requestAnimationFrame(xoayLoading);
}

function dungLoading() {
  cancelAnimationFrame(idLoading);
  idLoading = null;
  xoa_bdo();
}
 
let batCRT= localStorage.getItem("modeCRT");
batCRT = (batCRT === "on" ? true : false);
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
  checkCRT(batCRT);
}
function checkCRT(stage) {
  if(stage){
    crtCanvas.classList.remove("tat-crt");
    nutCRT.style.backgroundColor= "#0284c7";
    cancelAnimationFrame(vachChay);
    veHieuUngCRT();
    localStorage.setItem("modeCRT","on");
  }
  else{
    crtCanvas.classList.add("tat-crt");
    nutCRT.style.backgroundColor= "#475569";
    cancelAnimationFrame(vachChay);
    crtCtx.clearRect(0,0,crtCanvas.width,crtCanvas.height);
    localStorage.setItem("modeCRT","off");
  }
}

checkCRT(batCRT);





