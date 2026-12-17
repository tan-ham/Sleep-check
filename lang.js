const tuDien={
  vn: {
    tieude:"Ước Lượng Thời Điểm Thức",
    ngonngu:"🇻🇳 Tiếng Việt",
    CRT:"Hiệu ứng sọc CRT",
    gio:"Giờ:",
    phut:"Phút:",
    chuki:"Độ dài mỗi chu kì ngủ:",
    thoigianvaogiac:"Thời gian vào giấc (phút):",
    sochuki:"Số chu kì:",
    
    canva_chuki: "Chu kì",
    canva_tong: "Tổng:",
    canva_gio: "giờ",
    canva_phut: "phút",
    giaithich:"Một chu kì ngủ là khoảng 90 phút, trang web này dùng để ước lượng thời điểm thức hợp lí, vào cuối mỗi chu kì ngủ, dựa theo thời điểm ngủ."
  },
  en: {
    tieude:"Wake-up Time Estimator",
    ngonngu:"🌐 English",
    CRT:"CRT effect",
    gio:"Hour:",
    phut:"Minute:",
    chuki:"Sleep cycle duration:",
    thoigianvaogiac:"Time to fall asleep (mins):",
    sochuki:"Cycle(s):",
    
    canva_chuki: "Cycle",
    canva_tong: "Sum:",
    canva_gio: "h",
    canva_phut: "m",
    giaithich:"A normal sleep cycle lasts about 90 minutes. This website estimates optimal wake-up times at the end of each cycle, based on your bedtime."
  }
};

let ngonnguhientai = localStorage.getItem("ngonNguWeb")||"vn";

function apDungNgonNgu(maNgonNgu) {
  if(!tuDien[maNgonNgu]){
    maNgonNgu = "vn";
    ngonnguhientai = "vn";
  }
  const danhSachThe = document.querySelectorAll("[data-i18n]");
  danhSachThe.forEach(the => {
    const tuKhoa = the.getAttribute("data-i18n");
    if(tuDien[maNgonNgu][tuKhoa]) {
      the.textContent = tuDien[maNgonNgu][tuKhoa];
    }
  });
  localStorage.getItem("ngonNguWeb",maNgonNgu);
}

function doiNgonNgu() {
  ngonnguhientai = (ngonnguhientai === "vn" ? "en" : "vn");
  apDungNgonNgu(ngonnguhientai);
  Uocluong();
}

window.addEventListener("DOMContentLoaded", () =>{
  apDungNgonNgu(ngonnguhientai);}
);