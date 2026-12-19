// app.js: ilanları veri.js üzerinden alır, süzer, kartları çizer ve listeyi yönetir.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch ve modüller çalışmaz.
import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const LISTE_ANAHTARI = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = {
  "on-yuz": "Ön yüz",
  "arka-uc": "Arka uç",
  veri: "Veri",
  sistem: "Sistem",
};

let ilanlar = [];
let basvuracaklarim = listeyiOku();

function listeyiOku() {
  try {
    const kayitli = localStorage.getItem(LISTE_ANAHTARI);
    const dizi = kayitli ? JSON.parse(kayitli) : [];
    return Array.isArray(dizi) ? dizi.map(Number) : [];
  } catch {
    return [];
  }
}

function listeyiKaydet() {
  localStorage.setItem(LISTE_ANAHTARI, JSON.stringify(basvuracaklarim));
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent =
    `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  const listedeMi = basvuracaklarim.includes(ilan.id);
  dugme.textContent = listedeMi ? "Listemden çıkar" : "Listeme ekle";
  if (listedeMi) {
    dugme.classList.add("listede");
  }

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Seçili alan ve arama metnine göre ilanları süzer.
function suzVeCiz() {
  const seciliAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const suzulen = ilanlar.filter((ilan) => {
    const alanUygun = seciliAlan === "" || ilan.alan === seciliAlan;
    const metinUygun =
      aranan === "" ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);
    return alanUygun && metinUygun;
  });

  ciz(suzulen);
}

// Süzgeç ve arama olay dinleyicileri
$("#alan").addEventListener("change", suzVeCiz);
$("#arama").addEventListener("input", suzVeCiz);

// Olay delegasyonu: #ilanlar üzerindeki .basvur tıklamalarını yakalar
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const kartOgesi = dugme.closest(".kart");
  const id = Number(kartOgesi.dataset.id);

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((kayitId) => kayitId !== id);
  } else {
    basvuracaklarim.push(id);
  }

  listeyiKaydet();
  sayaciGuncelle();
  suzVeCiz();
});

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES);
    suzVeCiz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
