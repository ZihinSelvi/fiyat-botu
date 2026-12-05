/* Kumsal Gayrimenkul (hayalî) örnek verisi. Site (index.html) ve
   yönetim paneli (yonetim/) ikisi de bu dosyayı okur. Panelden yapılan
   değişiklikler yalnızca o tarayıcıda saklanır (örnek amaçlı). */
window.KUMSAL_ILANLAR = [
  {no:1041,tur:"satilik",oda:"3+1",yer:"Beylikdüzü",mah:"Adnan Kahveci Mah.",fiyat:6450000,m2:145,kat:"5 / 12",yas:4,isit:"Kombi",site:true,baslik:"Site içinde, havuzlu, otoparklı 3+1",acik:"Metrobüse 8 dakika yürüme mesafesinde, güney cephe, ebeveyn banyolu. Site içinde açık havuz, kapalı otopark ve 7/24 güvenlik.",gun:2},
  {no:1040,tur:"kiralik",oda:"2+1",yer:"Esenyurt",mah:"Cumhuriyet Mah.",fiyat:24000,m2:105,kat:"3 / 8",yas:6,isit:"Kombi",site:true,baslik:"Eşyasız, yeni boyalı 2+1 kiralık",acik:"Okullara ve pazar yerine yakın. Daire yeni boyandı, mutfak dolapları yenilendi. Aidat 1.200 TL.",gun:3},
  {no:1038,tur:"satilik",oda:"2+1",yer:"Esenyurt",mah:"Saadetdere Mah.",fiyat:3650000,m2:100,kat:"2 / 6",yas:9,isit:"Kombi",site:false,baslik:"Krediye uygun, ara kat 2+1",acik:"Tapusu kat mülkiyetli, krediye uygun. Balkonlu, ankastre mutfaklı. Cadde üzerinde, ulaşımı kolay.",gun:5},
  {no:1036,tur:"kiralik",oda:"1+1",yer:"Beylikdüzü",mah:"Yakuplu Mah.",fiyat:18500,m2:65,kat:"7 / 14",yas:3,isit:"Merkezi",site:true,baslik:"Eşyalı 1+1, öğrenciye ve çalışana uygun",acik:"Tamamen eşyalı, beyaz eşyalar yeni. Sitede spor salonu ve market var. Depozito iki kira.",gun:6},
  {no:1033,tur:"satilik",oda:"4+1",yer:"Beylikdüzü",mah:"Marmara Mah.",fiyat:9200000,m2:190,kat:"Dubleks",yas:7,isit:"Yerden ısıtma",site:true,baslik:"Deniz manzaralı dubleks 4+1",acik:"Üst katta teras ve deniz manzarası. İki banyo, giyinme odası, iki araçlık kapalı otopark.",gun:9},
  {no:1031,tur:"satilik",oda:"1+1",yer:"Esenyurt",mah:"Mehterçeşme Mah.",fiyat:2350000,m2:60,kat:"4 / 10",yas:2,isit:"Kombi",site:true,baslik:"Yatırımlık 1+1, kiracılı",acik:"Şu an 15.000 TL kiracılı, kira düzenli ödeniyor. Yeni binada, asansörlü ve otoparklı.",gun:12},
  {no:1029,tur:"kiralik",oda:"3+1",yer:"Esenyurt",mah:"Talatpaşa Mah.",fiyat:28000,m2:130,kat:"1 / 5",yas:11,isit:"Kombi",site:false,baslik:"Geniş aileye uygun 3+1 kiralık",acik:"Okul ve camiye yakın, geniş salon, iki balkon. Ev sahibi aynı binada oturuyor.",gun:14},
  {no:1026,tur:"satilik",oda:"3+1",yer:"Esenyurt",mah:"Yeşilkent Mah.",fiyat:4750000,m2:135,kat:"6 / 11",yas:5,isit:"Kombi",site:true,baslik:"Takasa açık, site içinde 3+1",acik:"Daha küçük daire veya araçla takas düşünülebilir. Site içinde çocuk parkı ve kapalı otopark.",gun:18}
];
window.KUMSAL_OFIS = {
  adres: "Cumhuriyet Mah. Atatürk Bulvarı No 48/B\nBeylikdüzü, İstanbul",
  saat: "Pazartesi – Cumartesi 09:00–19:00\nPazar randevuyla"
};
window.KUMSAL_ANAHTAR = "kumsal-ornek-v1";
window.kumsalOku = function(){
  try {
    const v = JSON.parse(localStorage.getItem(window.KUMSAL_ANAHTAR) || "null");
    if (v && Array.isArray(v.ilanlar)) return { ilanlar: v.ilanlar, ofis: Object.assign({}, window.KUMSAL_OFIS, v.ofis || {}), degisti: true };
  } catch (e) {}
  return { ilanlar: window.KUMSAL_ILANLAR.map(x => Object.assign({}, x)), ofis: Object.assign({}, window.KUMSAL_OFIS), degisti: false };
};
