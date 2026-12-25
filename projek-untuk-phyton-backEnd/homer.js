// 1 ambil data pada homer.html start
const kotak = document.querySelector(".queen");
const halamanDua = document.querySelector(".bawah");
const inputPemasukan = document.getElementById("inputPemasukan");
const inputPengeluaran = document.getElementById("inputPengeluaran");
const kata1 = document.querySelector(".kata1");
const choice = document.getElementById("choice");
const choic = document.getElementById("choic");
const button = document.getElementById("button");
const buttonResetTotal = document.getElementById("reset");

// 3 cek data pada tabungan tersimpan
let tabunganTersimpan = Number(localStorage.getItem("totalTabungan")) || 0;

// if(tabunganTersimpan !==0){
//     halamanDua.style.display='block';
//     kata1.textContent=`total tabungan masa depan anda saat ini adalah Rp.${tabunganTersimpan}`
// }else{
//     halamanDua.style.display='none'
// }

// 2 animasi hover pada kotak start
kotak.addEventListener("mouseenter", function () {
  this.style.transform = "translateY(-5px)";
  this.style.boxShadow = "0px 23px 35px rgb(2,2,51)";
});

kotak.addEventListener("mouseleave", function () {
  this.style.transform = "translateY(0px)";
  this.style.boxShadow = "0px 18px 30px rgb(2,2,51)";
});
halamanDua.style.display = "none";


// 4 logika utama saat tombol di klik start

button.addEventListener("click", function (e) {
  e.preventDefault();

  console.log(`jenis pemasukan = ${choice.value}`);
  console.log(`jenis pengeluaran = ${choic.value}`);

  let masuk = inputPemasukan.value.trim();
  let keluar = inputPengeluaran.value.trim();
  //  cek apakah inputnya kosong

  if (masuk === "" && keluar === "") {
    kotak.style.display = "block";
    alert("harap isi salah satu atau keduanya terlebih dahulu");
    return;
  }

  // ubah text input menjadi angka

  let angkaMasuk = masuk === "" ? 0 : Number(masuk);
  let angkaKeluar = keluar === "" ? 0 : Number(keluar);

  // validasi input bukan huruf / angka minus

  if (
    isNaN(angkaMasuk) ||
    isNaN(angkaKeluar) ||
    angkaMasuk < 0 ||
    angkaKeluar < 0
  ) {
    kotak.style.display = "block";
    alert("maaf kami tidak mengenali tindakan anda");
    return;
  }

  // menghitung laba bersih

  let inputTotal = angkaMasuk - angkaKeluar;

  // ambil tabungan lama di local storage sebelum ditimpa lalu jumlahkan

  let tabunganLama = Number(localStorage.getItem("totalTabungan")) || 0;
  let totalTabungan = tabunganLama + inputTotal;

  // simpan toal total tabungan dkk ke localstorage

  const keseluruhan = {
    pemasukan: angkaMasuk,
    jenisPemasukan: choice.value,
    pengeluaran: angkaKeluar,
    jenisPengeluaran: choic.value,
    labaBersih: inputTotal,
    totalKeseluruhan: totalTabungan,
  };
  localStorage.setItem("inputTotal", inputTotal);
  localStorage.setItem("laporan data tabungan", JSON.stringify(keseluruhan));
  localStorage.setItem("totalTabungan", totalTabungan);

  // perbarui tampilan di layar
  let inputTotalAkhir = `Rp.${Math.abs(inputTotal).toLocaleString("id-ID")}`;
  let totalTabunganAkhir = `Rp.${totalTabungan.toLocaleString("id-ID")}`;

  kotak.style.display = "none";
  // alert(`selamat anda sudah berkontribusi demi masa depan anda sebesar ${inputTotal} `);
  if (inputTotal > 0) {
    halamanDua.style.display = "block";

    let inputWarna = totalTabungan>0?'#4ADE80 ':'#570404 ';

    kata1.innerHTML = `selamat tabungan anda bertambah sebesar ${inputTotalAkhir}, total tabungan menjadi <span style="color:${inputWarna};font-weight: bold"> ${totalTabunganAkhir}</span>`;
  }else if(inputTotal===0){
    halamanDua.style.display='block'
    kata1.innerHTML=`pemasukan dan pengeluaran seimbang. tabungan anda tetap berada di <span style="font-weight: bold"> ${totalTabunganAkhir}</span>`
  }
  else {
    halamanDua.style.display = "block";
    let inputWarna = totalTabungan>0?'#4ADE80 ':'#570404 ';
    kata1.innerHTML = `PERHATIAN pengeluaran anda lebih besar daripada penghasilan. minesnya sebanyak ${inputTotalAkhir}, total tabungan menjadi <span style="color:${inputWarna}"> ${totalTabunganAkhir}</span>`;

  }
  // halamanDua.style.display='block';
  // kata1.textContent=`selamat anda tabungan anda bertambah sebesar ${inputTotal}, total tabungan menjadi ${totalTabungan}`
  // kosongkan kolom input agar siap untuk menerima input berikutnya

  inputPemasukan.value = "";
  inputPengeluaran.value = "";

  // cetak hasil akhir ke consol

  console.log("laba bersih dari tabungan anda hari ini ", inputTotal);
  console.log("Total tabungan anda sekarang ", totalTabunganAkhir);
});
// ini rubah lagi kodenya masih belum sesuai
buttonResetTotal.addEventListener("click", function () {
  localStorage.removeItem("totalTabungan");
  localStorage.removeItem("inputTotal");
  localStorage.removeItem("laporan data tabungan");
  alert("data penghasilan dan pengeluaran telah resmi di reset ke 0");
  halamanDua.style.display = "none";
  kotak.style.display = "block";
});
