# MGP Studios

Uygulamalar için herkese açık destek ve gizlilik sitesi. Oyun kaynakları ve kullanıcı kayıtları bu depoya dahil değildir.

## Güncelleme

Statik HTML, CSS ve görseller GitHub Pages üzerinden main dalının kökünden yayımlanır. Değişiklikler main dalına gönderildiğinde site yeniden yayımlanır. Özel domain veya ücretli hizmet gerekmez.

Sayfaları yeniden üretmek için Node.js ile `node scripts/build.mjs` çalıştırılır. Aramızda Kalsın metinleri `apps/aramizda-kalsin/content.json` içindedir. Uygulamadaki politika değişirse buradaki metinler de eşitlenmelidir.

Yeni uygulama eklerken scripts/build.mjs içindeki uygulama listesine ve ilgili uygulamanın destek/gizlilik sayfalarına ekleme yapın. Orbit Escape'in gizlilik politikası henüz yayın sürümüne göre tamamlanmamıştır; mağaza URL'si olarak kullanmayın.

Uygulama ikonları ve markalar hak sahiplerine aittir. Bu depo içerikleri için genel bir yeniden kullanım lisansı verilmez.
