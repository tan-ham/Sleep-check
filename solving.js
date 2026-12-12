const StartOy = 40;
const StartOx = 20;
const WAIT_list = 32;
const WAIT_bdo = 0;
const waitAsed = 500
const nut = document.querySelector(".kich-hoat");

function run() {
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
      xoa_bdo();
      font_ve_bdo();
      for(let x= -10;x<= 10; x++){
        ve_bdo(x,Math.sqrt(100-(x**2)));
      }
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




