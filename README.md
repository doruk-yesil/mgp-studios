# MGP Studios

Uygulamalar için herkese açık destek ve gizlilik sitesi. Oyun kaynakları ve kullanıcı kayıtları bu depoya dahil değildir.

## Güncelleme

Statik HTML, CSS ve görseller GitHub Pages üzerinden main dalının kökünden yayımlanır. Değişiklikler main dalına gönderildiğinde site yeniden yayımlanır. Özel domain veya ücretli hizmet gerekmez.

Tüm arayüz ve politika metinleri `locales/tr.json` ve `locales/en.json` içindedir. Örneğin `home.heading`, `navigation.privacy` veya `apps.aramizda-kalsin.name`. Marka, iletişim ve uygulama listesi `site.config.json` dosyasındadır. Uygulamadaki politika değişirse iki dildeki politika metinleri de eşitlenmelidir.

Sayfaları yeniden üretmek için `node scripts/build.mjs` çalıştırılır. Türkçe mevcut adreslerde, İngilizce `/en/` altında statik HTML olarak üretilir. Dil JSON yapıları eşleşmiyorsa üretim hata verir. Metinleri görüntülemek için JavaScript veya çalışma anında JSON indirmek gerekmez. Her sayfadaki TR / EN bağlantısı aynı sayfanın diğer dilini açar; tercih tarayıcıda saklanır. Yerel depolama kapalıysa bağlantılar yine çalışır.

Yeni uygulama eklerken `site.config.json` içindeki uygulama listesine ve iki dil JSON'undaki uygulama/politika alanlarına ekleme yapın. Orbit Escape'in gizlilik politikası henüz yayın sürümüne göre tamamlanmamıştır; mağaza URL'si olarak kullanmayın.

Uygulama ikonları ve markalar hak sahiplerine aittir. Bu depo içerikleri için genel bir yeniden kullanım lisansı verilmez.
