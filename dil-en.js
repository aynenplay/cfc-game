/* ═══════════════════════════════════════════════════════════════════
   CITY SOCCER CLUB — İNGİLİZCE SÖZLÜK  (en)
   Anahtar = oyunda geçen Türkçe metnin BİREBİR kendisi.
   Burada olmayan her şey (oyuncu adı, takım adı, sohbet) olduğu gibi kalır.

   Bu dosya index.html tarafından, YALNIZCA dil İngilizce ise indirilir.
   Türkçe oynayan oyuncu bu dosyayı hiç indirmez.

   Güncelleme yaparken: index.html içindeki _i18nSozlukSurum değerini de
   artır, yoksa tarayıcı eski kopyayı kullanmaya devam eder.
   ═══════════════════════════════════════════════════════════════════ */
window.I18N = window.I18N || {};
window.I18N.en = window.I18N.en || {};
// Bu dosya index.html'in i18n bölümünden ÖNCE yüklenebilir (head'de paralel
// iniyor). O yüzden desen dizisini burada da güvenceye alıyoruz — yoksa
// I18N_PATTERNS undefined olur, dosya çöker ve sözlük hiç yüklenmez.
window.I18N_PATTERNS = window.I18N_PATTERNS || {};
window.I18N_PATTERNS.en = window.I18N_PATTERNS.en || [];

/* ── index.html'den taşınan çekirdek desenler (509) ────────────────
   Bunlar eskiden index.html'in i18n bölümündeydi ve `.en`'e sabitti.
   Çok dilli yapıya geçerken buraya alındı; sıra korunuyor. */
// ── Desen kuralları: içinde sayı geçen dinamik metinler ──
window.I18N_PATTERNS.en.push(
  [/^Gün (\d+)$/,                         'Day $1'],
  [/^Gün (\d+) \/ (\d+)$/,                'Day $1 / $2'],
  [/^Sezon (\d+)$/,                       'Season $1'],
  [/^Sezon (\d+)'de başlar$/,             'Starts in Season $1'],
  [/^Hafta (\d+)$/,                       'Week $1'],
  [/^(\d+)\. Hafta$/,                     'Week $1'],
  [/^(\d+)\. Lig$/,                       m => ['','2nd','3rd','4th','5th','6th','7th','8th'][Number(m[1])] + ' Division'],
  [/^(\d+)\. Lig (\d+)\. Hafta$/,         m => ['','2nd','3rd','4th','5th','6th','7th','8th'][Number(m[1])] + ' Division · Week ' + m[2]],
  [/^Seri: (\d+)\/7 gün$/,                'Streak: $1/7 days'],
  [/^Gün (\d+) Hediyen Hazır$/,           'Day $1 Gift Ready'],
  [/^(\d+) gün$/,                         '$1 days'],
  [/^(\d+) maç$/,                         '$1 matches'],
  [/^(\d+) gol$/,                         '$1 goals'],
  [/^(\d+) asist$/,                       '$1 assists'],
  [/^Cezalı \((\d+) maç\)$/,              'Suspended ($1 matches)'],
  [/^Sakat — (\d+)s iyileşme$/,           'Injured — $1h recovery'],
  [/^Kademe (\d+)$/,                      'Tier $1'],
  [/^Grup (\d+)\. Maç$/,                  'Group Matchday $1'],
  [/^Son (\d+) - (\d+)\. Maç$/,           'Round of $1 - Leg $2'],
  [/^(\d+)\. maç$/,                       'Leg $1'],
  [/^(\d+) takım · (\d+) maç$/,           '$1 teams · $2 matches'],
  // Yetenek bonusları:  "Oyun Görüşü +3%"  →  "Vision +3%"
  [/^(.+?) \+(\d+)%$/,                    m => (window.I18N.en[m[1]] || m[1]) + ' +' + m[2] + '%'],
  // "... cezası" → "... suspension"
  [/^(.+?) cezası$/,                      m => (window.I18N.en[m[1]] || m[1]) + ' suspension']
);

// ═══ 🌍 İNGİLİZCE SÖZLÜK — 2. DALGA (açılış ekranı + kalan arayüz) ═══
/* sözlük dil-en.js dosyasına taşındı */

window.I18N_PATTERNS.en.push(
  [/^Cezalı \(\$\{_susp\} maç\)$/,        'Suspended (${_susp} matches)'],
  [/^Yarın ·$/,                           'Tomorrow ·'],
  [/^(\d+) kişi$/,                        '$1 people'],
  [/^(\d+)\. sıra$/,                      'Rank $1'],
  [/^(\d+)\. Maç$/,                       'Matchday $1'],
  [/^(\d+) maça çık$/,                    'Play $1 matches'],
  [/^(\d+) kez maçın adamı ol$/,          'Be man of the match $1 times'],
  [/^(\d+) kez takıma katıl$/,            'Join a team $1 times'],
  [/^%(\d+) hazır$/,                      '$1% ready'],
  [/^\+%(\d+) hücum, \+%(\d+) savunma$/,  '+$1% attack, +$2% defence'],
  [/^(\d+) takım · (\d+) maç$/,           '$1 teams · $2 matches'],
  [/^(\d+)\/(\d+) gün$/,                  '$1/$2 days']
);

// ═══ 🌍 İNGİLİZCE SÖZLÜK — 3. DALGA ═══
/* sözlük dil-en.js dosyasına taşındı */

window.I18N_PATTERNS.en.push(
  [/^(.+?) · Hafta (\d+)$/,   m => (window.I18N.en[m[1]] || m[1]) + ' · Week ' + m[2]],
  [/^· Gün (\d+)$/,           '· Day $1'],
  [/^Gün (\d+) ·$/,           'Day $1 ·'],
  [/^Sezon (\d+) görev süresi$/, 'Season $1 quest window'],
  [/^(\d+)\.,\s*(\d+)\.,\s*(\d+)\. ve (\d+)\. günleri$/, 'days $1, $2, $3 and $4'],
  [/^Son (\d+) Maç$/,         'Last $1 Matches'],
  [/^Son (\d+) maç$/,         'Last $1 matches'],
  [/^(\d+) farklı rol$/,      '$1 different roles'],
  [/^(\d+) kişi · Başkan tarafından atandı$/, '$1 people · appointed by the President']
);

// ═══ 🌍 İNGİLİZCE — 4. DALGA (son rötuşlar) ═══
/* sözlük dil-en.js dosyasına taşındı */

window.I18N_PATTERNS.en.push(
  // "Cuma, 7 Ağustos 2026" → "Friday, 7 August 2026"
  [/^(Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi|Pazar), (\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (\d{4})$/,
    m => (window.I18N.en[m[1]] || m[1]) + ', ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3]) + ' ' + m[4]],
  [/^(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (\d{4})$/,
    m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2]) + ' ' + m[3]],
  [/^⚽ Maç tamamlandı · (.+)$/, '⚽ Match completed · $1'],
  [/^Sv\. (\d+)$/,               'Lv. $1'],
  [/^Sezon (\d+) sona erdi$/,    'Season $1 has ended'],
  [/^(\d+)\. denemede yüklendi$/, 'loaded on attempt $1']
);







/* ── 1. dalga ─────────────────────────────────────────── */
Object.assign(window.I18N.en, {
// ── Gezinme / genel eylemler ──
'Kapat':'Close','Geri':'Back','Geri dön':'Go back','Ana sayfaya dön':'Back to home',
'Ana menü':'Main menu','Ana Menü':'Main Menu','🏠 Ana Menüye Dön':'🏠 Back to Main Menu',
'İptal':'Cancel','Vazgeç':'Cancel','Tamam':'OK','Evet':'Yes','Hayır':'No','Sil':'Delete','SİL':'DELETE',
'Kaydet':'Save','Kaydet ✓':'Save ✓','Gönder':'Send','Seç':'Select','Seçin...':'Select...','Seçim':'Selection',
'Kaldır':'Remove','Devam Et →':'Continue →','Başlat':'Start','Çıkış':'Log out','Çıkış Yap':'Log out',
'Giriş Yap':'Log in','Kayıt Ol':'Sign up','Menü':'Menu','Ayarlar':'Settings','Paylaş':'Share',
'Beğen':'Like','Beğenme':'Unlike','Yanıtla...':'Reply...','Tümü':'All','Tümü ›':'All ›',
'Listeye Geri Dön':'Back to list','Evet, Geri Al':'Yes, undo','Değiştir ✓':'Change ✓',
'Geliştir ✓':'Upgrade ✓','Satın Al':'Buy','Satın Al ✓':'Buy ✓','💎 Satın Al':'💎 Buy',
'Yükleniyor…':'Loading…','Yükleniyor...':'Loading...','⏳ Yükleniyor…':'⏳ Loading…','⏳ Yükleniyor...':'⏳ Loading...',
'Aranıyor…':'Searching…','Bağlantı yok':'No connection','Sunucu hatası:':'Server error:',
'Veri okunamadı':'Could not read data','Veri yüklenemedi.':'Could not load data.',
'Boş':'Empty','Yeni':'New','Detay':'Details','Toplam':'Total','Süre':'Duration','Saat':'Time',
'Sıra':'Rank','Sıralama':'Standings','Sıralama modları':'Ranking modes','Sıralama yükleniyor…':'Loading rankings…',

// ── Ana menü sekmeleri ──
'ETKİNLİK':'EVENTS','SONUÇLAR':'RESULTS','LİGLER':'LEAGUES','ARŞİV':'ARCHIVE','SAHNESİ':'STAGE',
'HIZLI ERİŞİM':'QUICK ACCESS','Eğlence':'Entertainment','Mağaza':'Shop','Cüzdan':'Wallet',
'Etkinlik Akışı':'Activity Feed','Avrupa Sahnesi':'European Stage','AVRUPA SAHNESİ':'EUROPEAN STAGE',
'Takımım':'My Team','Oyuncum':'My Player','Kariyer':'Career','Gelen Kutusu':'Inbox','Bildirim':'Notification',

// ── Maç ──
'Maç':'Match','MAÇ':'MATCH','Maçlar':'Matches','Maç Bitti':'Match Over','MAÇ BİTTİ':'MATCH OVER',
'BİTTİ':'ENDED','Maçı İzle':'Watch Match','Maça Git':'Go to Match','▶️ Maça Git':'▶️ Go to Match',
'Maçı tam ekranda izle':'Watch match fullscreen','Maç henüz başlamadı…':'Match has not started yet…',
'Maçta gol atılmadı':'No goals scored','Maç eşitlikle bitti':'Match ended in a draw',
'Henüz maç oynanmadı':'No matches played yet','Bekleyen maç yok':'No pending matches',
'Maçın Adamı':'Man of the Match','Sahanın Adamı':'Man of the Match',
'MAÇ İÇİ DEĞİŞİKLİKLER':'IN-MATCH SUBSTITUTIONS','Maç Kadrosundan Çıkar':'Remove from matchday squad',
'Maç kadrosundan çıkar':'Remove from matchday squad','Canlı izleyici sayısı':'Live viewers',
'⏳ DEVAM EDİYOR':'⏳ IN PROGRESS','Henüz önemli olay yok...':'No key events yet...',
'PENALTI KAÇTI!':'PENALTY MISSED!','Penaltı Kurtarma':'Penalty Save','Penaltılar':'Penalties',
'UZATMA':'EXTRA TIME','PENALTILAR':'PENALTIES','turu geçti':'advanced',
'Maç tamamlandı':'Match completed','Devam ediyor':'In progress','Goller':'Goals',

// ── Lig / turnuva ──
'Lig':'League','Ligi':'League','Lig Maçı':'League Match','⚽ Lig':'⚽ League',
'Süper Lig':'Premier League','Türkiye Süper Ligi':'Turkish Premier League',
'1. Lig':'2nd Division','2. Lig':'3rd Division','3. Lig':'4th Division',
'4. Lig':'5th Division','5. Lig':'6th Division','6. Lig':'7th Division',
'Turnuva':'Tournament','🏆 Turnuva':'🏆 Tournament','Kupa':'Cup','Tüm kupalar':'All trophies',
'Henüz kupa kazanılmadı':'No trophies won yet','ŞAMPİYON':'CHAMPION','Şampiyon':'Champion',
'Grup Aşaması':'Group Stage','Gruplar hazırlanıyor':'Preparing groups',
'Eşleşmeler hazırlanıyor':'Preparing fixtures','Bracket hazırlanıyor':'Preparing bracket',
'Çeyrek Final':'Quarter-Final','Yarı Final':'Semi-Final','Final':'Final',
'Çeyrek Final - 1':'Quarter-Final - 1','Çeyrek Final - 2':'Quarter-Final - 2',
'Yarı Final - 1':'Semi-Final - 1','Yarı Final - 2':'Semi-Final - 2',
'Son 16':'Round of 16','Son 32':'Round of 32',
'Son 16 - 1. Maç':'Round of 16 - Leg 1','Son 16 - 2. Maç':'Round of 16 - Leg 2',
'Son 32 - 1. Maç':'Round of 32 - Leg 1','Son 32 - 2. Maç':'Round of 32 - Leg 2',
'Grup 1. Maç':'Group Matchday 1','Grup 2. Maç':'Group Matchday 2','Grup 3. Maç':'Group Matchday 3',
'Grup 4. Maç':'Group Matchday 4','Grup 5. Maç':'Group Matchday 5',

'Fikstür':'Fixtures','Fikstür ›':'Fixtures ›',
'Puan':'Points','Takım Puanı':'Team Points','Klasman':'Standings',
'1-4 ⬆️ Üst Lige Yükselme':'1-4 ⬆️ Promotion','13-16 ⬇️ Alt Lige Düşme':'13-16 ⬇️ Relegation',
'13-16 ⬇️ Küme Düşme':'13-16 ⬇️ Relegation','5-6. Sıra: Elenir':'5th-6th: Eliminated',
'Lig geçmişi':'League history','Avrupa geçmişi':'European history','Avrupa kupası':'European cup',
'Sezon Liderleri':'Season Leaders','Haftanın Yıldızı':'Player of the Week',
'HAFTALIK YARIŞ':'WEEKLY RACE','Antrenman Yıldızı':'Training Star',

// ── Takım ──
'Takım':'Team','Takımlar':'Teams','takım':'team','Takıma Katıl':'Join Team','Takım Bul ›':'Find Team ›',
'Takımdan Ayrıl':'Leave Team','Takımı Sat':'Sell Team','Takımı Satışa Çıkar':'List Team for Sale',
'Takım Satın Al?':'Buy Team?','Takım bulunamadı.':'Team not found.','Takımsız':'No team',
'Takım menüsü':'Team menu','Takım Gücü':'Team Strength','Ort. Güç':'Avg. Rating',
'Takım Kasası':'Team Treasury','Takım Kasası\'nı aç':'Open Team Treasury','Kasa':'Treasury',
'Kasa Yetersiz':'Insufficient funds','Bütçe':'Budget','Bağış':'Donation',
'Takım Devralma Sermayesi':'Team Takeover Capital','Senin takımın':'Your team',
'⚠️ Bu başkasının takımı.':'⚠️ This is someone else\'s team.','Takıma mesaj yaz...':'Message the team...',
'Tesis':'Facilities','Tesis Gelişimi':'Facility Development','Tesis gelişim bilgisi':'Facility development info',

// ── Kadro / mevkiler ──
'Kadro':'Squad','Kadro Dolu':'Squad Full','Kadro Dışı':'Not in squad','Kadrodan Çıkar':'Remove from squad',
'Kadrodan çıkar':'Remove from squad','Kadro yükleniyor…':'Loading squad…','İlk 11':'Starting XI',
'Yedek':'Substitute','Yedekler':'Substitutes','Diziliş':'Formation','Dizilişi kaydet':'Save formation',
'📋 Formasyon Seç':'📋 Choose Formation','Oyuncu':'Player','Oyuncular':'Players',
'Oyuncu bulunamadı.':'No players found.','Oyuncu işlemleri':'Player actions',
'Oyuncu veya mevki ara...':'Search player or position...','Kullanıcı ara':'Search user',
'Kaleci':'Goalkeeper','Defans':'Defence','Orta Saha':'Midfield','Forvet':'Forward',
'Sağ Bek':'Right Back','Sol Bek':'Left Back','Stoper':'Centre Back',
'Sağ Kanat':'Right Wing','Sol Kanat':'Left Wing','Sağ Forvet':'Right Forward','Sol Forvet':'Left Forward',
'Forvet Arkası':'Attacking Midfielder','Ön Libero':'Defensive Midfielder',
'Kaptan':'Captain','👑 Kaptan':'👑 Captain','⭐ Yrd. Kaptan':'⭐ Vice-Captain','Kaptanı':'Captain of',
'Kaptan Yap':'Make Captain','Kaptan Yetkileri':'Captain Powers','Kaptan kovulamaz.':'The captain cannot be removed.',
'Kendini kovamazsın.':'You cannot remove yourself.','Senin Rolün':'Your Role','Üye':'Member',
'Başkan':'President','Koç':'Coach','Kullanıcı':'User','Kullanıcı Adı':'Username',

// ── Oyuncu durumu ──
'Sakat':'Injured','Sakatlık iyileşme süresi':'Injury recovery time','Cezalı':'Suspended',
'Sarı Kart':'Yellow Card','Sarı kart':'Yellow card','Sarı':'Yellow',
'Kırmızı Kart':'Red Card','Kırmızı kart':'Red card','Kırmızı':'Red',
'Kırmızı kart — atıldı':'Red card — sent off','4 sarı':'4 yellows',
'Sezon sarı kart sayacı':'Season yellow card count','Piyasa Değeri':'Market Value',
'Sözleşmeli':'Under contract','Sözleşmesiz':'No contract','Sözleşme Süresi':'Contract Length',
'📋 Sözleşme Yönetimi':'📋 Contract Management','Sezon Maaşı':'Season Salary','Mevcut Maaş':'Current Salary',
'Milli Takım':'National Team','A Milli Takım':'Senior National Team','Milli takım menüsü':'National team menu',
'Milli Takımdan Çıkart':'Remove from National Team','✕ Milli Takımdan Çıkart':'✕ Remove from National Team',
'Milli takımdan çıkar':'Remove from national team','Milli Takım Oyuncusu':'International',
'Çevrimiçi':'Online','Doğrulanmış':'Verified','Satışta':'For sale','Ücretsiz':'Free',

// ── Yetenekler ──
'Kaleci Gücü':'Goalkeeping','Bire Bir Kurtarış':'One-on-One Save','Müdahale':'Tackling',
'Top Çalma':'Interception','Kısa Pas':'Short Passing','Oyun Görüşü':'Vision',
'Tempo Yönetimi':'Tempo Control','Soğukkanlılık':'Composure','Dayanıklılık':'Stamina',
'Patlayıcı Hız':'Acceleration','Geri Koşu Hızı':'Recovery Speed','Topsuz Koşu':'Off-the-ball Running',
'Fiziksel Mücadele':'Physical Duels','Denge Kontrolü':'Balance','İlk Dokunuş':'First Touch',
'Hücum Kafa Vuruşu':'Attacking Header','Savunma Kafa Vuruşu':'Defensive Header',
'Gol Pozisyonu Alma':'Positioning','Baskı Altında Bitirme':'Finishing Under Pressure',
'Şut':'Shooting','İsabetli Şut':'Shots on Target','İsabet':'Accuracy','Pas İsabeti':'Pass Accuracy',
'Gol':'Goal','Goller':'Goals','Asist':'Assist','Reyting':'Rating',

// ── Taktik ──
'Hücum':'Attack','🏃 Hücum Yönü':'🏃 Attacking Side','🛡️ Defans Hattı':'🛡️ Defensive Line',
'🎯 Şut Tercihi':'🎯 Shooting Preference','Agresif Baskı':'Aggressive Press',
'Geç Kalan Baskı':'Delayed Press','Yüksek Hat':'High Line','Çok Derin':'Very Deep',
'Hızlı & Direk':'Fast & Direct','Yavaş Yapılandırma':'Slow Build-up','Yavaş':'Slow',
'Çok Hızlı':'Very Fast','Çok Sık':'Very Often','Sık':'Often','Çok Az':'Very Rarely',
'Çok Yüksek':'Very High','Yüksek':'High',

// ── Ekonomi / transfer ──
'Transfer':'Transfer','Transfer Dönemi':'Transfer Window','⛔ Transfer dönemi kapalı':'⛔ Transfer window closed',
'🔄 Ara Transfer Dönemi':'🔄 Mid-Season Transfer Window','Satışa Çıkar':'List for Sale',
'Toplam Maliyet':'Total Cost','Alıcı':'Buyer','Satıcı':'Seller','SENİN İLANIN':'YOUR LISTING',
'Geçerli bir fiyat gir!':'Enter a valid price!','Hesap hareketlerini gör':'View transactions',
'Henüz işlem yok.':'No transactions yet.','Kişisel Cüzdanım — Euro':'My Wallet — Euro',
'Kişisel Cüzdanım — Elmas':'My Wallet — Diamonds','Altın':'Gold','Ödül Sistemi':'Reward System',
'Bu ödül zaten alınmış':'This reward has already been claimed','✓ Alındı':'✓ Claimed',
'Dolabın Boş':'Your locker is empty','Tişört':'Shirt',

// ── Antrenman / enerji ──
'Antrenman':'Training','Enerji':'Energy','Günlük Enerji':'Daily Energy','Harcanan Enerji':'Energy Spent',
'Gelişim':'Progress','Seviye':'Level','Yıldız':'Star',

// ── Zaman ──
'Bugün':'Today','BUGÜN':'TODAY','Bugün ·':'Today ·','Dün':'Yesterday','Dün ·':'Yesterday ·','Yarın':'Tomorrow',
'Gün':'Day','Hafta':'Week','Sezon':'Season','Sezon 1':'Season 1',
'Pazartesi':'Monday','Salı':'Tuesday','Çarşamba':'Wednesday','Perşembe':'Thursday',
'Cuma':'Friday','Cumartesi':'Saturday','Pazar':'Sunday',
'Pzt':'Mon','Sal':'Tue','Çar':'Wed','Per':'Thu','Cum':'Fri','Cmt':'Sat','Paz':'Sun',
'Ocak':'January','Şubat':'February','Mart':'March','Nisan':'April','Mayıs':'May','Haziran':'June',
'Temmuz':'July','Ağustos':'August','Eylül':'September','Ekim':'October','Kasım':'November','Aralık':'December',
'Oca':'Jan','Şub':'Feb','Mar':'Mar','Nis':'Apr','May':'May','Haz':'Jun',
'Tem':'Jul','Ağu':'Aug','Eyl':'Sep','Eki':'Oct','Kas':'Nov','Ara':'Dec',
'OCA':'JAN','ŞUB':'FEB','MAR':'MAR','NİS':'APR','MAY':'MAY','HAZ':'JUN',
'TEM':'JUL','AĞU':'AUG','EYL':'SEP','EKİ':'OCT','KAS':'NOV','ARA':'DEC',
'Bitişe kalan:':'Time remaining:','Senin sıran':'Your turn',

// ── Durum metinleri ──
'Henüz belirlenmedi':'Not decided yet','Henüz belli değil':'Not determined yet',
'Henüz gönderi yok.':'No posts yet.','Eşleşen sonuç yok':'No matching results',
'Sezon Henüz Başlamadı':'Season Has Not Started','Sezon henüz başlamadı':'Season has not started',
'Sezon verisi bulunamadı.':'No season data found.','Sezon 1 başlangıcına':'Until Season 1 starts',
'Seri başlamadı':'Streak not started',
'İstek Gönderildi':'Request Sent','Katılım Şartları':'Entry Requirements',
'0 = şart yok · max 99':'0 = no requirement · max 99','1 💎 (katılım)':'1 💎 (entry)',
'Sadece Başkan:':'President only:','Seçim Günü 🗳️':'Election Day 🗳️',
'Mağlubiyet':'Defeat','Galibiyet':'Win','Beraberlik':'Draw',
'Gönderiyi sil':'Delete post','Konuşmayı Sil':'Delete conversation','Anketi kaldır':'Remove poll',
'Yeni Mesaj':'New Message','Mesajını yaz...':'Write your message...',
'@kullanıcı adı veya isim':'@username or name','Şehir veya takım ara...':'Search city or team...',
'Futbolcu Arıyorum':'Looking for a Club','Avatar seçin.':'Choose an avatar.',
'Hoşgeldin':'Welcome','Ayrıl':'Leave','Ülke':'Country','Şehir':'City',
'Hesabımı Sil':'Delete My Account','Gizlilik Politikası':'Privacy Policy',
'⚽ Önce klasman seç':'⚽ Select a division first','6 takım · 15 maç':'6 teams · 15 matches',
'Bu yarışmada her hafta':'Every week in this competition',
'Gün 10 (1/4)':'Day 10 (1/4)','Gün 20 (2/4)':'Day 20 (2/4)','Gün 30 (3/4)':'Day 30 (3/4)','Gün 40 (4/4)':'Day 40 (4/4)',

// ── Başarım adları ──
'Çalışkan':'Hard Worker','Sadık Oyuncu':'Loyal Player','Takım Oyuncusu':'Team Player',
'Seviye Avcısı':'Level Hunter','Sohbetçi':'Chatterbox',

// ── Ülkeler (sık görünenler) ──
'Türkiye':'Turkey','Almanya':'Germany','İngiltere':'England','Fransa':'France','İspanya':'Spain',
'İtalya':'Italy','Portekiz':'Portugal','Hollanda':'Netherlands','Belçika':'Belgium',
'Norveç':'Norway','İsveç':'Sweden','Danimarka':'Denmark','Hırvatistan':'Croatia',
'Sırbistan':'Serbia','Yunanistan':'Greece','Avusturya':'Austria','İsviçre':'Switzerland',
'Polonya':'Poland','Ukrayna':'Ukraine','Rusya':'Russia','İskoçya':'Scotland','İrlanda':'Ireland',
'Çekya':'Czechia','Macaristan':'Hungary','Romanya':'Romania','Bulgaristan':'Bulgaria',
'Türkçe':'Turkish','İngilizce':'English'
});

/* ── 2. dalga ─────────────────────────────────────────── */
Object.assign(window.I18N.en, {
// ── Giriş / kayıt ekranı ──
'Team Manager':'Team Manager','Apple ile Giriş Yap':'Sign in with Apple',
'Google ile Giriş Yap':'Sign in with Google','Apple ile Kayıt Ol':'Sign up with Apple',
'Google ile Kayıt Ol':'Sign up with Google','veya e-posta ile':'or with email',
'E-posta Adresi':'Email Address','Şifre':'Password','Şifre Tekrar':'Confirm Password',
'Şifremi Unuttum?':'Forgot password?','Hesabın yok mu?':'Don\'t have an account?',
'Zaten hesabın var mı?':'Already have an account?','Ad Soyad':'Full Name','Uyruk':'Nationality',
'Yaş Aralığı':'Age Range','45 ve üzeri':'45 and over','Avatarını':'Your Avatar',
'Mevkini':'Your Position','Alt mevkini seç:':'Choose your sub-position:','Kayıt Ol 🎉':'Sign Up 🎉',
'Devam ederek':'By continuing you accept the','Kullanım Şartları':'Terms of Use',
'\'nı ve':' and the ','\'nı kabul etmiş olursunuz.':'.',
'Profilinde görünecek avatarı seç. Daha sonra Oyuncu sayfandan değiştirebilirsin.':
  'Choose the avatar shown on your profile. You can change it later from your Player page.',
'Tercih ettiğin pozisyon yeteneklerini etkiler. Antrenmanlarla tüm mevkileri geliştirebilirsin.':
  'Your preferred position affects your attributes. You can develop every position through training.',
'Kaleci (GK)':'Goalkeeper (GK)','Defans (DEF)':'Defender (DEF)',
'Orta Saha (MID)':'Midfielder (MID)','Forvet (FWD)':'Forward (FWD)',
'Reflexler, Top Tutma, Çıkış':'Reflexes, Handling, Command of Area',
'Müdahale, Hava Topu, Konumlanma':'Tackling, Aerial Duels, Positioning',
'Pas, Vizyon, Dayanıklılık':'Passing, Vision, Stamina',
'Şut, Hız, Çeviklik, Bitiricilik':'Shooting, Pace, Agility, Finishing',
'Oturumu kapatmak istediğine emin misin?':'Are you sure you want to log out?',
'🌍 Dil / Language':'🌍 Language','ℹ️ Şu an sadece':'ℹ️ Currently only',
'tam destekleniyor. Diğer diller için çeviri yakında.':'is fully supported. Other languages coming soon.',
'ornek@mail.com':'example@mail.com','Şifrenizi girin':'Enter your password',
'En az 8 karakter':'At least 8 characters','Şifrenizi tekrar girin':'Re-enter your password',
'@kullaniciadi':'@username','İsim ara…':'Search name…','İsim veya @kullanıcı adı...':'Name or @username...',

// ── Maç ekranı ──
'Ev Sahibi':'Home','Deplasman':'Away','⚽ MAÇ':'⚽ MATCH','BAŞLIYOR':'KICKING OFF',
'UZATMA BAŞLIYOR':'EXTRA TIME BEGINS','VAR İPTALİ!':'RULED OUT BY VAR!',
'Uzatmada karara bağlandı':'Decided in extra time','⏱️ BİTTİ':'⏱️ ENDED',
'⏱️ ZAMAN ÇİZELGESİ':'⏱️ TIMELINE','⏳ Başlamadı':'⏳ Not started',
'⏳ Henüz oynanmadı':'⏳ Not played yet','henüz oynanmadı':'not played yet',
'Maç tamamlandı — olay kaydı yok':'Match completed — no event log',
'Maç tamamlandı — özel olay kaydı yok':'Match completed — no key events logged',
'Bu maçta taktik kontrolü yok!':'You have no tactical control in this match!',
'❌ Değişiklik hakkın bitti':'❌ No substitutions left','İzleyici':'Spectator',
'🏁 Maç Sonu':'🏁 Full Time','⚽ Gol':'⚽ Goal','⚽ Lig Maçı':'⚽ League Match',
'İLK 11 ORT.':'STARTING XI AVG.','yaklaşan maç':'upcoming match','tek maç':'single leg',
'çift maçlı':'two legs','· 2. maç':'· Leg 2','maç ·':'matches ·',
'🔥 Yüksek Moral':'🔥 High Morale','😞 Düşük Moral':'😞 Low Morale',

// ── Kadro yönetimi ──
'Yardımcı':'Vice-Captain','Yardımcı Ata':'Assign Vice-Captain','yardımcı kaptan':'vice-captain',
'👑 Kaptan Yap':'👑 Make Captain','👥 Üye':'👥 Member','Çıkar':'Remove',
'+ Maç Kadrosu':'+ Matchday Squad','+ Maç Kadrosuna Al':'+ Add to Matchday Squad',
'Yedek dolu':'Bench is full','Yedek dolu! Önce birini kadrodan çıkar':'Bench is full! Remove someone first',
'Yedek dolu! Önce birini maç kadrosundan çıkar':'Bench is full! Remove someone from the matchday squad first',
'Yedeğe alındı:':'Moved to bench:','kadro dışı':'not in squad','Yedek oyuncuları gör':'View substitutes',
'İlk 11 oyuncuları gör':'View starting XI','Kadro dışı oyuncuları gör':'View players out of the squad',
'Kadro dolu (18/18) — önce bir oyuncuyu çıkar':'Squad full (18/18) — remove a player first',
'Minimum 12 oyuncu olmalı — daha fazla çıkaramazsın':'Minimum 12 players required — you cannot remove more',
'Sadece başkan/yardımcı maç kadrosu değiştirebilir':'Only the captain or vice-captain can change the matchday squad',
'Sadece kaptan veya yardımcı kadro değiştirebilir':'Only the captain or vice-captain can change the squad',
'✅ Diziliş kaydedildi!':'✅ Formation saved!','💾 Kaydet':'💾 Save',
'Forma numarasını düzenle (kaptan)':'Edit shirt number (captain)',
'Forma numarasını düzenle (T.D.)':'Edit shirt number (manager)',
'Yeni Numara (1-99)':'New Number (1-99)','Bir sayı gir (1-99 arası).':'Enter a number (1-99).',
'⛔ Numara 1-99 arasında olmalı.':'⛔ Number must be between 1 and 99.',
'Mevcut numarayla aynı — değişiklik yapılmayacak.':'Same as the current number — no change made.',
'Bu oyuncu milli takım kadrosundan çıkarılacak':'This player will be removed from the national squad',
'Takımda gerçek oyuncu varken bot kaptan yapılamaz.':'A bot cannot be made captain while a real player is in the team.',
'Zaten bir takımdasın. Önce takımdan ayrıl.':'You are already in a team. Leave it first.',
'Şu anda ayrılamazsın.':'You cannot leave right now.',

// ── Yetenek adları (ek) ──
'Şut Gücü':'Shot Power','Uzaktan Vuruş':'Long Shots','Çalım Yeteneği':'Dribbling',
'Yön Değiştirme':'Agility','Zıplama Erişimi':'Jumping Reach',
'Uzaktan Şut Kurtarma':'Long-Range Save','Yakın Mesafe Kurtarma':'Close-Range Save',
'♟️ Taktikçi':'♟️ Tactician','Yönetimi':'Management',

// ── Transfer / ekonomi ──
'Transfer dönemi kapalı.':'The transfer window is closed.',
'Sezon Arası Transfer Dönemi':'Off-Season Transfer Window',
'Transfer listesinde':'On the transfer list','satıcı':'seller','satıcı kulüp':'selling club',
'Oyuncu artık serbest değil.':'This player is no longer a free agent.',
'Oyuncu havuzda bulunamadı':'Player not found in the pool',
'İlanı Geri Al?':'Withdraw listing?','İlanı Kaldır':'Remove listing',
'✓ Satışa Çıkar':'✓ List for Sale','Ürün Satıldı':'Item Sold',
'İlk İmza Maaşı':'Signing Salary','Taksit (4× gün 10/20/30/40)':'Instalment (4× on days 10/20/30/40)',
'Sistem tarafından belirlenen sezon maaşı':'Season salary set by the system',
'Piyasa değeri — oyun tarafından belirlenir':'Market value — determined by the game',
'🔒 Sözleşmen aktif':'🔒 Your contract is active','(maaşsız)':'(unpaid)',
'💎 Takım Satın Al':'💎 Buy Team','💸 Takımı Satışa Çıkar':'💸 List Team for Sale',
'takım satın al':'buy team','takıma katıl':'join team','katıl':'join',
'❌ Bakiye düşülemedi (cüzdan hatası).':'❌ Could not deduct balance (wallet error).',
'❌ Dolap dolu! Önce bir item çıkar.':'❌ Locker full! Remove an item first.',

// ── Turnuva / arşiv ──
'Turnuva Henüz Başlamadı':'Tournament Has Not Started','Tüm Turnuvalar':'All Tournaments',
'Turnuva sayfasına git':'Go to tournament page','Tüm Zamanlar':'All Time','Şampiyonu':'Champion of',
'TÜM PUAN DURUMU ▾':'FULL STANDINGS ▾','🌐 Tüm Ligler':'🌐 All Leagues',
'En alt lig — küme düşme yok':'Lowest division — no relegation',
'Turnuva istatistikleri sezon ilerledikçe burada görünecek':'Tournament statistics will appear here as the season progresses',
'İstatistikler':'Statistics','ye düşer':'relegated to','· Sezon':'· Season',

// ── Yarış / ödül ──
'Ödülü Al':'Claim Reward','Ödülü Topla':'Collect Reward','Ödül yok':'No reward',
'Ödül bilgisi':'Reward info','Ödül alınamadı:':'Could not claim reward:',
'✅ Ödül alındı ·':'✅ Reward claimed ·','✓ Toplandı':'✓ Collected','✓ Tamamlandı':'✓ Completed',
'🎁 Ödül Toplama:':'🎁 Reward Collection:','🏁 Yarış Başlangıcı:':'🏁 Race Start:',
'🏆 Yarış Bitişi:':'🏆 Race End:','🔄 Yeni Yarış:':'🔄 New Race:','Yarış bilgisi':'Race info',
'Antrenman Yıldızı tam listesi':'Training Star full list','Haftanın Yıldızı tam listesi':'Player of the Week full list',
'Tam liste — Antrenman Yıldızı':'Full list — Training Star','Tam liste — Haftanın Yıldızı':'Full list — Player of the Week',
'🏆 En İyi 50 Oyuncu — yetenek puanına göre':'🏆 Top 50 Players — by attribute rating',
'Antrenman & enerji kuralları':'Training & energy rules','Antrenman ve enerji bilgileri':'Training and energy info',





// ── Sosyal ──
'Aklından ne geçiyor? (en fazla 280 karakter)':'What\'s on your mind? (max 280 characters)',
'Henüz kimseyi takip etmiyorsun.':'You are not following anyone yet.',
'Kendine mesaj gönderemezsin.':'You cannot message yourself.',
'Milli takıma mesaj yaz...':'Message the national team...',
'Örn: Antrenman saati 18:00\'a alınsın mı?':'e.g. Should training move to 18:00?',
'da paylaşıldı':'shared on','📤 Paylaşıldı':'📤 Shared','💬 Özel':'💬 Private',
'Mevcut oyuncular · Çevrimiçi oyuncular':'Current players · Online players',
'🔍 Takım Ara':'🔍 Search Team','🔍 İtem ara...':'🔍 Search item...',
'Eşleşen takım bulunamadı.':'No matching team found.','🆓 Takımsız':'🆓 Free Agent',

// ── Genel durum / hata ──
'⚠️ Bağlantı yok.':'⚠️ No connection.','⚠️ Önemli:':'⚠️ Important:',
'Supabase bağlantısı yok. Sayfayı yenile.':'No server connection. Please refresh the page.',
'❌ Sunucuya ulaşılamadı.':'❌ Could not reach the server.',
'❌ Kaydetme başarısız oldu.':'❌ Save failed.','Yüklenemedi — sekmeye tekrar dokun':'Failed to load — tap the tab again',
'İşlemi onaylıyor musun?':'Do you confirm this action?','İptal et':'Cancel',
'— Belli değil —':'— Undecided —','↩️ Listeye Geri Dön':'↩️ Back to List',
'💡 İPUÇLARI':'💡 TIPS','📌 NASIL ÇALIŞIR':'📌 HOW IT WORKS','💎 ÖDÜLLER':'💎 REWARDS',
'💰 KAZANILAN ÖDÜLLER':'💰 REWARDS EARNED','Toplam Kasaya:':'Total to treasury:',
'📜 Önceki Seçim Sonuçları':'📜 Previous Election Results',

'gönderildi':'sent','yükleniyor':'loading','tamamlandı':'completed','gün':'days',
'güvenli':'safe','süper':'super','baş':'head','sırt':'back','aşil':'achilles',
'Çorap':'Socks','Şort':'Shorts','Şu an':'Currently','🏆 Önce ülke seç':'🏆 Select a country first',
'🏳️ — Sıra':'🏳️ — Rank','İsrail':'Israel',

'Yaklaşan maç yok':'No upcoming match','Fikstürü Aç':'Open Fixtures','Bir takıma katıl':'Join a team',
'Bugün lig maçı yok':'No league matches today',
'Şikayet Gönder':'Send Complaint','İstek Gönder':'Send Request','Talep Gönder':'Send Enquiry',
'Gönder':'Send','Gönderiliyor…':'Sending…','Buraya yaz…':'Write here…',
'Cevap geldiğinde gelen kutuna bildirim düşer.':'You will get an inbox notification when we reply.',
'En az 10 karakter yaz.':'Write at least 10 characters.','Oturum bulunamadı.':'Session not found.',
'Özet':'Summary','İstatistik':'Stats','Reyting':'Ratings','⭐ Oyuncu Reytingleri':'⭐ Player Ratings',
'⚽ Goller':'⚽ Goals','🏆 Maçın Adamı':'🏆 Man of the Match','Maçın adamı verisi yok':'No man of the match data',
'Topla Oynama':'Possession','Korner':'Corners','Faul':'Fouls','Grup Aşaması':'Group Stage',
'Yaklaşan maç bulunmuyor.':'No upcoming matches.'
});

/* ── 3. dalga ─────────────────────────────────────────── */
Object.assign(window.I18N.en, {
'YÜKLENİYOR':'LOADING','Canlı':'Live','Arşiv':'Archive','Özet':'Summary','ÖZETİ':'SUMMARY','ÖZETİM':'MY SUMMARY',
'AKIŞI':'FEED','ERİŞİM':'ACCESS','LİG':'LEAGUE','EĞLENCE':'ENTERTAINMENT','MAĞAZA':'SHOP',
'GÖREVLER':'QUESTS','BAŞARILAR':'ACHIEVEMENTS','PRO GÖREVLER':'PRO QUESTS','SERİ GÖREVLER':'SERIES QUESTS',
'MİLLİ TAKIM':'NATIONAL TEAM','MİLLİ TAKIMLAR':'NATIONAL TEAMS',
'MAÇ SONA ERDİ':'FULL TIME','SEZON 1 SONA ERDİ':'SEASON 1 HAS ENDED','PENALTI ATIŞLARI':'PENALTY SHOOTOUT',
'YARIŞ BİLGİSİ':'RACE INFO',
'SONRAKİ ÖDEME':'NEXT PAYMENT','SATIŞ LİSTESİ':'SALE LIST',
'SERBEST LİSTESİ':'FREE AGENT LIST',
'Şans':'Luck',

// ── Taktik / diziliş ──
'Hücum Yönü':'Attacking Side','Defans Hattı':'Defensive Line','Şut Tercihi':'Shooting Preference',
'Diziliş + Taktik':'Formation + Tactics','Diziliş ve maç taktiği':'Formation and match tactics',
'Önerilen Formasyon':'Suggested Formation','Takım dizilişinden':'from the team formation',
'Geç Pres':'Late Press','Yapılandırma':'Build-up','sabırlı':'patient','sabırlı kuruluş':'patient build-up',
'kısa pas':'short passing','ofsayt baskısı':'offside trap','yüksek risk':'high risk',
'sağ taraf':'right side','her fırsatta':'at every chance','çok seçici':'very selective',
'direkt geçiş':'direct play','Tehlikeli Bölge':'Danger Zone','Uzmanlık':'Specialty','Uzmanlık Alanı':'Area of Expertise',
'🔄 Diziliş':'🔄 Formation','🔄 Oyuncu Değişikliği':'🔄 Substitution','🔄 Mevki Değiştir':'🔄 Change Position',
'Mevki Değiştir':'Change Position','📊 Maç İstatistikleri':'📊 Match Statistics',
'📋 Canlı Olaylar':'📋 Live Events','📜 Son Maçlar':'📜 Recent Matches','Son 5 Maç':'Last 5 Matches',
'Son 5 maç':'Last 5 matches','Özel Olay':'Special Event','Karşılaşma':'Fixture','İzleyici Modu':'Spectator Mode',
'⚽ Maç devam ediyor...':'⚽ Match in progress...','2. yarı otomatik başlayacak':'The second half will start automatically',
'Maç saatinde otomatik başlayacak':'Will start automatically at kick-off',
'🔥 Anlık Strateji Değişikliği':'🔥 Live Strategy Change','📝 Detaylı Strateji Paneli':'📝 Detailed Strategy Panel',

// ── Takım ──
'Takım Ara':'Search Team','Kullanıcı Ara':'Search User','Takım Satın Al':'Buy Team','Takıma Katıl?':'Join Team?',
'Katıl ✓':'Join ✓','Katılma İsteği':'Join Request','Katılmak İstiyorum':'I Want to Join',
'İsteği Gönder':'Send Request','💡 İstek Gönder':'💡 Send Request','Kaptana Talep Gönder ✉':'Send Request to Captain ✉',
'📋 Talep İlet':'📋 Submit Request','Teklifi Gönder ✓':'Send Offer ✓','Henüz Bir Takımın Yok':'You Don\'t Have a Team Yet',
'Takım Değeri':'Team Value','Takım Formaları':'Team Kits','Takım Manifestosu':'Team Manifesto',
'Takım Vitrini':'Team Showcase','🛡️ Takım Geçmişi':'🛡️ Team History','💬 Takım Sohbeti':'💬 Team Chat',
'Senin Takımın · SEN':'Your Team · YOU','↩ Kendi Takımım':'↩ My Own Team','Takımsız oyuncular':'Free agents',
'Mevcut takımlara üye olarak katıl':'Join an existing team as a member',
'Lideri olmayan takımları satın al, kaptan ol':'Buy a team without a leader and become captain',
'Bu Takıma Sadece Satın Alarak Girebilirsin':'You Can Only Join This Team by Buying It',
'Bu takıma sahip olmanın tek yolu':'The only way to own this team is',
'gerçek bir kaptanı yok':'has no real captain','Şehir Nüfusu':'City Population',
'🌍 Hangi ülkeden takım almak istersin?':'🌍 Which country do you want to buy a team from?',
'🌍 Hangi ülkeden takım arıyorsun?':'🌍 Which country are you looking for a team in?',
'Bir takıma katıl ya da takım kur — maçların burada görünür':'Join or create a team — your matches will appear here',
'Günün maçlarını ve Avrupa sahnesini görmek için bir takıma katıl.':'Join a team to see today\'s matches and the European stage.',
'İki forma seti tanımla — motor çakışmayanı seçer':'Define two kit sets — the engine picks the non-clashing one',

// ── Finans ──
'Finans Yönetimi':'Finance Management','Mevcut Bütçe':'Current Budget','💎 Bütçen':'💎 Your Budget',
'Maaşlar':'Salaries','Oyuncu Maaşları':'Player Salaries','Maaş Ödeme Planı':'Salary Payment Schedule',
'Güncel Maaş':'Current Salary','Sezonluk Maaş':'Season Salary','Sezonluk Maaş (€)':'Season Salary (€)',
'Sezon Maaşı (€)':'Season Salary (€)','Sezon Toplamı (€)':'Season Total (€)',
'Sezon Maaşı (€) — sistem belirler, değiştirilemez':'Season Salary (€) — set by the system, cannot be changed',
'Maaş ve bonservis':'Salary and transfer fee','Bonservis (Satıcı Takım Kasasına)':'Transfer Fee (to Selling Club)',
'Geçiş Ücreti':'Transfer Fee','Satıcı kasasına':'To the seller\'s treasury','Satıcı:':'Seller:',
'Kasaya Bağış Yap':'Donate to Treasury','Bağışla →':'Donate →','Bağış Sayısı':'Donations',
'Euro Bağışla':'Donate Euros','Elmas Bağışla':'Donate Diamonds',
'Son İşlemler':'Recent Transactions','Kazanılan €':'€ Earned','Kazanılan 💎':'💎 Earned',
'Günlük elmas':'Daily diamonds',
'Sınır':'Limit','Cüzdanında:':'In your wallet:','cüzdana':'to wallet',
'Satın aldıktan sonra bütçen:':'Your budget after purchase:','💎 Bu Fiyata Satın Al':'💎 Buy at This Price',
'💎 satın almak':'to buy with diamonds',
'Puanın':'Your Points','Sıralaman':'Your Rank','ücretsiz':'free',

// ── Transfer ──
'Oyuncuyu Satışa Çıkar':'List Player for Sale','Satışa Çıkar ✓':'List for Sale ✓',
'Satış Fiyatı':'Sale Price','Satış Fiyatı (Diamond 💎)':'Sale Price (Diamonds 💎)',
'Önerilen fiyat:':'Suggested price:','Minimum (satıcı fiyatı):':'Minimum (seller price):',
'İmza Parası (💎)':'Signing Fee (💎)','İmza Talebi (💎)':'Signing Request (💎)',
'İmza Parası 💎 (Oyuncu Cüzdanına)':'Signing Fee 💎 (to Player\'s Wallet)','imza elmasını':'signing diamonds',
'Sözleşme Yenileme':'Contract Renewal','Sözleşme Süresi (1-5 sezon)':'Contract Length (1-5 seasons)',
'Süre Seç':'Choose Duration','Süre seç ve çalışmaya başla':'Choose a duration and start training',
'Yeni Değer (€)':'New Value (€)','💶 Piyasa Değeri Belirle':'💶 Set Market Value',
'💰 Piyasa Değeri Gelişimi':'💰 Market Value Progression',
'Sadece takım kaptanı bu değeri güncelleyebilir':'Only the team captain can update this value',
'Item Adı':'Item Name','İtem Adı':'Item Name','📤 İtem Sat':'📤 Sell Item','🎒 İtemler':'🎒 Items',
'🏪 Mağaza İtemler':'🏪 Shop Items','🛒 Pazar Yeri Satın Alma':'🛒 Marketplace Purchase',
'🛒 Mağazadan kişisel ekipman al':'🛒 Buy personal gear from the shop',
'Bu itemi pazar yerinde satışa çıkar.':'List this item on the marketplace.',
'Dolapdaki itemini satışa çıkar':'List an item from your locker',
'Yetenek %\'si artıran itemler':'Items that boost attribute percentages','⚡ Yetenek Bonusları':'⚡ Attribute Bonuses',

// ── Antrenman ──
'Antrenman Başlat':'Start Training','Antrenman Kuralları':'Training Rules',
'Antrenman Tamamlandı':'Training Complete','Antrenman Tamamlandı!':'Training Complete!',
'Çalışmanın karşılığı kazanıldı':'You earned the reward for your work',
'Beceri Puanı':'Skill Points','Beceri Puanı:':'Skill Points:','Genel Gelişim':'Overall Progress',
'Aynı anda çalıştırılabilecek antrenman sayısı':'Number of trainings that can run at once',
'Kullanılmayan enerji':'Unused energy','bir sonraki güne aktarılmaz':'does not carry over to the next day',
'Tesisini yükselttikçe günlük enerji tavanın artar.':'Your daily energy cap rises as you upgrade your facility.',
'Ülkelere Göre Yenilenme Saati':'Reset Time by Country','Her gün':'Every day','her gün otomatik':'automatically every day',
'Yetenekler 4 mevki grubuna ayrılır:':'Attributes are split into 4 position groups:',

// ── Milli takım / federasyon ──
'Milli Takım T.D.':'National Team Manager','Milli Takım Forma Numarası':'National Team Shirt Number',
'Forma Numarası':'Shirt Number','⚙️ Milli Takım Stratejisi':'⚙️ National Team Strategy',
'Milli takıma 18 kişilik kadro seçimi':'Selecting an 18-man national squad',
'Ziyaretçi görünümü — bu milli takımda değişiklik yapamazsın.':'Visitor view — you cannot make changes to this national team.',
'Türkiye Futbol Federasyonu':'Turkish Football Federation','Federasyon yapısında':'In the federation structure',
'Yönetim':'Board','Yönetim Kurulu Yetkileri':'Board Powers','Yardımcılar':'Vice-Presidents',
'Yardımcıları atama / değiştirme':'Appointing / changing vice-presidents','Üyeler':'Members','üye':'member',
'Oylamayı Başlat':'Start Voting','Yeni Oylama Başlat':'Start New Vote','Yeni Kaptan Adayı':'New Captain Candidate',
'Başkan: —':'President: —','Şampiyon: —':'Champion: —','4 farklı rol':'4 different roles',
'3 kişi · Başkan tarafından atandı':'3 people · appointed by the President',
'Felsefe, hedefler ve değerler':'Philosophy, goals and values',
'Kupa koleksiyonu ve tarihçesi':'Trophy collection and history',
'Her tesis takımına ne katar?':'What does each facility add to your team?',

// ── Sıralamalar ──
'Genel Sıralama':'Overall Ranking','EURO Sıralama':'EURO Ranking','Sıralamalar — LİGLER':'Rankings — LEAGUES',
'Sıralamalar — MİLLİ TAKIMLAR':'Rankings — NATIONAL TEAMS','Sıralamalar — OYUNCULAR':'Rankings — PLAYERS',
'Sıralamalar — TAKIMLAR':'Rankings — TEAMS','LİGLER sıralaması':'LEAGUES ranking',
'MİLLİ TAKIMLAR sıralaması':'NATIONAL TEAMS ranking','OYUNCULAR sıralaması':'PLAYERS ranking',
'TAKIMLAR sıralaması':'TEAMS ranking','🌐 Milli Takımlar':'🌐 National Teams','🌍 Ülkeler':'🌍 Countries',
'🏆 En İyi 50 Takım — küresel sıralama':'🏆 Top 50 Teams — global ranking',
'🌍 Ülke Puanı — kulüplerin Takım Puanı toplamı · son 5 sezon':'🌍 Country Points — sum of club Team Points · last 5 seasons',
'🌐 Milli Takım Sıralaması — EURO National Cup performansı':'🌐 National Team Ranking — EURO National Cup performance',
'🏟️ Yarışmalara Göre':'🏟️ By Competition','🎯 Kariyer Özeti':'🎯 Career Summary',
'Lig Şampiyonluğu ›':'League Title ›','Son Şampiyonluk ›':'Last Title ›','Avrupa Kupası ›':'European Cup ›',
'🏆 Başarılar':'🏆 Achievements','🏆 Sıralamaları takip et':'🏆 Follow the rankings',
'🌍 Lig ve turnuvaları izle':'🌍 Watch leagues and tournaments',

'⚡ Kendi yeteneklerini geliştir (Antrenman)':'⚡ Develop your own attributes (Training)',
'💡 Takımsız oyuncu olarak neler yapabilirsin?':'💡 What can you do as a free agent?',

// ── Profil / ayarlar ──
'Profili Düzenle':'Edit Profile','T.D. Profilini Düzenle':'Edit Manager Profile',
'Teknik Direktör Profili':'Manager Profile','Avatar Değiştir':'Change Avatar','🎭 Avatar Değiştir':'🎭 Change Avatar',
'Profilinde görünecek avatarı seç ·':'Choose the avatar shown on your profile ·',
'Müzik':'Music','Maç Sesi':'Match Sound','Titreşim':'Vibration','Takipçilerim':'My Followers',
'🗑️ Hesabını Sil':'🗑️ Delete Your Account','📄 Kullanım Koşulları':'📄 Terms of Use',
'🚨 Şikayet Bildir':'🚨 Report a Problem','geri alınamaz':'cannot be undone','Bu işlem':'This action',
'Oyuncu kartın ve tüm yeteneklerin silinir':'Your player card and all attributes will be deleted',

'Gelen kutun, paylaşımların ve başarımların silinir':'Your inbox, posts and achievements will be deleted',
'Takımdaysan takımdan çıkarılırsın; kaptansan yetkin devredilir':'You will be removed from your team; if you are captain, your role will be transferred',
'Aynı e-posta ile yeniden kayıt olabilirsin ama ilerlemen geri gelmez':'You can sign up again with the same email, but your progress will not return',
'Onaylamak için':'To confirm','. Silindiğinde:':'. When deleted:',

// ── Sosyal / anket ──
'Anketi Kaldır':'Remove Poll','Gönderiyi sil?':'Delete post?',
'Bu anketi silmek istediğine emin misin? Tüm oylar silinecek.':'Are you sure you want to delete this poll? All votes will be lost.',
'Seçenekler (virgülle ayır)':'Options (comma separated)','⭐ Özel':'⭐ Special',
'Oyuncu listesi yükleniyor...':'Loading player list...','Son güncelleme:':'Last updated:',

'🎁 Günlük Giriş Ödülleri':'🎁 Daily Login Rewards',
'basılı tut':'hold down',

'Gümüş':'Silver',
'Yabancı':'Foreign','altında':'below','süre':'duration',
'İptal edilen maç hem takviminden hem sunucudan kaldırılır.':'A cancelled match is removed from both your calendar and the server.',

// ── Ek ülkeler (bayraklı etiketler) ──
'🇦🇪 Birleşik Arap Emirlikleri':'🇦🇪 United Arab Emirates','🇧🇩 Bangladeş':'🇧🇩 Bangladesh',
'🇨🇮 Fildişi Sahili':'🇨🇮 Ivory Coast','🇨🇱 Şili':'🇨🇱 Chile','🇨🇳 Çin':'🇨🇳 China','🇨🇺 Küba':'🇨🇺 Cuba',
'🇨🇾 Kıbrıs':'🇨🇾 Cyprus','🇪🇬 Mısır':'🇪🇬 Egypt','🇬🇧 Birleşik Krallık':'🇬🇧 United Kingdom',
'🇬🇪 Gürcistan':'🇬🇪 Georgia','🇮🇷 İran':'🇮🇷 Iran','🇮🇸 İzlanda':'🇮🇸 Iceland','🇯🇴 Ürdün':'🇯🇴 Jordan',
'🇰🇬 Kırgızistan':'🇰🇬 Kyrgyzstan','🇰🇭 Kamboçya':'🇰🇭 Cambodia','🇰🇷 Güney Kore':'🇰🇷 South Korea',
'🇱🇧 Lübnan':'🇱🇧 Lebanon','🇱🇮 Lihtenştayn':'🇱🇮 Liechtenstein','🇱🇺 Lüksemburg':'🇱🇺 Luxembourg',
'🇲🇪 Karadağ':'🇲🇪 Montenegro','🇲🇭 Marshall Adaları':'🇲🇭 Marshall Islands','🇲🇳 Moğolistan':'🇲🇳 Mongolia',
'🇸🇧 Solomon Adaları':'🇸🇧 Solomon Islands','🇸🇸 Güney Sudan':'🇸🇸 South Sudan','🇹🇩 Çad':'🇹🇩 Chad',
'🇹🇱 Doğu Timor':'🇹🇱 Timor-Leste','🇹🇲 Türkmenistan':'🇹🇲 Turkmenistan',
'🇺🇸 Amerika Birleşik Devletleri':'🇺🇸 United States','🇺🇿 Özbekistan':'🇺🇿 Uzbekistan','🇿🇦 Güney Afrika':'🇿🇦 South Africa',
'Amerika Birleşik Devletleri':'United States','Birleşik Krallık':'United Kingdom',

// ── Kısa parçalar ──
'değiştirebilir.':'can change.','düzenleyebilir.':'can edit.','güncellenir':'updated',
'vardır.':'exist.','kazanır.':'wins.','harcar. Enerjin yetmiyorsa antrenman yapamazsın.':'is spent. If you don\'t have enough energy you cannot train.',
'Bu sezon çıkan':'issued this season','Bu takıma':'to this team','Bu takımın':'this team\'s',
'olarak görüntülüyorsun.':'You are viewing as.','Sonraki değişim:':'Next change:',
'Diğer tüm kaptanlar':'All other captains','Sezonun sona ermesine 3 gün kaldı':'3 days until the season ends',
'Sezonun 40 günü boyunca neler yaşanacak':'What happens over the season\'s 40 days',
'Maliyet kasadan düşülür · her değişimde +100 artar':'Cost is deducted from the treasury · rises by +100 each change',
'Düşük puan: -%2 takım performansı · Yüksek puan: +%4':'Low score: -2% team performance · High score: +4%',
'sistem tarafından dinamik':'dynamically by the system','sistemce belirlenir, değiştirilemez':'set by the system, cannot be changed',

'. Bot oyuncularının maaşı yoktur.':'. Bot players receive no salary.',
'. Kaptanı bot olan takımlara katılma isteği gönderilemez.':'. You cannot send a join request to a team whose captain is a bot.',
'. Sayfayı normal kaydırabilirsin.':'. You can scroll the page normally.',
'✓ Diziliş ve taktik belirle':'✓ Set formation and tactics',
'✓ Adaylık başvurusu':'✓ Apply for candidacy',
'✓ Yardımcılık adaylığı':'✓ Vice-president candidacy','✓ 3 yardımcı atama yetkisi':'✓ Power to appoint 3 vice-presidents',
'✓ Federasyon yönetimini görüntüle':'✓ View federation management',
'✓ Milli takım kadrosunu seç':'✓ Select the national squad',
'✓ Milli takım kadrosuna oyuncu öner':'✓ Nominate players for the national squad',
'✓ Milli takım performansını izle':'✓ Track national team performance',
'✓ Sezon sonu başkan seçiminde 1 oy':'✓ 1 vote in the end-of-season presidential election',
'✗ Oy hakkı yok':'✗ No voting rights','✗ Doğrudan kadro müdahalesi yok':'✗ No direct squad control',
'✗ Diziliş ve taktik (sadece Başkan)':'✗ Formation and tactics (President only)',
'✗ Yardımcı atama (sadece Başkan)':'✗ Appointing vice-presidents (President only)',
'🔒 Diziliş ve stratejiyi sadece':'🔒 Formation and strategy can only be set by',
'⚡ Maç içinde formasyon değişikliği kalan dakikalara etki eder.':'⚡ Changing formation mid-match affects the remaining minutes.',
'⚠️ Aynı grupta alt mevki değişimi':'⚠️ Changing sub-position within the same group',
'↺ Otomatik Hesaba Döndür':'↺ Reset to Automatic','🏃 Hücum:':'🏃 Attack:',

'• Sonuç':'• Result',

'— her gün sıfırdan dolar, üst üste birikmez.':'— refills from zero each day, does not accumulate.'
});

/* ── 4. dalga ─────────────────────────────────────────── */
Object.assign(window.I18N.en, {
'Sonuçlar':'Results','Sonuç':'Result','Maç devam ediyor...':'Match in progress...',
'Maç, turnuva ve lig sıralama ödülleri':'Match, tournament and league ranking rewards',
'Maç, lig ve turnuva ödülleri otomatik olarak':'Match, league and tournament rewards are automatically',
'Bekleyen maç yok':'No pending matches','ödenir. Ödeme günleri: sezonun':'paid. Payment days: the season\'s',
'Antrenman, seçtiğin yeteneğe':'Training, for the attribute you choose,',
'kazandırır; yetenek seviyen yükseldikçe oyuncu gücün (OVR) artar.':
  'grants points; as your attribute level rises, your overall rating (OVR) increases.',
'. İstediğin gruptan çalışabilirsin.':'. You can train in any group you like.',
'. Farklı gruba (Kaleci / Defans / Orta Saha / Forvet) geçişte':
  '. When switching to a different group (Goalkeeper / Defence / Midfield / Forward)',
've o grubun yeni yetenekleri 10\'dan başlar.':'and that group\'s new attributes start at 10.',
'eşittir (Sv.1 → 1 eş zamanlı).':'is equal (Lv.1 → 1 concurrent).',
'ile başlarsın. Takım tesisin (Performans Merkezi) her seviye için':
  'you start with. Your team facility (Performance Centre) adds for each level',



'güncel sezon maaşı ÷ 4':'current season salary ÷ 4','ve talep ettiğin':'and the requested',
'(final galibi) ayrıca':'(the final winner) also','de buluşur. Final hariç tüm turlar çift maçlıdır.':
  'meet. Every round except the final is played over two legs.',
'. Lig sonunda hak kazanan takımlar turnuvalara katılır.':'. Teams that qualify at the end of the league enter the tournaments.',
'olarak katılacaksın. İstediğin zaman ayrılabilirsin.':'You will join as. You can leave at any time.',
'. Diğer üyeler oylarını veriyor.':'. Other members are casting their votes.',
'. Sonraki seçimde tekrar başvurabilirsin.':'. You can apply again in the next election.',
'Karşı takım kaptanı kabul ederse maç planlanır.':'The match is scheduled if the opposing captain accepts.',
'(Sahadan çıkarmak için diziliş ekranında yedeğe sürükleyin.)':
  '(To take a player off, drag them to the bench on the formation screen.)',
'. Tüm takımlar, oyuncular ve maçlar kurgusaldır.':'. All teams, players and matches are fictional.',


', oyuncunun yeteneklerinin ortalamasıdır ve':'is the average of the player\'s attributes and',
'\'ında biter':'ends on','\'da başlar,':'starts on,',
'1 kişi':'1 person','%100 hazır':'100% ready','+ Maç Kadrosu':'+ Matchday Squad',
'Sv. 12':'Lv. 12','Şu an':'Currently','Yarın ·':'Tomorrow ·',
'⚽ Maç tamamlandı · 90\'':'⚽ Match completed · 90\''
});


/* ── 5. dalga · statik ekran metinleri (paket 1) ─────────────────────
   Kaynak: auth-screen + 14 sayfa bloğunda çevrilmemiş kalan metinler.
   ATLANANLAR ve sebepleri:
     'Ahmet Yılmaz'  → örnek isim; oyunda aynı adlı bir oyuncu varsa
                       onun adı da çevrilirdi. Riskli, dokunulmadı.
     '🇹🇷 Türkçe ›'   → cftUpdateLangDisplay() zaten dinamik yazıyor.
   ─────────────────────────────────────────────────────────────────── */
Object.assign(window.I18N.en, {
  // ── giriş / ana sayfa ──
  'Bu sezon giren':'Signed this season',
  'Sezon başlamak üzere':'Season about to start',

  // ── oyuncu ──
  'Gücünüzü artırmak için ekipman kullanın. Maçlarda yetenek bonusu sağlayan itemleri mağazadan satın alıp slotlara kuşanın.':'Use equipment to boost your strength. Buy items that give skill bonuses in matches from the shop and equip them to your slots.',
  '🌍 Milli Takım Oyuncusu':'🌍 National Team Player',
  '📅 Bu Sezon':'📅 This Season',

  // ── takım ──
  '10., 20., 30. ve 40. günleri':'days 10, 20, 30 and 40',
  'Bir takıma katıl veya kendi takımını kur. Takımsız oyuncu olarak antrenman, lig ve turnuva izleme erişimin var.':'Join a team or found your own. As a free agent you still have access to training and to watching leagues and tournaments.',
  'Bu sezon: +0':'This season: +0',
  'Bu sezon: +0 €':'This season: +0 €',
  'Elmas':'Diamond',
  'Elmas ile Kaydet':'Save with Diamonds',
  'Evet, Hayır':'Yes, No',
  'Gün 1 / 40':'Day 1 / 40',
  'Kişisel cüzdanından kasaya euro veya elmas bağışla. Bağışlar geri alınamaz.':'Donate euros or diamonds from your personal wallet to the treasury. Donations cannot be reversed.',
  'Kupa Koleksiyonu':'Trophy Collection',
  'Seviye 1 → 2':'Level 1 → 2',
  'Sezon Geliri & Giderleri · Sezon':'Season Income & Expenses · Season',
  'Takımın felsefesini, hedeflerini ve değerlerini buraya yaz... (max 2000 karakter)':'Write your team’s philosophy, goals and values here... (max 2000 characters)',
  'Toplam Kupa ›':'Total Trophies ›',
  'belirlenir: oyuncunun güncel yetenek seviyesine göre hesaplanır, oyuncu geliştikçe maaşı artar. Her maaş gününde':'is set automatically: it is calculated from the player’s current skill level, so wages rise as the player improves. On each pay day',
  'değiştirebilir. Sen sadece görüntülüyorsun.':'can change it. You are only viewing.',
  'eklenir. Transferler ve oyuncu maaşları finanstan ödenir. Bağış yaparak finansa kişisel destek verebilirsin.':'is added. Transfers and player wages are paid from the finances. You can support the finances personally by donating.',
  '‹ Geri':'‹ Back',

  // ── antrenman ──
  'ANTRENMAN':'TRAINING',
  'Antrenman & Enerji':'Training & Energy',
  'Antrenman Merkezi seviyesine':'to the Training Centre level',
  'Antrenman süresi uzadıkça kazanım artar, ama daha çok enerji ve süre ister.':'Longer sessions give bigger gains, but cost more energy and time.',
  'Düzenli antrenman, takımdaki yerini ve transfer değerini yükseltmenin en hızlı yoludur.':'Regular training is the fastest way to raise your place in the squad and your transfer value.',
  'Enerji sunucu saatiyle (UTC 00:00) yenilenir. Bu, her ülkede aşağıdaki yerel saate denk gelir:':'Energy refills on server time (UTC 00:00). That corresponds to the following local time in each country:',
  'Her antrenman':'Every training session costs',
  'puan ve XP':'points and XP',

  // ── transfer ──
  'TRANSFER':'TRANSFERS',
  'Teklif sunabilmek için':'To make an offer,',
  '📋 Bonservis teklifini kendin girebilirsin. Satıcının belirlediği fiyatın':'📋 You can enter your own transfer fee. Of the price set by the seller,',

  '\'de sıfırlanır.':' reset.',
  
  
  
  '💎 Elmas':'💎 Diamond',

  // ── takvim ──
  'Gün 0 / 40':'Day 0 / 40',
  'Transfer/Ara':'Transfer/Break',
  '📅 Tümü':'📅 All',
  '🔄 Transfer':'🔄 Transfer',
  '🗓️ Sezon Takvimi':'🗓️ Season Calendar',

  // ── federasyon ──
  '+%3 hücum, +%3 savunma':'+3% attack, +3% defence',
  '3 kişi':'3 people',
  'Bu ülkede takım sahibi olan tüm kaptanlar otomatik olarak federasyon üyesidir. Sezon sonu seçimde her üyenin':'Every captain who owns a team in this country is automatically a federation member. In the end-of-season election each member has',
  'SEZON 1':'SEASON 1',
  'Sezon 1 görev süresi':'Season 1 term of office',
  'vardır. Her rolün milli takım üzerinde farklı yetkileri vardır.':'. Each role has different powers over the national team.',

  // ── görevler ──
  'ANTRENMAN YILDIZI':'TRAINING STAR',
  '🏆 Pro görevler oyunun en büyük zaferleri — şampiyonluklar ve milli takım. Tek seferlik, kalıcı.':'🏆 Pro missions are the game’s biggest achievements — titles and the national team. One-off and permanent.',

  // ── sonuçlar / medya ──
  'Veri yok':'No data',
  'Bu işlem geri alınamaz. Gönderi ve tüm beğeni bilgileri kalıcı olarak silinecek.':'This cannot be undone. The post and all of its likes will be permanently deleted.',

  // ── sıralamalar ──
  '🏆 Takım Puanı':'🏆 Team Points',
  '💶 Piyasa Değeri':'💶 Market Value',
  '📈 Seviye':'📈 Level',
  '🛡️ Takım Gücü':'🛡️ Team Strength',
  '🛡️ Takımlar':'🛡️ Teams',

  // ── mağaza ──
  '· Sonra:':'· After:',
  '🏟️ Satıştaki takımları gör ve satın al. Listings kullanıcı ve botların ilanlarından oluşur.':'🏟️ Browse and buy teams that are for sale. Listings come from both users and bots.',
  '🏟️ Takımlar':'🏟️ Teams',
  '💡 Diamond ile oyuncu transfer eder, tesis yükseltir, item ve takım satın alabilirsin. Büyük paketler kademeli bonus kazandırır.':'💡 Use diamonds to sign players, upgrade facilities and buy items or teams. Larger packs give progressively bigger bonuses.',

  // ── ayarlar ──
  '2 sezon':'2 seasons',
  'Aynısını tekrar yaz':'Type the same again',
  'Beceri puanı maç motoruna ±%5 etki eder. Uzmanlık alanı belirli istatistiklere bonus verir.':'Skill points affect the match engine by ±5%. A specialisation gives a bonus to certain stats.',
  'Bonservis ve maaş sistemce belirlenmiştir. Maaş sezonun 10., 20., 30. ve 40. günlerinde 4 taksit halinde takım kasasından oyuncu cüzdanına ödenir.':'The transfer fee and wage are set by the system. The wage is paid from the team treasury to the player’s wallet in 4 instalments, on days 10, 20, 30 and 40 of the season.',
  'Bu oyuncu zaten kadronda':'This player is already in your squad',
  'Daha Sonra':'Later',
  'Hesabın için yeni bir şifre yaz.':'Choose a new password for your account.',
  'Hesabını silmek kalıcıdır. Takımın, oyuncun, cüzdanın ve tüm ilerlemen geri alınamaz şekilde kaldırılır.':'Deleting your account is permanent. Your team, player, wallet and all progress are removed irreversibly.',
  'Opsiyonel. Onay verildiği an oyuncunun elmas cüzdanına aktarılır. Kasa elması (€ değil) kullanılır.':'Optional. Transferred to the player’s diamond wallet the moment it is approved. Treasury diamonds are used (not €).',
  'Oyuncu Transfer › Boştaki Oyuncular kısmına eklenecek. Yerine yeni bir oyuncu gelecek.':'The player will be added to Transfers › Free Agents. A new player will take their place.',
  'Oyuncu seviyesine göre hesaplandı (40 günlük antrenman maliyeti × 1,045).':'Calculated from the player’s level (40 days of training cost × 1.045).',
  'Oyuncunun mevcut piyasa değeri. Onay verildiği an satıcı kasasına aktarılır.':'The player’s current market value. Transferred to the seller’s treasury the moment it is approved.',
  'PUAN':'POINTS',
  'Serbest oyuncu · bonservis yok':'Free agent · no transfer fee',
  'Sürüm':'Version',
  'Turnuva Şampiyonları':'Tournament Champions',
  'Yeni Sezona Devam ▶':'Continue to New Season ▶',
  'Yeni Şifre':'New Password',
  'Yeni Şifre (tekrar)':'New Password (again)',
  'Yeni Şifre Belirle':'Set New Password',
  'seçebilirsin. Kaptan onaylarsa sözleşme imzalanır; maaş sezonun 10/20/30/40. günlerinde 4 taksit halinde ödenir.':'you can choose. If the captain approves, the contract is signed; the wage is paid in 4 instalments on days 10/20/30/40 of the season.',
  'İki ödeme tipi de talep edilebilir. En az birini 0\'dan büyük belirle.':'You may request both payment types. Set at least one above 0.',
  'İmza Parası 💎 — talep ettiğin elmas (kabul edilirse kasadan cüzdanına)':'Signing Fee 💎 — the diamonds you request (from the treasury to your wallet if accepted)',
  'Şifreyi Güncelle':'Update Password',
  'Şikayet, istek ve taleplerin admine iletilir. Genelde 24 saat içinde yanıtlanır.':'Your complaints, requests and suggestions go to the admin. Usually answered within 24 hours.',
  '🔒 Gizlilik Politikası':'🔒 Privacy Policy',
  '🗑️ Hesabımı Sil':'🗑️ Delete My Account'
});

/* ── 6. dalga · kısa etiketler, menü, buton, rozet ───────────────────
   Önceki taramam "Ligim, Turnuvam, Federasyon" gibi Türkçe karakter
   İÇERMEYEN metinleri kaçırmıştı — bu dalga onları kapsıyor.
   ATLANANLAR: kod parçaları (rgba(, px), team_name=eq. …), evrensel
   kısaltmalar (GK, DEF, OVR, XP, UTC+3), zaten İngilizce olanlar
   (City, Elite, Championship, Media, Tier …), 'Ahmet Yılmaz'.
   ─────────────────────────────────────────────────────────────────── */
Object.assign(window.I18N.en, {
  // ── ANA MENÜ / NAVİGASYON ──
  'Ana Sayfa':'Home',
  'Ligim':'My League',
  'Turnuvam':'My Tournament',
  'Turnuvalar':'Tournaments',
  'TURNUVALAR':'TOURNAMENTS',
  'Federasyon':'Federation',
  'Federasyon ·':'Federation ·',
  'Federasyonu':'Federation',
  'FEDERASYON':'FEDERATION',
  'Takvim':'Calendar',
  '📅 Takvim':'📅 Calendar',
  'Mağaza ·':'Shop ·',
  'Sohbet':'Chat',
  'Mesajlar':'Messages',
  'Mesaj':'Message',
  'Mesaj Gönder':'Send Message',
  'Bildirimler':'Notifications',
  'AYARLAR':'SETTINGS',
  'Profilim':'My Profile',
  'Profili Gör':'View Profile',
  'OYUNCUM':'MY PLAYER',
  'TAKIMIM':'MY TEAM',
  'Ligler':'Leagues',
  'SIRALAMA':'RANKING',
  'SIRALAMALAR':'RANKINGS',
  'SIRA':'RANK',
  'SEZON':'SEASON',
  'AVRUPA':'EUROPE',
  '🇪🇺 Avrupa':'🇪🇺 Europe',
  '🌍 Dünya':'🌍 World',
  'Ulusal':'National',
  'HIZLI':'QUICK',
  'Etkinlik':'Events',
  'Vitrin':'Showcase',
  '🏪 Pazar Yeri':'🏪 Marketplace',
  '🗄️ Dolap':'🗄️ Wardrobe',
  'Uygulama':'App',
  'Yasal':'Legal',
  'Destek':'Support',
  'Dil':'Language',
  'Hesap':'Account',
  'Oyun':'Game',
  'Ortam':'Environment',
  'Versiyon':'Version',
  'Para Birimi':'Currency',
  'Buton Sesi':'Button Sound',

  // ── MAÇ / CANLI ──
  'CANLI':'LIVE',
  '🔴 CANLI':'🔴 LIVE',
  'CANLI YAYIN':'LIVE BROADCAST',
  'DEVRE ARASI':'HALF TIME',
  'SONA ERDİ':'FULL TIME',
  'GOL!':'GOAL!',
  'Gol!':'Goal!',
  'Gol ·':'Goal ·',
  '⚽ gol':'⚽ goal',
  'OFSAYT!':'OFFSIDE!',
  'OFSAYT İPTALİ!':'OFFSIDE — DISALLOWED!',
  'PENALTI GOLÜ!':'PENALTY GOAL!',
  'Penaltı!':'Penalty!',
  'KIRMIZI KART!':'RED CARD!',
  'SAKATLIK!':'INJURY!',
  'KAÇTI!':'MISSED!',
  '🟥 kırmızı kart':'🟥 red card',
  'Kırmızı kart ·':'Red card ·',
  'Sarı kart ·':'Yellow card ·',
  'sarı kart':'yellow card',
  'Sakatlık ·':'Injury ·',
  '🚑 sakat':'🚑 injured',
  'sakatlandı':'was injured',
  'Faul:':'Fouls:',
  'faul yaptı':'committed a foul',
  'Taç —':'Throw-in —',
  'taç atışı ·':'throw-in ·',
  'köşe vuruşu ·':'corner kick ·',
  'korner kazandı':'won a corner',
  'Kale vuruşu —':'Goal kick —',
  'kurtardı':'saved it',
  
  'vurdu —':'shot —',
  'şutunu çevirdi':'turned the shot away',
  'şans yakaladı':'had a chance',
  'ofsayta düştü':'was caught offside',
  'oyuna girdi (':'came on (',
  '🔺 oyuna girdi':'🔺 came on',
  '🔻 çıktı':'🔻 went off',
  'oyun dışı':'off the pitch',
  'oyuncu sahada':'players on the pitch',
  'oyuncu yorgun':'player is tired',
  'cezası bitti':'suspension is over',
  'dakika ·':'minute ·',
  'dk sonra':'min later',
  'SEN':'YOU',
  'Bu Sensin':'This Is You',
  'EV':'HOME',
  'Ev sahibi':'Home team',
  '🔵 Ev Sahibi':'🔵 Home',
  '🔴 Deplasman':'🔴 Away',
  'Rakip':'Opponent',
  'Rakip Filtresi':'Opponent Filter',
  'Seçilen Rakip':'Selected Opponent',
  '⚔️ Sıradaki':'⚔️ Next',
  'İlk Maç':'First Match',
  '1. maç':'1st match',
  'Bugün Maç Yok':'No Match Today',
  
  'maç oynanıyor':'match in progress',
  'maç sonuçları':'match results',
  'maçı var':'has a match',
  'maçı yok':'has no match',
  'ile maç var!':'you have a match!',
  '— maçı izliyor':'— watching the match',
  'İZLEYİCİ MODU':'SPECTATOR MODE',
  'İzleyiciler':'Spectators',
  'Beklenen Hava:':'Expected Weather:',
  '📍 Stadyum':'📍 Stadium',
  'Stadyum':'Stadium',
  'Stadyumu':'Stadium',
  'seyirci · €':'spectators · €',
  
  'Bilet':'Ticket',
  'Bilet Geliri (':'Ticket Income (',
  'bilet geliri':'ticket income',
  'kapasite)':'capacity)'
});

/* ── 6. dalga · takım, kadro, taktik, oyuncu gelişimi ── */
Object.assign(window.I18N.en, {
  'TAKIM OVR':'TEAM OVR',
  'Takım:':'Team:',
  'Takım Gücü:':'Team Strength:',
  'Takım Puanı:':'Team Points:',
  'Takımını Gör':'View Team',
  'Takımdan Kov':'Remove From Team',
  'Oyuncuyu Kov':'Release Player',
  'TAKIM ARIYORUM':'LOOKING FOR A TEAM',
  'Takım Arıyorum':'Looking For A Team',
  'Kadro Durumu':'Squad Status',
  'Kadroda':'In Squad',
  'Kadrolar':'Squads',
  'Kadron':'Your Squad',
  'Zaten Kadronda':'Already In Your Squad',
  'Bu oyuncu':'This player',
  '+ Kadroya Al':'+ Add To Squad',
  '🤝 Takıma Al':'🤝 Sign Player',
  '🪑 Yedekler':'🪑 Substitutes',
  'Yedekler:':'Substitutes:',
  'Yedek doluluk:':'Bench filled:',
  'Boşta':'Free',
  'Mevki':'Position',
  'Mevcut mevkin:':'Your current position:',
  'Pozisyon:':'Position:',
  '✅ Mevki':'✅ Position',
  '✅ Alt mevki':'✅ Secondary position',
  'Orta Alan':'Midfield',
  'Orta S.':'Mid',
  'Formasyon':'Formation',
  'Formasyonu':'Formation',
  '📋 Formasyon':'📋 Formation',
  '📋 Formasyon:':'📋 Formation:',
  'Taktik':'Tactics',
  '⚙️ Strateji':'⚙️ Strategy',
  'Oyun Stili':'Playing Style',
  '🎯 Oyun Stili':'🎯 Playing Style',
  '🎯 Stil:':'🎯 Style:',
  'Dengeli':'Balanced',
  'Defansif Blok':'Defensive Block',
  'derin blok':'deep block',
  'agresif hat':'aggressive line',
  'Normal Hat':'Normal Line',
  'Uzun Top':'Long Ball',
  'Uzun Toplar':'Long Balls',
  'Gegen-pres':'Gegen-press',
  'hücum':'attack',
  '🛡️ Defans:':'🛡️ Defence:',
  '⚡ Tempo:':'⚡ Tempo:',
  'Forma':'Kit',
  'Forma A':'Kit A',
  'Forma B':'Kit B',
  '→ forma #':'→ kit #',
  'Önce Slot':'Slot First',
  'Ekipman':'Equipment',
  'Item Sat':'Sell Item',
  'Maks. 10 item':'Max. 10 items',
  'Bu item için':'For this item',

  'Yetenek':'Skill',
  'Yetenek:':'Skill:',
  'Yetenekler':'Skills',
  'Yetenek Puanı':'Skill Points',
  '⚡ Yetenek':'⚡ Skill',
  '· Min Yetenek':'· Min Skill',
  'Seviye:':'Level:',
  'Seviye Atladın':'Level Up',
  '· Seviye':'· Level',
  'Oyuncu Sv.':'Player Lv.',
  '→ Sv.':'→ Lv.',
  '· Sv.':'· Lv.',
  'Tecrübe (XP)':'Experience (XP)',
  'XP kazanarak':'by earning XP',
  'OVR ve gelişim':'OVR and progress',
  '🏗️ Gelişim':'🏗️ Progress',
  'Oyuncu Analizi':'Player Analysis',
  'Analiz':'Analysis',
  'Analiz Listesi':'Analysis List',
  '⭐ Reyting':'⭐ Rating',
  ', Reyting':', Rating',
  '⭐ En güçlü:':'⭐ Strongest:',
  'Antr. Merkezi':'Training Centre',
  'Antrenman:':'Training:',
  'Tesis:':'Facility:',
  'Tesisler ›':'Facilities ›',
  '· Tesisleri':'· Facilities',
  'GELİŞTİR':'UPGRADE',
  'Yükselme:':'Promotion:',
  'iyileşme':'recovery',
  'bonus enerji!':'bonus energy!',
  'enerji.':'energy.',
  '450 enerji':'450 energy',
  'Kalan':'Remaining',
  'Kalan Gün':'Days Left',
  'gün kaldı':'days left',
  'gün sonra':'days later',
  'sa sonra':'h later',
  'sn sonra':'s later',
  'saniye sonra':'seconds later',
  '5 saniyede':'in 5 seconds',
  '3 dk':'3 min',
  '6 dk':'6 min',
  '9 dk':'9 min',
  '1 saat':'1 hour',
  '5 gün':'5 days',
  '/7 gün':'/7 days',
  'Günde':'Per day',
  'günlük)':'daily)',
  'Haftalık':'Weekly',
  'Hafta boyunca':'Throughout the week',
  'Her':'Every',
  'yıl':'year',
  'arası':'between',
  'Boş gün':'Free day'
});

/* ── 6. dalga · transfer, finans, sözleşme, federasyon ── */
Object.assign(window.I18N.en, {
  'Bonservis':'Transfer Fee',
  'Bonservis:':'Transfer Fee:',
  'Bonservis (€)':'Transfer Fee (€)',
  'bonservis ·':'transfer fee ·',
  '• Bonservis:':'• Transfer fee:',
  'Bedelsiz':'Free',
  'Ara Transfer':'Mid-Season Transfer',
  'Transferleri':'Transfers',
  'Teklif Sun':'Make Offer',
  '💬 Teklif Sun':'💬 Make Offer',
  'Teklif Yapan':'Bidder',
  '📨 Teklifler':'📨 Offers',
  '📨 Gelen Teklif':'📨 Incoming Offer',
  '📨 Teklif —':'📨 Offer —',
  'Resmi Teklif —':'Official Offer —',
  'Piyasa':'Market',
  'Piyasa Değeri:':'Market Value:',
  'Piyasa Değerin':'Your Market Value',
  'Minimum fiyat':'Minimum price',
  'Minimum fiyat:':'Minimum price:',
  'Satıcı Takım':'Selling Team',
  '· Satıcı:':'· Seller:',
  'Satışta:':'For sale:',
  'oyuncu satışta':'players for sale',
  'satışa çıktı:':'listed for sale:',
  'zaten satışta.':'is already listed.',
  'satın alındı (':'purchased (',
  'satılmaz':'not for sale',
  'PAZAR BOŞ':'MARKET EMPTY',
  '💰 Pazar Açık':'💰 Market Open',
  'Stok Tükendi':'Out Of Stock',
  '+ Sat':'+ Sell',
  'Listele ✓':'List ✓',
  'Listede ara...':'Search the list...',
  'Ara...':'Search...',
  'Bul':'Find',
  'Hepsi':'All',
  'Tümü (':'All (',
  'Sadece':'Only',
  'Yalnızca':'Only',
  'Yalnızca sen:':'Only you:',
  'Herkese açık:':'Public:',
  'Gizli:':'Hidden:',
  'Gizlilik:':'Privacy:',
  'Erişim:':'Access:',
  'Silme:':'Deletion:',

  'Sözleşme':'Contract',
  'Sözleşmen':'Your Contract',
  '⚠️ Sözleşmen':'⚠️ Your contract',
  'ile sözleşmen':'your contract with',
  'Kontrat:':'Contract:',
  'Kontrat Bitişi':'Contract Expiry',
  'Maaş':'Wage',
  'Haftalık Maaş':'Weekly Wage',
  'Sezon maaşı:':'Season wage:',
  ': maaşın':': your wage',
  '↳ Her taksit:':'↳ Each instalment:',
  'Tam Taksit':'Full Instalment',
  'İlk Ödeme':'First Payment',
  'İmza Elması:':'Signing Diamonds:',
  'İmza Talebi 💎':'Signing Request 💎',
  '• İmza Parası:':'• Signing fee:',
  '· İmza:':'· Signing:',
  'imza talebi':'signing request',
  'Finans':'Finances',
  'finansa (€)':'to finances (€)',
  'Kasada':'In treasury',
  'kasasına':'to the treasury of',
  'kasasına)':'to their treasury)',
  '💎 kasadan)':'💎 from treasury)',
  '💎, kasada:':'💎, in treasury:',
  'Bakiyen:':'Your balance:',
  'Toplam Gelir':'Total Income',
  'Toplam Gelir:':'Total Income:',
  'Toplam Gider':'Total Expenses',
  'Toplam Gider:':'Total Expenses:',
  'Toplam:':'Total:',
  '(Toplam':'(Total',
  '· Toplam':'· Total',
  'Topla':'Collect',
  'Tutar gir...':'Enter amount...',
  'Ücret':'Fee',
  '💰 Euro':'💰 Euro',
  'ELMAS':'DIAMONDS',
  '💎 Elmas Al':'💎 Buy Diamonds',
  '💎 daha gerek':'💎 more needed',
  '💎 eksik':'💎 short',
  '💎 ile Aç':'💎 Unlock With',
  '💎 var.':'💎 available.',
  '💎 · Mevcut:':'💎 · Current:',
  '€ · Mevcut:':'€ · Current:',
  'Mevcut:':'Current:',
  
  '€, gereken':'€, required',
  '· Gereken:':'· Required:',
  
  'iade edildi.':'was refunded.',
  'Yeni değer:':'New value:',
  'Eski:':'Old:',

  'Aday Ol':'Run For Office',
  'aday ol':'run for office',
  'Adaylık:':'Candidacy:',
  '✗ Aday olamaz':'✗ Cannot run',
  'Oylama Aktif':'Voting Open',
  'Oylama:':'Voting:',
  'Oylar:':'Votes:',
  'Toplam oy:':'Total votes:',
  '• Aldığın oy:':'• Votes received:',
  '⚠️ Verilen oy':'⚠️ A cast vote',
  '1 oyu':'1 vote',
  'Her üyenin':'Every member',
  'Mevcut Üye':'Current Member',
  'üye değilsin':'you are not a member',
  'artık üye.':'is now a member.',
  'Yeni başkan:':'New president:',
  'Yeni kaptan':'New captain',
  '· Kaptan:':'· Captain:',
  'Yetkiler':'Permissions',
  'Yetkiyi Al':'Revoke Permission',
  '⛔ Yetkiyi Al':'⛔ Revoke Permission',
  '✓ Yetkili':'✓ Authorised',
  'Kademe':'Tier',
  'Başlatan:':'Started by:',
  'Yazan:':'Written by:',
  'Kimden:':'From:',
  'Kime':'To',
  'Kime:':'To:',
  'Soru':'Question',
  'Havuz':'Pool',
  
});

Object.assign(window.I18N.en, {
  'Grup':'Group',
  'Grup aşaması:':'Group stage:',
  '📊 Gruplar':'📊 Groups',
  '🏅 Eleme':'🏅 Knockout',
  'Son 16 ·':'Round of 16 ·',
  'Son 16:':'Round of 16:',
  'Son 4:':'Semi-finals:',
  'Çeyrek Final ·':'Quarter-final ·',
  'Yarı Final ·':'Semi-final ·',
  'TUR ATLAYAN':'ADVANCING',
  'İlk 2 geçer':'Top 2 advance',
  'İlk 2:':'Top 2:',
  'İlk 4 takım':'Top 4 teams',
  'İlk':'First',
  'Küme düşme:':'Relegation:',
  'Kura çekimi':'The draw',
  'otomatik kura':'automatic draw',
  'ŞAMPİYONU!':'CHAMPION!',
  'Şampiyon:':'Champion:',
  'şampiyonu':'champion',
  'KUPALAR':'TROPHIES',
  'Kupalar':'Trophies',
  'Henüz Kupa Yok':'No Trophies Yet',
  'Ödüller':'Rewards',
  'Görev ödülü:':'Mission reward:',
  '✅ Ödül alındı:':'✅ Reward claimed:',
  'CHM Doğrudan':'CHM Direct',
  'CON Doğrudan':'CON Direct',
  'ELI Doğrudan':'ELI Direct',
  'Elite Ligi ·':'Elite League ·',
  'Konferans Ligi':'Conference League',
  '🥇 Diğer':'🥇 Other',
  'Ülke Puanı':'Country Coefficient',
  '· 4 Ülke':'· 4 Countries',
  'nüfus':'population',
  'şehir ·':'city ·',
  'uyruklu ·':'nationality ·',
  '· yabancı':'· foreign',
  'kulüp':'club',
  'kulübüne':'to the club of',
  'takım ·':'team ·',
  'lig ·':'league ·',
  'Lig Verisi Yok':'No League Data',

  
  
  
  
  
  
  
  
  
  
  
  'KURALLAR':'RULES',
  'Kurallar':'Rules',
  
  
  'doğru':'correct',
  '🏆 ÖDÜLÜ AL ·':'🏆 CLAIM REWARD ·',
  '🏆 ÖDÜLÜ AL:':'🏆 CLAIM REWARD:',
  'ÖDÜLÜ AL ·':'CLAIM REWARD ·',
  
  'kazananı':'winner of',
  'kazandı':'won',
  
  'kazanıldı':'won',
  'Kazanma':'Winning',
  'Seri:':'Streak:',
  'Hediyen Hazır':'Your Gift Is Ready',
  'hediyesi:':'gift:',
  '⏳ HAZIR':'⏳ READY',

  'Gol kralı:':'Top scorer:',
  '⚽ Gol Krallığı':'⚽ Top Scorers',
  'Asist kralı:':'Top assists:',
  'Asist:':'Assists:',
  '🎯 Asist':'🎯 Assists',
  '↳ Asist:':'↳ Assist:',
  'asist +':'assist +',
  'gol +':'goal +',
  'gol kaydı':'scored',
  'Toplam gol:':'Total goals:',
  'G/Maç':'G/Match',
  '/maç':'/match',
  '/sezon':'/season',
  'maç · ortalama':'matches · average',
  'ortalaması':'average',
  'min. 2 maç':'min. 2 matches',
  'Son 5':'Last 5',
  'son 5 sezonun':'of the last 5 seasons',
  'Top 50 içinde':'In the Top 50',
  'En iyi':'Best',
  'En az':'At least',
  'en az':'at least',
  'En fazla':'At most',
  'yarışını':'race',
  'topladığı':'collected',
  'toplamıdır.':'is the total.',
  'puan alır.':'gets points.',
  'puan ·':'points ·',
  'PUAN':'POINTS',
  '· galibiyet':'· win',
  '· beraberlik':'· draw',
  '· mağlubiyet':'· defeat',
  '· uzatma)':'· extra time)',
  '· tek maç':'· single match',
  'tek maç ·':'single match ·',
  '· Eş Zamanlı:':'· Simultaneous:',
  'Eş zamanlı':'Simultaneous',
  'eş zamanlı':'simultaneous',
  'Eşitlik:':'Tie-break:',
  'oynandı':'played',
  'Oyundaki':'In game',
  '⚽ Oyuncular':'⚽ Players',
  'Sıra,':'Rank,',
  '─ değişim yok':'─ no change',

  'Gönderi':'Post',
  'Takip':'Follow',
  'Takip Ediyorum':'Following',
  'Takipçi':'Follower',
  'TAKİPÇİLERİM ·':'MY FOLLOWERS ·',
  'Davet':'Invite',
  'Davet Gönder':'Send Invite',
  'Selam!':'Hi!',
  'Bu sezon':'This season',
  'Bu sezon: +':'This season: +'
});

/* ── 6. dalga · onay, durum, ülkeler, ek parçaları ── */
Object.assign(window.I18N.en, {
  'Onay':'Approval',
  'Onayla':'Confirm',
  '✓ Onayla':'✓ Confirm',
  'Onay Ver':'Approve',
  'Onaylarsan':'If you approve',
  'Kabul Et ✓':'Accept ✓',
  'Reddet':'Decline',
  'Reddederse':'If they decline',
  'Emin misin?':'Are you sure?',
  'Emin misiniz?':'Are you sure?',
  'olsun mu?':'shall we?',
  'Atla':'Skip',
  'Çekil':'Withdraw',
  'Çalış':'Train',
  'Temizle':'Clear',
  'Tamam ✓':'OK ✓',
  '✓ Güncelle':'✓ Update',
  '✓ Kaydedildi ·':'✓ Saved ·',
  '✓ Sahipsin':'✓ Owned',
  'Harika! ✓':'Great! ✓',
  'Tebrikler!':'Congratulations!',
  '🎉 Tebrikler!':'🎉 Congratulations!',
  'Tebrikler,':'Congratulations,',
  'Maalesef':'Unfortunately',
  'Oldun!':'You are now!',
  'Aktif':'Active',
  '(Aktif)':'(Active)',
  'Bitiş':'End',
  'Bitiş:':'End:',
  'Yeni Bitiş':'New End',
  'Başlıyor':'Starting',
  'Sonu':'End',
  'Sonuç:':'Result:',
  'Sonuçlandı —':'Finalised —',
  'Bilgi':'Info',
  'Hedef':'Target',
  
  
  'Hak:':'Right:',
  'Tarih':'Date',
  '🔒 Kapalı':'🔒 Closed',
  '🔒 Kilitli':'🔒 Locked',
  '🔒 Bu takıma':'🔒 To this team',
  '(Gerekçe:':'(Reason:',
  'Düzeltme:':'Correction:',
  '📊 Genel':'📊 Overview',
  '📊 Senin oyun:':'📊 Your vote:',
  '📋 Katılım Türü':'📋 Entry Type',
  '⏸️ Lig Tatili':'⏸️ League Break',
  'Sezon Arası':'Off-season',
  'Sezon Gün':'Season Day',
  'Sezon Günü':'Season Day',
  'Sezona':'to the season',
  'Sezonun':'of the season',
  'sezon kaldı':'seasons left',
  'Sezon Sonu (':'End of Season (',
  'Sonu (Gün 40)':'End (Day 40)',
  '🎫 Sezon':'🎫 Season',
  '🔄 Skor her':'🔄 The score every',
  'Giriş serin':'Your login streak',
  'E-posta':'E-mail',
  'Aç?':'Open?',
  'açma':'opening',
  'artar.':'increases.',
  'belirlenir.':'is determined.',
  'olmalı.':'is required.',
  'boşluk olmalı.':'a space is required.',
  'değiştirilemez':'cannot be changed',
  'iptal edilemez':'cannot be cancelled',
  'çekilebilirsin':'you may withdraw',
  'çekilemezsin':'you cannot withdraw',
  'önemli.':'matters.',
  'kaldı.':'left.',
  'yok.':'none.',
  'için':'for',
  'yaz:':'write:',
  'çıktı)':'left)',
  'çıktı,':'left,',
  'mevcut)':'available)',
  'gösterilir':'is shown',
  'iyi oynamak':'playing well',
  'sol taraf':'left side',
  '⚠️ Bu numara':'⚠️ This number',
  '• Sistem':'• System',
  'Verilerin':'Your data',
  'Oyun verileri:':'Game data:',
  '← Geri Dön':'← Go Back',
  'Bronz':'Bronze',
  'Sınırını Geçti':'Limit Exceeded',

  'Arnavutluk':'Albania',
  'Azerbaycan':'Azerbaijan',
  'Finlandiya':'Finland',
  'Kazakistan':'Kazakhstan',
  'Slovakya':'Slovakia',
  '🌍 Ülke seç…':'🌍 Choose a country…',

  '\'a Yükseldin!':' — Promoted!',
  '\'a transfer':' transfer',
  '\'da biter':' ends',
  '\'de başlayacak':' will begin',
  '\'den başlıyor':' starts from',
  '\'e yükseldi':' rose to',
  '\'i açmalısın!':' must be unlocked!',
  'e yükselir.':' rises.',
  'başlayacak':'will begin',
  'başlayacak.':'will begin.'
});

/* ── DESEN KURALLARI · sayı/ad taşıyan dinamik metinler ──────────────
   Sözlük birebir eşleşme yapar; içinde değişken olan metinler ("Sezon 3
   · Gün 23") asla birebir tutmaz. Bunlar için regex gerekiyor.
   $1,$2… yakalanan grupları taşır.
   ─────────────────────────────────────────────────────────────────── */
window.I18N_PATTERNS.en.push(
  // ── sezon / gün / hafta birleşik biçimler ──
  [/^Sezon (\d+) · Gün (\d+)$/,                    'Season $1 · Day $2'],
  [/^Sezon (\d+) · Gün (\d+) \/ (\d+)$/,           'Season $1 · Day $2 / $3'],
  [/^Sezon (\d+) · Gün (\d+)\/(\d+)$/,             'Season $1 · Day $2/$3'],
  [/^(.+?) · Sezon (\d+) · Gün (\d+) \/ (\d+)$/,
    m => (window.I18N.en[m[1]] || m[1]) + ' · Season ' + m[2] + ' · Day ' + m[3] + ' / ' + m[4]],
  [/^(.+?) · Sezon (\d+) · Gün (\d+)$/,
    m => (window.I18N.en[m[1]] || m[1]) + ' · Season ' + m[2] + ' · Day ' + m[3]],
  [/^Sezon (\d+) · Gün (\d+) — fikstürünü kontrol et$/,
    'Season $1 · Day $2 — check your fixtures'],
  [/^Gün (\d+)\/(\d+)$/,                           'Day $1/$2'],
  [/^Sezon Günü (\d+)$/,                           'Season Day $1'],
  [/^Sezon (\d+) Sonu \(Gün (\d+)\)$/,             'End of Season $1 (Day $2)'],
  [/^Sezon (\d+) Sonu$/,                           'End of Season $1'],
  [/^Sezon (\d+) sonu$/,                           'end of Season $1'],
  [/^Sezon (\d+)'de$/,                             'in Season $1'],
  [/^(\d+)\. sezon sonu$/,                         'end of season $1'],
  [/^Bitiş (\d+)\. sezon sonu$/,                   'Ends at the end of season $1'],
  [/^Yeni Bitiş (\d+)\. sezon sonu$/,              'New End: end of season $1'],
  [/^kalan: (\d+) sezon$/,                         '$1 seasons left'],

  // ── fikstür / maç günü ──
  [/^(\d+)\. eşleşme$/,                            'Fixture $1'],
  [/^(\d+)\. Maç Günü$/,                           'Matchday $1'],
  [/^(\d+) Maç$/,                                  '$1 Matches'],
  [/^(\d+)\.Lig$/,       m => ['','','2nd','3rd','4th','5th','6th','7th','8th'][Number(m[1])] + ' Division'],
  [/^(\d+)\.Lig → (\d+)\.Lig$/,
    m => (['','','2nd','3rd','4th','5th','6th','7th','8th'][Number(m[1])] || m[1]) + ' Division → '
       + (['','','2nd','3rd','4th','5th','6th','7th','8th'][Number(m[2])] || m[2]) + ' Division'],
  [/^\+(\d+) maç daha$/,                           '+$1 more matches'],
  [/^(\d+) maç daha$/,                             '$1 more matches'],
  
  
  [/^(\d+) oyuncu$/,                               '$1 players'],
  [/^(\d+)\. Sıra$/,                               'Rank $1'],
  [/^(\d+) korner kazandı$/,                       '$1 won a corner'],
  [/^(\d+) İsabet$/,                               '$1 On Target'],
  [/^🌐 Tüm Ligler \((\d+)\)$/,                    '🌐 All Leagues ($1)'],
  [/^(\d+) takım · ★(.+)$/,                        '$1 teams · ★$2'],

  // ── kadro / transfer uyarıları ──
  [/^⚠️ Kadroda en az (\d+) oyuncu olmalı\.$/,     '⚠️ You need at least $1 players in the squad.'],
  [/^⚠️ Kadroda en az (\d+) oyuncu olmalı\. Önce yeni oyuncu transfer et\.$/,
    '⚠️ You need at least $1 players in the squad. Sign a new player first.'],
  [/^Bu takımda yabancı oyuncu kontenjanı dolu \((\d+)\/(\d+)\)\.$/,
    'This team’s foreign player quota is full ($1/$2).'],
  [/^Sadece (\d+) yabancı slotu kaldı$/,           'Only $1 foreign slot(s) left'],
  [/^(\d+) yabancı slotu boş$/,                    '$1 foreign slot(s) free'],
  [/^Katılma İsteği — (.+)$/,                      'Join Request — $1'],
  [/^(.+) zaten satışta\.$/,                       '$1 is already listed.'],

  // ── sözleşme / maaş ──
  [/^Sezon Maaşı (.+)$/,                           'Season Wage $1'],
  [/^Mevcut Maaş (.+)$/,                           'Current Wage $1'],
  [/^İlk İmza Maaşı (.+)$/,                        'First Signing Wage $1'],
  [/^İlk Maaş \(sözleşme imzasında\) (.+)$/,       'First Wage (on signing) $1'],
  [/^İmza Elması: (\d+)\/(\d+)$/,                  'Signing Diamonds: $1/$2'],
  [/^Sözleşme Yenileme Teklifi — (.+)$/,           'Contract Renewal Offer — $1'],
  [/^Sözleşme Yenileme Talebi — (.+)$/,            'Contract Renewal Request — $1'],
  [/^Yenileme Talebi Gönderildi — (.+)$/,          'Renewal Request Sent — $1'],
  [/^⚠️ Sözleşmen (\d+) gün içinde bitiyor — Tıkla, yenile$/,
    '⚠️ Your contract expires in $1 days — tap to renew'],
  [/^⚠️ Sözleşmen (\d+) gün içinde sona eriyor$/,  '⚠️ Your contract expires in $1 days'],
  [/^Taksit \(4× gün 10\/20\/30\/40\) (.+)$/,      'Instalment (4× days 10/20/30/40) $1'],
  [/^✅ Talep gönderildi: (.+)$/,                   '✅ Request sent: $1'],

  // ── cüzdan / süre ──
  [/^Cüzdan (.+) €$/,                              'Wallet $1 €'],
  
  [/^👑 (.+) artık kaptan\. Sen üye oldun\.$/,      '👑 $1 is now the captain. You are a member.'],
  [/^⚠️ Bu numara (.+) oyuncusunda zaten kullanılıyor\.$/,
    '⚠️ That number is already used by $1.'],
  [/^📩 (.+) takımına zaten istek gönderdin \(beklemede\)\.$/,
    '📩 You have already sent a request to $1 (pending).'],
  [/^(\d+) kazandı$/,                              '$1 won'],
  [/^(\d+) gol$/,                                  '$1 goals']
);

/* ── 7. dalga · kalan ekran metinleri (1/4) · maç, kadro, antrenman ── */
Object.assign(window.I18N.en, {
  'Antrenman Merkezi Sv.':'Training Centre Lv.',
  'Antrenman Tamam!':'Training Complete!',
  '⚡ Antrenmana Git':'⚡ Go To Training',
  '⏱ Aktif Antrenmanlar':'⏱ Active Sessions',
  'antrenman. Tesisi yükselt!':'training. Upgrade the facility!',
  'bonus enerji takıma eklendi!':'bonus energy added to the team!',
  'bonus enerji/gün':'bonus energy/day',
  'toplam harcanan enerji':'total energy spent',
  'en çok antrenman enerjisi harcayan':'who spent the most training energy',
  'Enerjin tamamen doldu (':'Your energy is full (',
  'yalnızca antrenmanla':'only through training',
  'gün — şimdi antrenmanla seviyeni yükselt':'days — now raise your level by training',
  '⚡ Aktif Slotlar':'⚡ Active Slots',
  'Sv.1 · 0/1 Aktif':'Lv.1 · 0/1 Active',
  'Bu slotu açmak için':'To unlock this slot',
  'Kapasite: 5.000 → 10.000':'Capacity: 5,000 → 10,000',
  'oyuncu kapasitesi':'player capacity',
  '⏳ Tesisler yükleniyor...':'⏳ Loading facilities...',
  'Finans Merkezi Bonus (+%':'Finance Centre Bonus (+',
  'Sakatlık süresi −%':'Injury duration −',

  'KENDİ KALESİNE!':'OWN GOAL!',
  'Gol VAR ile geri alındı':'Goal disallowed by VAR',
  'sarı kart gördü':'was booked',
  'serbest vuruş ·':'free kick ·',
  'vurdu, top auta gitti':'shot, the ball went wide',
  '\'in şutu direkten döndü!':'\'s shot came back off the post!',
  'yerde kaldı — oyun durdu':'is down — play has stopped',
  'Oyuncu Bitkin — Rotasyon Öner':'Player Exhausted — Suggest Rotation',
  'bitkin (stamina &lt; 30)':'exhausted (stamina < 30)',
  'bitkin (stamina < 30)':'exhausted (stamina < 30)',
  'Tekrar 11\'de yer alabilir.':'Can return to the starting XI.',
  '2 × 15 dakika oynanacak':'2 × 15 minutes will be played',
  'Tek maç eleme. Berabere kalırsa penaltı.':'Single-leg knockout. Penalties if drawn.',
  'kişi maçı izliyor':'people watching the match',
  'HENÜZ KİMSE İZLEMİYOR':'NOBODY IS WATCHING YET',
  'Bu gün maç yok.':'No match today.',
  
  
  
  '⚽ Maç tamamlandı ·':'⚽ Match completed ·',
  
  'Senin maçınla çakışıyor:':'Clashes with your match:',
  'Rakip takımın maçıyla çakışıyor:':'Clashes with the opponent’s match:',
  'Rakip seç · tarih ve saat belirle':'Choose an opponent · set date and time',
  'bilet geliri olmaz':'there is no ticket income',
  'Türkiye Süper Ligi · Hafta 34':'Turkish Super League · Week 34',
  '/maç (Süper Lig)':'/match (Super League)',
  'Süper Lig · Sezon':'Super League · Season',

  '🎽 Maç Kadrosuna Al':'🎽 Add To Matchday Squad',
  '🪑 Maç Kadrosundan Çıkart':'🪑 Remove From Matchday Squad',
  'maç kadrosuna alındı':'added to the matchday squad',
  'maç kadrosundan çıkarıldı':'removed from the matchday squad',
  'yedek kadroya alındı':'moved to the bench',
  'kadrodan çıkarıldı':'removed from the squad',
  'oyuncusunu maç kadrosundan çıkarıp':'out of the matchday squad and',
  'oyuncusunu yedek kadrodan çıkarıp':'off the bench and',
  '⚠️ Kadro dolu (':'⚠️ Squad is full (',
  '⚠️ Kadroda en az':'⚠️ At least',
  '⚠️ Mevcut takımın (':'⚠️ Your current team (',
  'oyuncu — önce kadroda yer aç':'players — make room in the squad first',
  'kişisi takımdan çıkartıldı (kadro:':'players removed from the team (squad:',
  'kişisini kovacaksınız.':'players will be released.',
  'Takımda başka gerçek oyuncu yok.':'There is no other real player in the team.',
  'BU GRUPTA OYUNCU YOK':'NO PLAYERS IN THIS GROUP',
  'Bu uyruktan oyuncu bulunamadı.':'No player found with this nationality.',
  'Henüz oyuncu verisi yok':'No player data yet',
  'oyuncunun OVR\'sine göre.':'based on the player’s OVR.',
  'oyuncunun level\'ine göre.':'based on the player’s level.',
  'kadronun OVR ortalaması.':'is the squad’s average OVR.',
  'kadronun toplam değeri.':'is the squad’s total value.',
  'seçildi → yedeklerden seç veya sürükle.':'selected → pick from the bench or drag.',
  'Kaleci · Defans · Orta Saha · Forvet':'Goalkeeper · Defence · Midfield · Forward',
  'Formasyon değişti:':'Formation changed:',
  '⚙️ Aktif Strateji':'⚙️ Active Strategy',
  '⚙️ Oyun Stratejisi':'⚙️ Game Strategy',
  '🎯 Aktif Strateji':'🎯 Active Strategy',
  '✅ Stratejiyi Uygula':'✅ Apply Strategy',
  '⚡ Minimum Yetenek':'⚡ Minimum Skill',
  '📈 Minimum Seviye':'📈 Minimum Level',
  ', Min Seviye':', Min Level',
  
  '✅ Forma renkleri güncellendi (-':'✅ Kit colours updated (-',
  '🔒 Forma renklerini sadece':'🔒 Kit colours can only be changed by',
  'Avatar Değişimi':'Avatar Change',
  'Avatar değişimi için':'For an avatar change'
});

/* ── 7. dalga (2/4) · transfer, sözleşme, cüzdan, pazar ── */
Object.assign(window.I18N.en, {
  'Bonservis (Diamond)':'Transfer Fee (Diamonds)',
  'Bonservis (EUR)':'Transfer Fee (EUR)',
  'Bonservis Teklifin (€)':'Your Fee Offer (€)',
  'Bonservis — takım kasasına':'Transfer fee — to the team treasury',
  'Boşta · Bonservis yok':'Free · no transfer fee',
  '— bonservis yok.':'— no transfer fee.',
  'sözleşmesiz oyuncu':'player without a contract',
  'Kontratlı oyuncu. Bonservis kasandan':'Player under contract. The fee comes from your treasury',
  'Fiyat (Diamond)':'Price (Diamonds)',
  'Pazar Yeri Transferi:':'Marketplace Transfer:',
  'Takım Satın Alma:':'Team Purchase:',
  'pazar yerinden geri alınacak.':'will be withdrawn from the marketplace.',
  'satıştan geri alındı.':'was withdrawn from sale.',
  'piyasa değeri güncellendi:':'market value updated:',
  'güncel piyasa değeri':'current market value',
  '· İlanı Düzenle':'· Edit Listing',
  '✅ İlanın güncellendi:':'✅ Your listing was updated:',
  '✅ Takımın satışa çıkarıldı:':'✅ Your team was listed for sale:',
  '🚪 Takım satıldı,':'🚪 Team sold,',
  'takımı senin oldu!':'is now your team!',
  'takımını satın aldın! Artık kaptansın.':'you bought the team! You are now the captain.',
  'takımı şu an dolu':'that team is currently full',
  'Kişisel Teklif —':'Personal Offer —',
  'Resmi Transfer Teklifi —':'Official Transfer Offer —',
  'Teklif Gönderildi —':'Offer Sent —',
  'Transfer Bildirimi —':'Transfer Notice —',
  'Transfer Tamamlandı —':'Transfer Completed —',
  '✅ Transfer kabul edildi!':'✅ Transfer accepted!',
  '❌ İstek reddedildi.':'❌ Request declined.',
  'oyuncusuna teklif:':'offer for',
  'aktif teklif var, hepsi iptal olacak.':'active offers — all will be cancelled.',
  'Teklif için kaptan/yardımcı olmalısın':'You must be captain or assistant to make an offer',
  'teklif sunabilir. Şu anki rolün:':'can make offers. Your current role:',
  'teklif veremezsin.':'you cannot bid.',
  'Bu oyuncu için işlem yok.':'No action for this player.',
  '📨 Gelen Teklifler · en yükseği yeşil':'📨 Incoming Offers · highest in green',
  'Katılma İsteği —':'Join Request —',
  'Katılma İsteğin Reddedildi —':'Your Join Request Was Declined —',
  'kaptanına katılma isteği gönderildi':'a join request was sent to the captain of',
  'takımına katılma isteği gönderildi!':'join request sent to',
  'takımına zaten bekleyen bir isteğin var.':'you already have a pending request to this team.',
  'takımına katıldın!':'you joined',
  'takıma katıldı (#':'joined the team (#',
  'takıma katıldı!':'joined the team!',
  'FUTBOLCU ARIYORUM':'LOOKING FOR PLAYERS',

  '📋 Mevcut Sözleşme':'📋 Current Contract',
  '📋 Sözleşme Yenileme':'📋 Contract Renewal',
  '📋 Yenileme Talebi':'📋 Renewal Request',
  'Sözleşme Yenileme Talebi —':'Contract Renewal Request —',
  'Sözleşme Yenileme Teklifi —':'Contract Renewal Offer —',
  'Sözleşmen Sona Erdi —':'Your Contract Has Expired —',
  'Sözleşmen Yenilendi —':'Your Contract Was Renewed —',
  'Yenileme Onaylandı —':'Renewal Approved —',
  'Yenileme Reddedildi —':'Renewal Declined —',
  'Yenileme Talebi Gönderildi —':'Renewal Request Sent —',
  '✅ Sözleşmen yenilendi!':'✅ Your contract was renewed!',
  '✅ Yenileme onaylandı:':'✅ Renewal approved:',
  '❌ Yenileme reddedildi:':'❌ Renewal declined:',
  '⚠️ Yenileme reddedildi — Maaşın düştü':'⚠️ Renewal declined — your wage dropped',
  'kaptanı yenileme talebini REDDETTİ.':'the captain DECLINED the renewal request.',
  'Önerdiği sözleşme şartları':'The contract terms they offer',
  '✨ Sistem Tarafından Hesaplanan Yeni Maaş':'✨ New Wage Calculated By The System',
  'Talep Edilen Maaş':'Requested Wage',
  'Yeni Sezon Maaşı':'New Season Wage',
  'İlk Maaş (sözleşme imzasında)':'First Wage (on signing)',
  '• Sezonluk Maaş:':'• Season Wage:',
  '• Yenilemezsen serbest oyuncu olursun.':'• If you do not renew, you become a free agent.',
  '• Bu hatırlatma tekrar gönderilmez.':'• This reminder will not be sent again.',
  '(4 taksit, gün 10/20/30/40)':'(4 instalments, days 10/20/30/40)',
  '× 4 (gün 10/20/30/40)':'× 4 (days 10/20/30/40)',
  'ilk imza maaşına düşer (4×':'drops to the first signing wage (4×',
  'kasadan ödendi.':'was paid from the treasury.',
  '→ sözleşme imzalandı.':'→ contract signed.',
  '(oyuncu elmas cüzdanına)':'(to the player’s diamond wallet)',
  'Gün Sonra Bitiyor':'Days Until Expiry',

  'KİŞİSEL CÜZDANIM':'MY PERSONAL WALLET',
  'Hesap Hareketleri':'Account Activity',
  'Cüzdanında yeterli':'Not enough in your wallet',
  '❌ Cüzdanında yeterli':'❌ Not enough in your wallet',
  'Yeterli paran yok! Gerekli:':'Not enough money! Required:',
  'Yetersiz Diamond! Gerekli:':'Not enough diamonds! Required:',
  '❌ Yetersiz Diamond! Gerekli:':'❌ Not enough diamonds! Required:',
  '❌ Yetersiz Bakiye! Kasa:':'❌ Insufficient balance! Treasury:',
  '❌ Kasada yeterli elmas yok! Mevcut:':'❌ Not enough diamonds in the treasury! Current:',
  '❌ Bonservis için kasa yetersiz! Gereken:':'❌ Treasury too low for the fee! Required:',
  'Takım kasasında yetersiz elmas. Gerekli:':'Not enough diamonds in the team treasury. Required:',
  '💎 Yetersiz elmas!':'💎 Not enough diamonds!',
  '💎 daha gerekli.':'💎 more needed.',
  '💎 gerekli ama sende sadece':'💎 required but you only have',
  '💎 harcanacak. (Mevcut:':'💎 will be spent. (Current:',
  '💎 var. Diamond paketi satın alabilirsin.':'💎 available. You can buy a diamond pack.',
  
  '💎 ödülün hesabına eklendi':'💎 reward added to your account',
  'elmas kazandın!':'diamonds won!',
  
  '€ kasaya bağışlandı!':'€ donated to the treasury!',
  '💎 kasaya bağışlandı!':'💎 donated to the treasury!',
  'Diamond gerekiyor':'Diamonds required',
  'Başlangıç Kasası:':'Starting Treasury:',
  'Küme düşme · Başlangıç Kasası:':'Relegation · Starting Treasury:',
  'Önceki sezondan devir':'Carried over from last season',
  '💰 Yaz Transferi':'💰 Summer Transfer',
  'Ara Transfer Dönemi':'Mid-Season Transfer Window',
  'sezon ortasındaki son fırsattır.':'is the last chance mid-season.'
});

/* ── 7. dalga (3/4) · federasyon, seçim, milli takım, turnuva ── */
Object.assign(window.I18N.en, {
  'Futbol Federasyonu':'Football Federation',
  'Federasyon Başkanı:':'Federation President:',
  'Federasyon Başkanı Seçildin!':'You Were Elected Federation President!',
  'Yeni Federasyon Başkanı':'New Federation President',
  '🏛️ Yeni başkan:':'🏛️ New president:',
  '🏛️ Başkanlar Galerisi':'🏛️ Gallery Of Presidents',
  'Federasyon başkanlığı için':'For the federation presidency',
  'Görev sürene başla! 🏛️':'Your term begins! 🏛️',
  'Bir Sonraki Seçim':'Next Election',
  'Seçim Sonuçları':'Election Results',
  '📋 Seçim Kuralları':'📋 Election Rules',
  'Sonraki seçime adaysın.':'You are a candidate in the next election.',
  'Bu seçimde aday olarak yer alıyorsun.':'You are standing as a candidate in this election.',
  'Henüz aday yok — ilk aday sen ol!':'No candidates yet — be the first!',
  'Henüz tamamlanmış bir seçim yok.':'No election has been completed yet.',
  'yeni adaylık başvurusu kapalı':'new candidacy applications are closed',
  'Oylama başladı. Bu sezon için':'Voting has opened. For this season',
  'Oylama başladığı için artık':'Since voting has started,',
  'adayına oy vermek üzeresin.':'you are about to vote for this candidate.',
  'üye oy kullandı':'members have voted',
  'toplam oy ve yüzde':'total votes and percentage',
  'Kimin kime oy verdiği görünmez; yalnızca':'Who voted for whom is not shown; only',
  'vardır — adaylar da oy kullanabilir':'— candidates may vote too',
  'Sonuçlar Açıklandı':'Results Announced',
  'Sonuçlar açıklanıyor…':'Announcing results…',
  'başkanlık seçimi · 3. günün':'presidential election · on day 3 at',
  'Yeni sezon başkanlık seçimi ·':'New season presidential election ·',
  'Gün 1 (00:00) — Gün 3 (19:00)':'Day 1 (00:00) — Day 3 (19:00)',
  'yardımcı kaptan oldu.':'became assistant captain.',
  'yeni kaptan oldu.':'became the new captain.',
  'artık kaptan. Sen üye oldun.':'is now the captain. You are a member.',
  'yardımcı kaptanlar':'assistant captains',
  '/3 yardımcı)':'/3 assistants)',
  '⭐ Yardımcı Kaptan Yap':'⭐ Make Assistant Captain',
  'Manifestoyu sadece':'The manifesto can only be edited by',
  'Bildirim Gönderildi —':'Notification Sent —',

  '⭐ Milli Takım Kadrosu (':'⭐ National Team Squad (',
  '🎽 Milli Takıma Al':'🎽 Call Up To National Team',
  'Milli Takıma Davet':'National Team Call-Up',
  'Milli Takım Vitrini':'National Team Showcase',
  'Milli Takım kadrosuna eklenecek':'will be added to the national team squad',
  'Milli Takım · A Sınıfı':'National Team · Class A',
  '💬 Milli Takım Sohbeti':'💬 National Team Chat',
  'Milli takım puanı yalnızca':'National team points come only from',
  'milli takımların katıldığı':'contested by national teams',
  'milli takımıyla kazanılan kupalar':'trophies won with the national team',
  'davetini kabul etti!':'accepted the invitation!',
  'daveti reddetti.':'declined the invitation.',
  'Davet için teşekkürler.':'Thanks for the invitation.',
  'kadromuz hazır.':'our squad is ready.',

  'Avrupa Eşleşmeleri Hazır Değil':'European Fixtures Not Ready',
  'Avrupa Sahnesi Bekleniyor':'European Stage Pending',
  'Fikstür Henüz Hazır Değil':'Fixtures Not Ready Yet',
  '— Henüz Hazır Değil':'— Not Ready Yet',
  'Turnuvalar Henüz Başlamadı':'Tournaments Have Not Started',
  'Yetersiz takım sayısı.':'Not enough teams.',
  'Bu turnuvada finansal ödül':'In this tournament a financial reward',
  'Turnuva katılımcıları her zaman':'Tournament entrants are always',
  'Bu yüzden ilk turnuvalar':'That is why the first tournaments',
  'turnuvası başlar.':'tournament begins.',
  '🌟 Turnuva Sezon Liderleri':'🌟 Tournament Season Leaders',
  'Eleme turu bonusu':'Knockout round bonus',
  '16 Play-Off 2 Maçı':'Round of 16 Play-Off, 2 legs',
  '32 Play-Off Maçı':'Round of 32 Play-Off',
  'ile Play-Off eşleşmeleri çekilir':'the play-off ties are drawn',
  '· Bu turnuva PO1 kazananları +':'· This tournament: PO1 winners +',
  'Çeyrek / Yarı / Final:':'Quarter / Semi / Final:',
  'Final:':'Final:',
  'Final Sıralaman:':'Your Final Position:',
  'tek maç · final':'single match · final',
  '🏆 Championship PO':'🏆 Championship PO',
  '🟢 Convergence PO':'🟢 Convergence PO',
  'Convergence\'e gider':'goes to Convergence',
  'sıralar Championship\'e,':'places go to Championship,',
  'EURO National Cup performansı':'EURO National Cup performance',
  'Bir ülkenin puanı, o ülkenin':'A country’s coefficient comes from its',
  'tüm kademelerdeki':'across all tiers',
  'tüm kulüplerinin':'of all its clubs',
  'maçlarından gelir.':'matches.',
  'kupa katsayısı (aşağıda).':'trophy coefficient (below).',
  'Son 4 takım bir alt klasmana iner.':'The bottom 4 teams drop to the tier below.',
  '— Avrupa kupalarına katılım hakkı.':'— qualification for European competitions.',
  '⬆️ Bir üst lige çıktın! Tebrikler.':'⬆️ You have been promoted! Congratulations.',
  '🏆 LİG ŞAMPİYONU OLDUN!':'🏆 YOU ARE THE LEAGUE CHAMPION!',
  'Şampiyon · Sezon':'Champion · Season',
  'Şampiyon ülke vitrinde gösterilir.':'The champion country is shown in the showcase.',
  'Yeni kupa kazanıldı:':'New trophy won:',
  'kupası kazanıldı':'trophy won',
  '· Kupa Koleksiyonu':'· Trophy Collection',
  'Hak Kazananları':'Qualifiers',
  '· Hak Kazananlar Aktif':'· Qualifiers Active',
  'Bu ülke için lig verisi bulunamadı.':'No league data found for this country.',
  'Son 5 sezon penceresi':'Last 5 seasons window'
});

Object.assign(window.I18N.en, {
  
  
  
  
  
  
  
  
  
  
  
  'yok. Tümü\'ne dönüp listeye bak.':'none. Go back to All and check the list.',
  
  'Başarım Açıldı — Ödüllerini Al':'Achievement Unlocked — Claim Your Rewards',
  'başarımı tamamladın.':'achievement completed.',
  'Ödülünü almak için aşağıdaki butona bas':'Press the button below to claim your reward',
  'katılımı kazandın!':'you won entry!',
  'HAFTANIN YILDIZI':'STAR OF THE WEEK',
  'Haftalık yarış henüz başlamadı':'The weekly race has not started yet',
  'en yüksek ortalama maç reytingi':'highest average match rating',
  'Tebrikler! Maçtaki performansınla':'Congratulations! With your performance in the match',
  '⭐ En Yüksek Rating':'⭐ Highest Rating',
  '⭐ En Yüksek Reyting (Top 5)':'⭐ Highest Rating (Top 5)',
  '⚽ Gol Kralı (Top 5)':'⚽ Top Scorer (Top 5)',
  '🎯 Asist Kralı (Top 5)':'🎯 Top Assists (Top 5)',
  '🎯 Asist Krallığı':'🎯 Top Assists',
  '⚽ Kadrolar & Reytingler':'⚽ Squads & Ratings',
  '📊 İstatistikler':'📊 Statistics',
  'İstatistikler hesaplanıyor…':'Calculating statistics…',
  'Sezonda atılan toplam':'Total scored this season',
  'SEZONLUK TOPLAM':'SEASON TOTAL',
  'Bu Sezonun Özeti':'This Season’s Summary',
  
  
  'Henüz kariyer geçmişi yok':'No career history yet',
  'Henüz değişiklik yok':'No changes yet',
  '🎬 Kariyer başlangıcı':'🎬 Career start',
  '🎬 Kariyer başlangıcı:':'🎬 Career start:',
  'yetenek 10\'dan başlıyor':'skill starts at 10',
  'yetenek korundu ·':'skill retained ·',
  '🌟 Seviye Atlıyorsun!':'🌟 You Are Levelling Up!',

  'Çevrimiçi Oyuncular':'Players Online',
  'ŞU ANDA KIMSE ÇEVRIMIÇI DEĞİL':'NOBODY IS ONLINE RIGHT NOW',
  'Eşleşen kullanıcı yok.':'No matching user.',
  'Kullanıcı bulunamadı: @':'User not found: @',
  'Profili Görüntüle':'View Profile',
  'profilini görüntülüyorsun':'you are viewing the profile of',
  'ile konuşmaya başla.':'start a conversation with',
  'Henüz mesaj yok.':'No messages yet.',
  'okunmamış mesaj':'unread messages',
  'Tüm mesajların (':'All your messages (',
  '🔍 Mesajlarda ara...':'🔍 Search messages...',
  'TAKİP ETTİKLERİM ·':'FOLLOWING ·',
  'İlk paylaşımı sen yap!':'Be the first to post!',
  'ülkesinden henüz gönderi yok.':'no posts from this country yet.',
  
  
  'Bir sonraki Cuma 07:00':'Next Friday 07:00',
  'Cuma 07:00 — 17:00 (10 saat)':'Friday 07:00 — 17:00 (10 hours)',

  'SEZON HENÜZ BAŞLAMADI':'THE SEASON HAS NOT STARTED',
  'Sezon 1 Devam Ediyor':'Season 1 In Progress',
  'Sezon 1 başlamak üzere —':'Season 1 is about to begin —',
  'Sezon 1 başlangıcı: 1 Haziran 2026':'Season 1 starts: 1 June 2026',
  'Sezon 1 sonunda':'at the end of Season 1',
  'Sezon Sonu Dönemi':'End Of Season Period',
  'Sezon başlangıcına':'until the season starts',
  'Sezonun başlamasına':'until the season begins',
  'Sezonun sona ermesine':'until the season ends',
  '🔄 Kadro Yenileme':'🔄 Squad Renewal',
  '📋 Yeni Sezon Hazırlığı':'📋 New Season Preparation',
  'eski sezon kaydı silindi (~':'old season records deleted (~',
  'otomatik başlayacak':'will start automatically',
  'otomatik hesaba döndü:':'automatically reverted to:',
  'henüz başlamamış':'not started yet',
  '🔴 Devam ediyor ·':'🔴 In progress ·',
  'Devam etmek istiyor musun?':'Do you want to continue?',
  'Devam etmek için dokun':'Tap to continue',
  'yapmak istiyor musun?':'do you want to proceed?',
  'olarak değiştirelim mi?':'shall we change it to?',
  'olarak değiştirildi.':'was changed to.',
  'olarak güncellendi.':'was updated to.',
  'adet) silinecek. Bu işlem geri alınamaz.':'items) will be deleted. This cannot be undone.',
  'En az 6 karakter':'At least 6 characters',
  'butonunu kullan.':'use the button.',
  'Oyuncu İşlemleri':'Player Actions',
  'Onaylarsan kasadan yalnızca':'If you approve, only',
  'Onaysız katılım için minimum':'Minimum for joining without approval',
  ': Eş zamanlı en fazla':': At most simultaneously',
  '⚽ Gol Krallığı':'⚽ Top Scorers',
  'Takım Puanı nasıl hesaplanır?':'How are Team Points calculated?',
  '📋 Nasıl çalışır?':'📋 How does it work?',
  'alınır. Daha çok maç oynamak değil,':'is taken. Not playing more matches,',
  'verir; XP yalnızca':'gives; XP only',
  'ekler — en fazla':'adds — at most',
  'Tamamlanan':'Completed',
  

  // ── hukuki / bilgi başlıkları ──
  '1. Hangi verileri topluyoruz?':'1. What data do we collect?',
  '2. Neden topluyoruz?':'2. Why do we collect it?',
  '3. Nerede saklanıyor?':'3. Where is it stored?',
  '4. Kimler görebilir?':'4. Who can see it?',
  '5. Ne kadar süre saklanıyor?':'5. How long is it kept?',
  '8. Hesap kapatma':'8. Closing your account',
  '1. Oyunun niteliği':'1. Nature of the game',
  '2. Oyun içi para birimi':'2. In-game currency',
  '4. Kullanıcı davranışı':'4. User conduct',
  '5. İçerik':'5. Content',
  '6. Hizmetin sürekliliği':'6. Continuity of service',
  '6. Çocuklar':'6. Children',
  '7. Haklarına':'7. Your rights',
  '7. Sorumluluk':'7. Liability',
  '8. İletişim':'8. Contact',
  'Hesap bilgileri:':'Account details:',
  'Etkileşim verileri:':'Interaction data:',
  'Teknik veriler:':'Technical data:',
  'son giriş zamanı, oturum bilgisi.':'last login time, session info.',
  'Kötüye kullanım ve hile tespiti':'Abuse and cheat detection',
  've üçüncü taraflara':'and to third parties',
  'reklam amacıyla kullanılmaz':'is not used for advertising',
  'City Soccer Club ücretsiz bir':'City Soccer Club is a free',
  'futbol menajerlik simülasyonudur':'football management simulation',
  
  'gerçek para karşılığı yoktur':'has no real-money value',
  'Son güncelleme: bu sürümle birlikte.':'Last updated: with this version.'
});

/* ── 8. dalga · uzun açıklama cümleleri (1/3) ── */
Object.assign(window.I18N.en, {
  'Az ama kaliteli maç oyna — bir kötü maç ortalamayı düşürür.':'Play fewer but better matches — one bad game drags the average down.',
  'Her gün antrenman yap — küçük seansların toplamı büyük yapar.':'Train every day — small sessions add up to a lot.',
  'Form yüksekken oyna; düşük formda reyting alma riski yüksek.':'Play when your form is high; in poor form you risk a low rating.',
  'Hava koşullarına dikkat — yağmurda performans düşer.':'Watch the weather — performance drops in the rain.',
  'Sakat oyuncuları sahaya sürme, reytingleri çok düşük gelir.':'Do not field injured players; their ratings come out very low.',
  'Enerji bittiğinde dolmasını bekle, planlı kullan.':'When energy runs out, wait for it to refill — use it wisely.',
  'Gün başında giriş hediyesinden enerji almayı unutma.':'Do not forget to take energy from the daily login gift.',
  'Yüksek seviyeli antrenmanlar daha çok enerji harcar — verimli puan demek.':'Higher-level sessions cost more energy — which means more efficient points.',
  'Kadronu kontrol et, akıllı kadro öner butonuyla en iyi 11\'i hızlıca diz!':'Check your squad — use the smart squad button to line up the best XI fast!',
  'Sahadaki oyuncuya dokun → yedeklerden birini seç. Sürüklemek için karta':'Tap a player on the pitch → pick someone from the bench. To drag, on the card',
  'seçildi → sahadan değişecek oyuncuyu seç.':'selected → choose the player to come off.',
  'Hazırlıklarını yap. Strateji ve kadro ayarlarını gözden geçir.':'Get ready. Review your strategy and squad settings.',
  'Bir sonraki sezon hazırlıkları için kadronu yeniden şekillendirme zamanı.':'Time to reshape your squad for next season.',
  'kadronu güçlendirmek, sakat veya formdan düşen oyuncularını değiştirmek için':'to strengthen your squad and replace injured or out-of-form players',
  '• Bitkin oyuncular maçta düşük performans gösterir ve sakatlanma riski artar.':'• Exhausted players perform poorly and are more likely to get injured.',
  '• Kullanılmayan enerji birikmez, gün sonunda sıfırlanır.':'• Unused energy does not carry over; it resets at the end of the day.',
  '• Antrenmana devam ederek daha da yükselebilirsin.':'• Keep training to climb even higher.',
  'yenilenir; oyuna girsen de girmesen de sunucu yeniler.':'refills; the server refills it whether you log in or not.',
  'yükseltir — OVR\'ye veya yeteneklere dokunmaz.':'raises it — it does not affect OVR or skills.',
  'Piyasa değeri oyun tarafından yeteneklerine göre hesaplanır.':'Market value is calculated by the game from your skills.',
  'güncel piyasa değeri · geçmiş grafiği yalnızca kendi profilinde':'current market value · the history chart appears only on your own profile',
  'ile sıralanırsın. Sürekli aktif olmak, günlük antrenman yapmak öne çıkmanı sağlar.':'you are ranked by. Staying active and training daily helps you stand out.',
  'Bir hafta boyunca oynadığın tüm maçların reytinglerinin':'Of the ratings from every match you play during a week,',
  'alan oyuncular yarışır. Maç motoru her maçta oyuncularının performansını 17 farklı kategoride değerlendirir ve bir maç sonu reytingi üretir.':'players compete. The match engine rates each player’s performance in 17 categories and produces a post-match rating.',
  'oyuncular yarışır. Antrenman seansı yaptığında harcadığın enerji bu yarışın puanına eklenir.':'players compete. The energy you spend on training sessions counts toward this race.',
  'Ödülünü ödül penceresi içinde toplamazsan iptal olur. Yeni yarış başladıktan sonra eski ödüller kaybolur.':'If you do not claim your reward within the reward window it is cancelled. Old rewards are lost once a new race starts.',
  '✅ Bu serideki tüm hediyelerini topladın. Yarın da gir, seri devam etsin!':'✅ You have collected every gift in this streak. Log in tomorrow to keep it going!',
  '🚪 Her gün giriş yap, serini büyüt! İlk gün hediyesi seni bekliyor.':'🚪 Log in every day to build your streak! Your first-day gift is waiting.',
  'toplanmamış hediyen var! Toplamadan gün kaçırırsan yanar.':'unclaimed gifts! If you miss a day without claiming, they expire.',
  'Bir takıma katılıp maç oynadığında buraya yansıyacak.':'This will fill in once you join a team and play matches.',
  'Takım Puanı her resmi maç sonucunun kademe çarpanıyla hesaplanır (Takımlar sekmesindeki bilgi kutusuyla aynı çarpanlar).':'Team Points are calculated from every competitive result using the tier multiplier (the same multipliers as the info box on the Teams tab).',
  'maç sonucu, oynanan kademenin çarpanıyla puana çevrilip toplanır. Milli maçlar sayılmaz.':'match results are converted to points using the tier multiplier and added up. International matches do not count.',
  'takımlar arasında gerçek küresel sıradır.':'is the true global ranking among teams.',
  'katkısı sayılır; 6. sezon başlayınca en eski sezon düşer. Her sezonun katkısı satırdaki kartlarda ayrı görünür.':'counts; when season 6 starts the oldest season drops off. Each season’s contribution is shown separately on the cards in the row.',
  'her ülkenin Süper Lig\'inde 1-6. sıralar belirlenir':'places 1–6 are decided in each country’s Super League',
  'bir önceki sezonun final puan tablosundan':'from the previous season’s final table',
  'sonu sıralamasından · Play-Off\'a gidecek takımlar':'end standings · teams heading to the Play-Off',
  'En iyi 50 oyuncu listelenir; kendi oyuncun listede yoksa en altta gerçek sıranla görünür.':'The top 50 players are listed; if your player is not among them, they appear at the bottom with their real rank.',
  'kralı listesi sezonun ilerleyen günlerinde görünecek.':'leaderboard will appear later in the season.',
  'Henüz veri yok — turnuva ilerledikçe doldurulacak':'No data yet — it will fill in as the tournament progresses',
  '📅 Turnuva istatistikleri sezon ilerledikçe burada görünecek':'📅 Tournament statistics will appear here as the season progresses',
  '📅 Sezon henüz başlamadı veya yeterince ilerlemedi —':'📅 The season has not started or has not progressed far enough —'
});

/* ── 8. dalga · uzun açıklama cümleleri (2/3) · takım, sözleşme, transfer ── */
Object.assign(window.I18N.en, {
  'Sözleşmesiz: oyuncu istediği zaman ayrılır. Sözleşmeli: süre (1-5 sezon) bitene dek ayrılamaz. İkisinde de oyuncu sistem maaşını alır.':'Without a contract the player may leave at any time. Under contract they cannot leave until the term (1–5 seasons) ends. In both cases the player receives the system wage.',
  'oyuncu. Bonservis yok, sadece maaş + opsiyonel imza elması.':'player. No transfer fee — just the wage plus optional signing diamonds.',
  'düşer. Maaş, ödeme günlerinde yatar; ilk ödeme katıldığı günden itibaren orantılıdır.':'drops. Wages are paid on pay days; the first payment is pro-rated from the day they joined.',
  'kasasına aktarılır. Maaş 4 taksit halinde (gün 10/20/30/40) sezonun her çeyreğinde ödenir.':'is transferred to the treasury. The wage is paid in 4 instalments (days 10/20/30/40), once each quarter of the season.',
  'Sistem belirledi · kulüp kasasına yatar, cüzdana değil':'Set by the system · paid into the club treasury, not your wallet',
  'ilk maaşa düşer + ayrılma serbestliği kazanır':'drops to the first wage + gains freedom to leave',
  ') + takımdan ayrılma serbestliği kazanırsın.':') + you gain the freedom to leave the team.',
  ') düşer + takımdan ayrılma serbestliği kazanırsın.':') drops + you gain the freedom to leave the team.',
  'Bu durumlardan biri gerçekleşene kadar takımda kalman gerekir.':'You must stay with the team until one of these happens.',
  '🔓 Sözleşmen sona erdi — İstediğin an ayrılabilirsin':'🔓 Your contract has expired — you may leave at any time',
  '• Sözleşme: 1 sezon (sezon sonu yenileme talebi ile uzar)':'• Contract: 1 season (extended by a renewal request at season’s end)',
  '📨 Talep göndereceksin. Kaptan onaylarsa yeni maaş aktif olur.':'📨 You will send a request. If the captain approves, the new wage takes effect.',
  'Farklı şartlarla yeni bir istek gönderebilir veya başka takımlara başvurabilirsin.':'You can send a new request on different terms, or apply to other teams.',
  '⚠️ Yenileme reddedildi — Maaşın eski seviyeye düştü':'⚠️ Renewal declined — your wage has fallen back to the old level',
  'Bu oyuncu başka bir takımla sözleşmeli — sözleşmeli transfer sadece transfer günlerinde yapılabilir (ara: 16-18. gün, sezon arası: 34-40. gün). Sonraki dönem:':'This player is under contract with another team — contracted transfers are only possible on transfer days (mid-season: days 16–18, off-season: days 34–40). Next window:',
  'işlemi sadece transfer dönemlerinde yapılabilir':'this can only be done during transfer windows',
  'Lig sezonu sona erdi. Bu dönemde sezon sonu transfer pazarı açılır ve':'The league season has ended. In this period the end-of-season transfer market opens and',
  'Maçlar transfer dönemi sonrası tekrar başlayacak.':'Matches will resume after the transfer window.',
  '❌ Teklif satıcı fiyatının altında olamaz (min':'❌ The offer cannot be below the seller’s price (min',
  '❌ İmza elması için kasa yetersiz! Gereken:':'❌ Treasury too low for signing diamonds! Required:',
  'İmza elması için kasada yeterli elmas yok (mevcut:':'Not enough diamonds in the treasury for the signing fee (current:',
  '⚠️ Takım kasasında yetersiz elmas. Gerekli:':'⚠️ Not enough diamonds in the team treasury. Required:',
  ') varken yeni takım satın alırsan, eski takımın senden ayrılır.':') — if you buy a new team, your old team leaves you.',
  '💡 Bu takımın kaptanı kadrosunu büyütmediği için yeni istek kabul edilemez. Başka bir takım dene veya bekle.':'💡 This team’s captain has not expanded the squad, so new requests cannot be accepted. Try another team or wait.',
  'takımına katıldın (sözleşmesiz — istediğin zaman ayrılabilirsin).':'you joined — no contract, so you may leave whenever you like.',
  'takımına zaten istek gönderdin (beklemede).':'you have already sent a request to this team (pending).',
  'İstediğin zaman tekrar bir takıma katılabilirsin veya satın alabilirsin.':'You can join or buy a team again at any time.',
  'Daha sonra kadro listesinden tekrar alabilirsin.':'You can add them again later from the squad list.',
  'oyuncusunu maç kadrosu yedeğine almak istiyor musun?':'do you want to move this player to the matchday bench?',
  'oyuncusunu yedek kadroya almak istiyor musun?':'do you want to move this player to the bench?',
  'oyuncu olmalı. Önce yeni oyuncu transfer et.':'players are required. Sign a new player first.',
  'Bu takımda yabancı oyuncu kontenjanı dolu (':'This team’s foreign player quota is full (',
  '(bot) kaptan olacak ve sen normal üye olacaksın. Bu sayede takımdan ayrılabilirsin. Onaylıyor musun?':'(bot) will become captain and you will become an ordinary member, which lets you leave the team. Do you confirm?',
  'kişisini KAPTAN yapacaksın. Yetki ona geçecek, sen normal üye olacaksın. Onaylıyor musun?':'you will make them CAPTAIN. Authority passes to them and you become an ordinary member. Do you confirm?',
  'Dizilişi görebilirsin ama değişiklik yapamazsın — sadece o takımın kaptanı veya yardımcısı müdahale edebilir.':'You can see the line-up but cannot change it — only that team’s captain or assistant can.',
  'Yetkisiz görüntüleme — değişiklik yapamazsın':'View only — you cannot make changes',
  '· Bu maçta yetkin yok, yalnızca izliyorsun':'· You have no authority in this match; you are only watching',
  'olarak görüntülüyorsun. Teklif sunabilmek için':'you are viewing as. To make an offer',
  '⚡ Değişiklikler maçın kalan kısmına anlık etki eder. Geçmiş olaylar değişmez.':'⚡ Changes take effect immediately for the rest of the match. Past events do not change.',
  '🔒 Teklifleri yalnızca kaptan ve yardımcı görebilir':'🔒 Only the captain and assistant can see the offers',
  'Henüz satışta item yok. Dolabındaki bir itemi satışa çıkarmak için aşağıdaki':'No items for sale yet. To list an item from your wardrobe, use the button',
  'özelliğine sahip bu itemi pazar yerinde satışa çıkar. Önerilen fiyat aralığı: 100-800 💎.':'list this item on the marketplace. Suggested price range: 100–800 💎.',
  'zaten dolabında. Aynı itemden ikinci kez satın alamazsın.':'is already in your wardrobe. You cannot buy the same item twice.',
  'pazar yerinden geri alınacak ve dolabında tekrar kullanılabilir olacak.':'will be withdrawn from the marketplace and become usable in your wardrobe again.',
  'transfer pazarından geri alınacak ve takımında kalmaya devam edecek.':'will be withdrawn from the transfer market and stay with your team.',
  'ile olan tüm konuşma silinecek. Bu işlem geri alınamaz.':'your whole conversation with them will be deleted. This cannot be undone.'
});

/* ── 8. dalga · uzun açıklama cümleleri (3/3) · federasyon, turnuva, hukuki ── */
Object.assign(window.I18N.en, {
  'Seçimler her sezonun 1–3. günleri arasında yapılır; sonuçlar 3. gün 19:00\'da açıklanır.':'Elections run on days 1–3 of each season; results are announced on day 3 at 19:00.',
  'Tüm üyeler istediği zaman aday olabilir; en yüksek 5 etki kullanıcıya bonus aday olur':'Any member may stand at any time; the 5 highest-influence users become bonus candidates',
  'En çok oyu alan başkan, 2-3-4. sıra yardımcı olur':'The top vote-getter becomes president; 2nd–4th become assistants',
  'Eşitlikte daha yüksek etki sahibi kazanır':'A tie is won by the higher influence',
  'Sezonun 1. günü 00:00\'da oylama başlayana kadar':'until voting opens on day 1 of the season at 00:00',
  'oy kullanıldı · oylar gizlidir, yalnızca toplamlar görünür':'votes cast · votes are secret; only totals are shown',
  'federasyon seçiminde kime oy verdiğin hiç kimseye gösterilmez.':'who you voted for in a federation election is never shown to anyone.',
  'Bu federasyonun üyesi değilsin (izleyici modu). Aday olamaz veya oy veremezsin.':'You are not a member of this federation (spectator mode). You cannot stand or vote.',
  'Bir sonraki sezon tekrar aday olabilirsin.':'You can stand again next season.',
  'Federasyon Yetkiler sekmesinden detayları görebilirsin.':'You can see the details on the Federation Permissions tab.',
  'Davet zorunludur, oyuncunun onayı gerekmez.':'The call-up is compulsory; the player’s consent is not required.',
  'milli takım kadrosuna alınacak ve oyuncuya bilgilendirme mesajı gönderilecek.':'will be called up to the national team and the player will be notified.',
  'milli takımdan çıkarılacak. Boşalan slot için Analiz sekmesinden yeni bir oyuncu davet etmeyi unutma.':'will be dropped from the national team. Remember to call up a replacement from the Analysis tab.',
  'milli takımdan çıkarılacak. Boşalan slot için yeni bir oyuncu davet etmeyi unutma.':'will be dropped from the national team. Remember to call up a replacement.',
  'Oyuncu hâlâ milli takım havuzunda kalır, daha sonra geri alabilirsin.':'The player stays in the national team pool; you can bring them back later.',
  'Milli takımla kazanacağın ilk kupa burada görünecek. Önce kadroya davet edilmen, sonra eleme grubunu geçmen gerekir.':'Your first trophy with the national team will appear here. First you must be called up, then get through the qualifying group.',
  'Milli takım fikstürü sezon başında oluşturulur.':'The national team fixture list is created at the start of the season.',
  'Sadece milli takım prestiji ve oyuncu istatistikleri.':'National team prestige and player statistics only.',
  'Lig fikstürü sezon başında oluşturulacak.':'The league fixture list will be created at the start of the season.',
  'Turnuva fikstürü "Turnuvalar" menüsünde görüntülenebilir.':'The tournament fixtures can be viewed in the "Tournaments" menu.',
  'Turnuvaya hak kazanan takımlar lig sonunda belirlenir.':'The teams that qualify for the tournament are decided at the end of the league.',
  'Takımlar belirlendiğinde burada listelenecek':'Teams will be listed here once they are decided',
  'EURO Cup kurası henüz çekilmedi — fikstür belli olunca burada görünür.':'The EURO Cup draw has not been made yet — fixtures will appear here once set.',
  '⏳ Play-Off 2 eşleşmeleri henüz belirlenmedi.':'⏳ The Play-Off 2 ties have not been decided yet.',
  'PO1 maçları tamamlandığında burada listelenecek.':'These will be listed here once the PO1 matches are complete.',
  'PO1\'den düşenler · Kazanan Grup Aşamasına geçer':'Losers from PO1 · the winner advances to the Group Stage',
  '· Her ligin 1.si diğer ligin 2.siyle eşleşir · Kazanan Grup Aşamasına geçer':'· Each league’s 1st plays the other league’s 2nd · the winner advances to the Group Stage',
  'Cross-bracket (1A-2B, 1B-2A vb.) tek maç eleme':'Cross-bracket (1A–2B, 1B–2A etc.), single-leg knockout',
  '8 grup × 4 takım, tek maç round-robin (48 maç)':'8 groups × 4 teams, single round-robin (48 matches)',
  'Sonuç puanına eklenir (grup maçında bonus yok):':'Added to the result points (no bonus in group matches):',
  'Lig şampiyonluğu veya Avrupa kupası kazanın':'Win the league title or a European trophy',
  'İlk sezon henüz tamamlanmadı — hak kazananlar belirleniyor.':'The first season is not finished yet — qualifiers are being decided.',
  'Sezon 1 · Bekleme · Hak kazananlar 1. sezon bittiğinde belirlenecek':'Season 1 · Waiting · Qualifiers will be decided when season 1 ends',
  '· Hak kazananlar 1. sezon bittiğinde belirlenecek':'· Qualifiers will be decided when season 1 ends',
  '— Sezon 2\'ye geçildiğinde turnuvalar tek tıkla aktif olacak':'— Once season 2 begins, tournaments activate with one click',
  'gün — turnuvalar 1. sezon sonunda hak kazananlarla başlar.':'days — tournaments begin at the end of season 1 with the qualifiers.',
  'gün kaldı — sezon başlayınca her gün canlanacak':'days left — it comes alive daily once the season starts',
  'sonra ilk maçlar oynanacak. Bu süreçte takımını gelişimine ve antrenmana odaklanabilirsin.':'the first matches will be played. Until then you can focus on developing your team and training.',
  'Pre-season devam ediyor. Sezon başladıktan sonra Gün':'Pre-season is under way. After the season starts, on day',
  'dakika sonra başlayacak — şimdi izlenemez':'starts in a few minutes — cannot be watched yet',
  'bugün maç yapmıyor. Yarın yeni maçlar var.':'is not playing today. There are new matches tomorrow.',
  
  
  '💡 Senin ve rakip takımın gerçek lig maçlarına en az':'💡 At least this far from your and the opponent’s competitive matches:',
  '💡 Serbest oyuncular bu kuraldan etkilenmez — her zaman katılabilir.':'💡 Free agents are not affected by this rule — they can always join.',
  '💡 Şartları karşılayan oyuncular onaysız direkt katılır. Karşılamayanlar onay isteğini gönderir, sen veya yardımcı kaptanlar onaylar.':'💡 Players who meet the criteria join directly without approval. Those who do not send a request for you or your assistants to approve.',
  '). Tesisleri yükselt veya bir oyuncu kov.':'). Upgrade your facilities or release a player.',
  '). 32 milli takım 8 gruba ayrılacak. Eşleşmeler kura sonrası burada görünecek.':'). 32 national teams will be split into 8 groups. The ties appear here after the draw.',
  '\'de takvimimiz uygun değil. Başka bir zaman tekrar deneyebilirsin.':'our calendar does not suit. You can try again another time.',
  ': Çeviri yakında! Şimdilik Türkçe kullanılıyor.':': Translation coming soon! Turkish is used for now.',
  'Backend bağlandığında dünya üzerindeki kullanıcıların paylaşımları burada gözükecek.':'Once the backend is connected, posts from users around the world will appear here.',
  'Backend bağlandığında takip ettiğin kullanıcıların paylaşımları burada gözükecek.':'Once the backend is connected, posts from users you follow will appear here.',
  'Backend bağlandığında ülkendeki kullanıcıların paylaşımları burada gözükecek.':'Once the backend is connected, posts from users in your country will appear here.',

  // ── hukuki metinler ──
  'Hesabını tanımak ve ilerlemeni cihazlar arası korumak':'To identify your account and keep your progress across devices',
  'Diğer oyuncularla etkileşimi (takım, transfer, sohbet) sağlamak':'To enable interaction with other players (teams, transfers, chat)',
  'Maçları simüle etmek, lig ve turnuvaları yürütmek':'To simulate matches and run leagues and tournaments',
  'Konum, kişi listesi, kamera, mikrofon veya reklam kimliği':'Location, contacts, camera, microphone or advertising ID',
  'e-posta adresi, kullanıcı adı, oyuncu adı, uyruk ve yaş aralığı.':'e-mail address, username, player name, nationality and age range.',
  'e-posta adresin, cüzdan hareketlerin, gelen kutun, ekipmandan gelen bonus ayrıntıların.':'your e-mail address, wallet activity, inbox and equipment bonus details.',
  'oyuncu adın, takımın, yetenek toplamların, maç istatistiklerin, paylaşımların.':'your player name, team, skill totals, match statistics and posts.',
  'takım sohbeti, CSC Media paylaşımları, gelen kutusu mesajları, federasyon oyları.':'team chat, CSC Media posts, inbox messages and federation votes.',
  'Veriler Supabase (PostgreSQL) altyapısında, şifreli bağlantı üzerinden saklanır. Şifreler tek yönlü olarak saklanır; hiç kimse ham şifreni göremez.':'Data is stored on Supabase (PostgreSQL) over an encrypted connection. Passwords are stored one-way; nobody can see your raw password.',
  'Hesabın aktif olduğu sürece. Hesabını sildiğinde kişisel verilerin kalıcı olarak kaldırılır (bkz. madde 7).':'For as long as your account is active. When you delete your account your personal data is permanently removed (see clause 7).',
  'hangi verilerin tutulduğunu talep edebilirsin.':'you may request which data is held.',
  'İstediğin zaman Ayarlar → Hesabımı Sil ile hesabını kalıcı olarak silebilirsin.':'You can permanently delete your account at any time via Settings → Delete My Account.',
  'Ayarlar → Hesabımı Sil ile tüm verini kalıcı silebilirsin.':'You can permanently delete all your data via Settings → Delete My Account.',
  'profil bilgilerini uygulama içinden değiştirebilirsin.':'you can change your profile details inside the app.',
  'Oyun 13 yaşın altındaki kullanıcılara yönelik değildir. Bilerek 13 yaş altından veri toplamayız.':'The game is not intended for users under 13. We do not knowingly collect data from anyone under 13.',
  'Başkasının hesabını kullanmak veya hesap alışverişi yasaktır.':'Using someone else’s account or trading accounts is forbidden.',
  'Hile, otomasyon (bot), açık kötüye kullanımı yasaktır.':'Cheating, automation (bots) and exploiting are forbidden.',
  'Hakaret, taciz, nefret söylemi ve spam yasaktır.':'Insults, harassment, hate speech and spam are forbidden.',
  'Kural ihlalinde hesap askıya alınabilir veya kapatılabilir.':'Breaking the rules may lead to suspension or closure of your account.',
  'Paylaştığın metinlerden sen sorumlusun. Kurallara aykırı içerik uyarı yapılmadan kaldırılabilir.':'You are responsible for the text you post. Content that breaks the rules may be removed without warning.',
  'Oyun geliştirme aşamasındadır. Özellikler değişebilir, denge ayarları yapılabilir; bakım nedeniyle geçici kesintiler olabilir.':'The game is under development. Features may change, balance may be adjusted, and there may be temporary outages for maintenance.',
  'Oyun "olduğu gibi" sunulur. Veri kaybı veya kesintilerden doğan dolaylı zararlardan sorumluluk kabul edilmez.':'The game is provided "as is". No liability is accepted for indirect damages arising from data loss or outages.',
  'yalnızca oyun içinde geçerli sanal değerlerdir. Gerçek para karşılığı değildir, nakde çevrilemez, oyun dışına aktarılamaz ve gerçek bir değer taşımaz.':'are virtual values valid only inside the game. They are not real money, cannot be cashed out or transferred outside the game, and hold no real-world value.',
  'Sorular için Ayarlar → Talep İlet üzerinden yöneticiye ulaşabilirsin.':'For questions you can reach the admin via Settings → Send a Request.',
  '⬇️ Bir alt lige düştün. Toparlanma vakti.':'⬇️ You have been relegated. Time to regroup.'
});

/* ── 9. dalga · son kalanlar ── */
Object.assign(window.I18N.en, {
  '\'de iyi bir maç çıkaralım.':'let’s have a good game.',
  '\'de kura çekilecek.':'the draw will be made.',
  '\'de sahada görüşürüz.':'see you on the pitch.',
  ', Gün':', Day',
  ', oyuncumuz':', our player',
  '/4 TAKSİT (GÜN':'/4 INSTALMENTS (DAY',
  
  '1. günü 00:00':'day 1 at 00:00',
  '3. günü 19:00':'day 3 at 19:00',
  '16-18. günler':'days 16–18',
  '34-40. günler':'days 34–40',
  
  '4 takım · 6 maç':'4 teams · 6 matches',
  'takım · 6 maç':'teams · 6 matches',
  'takım · Tier':'teams · Tier',
  'takım · ★':'teams · ★',
  'Bonusu (':'Bonus (',
  'Cuma 17:00':'Friday 17:00',
  'Maç ·':'Match ·',
  'Sezon 1 · Gün':'Season 1 · Day',
  'Sezon 2\'de':'in Season 2',
  '• Sezon 2 başında':'• At the start of Season 2',
  'Sonu (Gün 40) ·':'End (Day 40) ·',
  'Sonuç: "':'Result: "',
  'En iyi 50\'de':'In the top 50',
  'Top 10\'a fark':'Gap to top 10',
  'K / hafta':'K / week',
  'K/hafta ·':'K/week ·',
  'adlı oyuncu':'the player named',
  'davetinizi kabul etti ve takıma katıldı (#':'accepted your invitation and joined the team (#',
  'gün içinde bitiyor — Tıkla, yenile':'days until it expires — tap to renew',
  'gün içinde sona eriyor':'days until it expires',
  'kullanılabilir.':'is available.',
  'lig · En yüksek ★':'leagues · Highest ★',
  'lig · 💎':'leagues · 💎',
  'maç':'matches',
  'maç daha':'more matches',
  
  
  'maç dışında':'apart from the match',
  
  
  'maç)':'matches)',
  'maç,':'matches,',
  'maçta':'in the match',
  'oy · %':'votes · ',
  'oyuncu havuzu ·':'player pool ·',
  'oyuncu listede':'players in the list',
  'oyuncu olmalı.':'players are required.',
  'oyuncusunda kullanılıyor.':'is used by this player.',
  'oyuncusunda zaten kullanılıyor.':'is already used by this player.',
  'sakatlığı (':'injury (',
  'sakatlığı · ~':'injury · ~',
  'seviye!)':'levels!)',
  'sona erdi!':'has ended!',
  'sonra (Sezon':'later (Season',
  'sonu ·':'end ·',
  'yabancı slotu boş':'foreign slots free',
  'yabancı slotu kaldı':'foreign slots left',
  'yarışında **#':'race **#',
  '· Gün':'· Day',
  '· Güncel aşama:':'· Current stage:',
  '· Takım:':'· Team:',
  '— Senin Takımın':'— Your Team',
  '— fikstürünü kontrol et':'— check your fixtures',
  '✅ Gönderildi:':'✅ Sent:',
  '✅ Talep gönderildi:':'✅ Request sent:',
  '💰 Sezon Ödülü: €':'💰 Season Prize: €',
  '🔄 Sıfırlanmaya:':'🔄 Resets in:',
  '🏷️ Transferde':'🏷️ On the transfer list',
  '💎 500 Diamond':'💎 500 Diamonds',
  '💎 Diamond':'💎 Diamonds',
  '(Top 30)':'(Top 30)',
  '00:00 TR':'00:00 TR'
});

/* ── son iki metin ── */
Object.assign(window.I18N.en, {
  
  'Elite\'e,':'to Elite,'
});

/* ── 10. dalga · tarih, hava durumu, maç motoru ──────────────────────
   Bu metinler JS'de tek tırnaklı string olarak duruyor; önceki
   taramalarım yalnızca HTML ve backtick şablonlarına bakıyordu.
   ─────────────────────────────────────────────────────────────────── */
Object.assign(window.I18N.en, {
  // ── ay kısaltmaları ('Ara' güvenli: tek başına arama butonu olarak kullanılmıyor) ──
  'Oca':'Jan', 'Şub':'Feb', 'Nis':'Apr', 'Haz':'Jun',
  'Tem':'Jul', 'Ağu':'Aug', 'Eyl':'Sep', 'Eki':'Oct', 'Kas':'Nov', 'Ara':'Dec',
  'Ocak':'January', 'Şubat':'February', 'Mart':'March', 'Nisan':'April',
  'Mayıs':'May', 'Haziran':'June', 'Temmuz':'July', 'Ağustos':'August',
  'Eylül':'September', 'Ekim':'October', 'Kasım':'November', 'Aralık':'December',

  // ── gün adları ──
  'Pzr':'Sun', 'Paz':'Sun', 'Pzt':'Mon', 'Sal':'Tue', 'Çar':'Wed',
  'Per':'Thu', 'Cum':'Fri', 'Cmt':'Sat',
  'Pazar':'Sunday', 'Pazartesi':'Monday', 'Salı':'Tuesday', 'Çarşamba':'Wednesday',
  'Perşembe':'Thursday', 'Cuma':'Friday', 'Cumartesi':'Saturday',
  'Bugün':'Today', 'Dün':'Yesterday', 'Yarın':'Tomorrow',
  'Bugün ·':'Today ·', 'Dün ·':'Yesterday ·', 'Yarın ·':'Tomorrow ·',
  

  // ── hava durumu ──
  '☀️ Güneşli':'☀️ Sunny',
  '⛅ Bulutlu':'⛅ Cloudy',
  '🌧️ Yağmurlu':'🌧️ Rainy',
  '⛈️ Fırtına':'⛈️ Storm',
  '❄️ Karlı':'❄️ Snowy',
  '🔥 Sıcak':'🔥 Hot',
  'Güneşli':'Sunny', 'Bulutlu':'Cloudy', 'Yağmurlu':'Rainy',
  'Fırtına':'Storm', 'Karlı':'Snowy', 'Sıcak':'Hot',

  // ── maç motoru: moral / olay etiketleri ──
  'Gol attı':'Scored a goal',
  'Sarı kart':'Yellow card',
  'Kırmızı kart':'Red card',
  'Sakatlandı':'Injured',
  'Kurtarış':'Save',
  'Gol VAR ile iptal edildi (ofsayt)':'Goal disallowed by VAR (offside)',
  'Maç Başlıyor':'Match Starting',
  'şutunu kaleci son anda çıkardı':'the keeper got to the shot at the last moment',
  'şutunu kaleci kucakladı':'the keeper gathered the shot',
  'şutunu kaleci çeldi':'the keeper parried the shot',

  // ── izleyici / yetki ──
  '👁 İZLEYİCİ MODU · Bu maçta yetkin yok, yalnızca izliyorsun':'👁 SPECTATOR MODE · You have no authority in this match, you are only watching',
  'Bu maçta yetkin yok, yalnızca izliyorsun':'You have no authority in this match, you are only watching'
});

window.I18N_PATTERNS.en.push(
  // ── dakika ──
  [/^(\d+)\. dakika$/, m => {
    var n = Number(m[1]), s = ['th','st','nd','rd'][(n%100-n%10!=10)*(n%10<4)*(n%10)] || 'th';
    return n + s + ' minute';
  }],
  [/^(\d+)\. dk$/,                    '$1\''],
  [/^(\d+)\. dakikada$/, m => {
    var n = Number(m[1]), s = ['th','st','nd','rd'][(n%100-n%10!=10)*(n%10<4)*(n%10)] || 'th';
    return 'in the ' + n + s + ' minute';
  }],
  // ── sezon geri sayımı (ana sayfa) ──
  [/^Sezonun sona ermesine (\d+) gün kaldı$/, '$1 days until the season ends'],
  [/^Sezonun başlamasına (\d+) gün kaldı$/,   '$1 days until the season starts'],
  [/^Sezon başlangıcına (\d+) gün kaldı$/,    '$1 days until the season starts'],
  // ── maç başlama geri sayımı ──
  [/^Maçın başlamasına (\d+):(\d+)$/,         'Kick-off in $1:$2'],
  [/^Maçın başlamasına (\d+) dakika (\d+) saniye var$/, 'Kick-off in $1 min $2 s'],
  [/^Maçın başlamasına (\d+) saniye var$/,    'Kick-off in $1 s'],
  [/^Maçın başlamasına (.+) var$/,            'Kick-off in $1'],
  [/^Maça (\d+) dakika kaldı$/,               '$1 minutes to kick-off'],
  // ── tarih: "7 Ağustos", "Cuma, 7 Ağustos" (yılsız biçimler) ──
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)$/,
    m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2])],
  [/^(Pzr|Paz|Pzt|Sal|Çar|Per|Cum|Cmt|Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi), (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara|Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)$/,
    m => (window.I18N.en[m[1]] || m[1]) + ', ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3])],
  [/^(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)$/,
    m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2])],
  [/^(Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi), (\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)$/,
    m => (window.I18N.en[m[1]] || m[1]) + ', ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3])],
  [/^(Bugün|Dün|Yarın) · (.+)$/,
    m => (window.I18N.en[m[1]] || m[1]) + ' · ' + _ic(m[2])]
);

/* ── 11. dalga · başarım kalıpları (desenle toplu çözüm) ── */
window.I18N_PATTERNS.en.push(
  [/^(\d+) maça çık$/,              'Play $1 matches'],
  [/^(\d+)\. seviyeye ulaş$/,       'Reach level $1'],
  [/^(\d+)\. gün oyunda$/,          'Day $1 in the game'],
  [/^(\d+) antrenman yap$/,         'Complete $1 training sessions'],
  [/^Mağazadan (\d+) item al$/,     'Buy $1 items from the shop'],
  [/^(\d+)\. Yarı$/, m => (m[1]==='1'?'First':'Second') + ' Half'],
  [/^(\d+)\.lig$/,   m => (['','','2nd','3rd','4th','5th','6th','7th','8th'][Number(m[1])]||m[1]) + ' Division'],
  [/^(\d+)\. lig$/,  m => (['','','2nd','3rd','4th','5th','6th','7th','8th'][Number(m[1])]||m[1]) + ' Division'],
  [/^(\d+)\. Lig$/,  m => (['','','2nd','3rd','4th','5th','6th','7th','8th'][Number(m[1])]||m[1]) + ' Division'],
  [/^(\d+)\. Maç$/,                 'Match $1'],
  [/^(\d+)\. sıra$/,                'Rank $1'],
  [/^(\d+) kişi kaldı$/,            '$1 players left'],
  [/^(\d+) oyuncu$/,                '$1 players'],
  [/^Sezon (\d+), Gün$/,            'Season $1, Day'],
  [/^(\d+) dk önce$/,               '$1 min ago'],
  [/^(\d+) sa önce$/,               '$1 h ago'],
  [/^(\d+) g önce$/,                '$1 d ago'],
  [/^(\d+) hf önce$/,               '$1 w ago'],
  // yetenek bonusu: "Kısa Pas +3%" → sözlükteki yetenek adını kullanır
  [/^(.+?) \+(\d+)%$/, m => (window.I18N.en[m[1]] || m[1]) + ' +' + m[2] + '%']
);

/* ── 11. dalga · yetenek adları (yukarıdaki +N% deseni bunları okur) ── */
Object.assign(window.I18N.en, {
  'Kısa Pas':'Short Passing',
  'Uzaktan Vuruş':'Long Shots',
  'Oyun Görüşü':'Vision',
  'İlk Dokunuş':'First Touch',
  'Top Kontrolü':'Ball Control',
  'Top Sürme':'Dribbling',
  'Top Çalma':'Interceptions',
  'Topsuz Koşu':'Off-the-ball Movement',
  'Şut Gücü':'Shot Power',
  'Gol Pozisyonu Alma':'Positioning',
  'Soğukkanlılık':'Composure',
  'Hücum Kafa Vuruşu':'Attacking Header',
  'Hava Hakimiyeti':'Aerial Ability',
  'Hava Topu':'Aerial Duel',
  'Fiziksel Mücadele':'Physical Duels',
  'Müdahale':'Tackling',
  'Denge Kontrolü':'Balance',
  'Dayanıklılık':'Stamina',
  'Patlayıcı Hız':'Acceleration',
  'Geri Koşu Hızı':'Recovery Pace',
  'Yön Değiştirme':'Agility',
  'Çalım Yeteneği':'Skill Moves',
  'Zıplama Erişimi':'Jumping Reach',
  'Tempo Yönetimi':'Tempo Control',
  'Kaleci Pozisyonu':'Goalkeeper Positioning',
  'Kaleci Zekası':'Goalkeeper Awareness',
  'Bire Bir Kurtarış':'One-on-One Saves',
  'Penaltı Kurtarma':'Penalty Saves',
  'Bitiriş':'Finishing',
  'Akın':'Counter-attack',
  'Çalım':'Skill Move',
  'Taç':'Throw-in',
  'Saha':'Pitch',
  'Yarı':'Half',
  'Tur':'Round',
  'çeyrek':'quarter',

  // yetenek açıklamaları
  'Alanı okuma':'reading the space',
  'Ani şutlara tepki':'reacting to sudden shots',
  'Baskı altında sakinlik':'calm under pressure',
  'Baskı kırıcı':'press resistance',
  'Boş alanı kapatma':'closing down space',
  'Defans arkasına koşu':'running in behind',
  'Defanstan çıkış paşı':'passing out from the back',
  'Defansı geçme':'beating the defence',
  'Doğru konumlanma':'correct positioning',
  'Fiziksel güç':'physical strength',
  'Gol soğukkanlılığı':'composure in front of goal',
  'Havadaki erişim':'aerial reach',
  'Hava topu hakimiyeti':'aerial dominance',
  'Hücumcuyla birebir':'one-on-one with the attacker',
  'Hücumcuyu yakalama':'catching the attacker',
  'Hızlı doğru karar':'quick, correct decisions',
  'Kritik anda gol':'goals at crucial moments',
  'Müdahale altında denge':'balance under challenge',
  'Omuz omuza mücadele':'shoulder-to-shoulder duels',
  'Ortaya iyi yükselen':'rising well to crosses',
  'Sprint patlaması':'burst of speed',
  'Şut bloklama':'blocking shots',
  'Şut kuvveti':'shooting power',
  'Topla müdahale':'tackling with the ball',
  'Topla çıkış kalitesi':'quality carrying the ball',
  'Topu sıkı tutma':'holding the ball securely',
  'Uzaktan şut isabeti':'long-shot accuracy',
  'Uzaktan şutları durdur':'stopping long shots',
  'Uzun süre odak':'sustained focus',
  'Uzun vuruşlar':'long kicks',
  'Yakın şutları kapat':'closing down close-range shots',
  'Çeviklik ve ivme':'agility and acceleration',
  'Müthiş dribbling':'superb dribbling',
  'Adam markajı':'man-marking',
  'Merkez üstünlüğü':'central dominance',
  'Orta saha üstünlüğü':'midfield dominance',
  'Kanat baskısı':'wing pressure',
  'Kapalı blok':'compact block',
  'Kontrollü oyun':'controlled play',
  'Dengeli hücum':'balanced attack',
  'Savunma ağırlıklı':'defence-oriented',
  'Savunma yapısı':'defensive structure',
  'Yoğun orta saha':'packed midfield',
  'Ani ölüm':'sudden death'
});

/* ── 12. dalga · maç anlatımı ve olaylar ── */
Object.assign(window.I18N.en, {
  'GOL':'GOAL', 'KORNERDEN GOL!':'GOAL FROM A CORNER!', 'KURTARIŞ!':'SAVE!',
  '🧤 MÜTHİŞ KURTARIŞ!':'🧤 SUPERB SAVE!', 'SARI KART':'YELLOW CARD',
  'OFSAYT · GOL İPTAL':'OFFSIDE · GOAL DISALLOWED', 'MAÇ SONU':'FULL TIME',
  'Normal Süre Bitti':'Normal Time Over', 'Uzatma Arası':'Extra Time Interval',
  'Devre Arası':'Half Time', 'İlk yarı tamamlandı.':'First half complete.',
  'Ve başlıyoruz!':'And we are under way!', 'Maç başlıyor...':'Match starting...',
  'Maç bitti':'Match over', 'Maç sona erdi.':'The match has ended.',
  'Maç 5dk sonra':'Match in 5 min', 'Sıradaki Maç':'Next Match', 'Sıradaki':'Next',
  'VAR':'VAR', 'VAR · Penaltı':'VAR · Penalty', 'VAR İncelemesi':'VAR Review',
  'Penaltı':'Penalty', 'Penaltı Kaçtı':'Penalty Missed', 'penaltı golü':'penalty goal',
  'penaltıdan gol':'goal from the penalty spot', 'penaltılar':'penalties',
  'penaltılarla':'on penalties', 'penaltı kurtarışı':'penalty save',
  'Penaltı kurtarışı':'Penalty save', 'penaltıyı kaçırdı!':'missed the penalty!',
  'Frikik golü':'Free-kick goal', 'Serbest Vuruş':'Free Kick',
  'Kafa golü':'Header goal', 'Kafa ile gol':'goal with a header',
  'Kornerden gol':'Goal from a corner', 'Köşe vuruşunda':'from the corner',
  'Kısa korner kullanıldı':'Short corner taken', 'Kale vuruşu':'Goal kick',
  'Faul Kazanıldı':'Foul Won', 'Mücadele Kazandı':'Duel Won', 'Mücadele Kaybı':'Duel Lost',
  'Pozisyon Kaçtı':'Chance Missed', 'İsabetsiz Şut':'Off Target',
  'Oyuncu Değişikliği':'Substitution', 'Zorunlu değişiklik':'Forced substitution',
  'Taktik değişikliği':'Tactical change', 'Taktik değişiklik':'Tactical change',
  'Taktik Değişti':'Tactics Changed', 'Diziliş Değişti':'Line-up Changed',
  'Sakatlık':'Injury', 'Hafif sakatlık':'Minor injury', 'Orta sakatlık':'Moderate injury',
  'Ağır sakatlık':'Serious injury', '🏥 Sakatlık İyileşti':'🏥 Injury Healed',
  'Çok Yorgun':'Very Tired', 'Tükenmiş':'Exhausted', 'Yedek kaldı':'Stayed on the bench',
  'Kadroda değil':'Not in the squad', 'sahaya alındı':'was brought on',
  'takımdan ayrıldı':'left the team', 'Takımdan ayrıldı':'Left the team',
  // ── anlatım parçaları ──
  'ağlara gönderdi!':'found the net!',
  'fileleri havalandırdı!':'rippled the net!',
  'vurdu, top ağlarda!':'shot, and it is in the net!',
  'şutunda top ağlarda':'the shot finds the net',
  'golü buldu!':'has found the goal!',
  'farkı buldu!':'has made the difference!',
  'skoru değiştirdi.':'has changed the score.',
  'fırsatı gole çevirdi.':'converted the chance.',
  'bitirdi — gol!':'finished it — goal!',
  'kafayla gol attı!':'scored with a header!',
  'Uzaktan şut!':'A shot from distance!',
  'Uzaktan çektiği şutla':'with a shot from distance',
  'üstten gönderdi':'sent it over the bar',
  'yan dışına gönderdi':'put it wide',
  'şutu auta gitti':'the shot went wide',
  'şutu yandan auta':'the shot went wide',
  'şutu üstten auta':'the shot went over',
  'şutu hedefi bulmadı':'the shot missed the target',
  'şutu kaçırdı':'missed the shot',
  'şutu direkten döndü':'the shot came back off the post',
  'direkten döndü':'came back off the post',
  'şutu bloke edildi':'the shot was blocked',
  'şutu blokladı':'blocked the shot',
  'şutunu kaleci çeldi':'the keeper parried the shot',
  'kaleci kurtardı':'the keeper saved it',
  'Kaleci çeldi, korner!':'The keeper parries — corner!',
  'Savunma kornere çeldi':'The defence deflects it for a corner',
  'topu kucakladı.':'gathered the ball.',
  'kurtardı.':'saved it.',
  'inanılmaz çıkardı!':'made an incredible save!',
  'Şahin müthiş kurtardı!':'A superb save!',
  'boş pozisyonu kaçırdı':'missed an open chance',
  'değerlendiremedi.':'could not take it.',
  'pozisyona geç çıktı':'was late to the ball',
  'topu kaptırdı.':'lost the ball.',
  'pası kesti.':'intercepted the pass.',
  'rakibini geçti.':'beat his man.',
  'rakiplerini geçiyor':'is beating his opponents',
  'topun başına geçiyor.':'steps up to take it.',
  'hava topunu kazandı.':'won the aerial duel.',
  'faul kazandı.':'won a foul.',
  'faul yaptı.':'committed a foul.',
  'sarı kart gördü.':'was booked.',
  'ofsayta düştü.':'was caught offside.',
  'Hakem bayrak kaldırdı':'The flag is up',
  'gol iptal edildi':'the goal is disallowed',
  'gol geri alındı':'the goal was ruled out',
  'frikiği barajdan döndü':'the free kick came back off the wall',
  'frikiği direğe çarptı':'the free kick hit the post',
  'frikiğinde top ağlarda':'the free kick finds the net',
  'Burak topla süzülüyor':'gliding forward with the ball',
  '🟢 Yumuşak Hakem':'🟢 Lenient Referee',
  '👥 Tenha Tribün':'👥 Sparse Crowd',
  '👥 Yoğun Tribün':'👥 Big Crowd',
  '👥 İyi Doluluk':'👥 Good Attendance',
  '🔥 Tribünler Dolu':'🔥 Packed Stands',
  '🌤️ Açık':'🌤️ Clear',
  '⛈️ Fırtınada kaydı':'⛈️ slipped in the storm',
  '❄️ Karda kaydı':'❄️ slipped on the snow',
  '🌧️ Islak zeminde kaydı':'🌧️ slipped on the wet surface',
  '— maçı izleyen yok':'— nobody is watching',
  '⭐ Senin Maçın ·':'⭐ Your Match ·',
  '👁️ Maçı İzle':'👁️ Watch Match',
  '⏩ Hızlı':'⏩ Fast',
  
  
  '⚽ Maç Günü':'⚽ Matchday',
  '⚽ Maç':'⚽ Match',
  '⚽ İlk 11':'⚽ Starting XI',
  '🪑 Yedek (maç kadrosu)':'🪑 Substitute (matchday squad)',
  'Maç Kadrosuna Al':'Add To Matchday Squad',
  '📅 Yaklaşan Maç':'📅 Upcoming Match',
  '🧪 Test Maçı':'🧪 Test Match',
  '🏆 Turnuva Maçı':'🏆 Tournament Match',
  '⚔️ Eşleşme':'⚔️ Fixture',
  '😞 Mağlubiyet':'😞 Defeat',
  'Maç sonrası nasıldın?':'How did you feel after the match?',
  '⚽ Kaleci':'⚽ Goalkeeper', '🧤 Kaleci':'🧤 Goalkeeper',
  '🛡️ Defans':'🛡️ Defence', '⚙️ Orta Saha':'⚙️ Midfield', '⚡ Forvet':'⚡ Forward',
  '⚽ Hücum':'⚽ Attack', 'Hücum Hareketi':'Attacking Movement',
  'Merkez Orta Saha':'Central Midfield', 'Defansif Orta Saha':'Defensive Midfield',
  'Gölge forvet':'Shadow striker', 'orta saha':'midfield',
  'defans oyuncusu':'defender', 'tüm mevkiler':'all positions'
});

/* ── 13. dalga · ülkeler ve ekipman ── */
Object.assign(window.I18N.en, {
  'Antigua ve Barbuda':'Antigua and Barbuda', 'Bangladeş':'Bangladesh',
  'Doğu Timor':'East Timor', 'Fildişi Sahili':'Ivory Coast', 'Güney Afrika':'South Africa',
  'Güney Kore':'South Korea', 'Güney Sudan':'South Sudan', 'Gürcistan':'Georgia',
  'Kamboçya':'Cambodia', 'Karadağ':'Montenegro', 'Kıbrıs':'Cyprus', 'Kırgızistan':'Kyrgyzstan',
  'Küba':'Cuba', 'Lihtenştayn':'Liechtenstein', 'Lübnan':'Lebanon', 'Lüksemburg':'Luxembourg',
  'Marshall Adaları':'Marshall Islands', 'Moğolistan':'Mongolia', 'Mısır':'Egypt',
  'Papua Yeni Gine':'Papua New Guinea', 'Saint Kitts ve Nevis':'Saint Kitts and Nevis',
  'Sao Tome ve Principe':'Sao Tome and Principe', 'Solomon Adaları':'Solomon Islands',
  'Trinidad ve Tobago':'Trinidad and Tobago', 'Türkmenistan':'Turkmenistan',
  'Yeni Zelanda':'New Zealand', 'Çad':'Chad', 'Çin':'China', 'Özbekistan':'Uzbekistan',
  'Ürdün':'Jordan', 'İran':'Iran', 'İzlanda':'Iceland', 'Şili':'Chile',
  '🇧🇪 Belçika':'🇧🇪 Belgium', '🇨🇭 İsviçre':'🇨🇭 Switzerland', '🇨🇿 Çekya':'🇨🇿 Czechia',
  '🇪🇸 İspanya':'🇪🇸 Spain', '🇭🇷 Hırvatistan':'🇭🇷 Croatia', '🇮🇪 İrlanda':'🇮🇪 Ireland',
  '🇮🇱 İsrail':'🇮🇱 Israel', '🇮🇹 İtalya':'🇮🇹 Italy', '🇳🇴 Norveç':'🇳🇴 Norway',
  '🇷🇸 Sırbistan':'🇷🇸 Serbia', '🇸🇪 İsveç':'🇸🇪 Sweden', '🇹🇷 Türkiye':'🇹🇷 Turkey',
  '🌍 Tüm ülkeler':'🌍 All countries', '🌍 Ülke Seç':'🌍 Choose Country',
  'Ülke ara...':'Search country...', 'Tüm Ülkeler':'All Countries', 'Tüm Ligler':'All Leagues',
  'Tüm Kupalar':'All Trophies', 'vatandaşı değil':'is not a citizen of',
  'Asyalı':'Asian', 'Farklı uyruk ·':'Different nationality ·',

  'Akıllı Oyun Eldiveni':'Smart Play Gloves', 'Analiz Gözlüğü':'Analysis Glasses',
  'Blok Aparatı':'Blocking Trainer', 'Denge Bandı':'Balance Band',
  'Elit Gol Kramponu':'Elite Scoring Boots', 'Forvet Diz Bandı':'Striker Knee Strap',
  'Golcü Bilek Sargısı':'Scorer Wrist Wrap', 'Hücum Ayak Bandı':'Attacking Foot Strap',
  'Kaptan Kol Bandı':'Captain Armband', 'Karbon Tabanlık':'Carbon Insoles',
  'Kayma Dizliği':'Sliding Knee Pads', 'Keskin Vuruş Aparatı':'Sharp Strike Trainer',
  'Konsantrasyon Bandı':'Concentration Band', 'Maç Ritüel Bandı':'Matchday Ritual Band',
  'Motivasyon Kulaklığı':'Motivation Headphones', 'Müdahale Bilekliği':'Tackling Wristband',
  'Odak Bilekliği':'Focus Wristband', 'Omuz Bandı':'Shoulder Strap',
  'Oyun Kurucu Bilekliği':'Playmaker Wristband', 'Pas Kontrol Aparatı':'Passing Trainer',
  'Savunma Tekmeliği':'Defensive Shin Guards', 'Sert Tabanlık':'Firm Insoles',
  'Soğuk Hava Eldiveni':'Cold Weather Gloves', 'Soğukkanlılık Bandı':'Composure Band',
  'Sprint Çorabı':'Sprint Socks', 'Teknik Ayak Bandı':'Technical Foot Strap',
  'Vizyon Gözlüğü':'Vision Glasses', 'Yağmur Maçı Eldiveni':'Rain Match Gloves',
  'Antrenman Merkezi':'Training Centre', 'Sağlık Merkezi':'Medical Centre',
  'Tesisleri Yükselt':'Upgrade Facilities', 'Takım Kapasitesi':'Team Capacity'
});

/* ── 13b · turnuva, ödül, kupa ── */
Object.assign(window.I18N.en, {
  'Şampiyonlar Ligi':'Champions League', '🏆 Şampiyonlar Ligi':'🏆 Champions League',
  'Dünya Kupası':'World Cup', 'Avrupa Şampiyonası':'European Championship',
  'Avrupa Turnuvası':'European Tournament', 'Avrupa Geçmişi':'European History',
  'MİLLİ TAKIMLAR KUPASI':'NATIONS CUP', 'Elit Lig':'Elite League', '🥈 Elit Lig':'🥈 Elite League',
   'Lig Geçmişi':'League History',
  'Süper Lig Şampiyonu':'Super League Champion', 'Süper Lig şampiyonu ol':'Become Super League champion',
  'Championship Şampiyonu':'Championship Winner', 'Convergence Şampiyonu':'Convergence Winner',
  'Elite Şampiyonu':'Elite Winner', 'Elite şampiyonu ol':'Become Elite champion',
  'Euro Cup Şampiyonu':'Euro Cup Winner', 'Euro Cup şampiyonu ol':'Become Euro Cup champion',
  'Klasman Şampiyonu':'Division Champion', 'Klasman şampiyonu ol':'Become division champion',
  'Eleme Grubu Şampiyonu':'Qualifying Group Winner', 'Lig şampiyonluğu':'League title',
  'Milli takıma seçil':'Get called up to the national team',
  'Finalist Ödülü':'Runner-up Prize', 'Yarı Final Primi':'Semi-final Bonus',
  'Çeyrek Final Primi':'Quarter-final Bonus', 'Son 16 Geçiş Primi':'Round of 16 Bonus',
  'Son 32 Geçiş Primi':'Round of 32 Bonus', 'Sezon Sonu Ödülü':'End of Season Reward',
  'ŞAMPİYON ÖDÜLÜ':'CHAMPION PRIZE', 'Kupa ödülü':'Trophy reward',
  'Kupa vitrini':'Trophy cabinet', 'Kupa Vitrinine Git →':'Go To Trophy Cabinet',
  'Eleme Aşamasına Git →':'Go To Knockout Stage', 'Kura Çekimi 🎲':'The Draw 🎲',
  'Tur kurası bekleniyor':'Waiting for the round draw', 'Turu Geçtin':'You Advanced',
  'Ulaştığın tur':'Round reached', 'Üst tura yükselir':'advances to the next round',
  'En son ulaşılan aşama':'Furthest stage reached', 'Bir Alt Lige Düşüş':'Relegation',
  'Bir Üst Lige Çıkış':'Promotion', '➡️ Ligde kaldın':'➡️ You stayed up',
  'EURO Grup 1':'EURO Group 1', 'EURO Grup 2':'EURO Group 2', 'EURO Grup 3':'EURO Group 3',
  'EURO Yarı Final':'EURO Semi-final', 'EURO Çeyrek Final':'EURO Quarter-final',
  'EURO Cup hazırlanıyor':'EURO Cup is being prepared', '🏆 Final':'🏆 Final', 'Final 🏆':'Final 🏆',
  'CHM Grup Aşaması Sonu':'End of CHM Group Stage',
  'CON Son 32\'ye düşer':'CON drops to the Round of 32',
  'ELI Son 32\'ye düşer':'ELI drops to the Round of 32',
  'Süper Lig 1. ve 2.':'Super League 1st and 2nd',
  '🏆 Turnuva Seç':'🏆 Choose Tournament', '⚽ Klasman Seç':'⚽ Choose Division',
  '🔍 Takım Seç':'🔍 Choose Team', '🛒 Takım Seç':'🛒 Choose Team',
  '⚽ Gol Kralı':'⚽ Top Scorer', '🎯 Asist Kralı':'🎯 Top Assists',
  'Gol Krallığı':'Top Scorers', 'Asist Krallığı':'Top Assists',
  'En Yüksek Reyting':'Highest Rating', '⭐ Sezon Reytingi':'⭐ Season Rating',
  'En Avantajlı':'Best Value', 'En İyi Değer':'Best Value',
   'Sonuçlanma oranı':'Settlement rate',
   
  '🏅 Başarımlar':'🏅 Achievements', '🌱 Genç Geliştirici':'🌱 Youth Developer',
  '🎯 Antrenör':'🎯 Coach', '🔥 Motivatör':'🔥 Motivator',
  '⚔️ Hücum Uzmanı':'⚔️ Attacking Specialist', '🛡️ Savunma Uzmanı':'🛡️ Defensive Specialist',
  '📋 Eski Okul':'📋 Old School', '📢 Yönetim':'📢 Management',
  '🏆 Lig Yönetimi':'🏆 League Management', '🏆 Yarış Komisyonu':'🏆 Race Committee',
  '🏆 Milli Takım Daveti':'🏆 National Team Call-Up', '🎁 Günlük Giriş':'🎁 Daily Login',
   'Daha Fazla Yetenek':'More Skills'
});

/* ── 13c-1 · genel durum, onay, kısa etiketler ── */
Object.assign(window.I18N.en, {
  'Anladım':'Got it', 'Anladım, teşekkürler.':'Got it, thanks.',
  'Tamam, aklımda olacak.':'OK, I will keep it in mind.', 'Önemli değil dostum.':'No problem.',
  'Estağfurullah.':'Not at all.', 'Selam! Hoşbuldum.':'Hi! Good to be here.',
  'Az önce':'Just now', 'Şimdi':'Now', 'Başlangıç':'Start', 'Belirtilmemiş':'Not specified',
  'Diğer':'Other', 'İyi':'Good', 'Süper':'Great', 'Ağır':'Heavy',
  'Yumuşak':'Soft', 'Planlı':'Planned', 'Popüler':'Popular', 'Efsane':'Legend', 'AÇIK':'OPEN', 'AÇILIŞ':'KICK-OFF',
  'GİZLE ▴':'HIDE ▴', 'GİR':'ENTER', 'YARIN':'TOMORROW',
  'BAŞARI':'ACHIEVEMENT', 'BİLGİ':'INFO', 'KUPA':'TROPHY', 
  'SONUÇ':'RESULT', 'PUAN ·':'POINTS ·', 'GELİŞİM':'PROGRESS', 'ÖZEL':'SPECIAL',
  'GÖREVDE':'IN OFFICE',  'ELİT':'ELITE', 'SEZON BİTTİ':'SEASON OVER',
  'YARIŞ TAMAMLANDI':'RACE COMPLETE', 'Haftalık Yarış Bitti':'Weekly Race Over',
  'KABUL EDİLDİ':'ACCEPTED', 'REDDEDİLDİ':'DECLINED', 'SÖZ REDDİ':'OFFER DECLINED',
  'IPTAL':'CANCEL', 'Geri al':'Undo', 'Satın al':'Buy', 'Sat ve Ayrıl':'Sell And Leave',
  'ayrıl':'leave', 'Botu Çıkar':'Remove Bot', 'Yeni Bot':'New Bot',
  'Evet, Sil':'Yes, Delete', 'Evet, Tümünü Sil':'Yes, Delete All', 'Evet, Devret':'Yes, Hand Over',
  'Evet, kaptan olsun':'Yes, make them captain', 'Evet, oy ver':'Yes, vote',
  'Evet, çekil':'Yes, withdraw', 'Hayır, kalsın':'No, keep it',
  'Hayır, mevcut kalsın':'No, keep the current one', 'Tümünü Sil?':'Delete All?',
  'Konuşmayı Sil?':'Delete Conversation?', 'Satıştan Kaldır?':'Remove From Sale?',
  '↩️ Satıştan Kaldır':'↩️ Remove From Sale', '💰 Satışa Çıkar':'💰 List For Sale',
  '— Satışa Çıkar':'— List For Sale', '✓ Fiyatı Güncelle':'✓ Update Price',
  '💸 Listemi Düzenle':'💸 Edit My Listing', 'Senin İlanın':'Your Listing',
  'senin ilanın':'your listing', 'TAKIMININ İLANI':'YOUR TEAM LISTING',
  'Kızıl':'Red-haired', 'Sarışın':'Blond', 'Sakallı':'Bearded',
  'Açık Mavi':'Light Blue', 'Camgöbeği':'Cyan', 'Yeşil':'Green', 'Tunç':'Bronze',
  'Ateş':'Fire', 'Avcı':'Hunter', 'Güven':'Trust', 'Çam ağacı':'Pine',
  'Özel An':'Special Moment', 'Eski Format Mesaj':'Legacy Format Message',
  '· Hafta':'· Week', '· en yeni üstte':'· newest first', '· ilk maç kaydı':'· first match record',
  '· oyuna katılım':'· joining the game', '· serbest, ödenmez':'· free, not paid',
  '· tüm aşamalar':'· all stages', '· ⏱ saati geçti':'· ⏱ time has passed',
   'üye ·':'member ·', '→ şimdi':'→ now',
  'kaldı':'left', 'kişi':'people', 'kazanç':'winnings', 'piyasa değeri':'market value',
  'sözleşme':'contract',  'muhteşem':'superb', 'nasıl':'how',
  'olduğu gibi':'as is', 'olası':'possible', 'güzel oyna':'play well', 'iyi maç':'good game',
  'günaydın':'good morning', 'iyi günler':'good day', 'iyi akşamlar':'good evening',
  'teşekkür':'thanks', 'sağ ol':'thanks', 'sağol':'thanks', 'arkadaşını':'your friend',
  'bu kişi':'this person', 'bu aday':'this candidate', 'gerçek)':'real)',
  'altına inemez':'cannot go below', 'alıcı takıma':'to the buying team', 'baldır':'calf',
  'milli takım':'national team', 'milli takımlar':'national teams', 'milli takımı':'national team of',
  'Milli Stadı':'National Stadium', 'takım sahibi':'team owner', 'maç günü':'matchday',
  'en üst kademe':'top tier', 'orta kademe':'mid tier', 'üst lig':'upper division',
  'eşleşme bekliyor':'awaiting a fixture'
});

/* ── 13c-2 · yetki, takım, federasyon durumları ── */
Object.assign(window.I18N.en, {
  'Adaylıktan Çekil':'Withdraw Candidacy', 'Adaylıktan çekildin':'You withdrew your candidacy',
  'Aday seçilmedi':'No candidate selected', 'Kaptanlığı Devret':'Hand Over Captaincy',
  'Kaptanlığı Bota Devret':'Hand Captaincy To A Bot', 'Kaptan Oylaması':'Captain Vote',
  'Formasyon Oylaması':'Formation Vote', 'Katılma Talebi':'Join Request',
  'Katılım hakkı kazandın':'You have qualified', '🚀 Hemen Katıl':'🚀 Join Now',
  '⭐ Bu Takıma Katıl':'⭐ Join This Team', '✅ Katıldın!':'✅ You joined!',
  '✅ Zaten Bu Takımdasın':'✅ You are already in this team', 'Zaten Takımda':'Already In The Team',
  'Zaten milli takımda':'Already in the national team', 'Takımın Yok':'You Have No Team',
  'Takımın yok':'You have no team', 'Takımın yok.':'You have no team.',
  'Bir takımda değilsin.':'You are not in a team.', 'Takım satıldı':'Team sold',
  '🚪 Takımdan ayrıldın.':'🚪 You left the team.', 'Takım Uyumsuz':'Team Mismatch',
  'Yetki Yok':'No Permission', 'Yetki yok':'No permission', 'Yetkin Yok':'No Permission',
  'Yetkin yok':'No permission', 'yetki hatası':'permission error',
  'Bu maça yetkin yok':'You have no authority in this match',
  '⚠️ Kaptan ayrılamaz':'⚠️ The captain cannot leave',
  'Federasyon Başkanı':'Federation President', 'Federasyon Yardımcısı':'Federation Assistant',
  'Yardımcı Kaptan':'Assistant Captain', 'Yrd. Başkan':'Vice President',
  '👑 Başkan':'👑 President', '👑 Yeni kaptan:':'👑 New captain:', 'Başkan:':'President:',
  'Eski başkan':'Former president', 'yardımcılıktan alındı':'was removed as assistant',
  '🗳️ Oylama Sonuçlandı':'🗳️ Voting Closed', '🗳️ Seçim Adayları':'🗳️ Election Candidates',
  'Seçim Sonuçları 🏛️':'Election Results 🏛️', '🔒 Seçim Günü Değil':'🔒 Not An Election Day',
  'Oyuncu Bulunamadı':'Player Not Found', 'Oyuncu bulunamadı':'Player not found',
  'Oyuncu kadroda yok':'Player is not in the squad', 'Oyuncu seçili değil.':'No player selected.',
  'Oyuncu uyruğu belirsiz':'Player nationality unknown', 'İsimsiz Oyuncu':'Unnamed Player',
  'Bu oyuncu bot değil.':'This player is not a bot.',
  'Bu oyuncu çıkarılamaz':'This player cannot be removed',
  'Bu pozisyonda yer yok':'No room in this position',
  'Eklenecek oyuncu yok':'No player to add', 'pozisyonunda yedek yok':'no substitute in that position',
  'Alt mevki seçin.':'Choose a secondary position.', 'Mevki seçin.':'Choose a position.',
  'Mevki değiştirilemedi.':'Could not change position.', 'Uyruk seçin.':'Choose a nationality.',
  'Yaş aralığı seçin.':'Choose an age range.', 'Forma numaranız':'Your shirt number',
  'Numara değişmedi:':'Number unchanged:', 'Forma rengi değişimi':'Kit colour change',
  'İlk 11 tamamlanmalı (':'The starting XI must be complete (',
  'Bu sensin':'This is you', 'Senin Takımın':'Your Team', 'Bir oyuncu':'A player',
  'Bilinmeyen Kullanıcı':'Unknown User', 'Serbest oyuncu':'Free agent',
  'Sözleşmesiz oyuncular':'Players without contracts',
  'Slotlar yer değiştirdi':'Slots swapped', 'Mevcut değerle aynı.':'Same as the current value.',
  'milli takıma alındı':'was called up to the national team',
  'Sezon devam ediyor':'Season in progress', 'Yeni sezon başlayacak':'A new season will begin',
  'Ara Dönem':'Interim Period', '📋 Kadro Dışı':'📋 Out Of Squad',
  '📄 Sözleşme':'📄 Contract', '📈 Gelişim':'📈 Progress', 'Antrenmana Başla':'Start Training',
  'Antrenman Atlama':'Skip Training', 'Hazırlık...':'Preparing...',
  'Bütçe Hareketleri':'Budget Activity', 'Elmas Hareketleri':'Diamond Activity',
  'Kasaya bağış':'Treasury donation', 'Pazar satışı:':'Marketplace sale:',
  'Piyasa değeri:':'Market value:', 'dolabına eklendi!':'added to your wardrobe!',
  'dolaba çıkarıldı':'moved to the wardrobe', 'pazara çıkarıldı · 💎':'listed on the market · 💎',
  'satıştan kaldırıldı':'removed from sale', 'kilidi açıldı!':'unlocked!',
  'Kullanım Koşulları':'Terms of Use', 'Şikayet':'Complaint', 'İstek':'Request',
  'Uzaklaştırma':'Suspension', 'Süresiz (kalıcı engel)':'Indefinite (permanent ban)'
});

/* ── 13c-3 · hata ve sistem mesajları ── */
Object.assign(window.I18N.en, {
   'Geçmiş Tarih':'Past Date', 'Tarih geçersiz':'Invalid date',
  'Tarih çok ileride':'Date too far ahead', 'Geçersiz tarih':'Invalid date',
  'Geçersiz Süre':'Invalid Duration', 'Geçersiz formasyon':'Invalid formation',
   'Geçersiz mevki.':'Invalid position.',
  'Geçerli bir tutar gir.':'Enter a valid amount.', '⚠️ Geçersiz':'⚠️ Invalid',
  'Maç saati geçmiş':'Kick-off time has passed', 'Maç bulunamadı':'Match not found',
  'Maç verisi bulunamadı':'Match data not found', 'Maç verisi eksik':'Match data missing',
  'Maç ekranı açılamadı':'Could not open the match screen',
  'Bu görünümde maç yok':'No matches in this view', 
  'Transfer Dönemi Kapalı':'Transfer Window Closed', 'Transfer hatası.':'Transfer error.',
  'Teklif bulunamadı.':'Offer not found.', 'Alıcı bulunamadı.':'Buyer not found.',
  'İlan bulunamadı.':'Listing not found.', 'İlan geri alınamadı.':'Could not withdraw the listing.',
  'Bu ilan zaten kapalı.':'This listing is already closed.',
  'Item bulunamadı.':'Item not found.', 'Bu item zaten sende.':'You already own this item.',
  'Bu item':'This item', 'Satın alınamadı.':'Could not complete the purchase.',
  'Bu paket tanınmıyor.':'This pack is not recognised.', 'Ürün tanınmıyor.':'Product not recognised.',
  '❌ Stok Yok':'❌ Out Of Stock', 'Yetersiz Elmas':'Not Enough Diamonds',
  'Yetersiz elmas.':'Not enough diamonds.', 'Yeterli bakiyen yok.':'Your balance is too low.',
  '❌ Bakiye düşülemedi.':'❌ Could not debit the balance.',
  'Ödeme İşleniyor':'Payment In Progress', 'Ödeme Tamamlanamadı':'Payment Could Not Be Completed',
  'Ödeme başlatılamadı.':'Could not start the payment.', '❌ Ödeme yapılamadı.':'❌ Payment failed.',
  '💳 Ödeme hazırlanıyor…':'💳 Preparing payment…', '⏳ Satın alınıyor…':'⏳ Purchasing…',
  '⏳ Transfer işleniyor…':'⏳ Processing transfer…', '⏳ İlan geri alınıyor…':'⏳ Withdrawing listing…',
  'Ödendi':'Paid', 
   
   
   
   'Maaş Hesaplanamadı':'Wage Could Not Be Calculated',
  'Bağlantı Hatası':'Connection Error', '❌ Bağlantı yok':'❌ No connection',
  'Sunucuya ulaşılamadı.':'Could not reach the server.', 'sunucu hatası':'server error',
  'Veritabanı Hatası':'Database Error', 'Oturum Hazır Değil':'Session Not Ready',
  'Oturum yok':'No session', 'Önce giriş yapmalısın':'You must sign in first',
  'Giriş yapılıyor...':'Signing in...', 'Giriş hatası:':'Sign-in error:',
  'Kayıt hatası:':'Registration error:', 'Kayıt başarısız.':'Registration failed.',
  'Kayıt yok':'No record', 'Şifreler eşleşmiyor.':'The passwords do not match.',
  'Şifremi Unuttum':'Forgot Password', 'Sıfırlama bağlantısı':'Reset link',
  'adresine gönderildi.':'has been sent to', 'İşlem':'Action',
  'İşlem kaydedilemedi':'Could not save the action',
  'Güncellenemedi:':'Could not update:', 'Güncelleniyor…':'Updating…',
  'Devir başarısız.':'Hand-over failed.', 'Devir başarısız:':'Hand-over failed:',
  'Ayrılma başarısız:':'Could not leave:', 'Kov başarısız:':'Could not release:',
  'Mesaj boş olamaz!':'The message cannot be empty!', 'Mesaj çok uzun.':'The message is too long.',
  'Mesaj gönderilemedi':'Could not send the message', 'Mesaj gönderilemedi.':'Could not send the message.',
  'Mesaj gönderilemedi:':'Could not send the message:', 'Mesajlaşma':'Messaging',
  'Yeni mesaj var':'You have a new message', 'Henüz mesaj yok':'No messages yet',
  'Gönderi bulunamadı':'Post not found', 'Gönderilemedi:':'Could not send:',
  'Henüz paylaşımı yok.':'No posts yet.', 'Gönderileri':'Posts', 'Gönderilerin':'Your posts',
  'Paylaşılamadı':'Could not post', '❌ Paylaşılamadı':'❌ Could not post',
  '❌ Paylaşılamadı:':'❌ Could not post:', '🗑️ Gönderi silindi':'🗑️ Post deleted',
  '🗑️ İlan kaldırıldı.':'🗑️ Listing removed.', 'Beğeni kaydedilemedi':'Could not save the like',
  'CSC Media hazır değil':'CSC Media is not ready',
  'Sohbet doğrulanamadı.':'Could not verify the chat.', '❌ Mesaj bulunamadı':'❌ Message not found',
  '❌ Oyuncu kimliği eksik':'❌ Player ID missing',
  '❌ Talep gönderilemedi':'❌ Could not send the request',
  '📤 Talep Gönderildi':'📤 Request Sent', '🎭 Avatar güncellendi!':'🎭 Avatar updated!',
  'takvime yazılamadı:':'could not be written to the calendar:',
  '💎. Takım pazara döner.':'💎. The team returns to the market.'
});

/* ── 14. dalga · oyuncu adıyla birleşik olay desenleri ──────────────
   "Ahmet Yılmaz maç kadrosuna alındı" gibi metinler sözlükle
   eşleşmez; ad değişken. Bu desenler adı olduğu gibi bırakıp
   çevresindeki Türkçeyi çevirir.
   ─────────────────────────────────────────────────────────────────── */
window.I18N_PATTERNS.en.push(
  [/^(.+?) maç kadrosuna alındı$/,        '$1 was added to the matchday squad'],
  [/^(.+?) maç kadrosundan çıkarıldı$/,   '$1 was removed from the matchday squad'],
  [/^(.+?) yedek kadroya alındı$/,        '$1 was moved to the bench'],
  [/^(.+?) kadrodan çıkarıldı$/,          '$1 was removed from the squad'],
  [/^(.+?) takımdan ayrıldı$/,            '$1 left the team'],
  [/^(.+?) yeni kaptan oldu\.$/,          '$1 is the new captain.'],
  [/^(.+?) yardımcı kaptan oldu\.$/,      '$1 became assistant captain.'],
  [/^(.+?) sarı kart gördü$/,             '$1 was booked'],
  [/^(.+?) sarı kart gördü\.$/,           '$1 was booked.'],
  [/^(.+?) ofsayta düştü$/,               '$1 was caught offside'],
  [/^(.+?) ofsayta düştü\.$/,             '$1 was caught offside.'],
  [/^(.+?) faul yaptı$/,                  '$1 committed a foul'],
  [/^(.+?) faul yaptı\.$/,                '$1 committed a foul.'],
  [/^(.+?) faul kazandı\.$/,              '$1 won a foul.'],
  [/^(.+?) topu kaptırdı\.$/,             '$1 lost the ball.'],
  [/^(.+?) pası kesti\.$/,                '$1 intercepted the pass.'],
  [/^(.+?) rakibini geçti\.$/,            '$1 beat his man.'],
  [/^(.+?) hava topunu kazandı\.$/,       '$1 won the aerial duel.'],
  [/^(.+?) topu kucakladı\.$/,            '$1 gathered the ball.'],
  [/^(.+?) kurtardı\.$/,                  '$1 saved it.'],
  [/^(.+?) korner kazandı$/,              '$1 won a corner'],
  [/^(.+?) sakatlandı$/,                  '$1 is injured'],
  [/^(.+?) yerde kaldı — oyun durdu$/,    '$1 is down — play has stopped'],
  [/^(.+?) oyuna girdi \((.+?)\)$/,       '$1 came on ($2)'],
  [/^(.+?) oyuncu yorgun$/,               '$1 player is tired'],
  [/^(.+?) cezası bitti$/,                '$1 suspension is over'],
  [/^(.+?) şutunu çevirdi$/,              '$1 turned the shot away'],
  [/^(.+?)'in şutu direkten döndü!$/,     '$1’s shot came back off the post!'],
  [/^(.+?)'ın şutu direkten döndü!$/,     '$1’s shot came back off the post!'],
  [/^(.+?) topla özgürce sürüyor$/,       '$1 is driving forward freely'],
  [/^(.+?) topla süzülüyor$/,             '$1 is gliding forward with the ball'],
  [/^(.+?)'un vuruşu direğe çarptı!$/,    '$1’s strike hit the post!'],
  [/^(.+?)'nin vuruşu direğe çarptı!$/,   '$1’s strike hit the post!'],
  [/^(.+?) vurdu — (.+?) kurtardı$/,      '$1 shot — $2 saved it'],
  [/^(.+?) milli takımdan çıkarılacak\..*$/, '$1 will be dropped from the national team. Remember to call up a replacement.'],
  [/^(.+?) Milli Takım kadrosuna eklenecek$/, '$1 will be added to the national team squad'],
  [/^(.+?) kasasına$/,                    'to the treasury of $1'],
  [/^(.+?) kazananı$/,                    'winner of $1'],
  [/^(.+?) ŞAMPİYONU!$/,                  '$1 CHAMPION!'],
  [/^(.+?) Şampiyonu$/, m => (window.I18N.en[m[1]] || m[1]) + ' Champion'],
  [/^(.+?) okunmamış mesaj$/,             '$1 unread messages'],
  [/^(.+?) kişi maçı izliyor$/,           '$1 people watching the match'],
  [/^(.+?) oyuncu sahada$/,               '$1 players on the pitch'],
  [/^(.+?) oyuncu satışta$/,              '$1 players for sale'],
  [/^(.+?) oyuncu kapasitesi$/,           '$1 player capacity'],
  [/^(.+?) sözleşmesiz oyuncu$/,          '$1 players without a contract'],
  [/^(.+?) zaten dolabında\..*$/,         '$1 is already in your wardrobe. You cannot buy the same item twice.'],
  [/^(.+?) ülkesinden henüz gönderi yok\.$/, 'No posts from $1 yet.'],
  [/^(.+?) başarımı tamamladın\.$/,       'You completed the $1 achievement.'],
  [/^Bugün (.+?) ile maç var!$/,          'You have a match against $1 today!'],
  [/^Gün (\d+) hediyesi: (.+)$/,          'Day $1 gift: $2'],
  [/^Grup (\d+) · (\d+)\. Sıra$/,         'Group $1 · Rank $2'],
  [/^Grup (\d+)$/,                        'Group $1'],
  [/^Final: (\d+) - (\d+)$/,              'Final: $1 - $2'],
  [/^Final Sıralaman: (\d+)\. \((.+)\)$/, 'Your final position: $1 ($2)'],
  [/^(\d+)\. Hafta Lig Maçı$/,            'Week $1 League Match'],
  [/^(\d+)\. MAÇ GÜNÜ$/,                  'MATCHDAY $1'],
  [/^(\d+)\. Sezon Seçim Sonuçları$/,     'Season $1 Election Results'],
  [/^(\d+)\/(\d+) oynandı$/,              '$1/$2 played'],
  [/^Eş zamanlı (\d+) antrenman$/,        '$1 simultaneous sessions'],
  [/^En fazla (\d+) yardımcı kaptan seçilebilir$/, 'At most $1 assistant captains can be chosen'],
  [/^En iyi (\d+) oyuncu listede$/,       'Top $1 players in the list'],
  [/^\+(\d+) puan$/,                      '+$1 points'],
  [/^\+(\d+) bonus enerji\/gün$/,         '+$1 bonus energy/day'],
  [/^\+%(\d+) hücum$/,                    '+$1% attack'],
  [/^\(\+(\d+) seviye!\)$/,               '(+$1 levels!)'],
  [/^Antrenman: (.+)$/,                   'Training: $1'],
  [/^Asist: (.+)$/,                       'Assists: $1'],
  [/^Eski: (.+)$/,                        'Old: $1'],
  [/^Görev ödülü: (.+)$/,                 'Mission reward: $1'],
  [/^Beklenen Hava: (.+)$/, m => 'Expected weather: ' + (window.I18N.en[m[1]] || m[1])],
  [/^Formasyon değişti: (.+)$/,           'Formation changed: $1'],
  [/^Formasyon (.+) olarak değiştirildi\.$/, 'Formation changed to $1.'],
  [/^Formasyonu (.+) olarak değiştirelim mi\?$/, 'Shall we change the formation to $1?'],
  [/^Başlangıç Kasası: (.+)$/,            'Starting treasury: $1'],
  [/^Başlatan: (.+?) · Toplam (\d+) oy$/, 'Started by $1 · $2 votes in total'],
  [/^Bildirim Gönderildi — (.+)$/,        'Notification Sent — $1'],
  [/^GOL! (.+)$/,                         'GOAL! $1'],
  [/^Gol! (.+)$/,                         'Goal! $1']
);

/* ── 15. dalga · doğrulama ve hata mesajları ── */
Object.assign(window.I18N.en, {
  'Ad 2-32 karakter olmalı.':'The name must be 2–32 characters.',
  'Ad soyad alanını doldurun.':'Please fill in the full name field.',
  'Ad yalnızca harf, boşluk, tire ve kesme işareti içerebilir.':'The name may only contain letters, spaces, hyphens and apostrophes.',
  'Ad-soyad sadece harf içerebilir (rakam, nokta, tire vb. yasak).':'The full name may only contain letters (no digits, dots, hyphens etc.).',
  'E-posta ve şifre gerekli.':'E-mail and password are required.',
  'E-posta, ad ve kullanıcı adı gerekli.':'E-mail, name and username are required.',
  'Geçerli bir e-posta adresi girin.':'Please enter a valid e-mail address.',
  'Geçerli bir e-posta adresi yaz.':'Please enter a valid e-mail address.',
  'Geçerli bir kullanıcı adı gir.':'Please enter a valid username.',
  'Geçersiz oyuncu kimliği.':'Invalid player ID.',
  'Form alanlarını kontrol et':'Check the form fields',
  'Hesabınız oluşturuluyor...':'Creating your account...',
  'Henüz kayıtlı kullanıcı yok.':'No registered users yet.',
  'Giriş başarısız (kullanıcı yok)':'Sign-in failed (user not found)',
  'Gelen kutusunu ve spam klasörünü kontrol et.':'Check your inbox and spam folder.',
  'Bağlantının süresi dolmuş. Giriş ekranından yeniden sıfırlama iste.':'The link has expired. Request a new reset from the sign-in screen.',
  'Hesabın kalıcı olarak silindi. Oyun yeniden başlatılıyor.':'Your account has been permanently deleted. Restarting the game.',
  'Bağlantı kurulamadı, tekrar dene.':'Could not connect, please try again.',
  'Bağlantı yok, tekrar dene.':'No connection, please try again.',
  'Bağlantı yok, sayfayı yenile.':'No connection, refresh the page.',
  'Bağlantı yok. Sayfayı yenile.':'No connection. Refresh the page.',
  'Bakiye değişti, tekrar dene':'Your balance changed, please try again',
  'Bakiye düşülemedi (cüzdan hatası).':'Could not debit the balance (wallet error).',
  'Cüzdan bakiyesi yetersiz':'Insufficient wallet balance',
  'Cüzdan işlemi başarısız.':'Wallet transaction failed.',
  'Ayrılma kaydedilemedi, tekrar dene.':'Could not save your departure, please try again.',
  'Dil dosyası indirilemedi, bağlantını kontrol et.':'Could not download the language file, check your connection.',
  'Aynı isimde birden çok oyuncu var, transfer yapılamadı.':'There is more than one player with this name; the transfer could not be made.',
  
  'Aynı türde bir oylama zaten aktif. Bekleyin veya iptal edin.':'A vote of this type is already open. Wait or cancel it.',
  'Bu oylamada zaten oy kullandın':'You have already voted in this poll',
  'Bu talebe zaten karar verilmiş.':'This request has already been decided.',
  'Bu transfer zaten tamamlanmış.':'This transfer has already been completed.',
  'Bu ödülü zaten topladın.':'You have already claimed this reward.',
  'Bu ilan sana ait değil.':'This listing is not yours.',
  'Bu gönderiyi silemezsin':'You cannot delete this post',
  'Bu istek mesajında kullanıcı ID yok':'This request message has no user ID',
  'Bu item az önce başkası tarafından alındı.':'Someone else just bought this item.',
  'Bu takım az önce başkası tarafından alındı.':'Someone else just bought this team.',
  'Bu takımın artık bir sahibi var.':'This team now has an owner.',
  'Bu takım satın alınmadı, satış yapılamaz.':'This team was not purchased, so it cannot be sold.',
  'Bu takımın kaptanı değilsin':'You are not the captain of this team',
  'Bu takımın henüz manifestosu yazılmadı.':'This team has not written a manifesto yet.',
  'Henüz manifesto yazılmadı':'No manifesto written yet',
  'Bu işlem sadece kaptana özeldir.':'This action is for the captain only.',
  'Bu özelliği sadece kaptan ve yardımcı kaptan kullanabilir':'Only the captain and assistant captain can use this feature',
  'Bu teklifi kabul etme yetkin yok.':'You do not have permission to accept this offer.',
  'Bu oyuncu artık takımında değil.':'This player is no longer in your team.',
  'Bu oyuncu bu ülkenin uyruğunda değil':'This player does not hold this nationality',
  'Bu oyuncu yardımcı değil.':'This player is not an assistant.',
  'Bu oyuncu zaten kaptan.':'This player is already the captain.',
  'Bu oyuncu zaten yardımcı.':'This player is already an assistant.',
  'Bu oyuncu zaten takımda':'This player is already in the team',
  'Bu oyuncu zaten ilk 11\'de':'This player is already in the starting XI',
  'Bu oyuncu zaten yedekte':'This player is already on the bench',
  'Bu oyuncu zaten oyundan çıktı':'This player has already been substituted',
  'Bu oyuncu oyundan çıktı (':'This player has left the pitch (',
  'Bu oyuncunun bağlı bir kullanıcı hesabı yok, mesaj gönderilemez.':'This player has no linked user account, so no message can be sent.',
  
  
  'Bu sezon lig verisi bulunamadı':'No league data found for this season',
  
  
  
  'Geçmiş bir tarih seçemezsin':'You cannot pick a past date',
  'Bu slot kilitli. Önce slotu aç.':'This slot is locked. Unlock it first.',
  'Dolabın dolu. Önce bir item çıkar.':'Your wardrobe is full. Remove an item first.',
  'Dolabında 10 item var. Önce bir item satışa çıkar.':'You have 10 items in your wardrobe. List one for sale first.',
  'Dolabında 10 item var (max kapasite). Yeni item satın almadan önce dolaptan bir item satışa çıkar veya pazarda sat.':'You have 10 items in your wardrobe (maximum). Before buying a new one, list or sell an item from the wardrobe.',
  'Bu yetenek için zaten aktif antrenman var!':'There is already an active session for this skill!',
  'Bu yetenek MAX seviyede (150).':'This skill is at MAX level (150).',
  'Antrenman henüz bitmedi!':'The training session is not finished yet!',
  'Enerjin Doldu — Antrenman Zamanı':'Your Energy Is Full — Time To Train',
  'Aktif yenilenebilir sözleşmen yok':'You have no contract eligible for renewal',
  'Bonservis bedeli bu oyuncu için fazla yüksek.':'The transfer fee is too high for this player.',
  'Bir değer gir (1.000 - 500.000.000 €).':'Enter a value (1,000 – 500,000,000 €).',
  
  'Eşleşen kullanıcı bulunamadı.':'No matching user found.',
  'Henüz bir takımın yok. Önce takım satın al ya da bir takıma katıl.':'You do not have a team yet. Buy one or join a team first.',
  'Henüz paylaşım yapmadın.':'You have not posted anything yet.',
  'Hesabın, takımın veya bir işlemle ilgili talebini yaz.':'Write your request about your account, team or a transaction.',
  'Hesabından para çekilmedi':'No money was taken from your account',
  'Elmaslar birkaç dakika içinde yatacak':'The diamonds will arrive within a few minutes',
  'Bu genelde birkaç dakika içinde kendiliğinden düzelir — mağaza sayfasını':'This usually resolves itself within a few minutes — the shop page',
  'Hesap oluşturuldu ama oyuncu kaydın hazırlanamadı. Birkaç saniye sonra':'The account was created but your player record could not be prepared. In a few seconds',
  'Inbox\'ı kontrol et — bazı mesajlar yanıt bekliyor':'Check your inbox — some messages are waiting for a reply',
  'Haftalık turnuva sonuçlandı, sıralamayı gör':'The weekly tournament has finished — see the standings',
});

/* ── 16. dalga · turnuva açıklamaları, maç anlatımı, bot diyalogları ── */
Object.assign(window.I18N.en, {
  '1-2. Sıra: Son 16\'ya yükselir (Şampiyonlar yolu)':'1st–2nd: advance to the Round of 16 (Champions path)',
  '1-2. Sıra: Son 32\'ye yükselir (Convergence yolu)':'1st–2nd: advance to the Round of 32 (Convergence path)',
  '1-2. Sıra: Son 32\'ye yükselir (Elite yolu)':'1st–2nd: advance to the Round of 32 (Elite path)',
  '3-4. Sıra: Convergence Son 32\'ye düşer':'3rd–4th: drop to the Convergence Round of 32',
  '3-4. Sıra: Elite Son 32\'ye düşer':'3rd–4th: drop to the Elite Round of 32',
  '3-6. Sıra: Elenir (alt turnuva yok)':'3rd–6th: eliminated (no lower tournament)',
  '8 grubun 1. ve 2.\'leri Son 16\'ya yükselir (16 takım). Final hariç tüm turlar çift maçlıdır (ev+deplasman, toplam skor).':'The top two from the 8 groups advance to the Round of 16 (16 teams). Every round except the final is two-legged (home and away, on aggregate).',
  '8 grubun ilk 2\'si Son 16\'ya yükselir. Her tur tek maç eleme (berabere durumunda penaltı).':'The top two from the 8 groups advance to the Round of 16. Every round is a single-leg knockout (penalties if drawn).',
  'CON grupların 1-2\'leri (16) + ELI gruplarının 3-4\'leri (16) = 32 takım Son 32\'de buluşur. Final hariç tüm turlar çift maçlıdır.':'The CON group winners and runners-up (16) plus the ELI third and fourth places (16) make up the 32 teams in the Round of 32. Every round except the final is two-legged.',
  'ELI grupların 1-2\'leri (16) + CHM gruplarının 3-4\'leri (16) = 32 takım Son 32\'de buluşur. Final hariç tüm turlar çift maçlıdır.':'The ELI group winners and runners-up (16) plus the CHM third and fourth places (16) make up the 32 teams in the Round of 32. Every round except the final is two-legged.',
  'Her ülkenin Süper Lig 1. ve 2. sırası (32×2=64 takım)':'The 1st and 2nd placed teams from each country’s Super League (32×2 = 64 teams)',
  'Her ülkenin Süper Lig 1. ve 2. sırası (32×2=64 → Play-Off → 32 takım)':'The 1st and 2nd from each country’s Super League (32×2 = 64 → Play-Off → 32 teams)',
  'Her ülkenin Süper Lig 3. ve 4. sırası (32×2=64 takım)':'The 3rd and 4th placed teams from each country’s Super League (32×2 = 64 teams)',
  'Her ülkenin Süper Lig 3. ve 4. sırası (32×2=64 → PO1 → PO2 → 32 takım)':'The 3rd and 4th from each country’s Super League (32×2 = 64 → PO1 → PO2 → 32 teams)',
  'Her ülkenin Süper Lig 5. ve 6. sırası (32×2=64 takım)':'The 5th and 6th placed teams from each country’s Super League (32×2 = 64 teams)',
  'Her ülkenin Süper Lig 5. ve 6. sırası (32×2=64 → PO1 → PO2 → 32 takım)':'The 5th and 6th from each country’s Super League (32×2 = 64 → PO1 → PO2 → 32 teams)',
  'Eleme turu fikstürü, grup aşaması tamamlandığında otomatik oluşturulacak.':'The knockout fixtures will be generated automatically once the group stage is complete.',
  'Gruplarını tamamlayan takımlar elemeye yükseldi. Rakipler, üst lig grupları bittikçe eşleştirilecek.':'Teams that finished their groups have advanced to the knockout stage. Opponents will be paired as the higher-tier groups conclude.',
  'EURO Cup sezon içinde kurulur.':'The EURO Cup is set up during the season.',
  'EURO Final & Sezon Sonu':'EURO Final & End of Season',
  'CHM Finali 🏆 · Lig Sonu':'CHM Final 🏆 · End of League',
  'CON/ELI Grup Aşaması Sonu':'End of the CON/ELI Group Stage',
  'Avrupa Play-off · Sezon Başı':'European Play-off · Start of Season',
  'Avrupa Yarı Final Sonrası':'After the European Semi-finals',
  'Avrupa kupalarına katıl':'Qualify for the European competitions',
  'Avrupa kupasına katılmadı':'Did not enter a European competition',
  'Federasyon Seçimi · CON MD1':'Federation Election · CON MD1',
  'Championship şampiyonu ol':'Become Championship winner',
  'Convergence şampiyonu ol':'Become Convergence winner',
  'Bu günlerde lig maçları oynanmaz. Takımlar transfer pazarı açık kalır;':'No league matches are played on these days. The transfer market stays open for teams;',
  'Ev sahibi maçlarda bilet geliri sağlayan taraftar kapasitesi. Süper Lig\'de €25/bilet, alt liglerde daha az.':'The crowd capacity that generates ticket income in home matches. €25 per ticket in the Super League, less in the lower divisions.',
  'Bilet satışı gelirlerini yüzdelik olarak artırır.':'Increases ticket sale income by a percentage.',
  'Günlük 450 enerjiye ek, takımdaki tüm oyunculara bonus enerji sağlar.':'On top of the daily 450 energy, gives bonus energy to every player in the team.',
  'Aynı anda kaç oyuncunun yetenek çalışabileceğini belirler.':'Determines how many players can train a skill at the same time.',
  'Bu davet zorunludur — milli takım maçlarında oynamakla yükümlüsünüz.':'This call-up is compulsory — you are obliged to play in the national team matches.',
  'Adaylıktan çekilmek istediğinden emin misin? Çekildikten sonra tekrar aday olabilirsin (oylama başlamadan önce).':'Are you sure you want to withdraw your candidacy? You can stand again afterwards (before voting opens).',
  'Bu botu takımdan çıkarmak istediğine emin misin?':'Are you sure you want to remove this bot from the team?',
  'Ceza sahasında konumlanma':'positioning in the box',
  'Ayakla Oyun Kurma':'Distribution With Feet',

  // ── maç anlatımı ──
  'Düdük çalındı, maç başladı!':'The whistle goes — we are under way!',
  'Düdük çaldı! Maç sona erdi!':'The whistle blows! The match is over!',
  '90 dakika bitti — sahadan final skoru!':'90 minutes are up — that is the final score!',
  'Devre bitti. Soyunma odası konuşmaları kritik olacak.':'Half time. The dressing-room talk will be crucial.',
  'Defansın son müdahalesi kornere gitti.':'The defence’s last-ditch challenge went out for a corner.',
  'Direkten döndü! İsmail çok yakındı':'Off the post! So close',
  'Geç müdahale — İstanbul\'a sarı kart':'A late challenge — a yellow card',
  'Asist yaptı':'Provided an assist',
  'Boşta · Serbest Transfer':'Free · Free Transfer',

  // ── bot diyalogları ──
  'Anladım, takım için değerlendiririm.':'Understood, I will consider it for the team.',
  'Antrenmanda detaylı anlatırım.':'I will explain in detail at training.',
  'Antrenmandan sonra detaylı konuşalım.':'Let us talk properly after training.',
  'Antrenmanlar yoğun ama keyifli.':'Training is intense but enjoyable.',
  'Bu konuda yönetimle görüşeceğim.':'I will speak to the management about this.',
  'Bu konuyu sonra konuşalım istersen.':'Let us discuss this later if you like.',
  'Doğru söylüyorsun, üzerinde duracağım.':'You are right, I will work on it.',
  'Düşüneyim, sonra dönerim sana.':'Let me think about it and get back to you.',
  'Eyvallah, görüşmek üzere.':'Cheers, see you soon.',
  'Eyvallah, takım çalışması her şey.':'Cheers — teamwork is everything.',
  'Form üzerinde çalışıyorum, iyi gidiyor.':'I am working on my form and it is going well.',
  'Görüşün için teşekkürler, dikkate alacağım.':'Thanks for your input, I will take it on board.'
});

/* ── 17. dalga · maç anlatımı (sabit cümleler) ── */
Object.assign(window.I18N.en, {
  '⏰ Maç başlamayı bekliyor...':'⏰ Waiting for kick-off...',
  '🚀 Maç yeni başladı, takımlar tempoyu yakalıyor.':'🚀 The match has just started; the teams are finding their rhythm.',
  '⚽ İlk yarı — temkin ve gözlem dönemi.':'⚽ First half — a cautious, watchful spell.',
  '🔥 İlk yarı sonu yaklaşıyor, baskılar artıyor.':'🔥 The end of the first half is near and the pressure is building.',
  'İlk 45 dakika tamamlandı.':'The first 45 minutes are complete.',
  '📢 İLK YARI BİTTİ. Devre arası başladı.':'📢 HALF TIME. The interval has begun.',
  '☕ Devre arası — oyuncular dinleniyor.':'☕ Half time — the players are resting.',
  '⚡ İkinci yarı — taktiksel hamleler yapılıyor.':'⚡ Second half — tactical moves are being made.',
  '🎯 Son düzlük — her saniye değerli.':'🎯 The final stretch — every second counts.',
  '🏁 MAÇ BİTTİ. Hakem son düdüğü çaldı.':'🏁 FULL TIME. The referee has blown the final whistle.',
  '⏰ Eşitlik bozulmadı! Uzatma devreleri başlıyor.':'⏰ Still level! Extra time is under way.',
  '⏰ UZATMA BAŞLIYOR! 90 dakika yetmedi, 30 dakika daha oynanacak.':'⏰ EXTRA TIME! 90 minutes were not enough — another 30 to play.',
  '🔃 Uzatmanın 1. devresi bitti, takımlar saha değiştiriyor.':'🔃 The first period of extra time is over; the teams change ends.',
  '🎯 Maç penaltı atışlarına gitti! Şimdi kalbi olan kazanır.':'🎯 It goes to penalties! Now it is about nerve.',
  '🎯 PENALTI ATIŞLARI! Uzatmalar da yetmedi, kazananı noktadan vuruşlar belirleyecek!':'🎯 PENALTY SHOOT-OUT! Extra time was not enough — spot kicks will decide it!',
  '🚨 Ceza sahasında faul — PENALTI':'🚨 A foul in the box — PENALTY',
  'İki şehir takımı sahada!':'Two city rivals out on the pitch!',
  'Top ceza sahasında kaldı, ikinci top mücadelesi':'The ball sits in the box — a scramble for the second ball',
  'Çizgi değiştiren toplar':'balls that change direction',
  'ceza sahasında bitirdi.':'finished it in the box.',
  'kafayı vurdu, top ağlarda!':'headed it home!',
  'denedi ve tuttu — muhteşem gol!':'went for it and made it count — a magnificent goal!',
  'denedi, top yandan dışarı çıktı.':'went for it, but it drifted wide.',
  'direği vurdu! Şansına küstü.':'hit the post! Out of luck.',
  'kaçırdı — çok net pozisyondu!':'missed — that was a clear chance!',
  'vurdu, top üstten auta gitti.':'shot, and it flew over the bar.',
  'şutu savunma bloke etti':'the defence blocked the shot',
  'ağları buldu ama ofsayt bayrağı kalktı — gol iptal.':'found the net, but the flag is up — the goal is disallowed.',
  'ikinci sarıdan kırmızı gördü!':'was sent off for a second yellow!',
  'İkinci sarı — oyundan atıldı':'A second yellow — sent off',
  'kırmızı kart gördü — takımı 10 kişi kaldı.':'was shown a red card — his team is down to ten.',
  'hak sakatlık değişikliğine gitti':'was forced into an injury substitution',
  'uçtu ve topu çeldi — büyük kurtarış!':'flew across and parried it — a superb save!',
  'kale vuruşunu kullanıyor.':'takes the goal kick.',
  'korner vuruşunu kullanacak.':'will take the corner.',
  'serbest vuruşu kullanacak.':'will take the free kick.',
  'serbest vuruşu direkt gole çevirdi!':'scored directly from the free kick!',
  'taç atışını kullanıyor.':'takes the throw-in.',
  'frikiği yandan auta gitti':'the free kick went wide',
  'frikiği üstten auta gitti':'the free kick went over',
  'frikiğini kaleci kornere çeldi':'the keeper turned the free kick round for a corner',
  'frikiğini kaleci kucakladı':'the keeper gathered the free kick',
  'frikiğini kaleci çeldi, top oyunda':'the keeper parried the free kick and the ball is live',
  'penaltıyı gole çevirdi.':'converted the penalty.',
  'penaltıyı ortadan yumuşacık attı':'dinked the penalty straight down the middle',
  'penaltıyı yandan dışarı attı':'put the penalty wide',
  'penaltıyı üstten dışarı attı':'blazed the penalty over',
  'penaltısı direğe çarptı':'the penalty hit the post',
  'penaltısını kaleci kurtardı':'the keeper saved the penalty',
  'penaltısını kaleci çeldi':'the keeper parried the penalty',
  'Tek başına Şahin direkten döndürdü':'kept it out on his own — off the post',
  'formasını gururla taşıyın!':'wear the shirt with pride!',
  '⚖️ Dengeli: Normal hücum/savunma dağılımı.':'⚖️ Balanced: a normal split between attack and defence.',
  '🗡️ Hücum: Daha fazla gol şansı, savunma açık. Kart riski +.':'🗡️ Attacking: more chances, but the defence is exposed. Card risk +.',
  '🔥 Aşırı Hücum: Maksimum saldırı, çok riskli. Kart + sakatlık ihtimali +++.':'🔥 All-out Attack: maximum offence, very risky. Card and injury risk +++.',
  '🛡️ Defansif: Az gol yeme, düşük kart riski. Atak çok sınırlı.':'🛡️ Defensive: concede less, low card risk. Very limited attack.',
  '💡 Strateji değişiklikleri direkt motora etki eder':'💡 Strategy changes feed straight into the engine',
  '⚡ Süper ilerliyorsun! Antrenmana devam.':'⚡ You are making great progress! Keep training.',
  '🚀 Harika bir başlangıç! Devam et, yükselişin başladı.':'🚀 A great start! Keep going — you are on the rise.',
  '🔥 Süper performans! Takımının yıldızı oluyorsun.':'🔥 Superb performance! You are becoming your team’s star.',
  '⭐ Mükemmel! Profesyonel seviyeye çok yakınsın.':'⭐ Excellent! You are very close to professional level.',
  '🏆 İnanılmaz! Top oyunculardan birisin.':'🏆 Incredible! You are one of the top players.',
  '👑 Efsane oluyorsun! Sahanın hakimi sensin.':'👑 You are becoming a legend! You own the pitch.',
  '💎 SEN BİR EFSANESİN! Tüm dünya seni izliyor.':'💎 YOU ARE A LEGEND! The whole world is watching you.',
  'Yapışkan Tutuş Eldiveni':'Sticky Grip Gloves'
});

/* ── 18. dalga · yetki uyarıları, bildirimler, kalan cümleler ── */
Object.assign(window.I18N.en, {
  '🔒 Sadece kaptan forma numarası değiştirebilir.':'🔒 Only the captain can change shirt numbers.',
  '🔒 Sadece kaptan oyuncu kovabilir.':'🔒 Only the captain can release players.',
  '🔒 Sadece kaptan oyuncu satışa çıkarabilir.':'🔒 Only the captain can list players for sale.',
  '🔒 Sadece kaptan oyuncu transfer edebilir.':'🔒 Only the captain can sign players.',
  '🔒 Sadece kaptan yardımcı atayabilir.':'🔒 Only the captain can appoint assistants.',
  '🔒 Sadece kaptan ve yardımcı kaptan bağış yapabilir.':'🔒 Only the captain and assistant captain can donate.',
  '🔒 Sadece kaptan ve yardımcı kaptan tesis geliştirebilir.':'🔒 Only the captain and assistant captain can upgrade facilities.',
  '🔒 Sadece kaptan/yardımcı kaptan teklif sunabilir.':'🔒 Only the captain or assistant captain can make offers.',
  '🔒 Sadece Teknik Direktör değiştirebilir':'🔒 Only the manager can change this',
  '⚠️ Sadece kaptan forma rengini değiştirebilir.':'⚠️ Only the captain can change the kit colours.',
  '⚠️ Sadece kaptan veya yardımcı kaptan düzenleyebilir.':'⚠️ Only the captain or assistant captain can edit this.',
  '⚠️ Sadece kaptan veya yardımcı kaptan şartları belirleyebilir.':'⚠️ Only the captain or assistant captain can set the criteria.',
  '👁️ İzleyici modu — bu takımda değişiklik yapamazsın':'👁️ Spectator mode — you cannot make changes to this team',
  '👁️ İzleyici modu — taktik yalnızca federasyon başkanı ve yardımcılarında':'👁️ Spectator mode — tactics are controlled by the federation president and assistants',
  '🔒 Oylama başladı, başvuru kapalı':'🔒 Voting has opened; applications are closed',
  '🔒 Oylama başladığı için çekilemezsin':'🔒 You cannot withdraw now that voting has started',
  '🔒 Oyunu zaten verdin — değiştirilemez':'🔒 You have already voted — it cannot be changed',
  '⭐ Aday oldun! Sonraki seçimde listede yer alacaksın':'⭐ You are a candidate! You will appear in the next election',
  '🗳️ Sonraki Sezon Adayları':'🗳️ Next Season’s Candidates',
  'Yeterli katılım olmadı (en az 2 oy gerekli).':'Not enough participation (at least 2 votes required).',
  'Ülke Sıralaması — Kurallar':'Country Rankings — Rules',
  '📋 Championship Grup Aşaması Kuralları':'📋 Championship Group Stage Rules',
  '📋 Convergence Grup Aşaması Kuralları':'📋 Convergence Group Stage Rules',
  '📋 Elite Grup Aşaması Kuralları':'📋 Elite Group Stage Rules',
  '🏆 En İyi 50 Oyuncu — seviye (level) sırasıyla':'🏆 Top 50 Players — by level',
  '⭐ Yetenek puanına göre sıralı':'⭐ Sorted by skill points',
  '⚡ Antrenman enerjisine göre sıralı (eşitlikte yetenek)':'⚡ Sorted by training energy (skill breaks ties)',
  '📊 Maç reytingine göre sıralı (eşitlikte yetenek)':'📊 Sorted by match rating (skill breaks ties)',
  '🏆 Takımın bu sezon Avrupa turnuvasına hak kazanamadı. Lig sıralamanı yükselt!':'🏆 Your team did not qualify for Europe this season. Climb the league table!',
  'Yeni Sezon Fikstürleri Belirleniyor 📋':'New Season Fixtures Being Drawn 📋',
  'Yeni takıma transfer (TM)':'Transfer to a new team (TM)',
  'Yeni bir mesaj aldın, tıkla oku':'You have a new message — tap to read',
  'Transfer hakkında yanıtla...':'Reply about the transfer...',
  'Transfer tamamlanamadı.':'The transfer could not be completed.',
  'Teslim edilemedi, elmasların iade edildi.':'Could not be delivered; your diamonds were refunded.',
  'Bu eşyanın stoğu tükendi.':'This item is out of stock.',
  'Stok kontrol edilemedi, tekrar dene.':'Could not check stock, try again.',
  'Ürün dolabına konamadı, ilan açık bırakıldı.':'The item could not be placed in your wardrobe; the listing was left open.',
  'Test maçı başlatılamadı:':'Could not start the test match:',
  'Test maçı için takım bulunamadı.':'No team found for the test match.',
  'Yedek dolu (7) — önce yedekten birini çıkar':'The bench is full (7) — remove someone first',
  'Zaten bir takımda değilsin.':'You are not in a team any more.',
  'Yetersiz elmas — bütçen değişti.':'Not enough diamonds — your budget has changed.',
  'Yetersiz Diamond! Mevki değişimi 500 💎.':'Not enough diamonds! A position change costs 500 💎.',
  'İmza bedeli fazla yüksek.':'The signing fee is too high.',
  'İki şifre birbirini tutmuyor.':'The two passwords do not match.',
  'Şifre en az 6 karakter olmalı.':'The password must be at least 6 characters.',
  'Şifre en az 8 karakter olmalı.':'The password must be at least 8 characters.',
  'Şifren güncellendi. Yeni şifrenle giriş yapabilirsin.':'Your password has been updated. You can sign in with the new one.',
  'Şimdilik e-posta ile giriş yapabilir sin.':'For now you can sign in with e-mail.',
  'Şimdilik e-posta ile giriş yapabilirsin.':'For now you can sign in with e-mail.',
  'ile giriş yakında aktif olacak.':'sign-in will be available soon.',
  'Önce e-posta adresini yaz, sonra "Şifremi Unuttum" a bas.':'Enter your e-mail address first, then tap "Forgot Password".',
  'Önce giriş yapman gerekiyor.':'You need to sign in first.',
  '⚠️ Önce giriş yapman gerekiyor.':'⚠️ You need to sign in first.',
  'Önce bir takıma katılmalısın.':'You must join a team first.',
  'Önce bir takıma sahip olmalısın.':'You must own a team first.',
  'Önce mevcut takımdan ayrıl, sonra istek gönderebilirsin.':'Leave your current team first, then you can send a request.',
  '⚠️ Önce mevcut takımdan ayrıl, sonra istek gönderebilirsin.':'⚠️ Leave your current team first, then you can send a request.',
  'İstek yapan kullanıcı sistemde yok':'The requesting user does not exist',
  'İlanını kaldırmak istediğine emin misin? Takımın hala senin olacak.':'Are you sure you want to remove your listing? The team will still be yours.',
  'Çok hızlı mesaj gönderiyorsun, biraz bekle.':'You are sending messages too quickly — please wait a moment.',
  'Çok sık denendi. Birkaç dakika sonra tekrar dene.':'Too many attempts. Try again in a few minutes.',
  'Ödeme sağlayıcısına bağlanılamadı.':'Could not connect to the payment provider.',
  'Ödeme sistemi henüz yapılandırılmadı.':'The payment system is not configured yet.',
  'Ödeme yapılamadı, tekrar dene.':'Payment failed, please try again.',
  '⚠️ Ödeme penceresi açılamadı.':'⚠️ Could not open the payment window.',
  '⚠️ Ödeme tamamlanamadı.':'⚠️ The payment could not be completed.',
  '⏳ Ödemen kontrol ediliyor…':'⏳ Checking your payment…',
  'Ödül toplama penceresi kapalı.':'The reward claim window is closed.',
  '🎁 Ödül toplamaya kalan:':'🎁 Time left to claim:',
  '⚠️ Antrenman kaydı sunucuya yazılamadı':'⚠️ The training record could not be saved to the server',
  '⚠️ Değişiklik sunucuya iletilemedi':'⚠️ The change could not be sent to the server',
  '⚠️ Bu talep zaten karar verilmiş':'⚠️ This request has already been decided',
  '⚠️ Kasa modülü yüklenemedi.':'⚠️ The treasury module could not be loaded.',
  '⚠️ Satış ekranı açılamadı:':'⚠️ Could not open the sale screen:',
  '⚠️ Takıma katılınamadı, tekrar dene.':'⚠️ Could not join the team, please try again.',
  '⚠️ Tarih ve saat seçmelisin.':'⚠️ You must pick a date and time.',
  '⚠️ Sezon maaşı hesaplanamadı — oyuncu seviyesi geçersiz':'⚠️ The season wage could not be calculated — invalid player level',
  '⚠️ En az birini (€ veya 💎) 0\'dan büyük belirle.':'⚠️ Set at least one of them (€ or 💎) above 0.',
  '⚠️ En fazla 3 yardımcı kaptan olabilir.':'⚠️ There can be at most 3 assistant captains.',
  '⛔ Değer 1.000 € ile 500.000.000 € arasında olmalı.':'⛔ The value must be between 1,000 € and 500,000,000 €.',
  '❌ Gönderi paylaşılamadı, tekrar dene':'❌ Could not publish the post, please try again',
  
  '❌ Oyuncu bilgisi okunamadı':'❌ Could not read the player data',
  '❌ Oyuncu verisi bulunamadı':'❌ Player data not found',
  '❌ Takım verisi bulunamadı':'❌ Team data not found',
  '❌ Takip işlemi kaydedilemedi':'❌ Could not save the follow',
  '❌ Kasadan elmas düşülemedi.':'❌ Could not debit diamonds from the treasury.',
  '❌ Satın alma sırasında bir hata oluştu.':'❌ Something went wrong during the purchase.',
  '❌ Bağlantı yok, tekrar dene':'❌ No connection, please try again',
  '⚠️ Bağlantı yok, tekrar dene.':'⚠️ No connection, please try again.',
  '⚠️ Bağlantı yok, sayfayı yenile.':'⚠️ No connection, refresh the page.',
  '✉️ Davet gönderildi! Karşı takım kaptanının cevabı bekleniyor…':'✉️ Invitation sent! Waiting for the opposing captain’s reply…',
  '📨 Katılım İsteği Gönder':'📨 Send Join Request',
  '✅ Onaylandı — Sözleşme imzalandı':'✅ Approved — contract signed',
  '✅ Oyun kaydedildi:':'✅ Game saved:',
  '✅ Piyasa değeri güncellendi:':'✅ Market value updated:',
  '✅ İlan geri alındı, ürün dolabında.':'✅ Listing withdrawn; the item is in your wardrobe.',
  '💶 Piyasa değeri oyun tarafından belirlenir, değiştirilemez.':'💶 Market value is set by the game and cannot be changed.',
  '💡 Dolaptan item sürükleyerek bu slota bırak':'💡 Drag an item from the wardrobe into this slot',
  '💡 Item\'i çıkarmak için dolaba sürükle':'💡 Drag it back to the wardrobe to unequip',
  '👑 Bir oyuncunun kartını aç → "Kaptan Yap" ile yetkiyi devret.':'👑 Open a player’s card → use "Make Captain" to hand over authority.',
  '👑 Takım Sahibi · Kontrat Yok':'👑 Team Owner · No Contract',
  '🚫 Takımsız · Yeni başlangıç':'🚫 No team · A fresh start',
  '🆓 Boşta · Serbest Transfer':'🆓 Free · Free Transfer',
  '· Oyuncu profilini incelemek için tıkla':'· Tap to view the player profile',
  '· Oyuncuya tıklayarak milli takıma davet edebilirsin':'· Tap a player to call them up to the national team',
  'sonraki transfer dönemi':'next transfer window',
  'sözleşme süren dolduğu için':'because your contract has expired',
  'takım maaş ödemesini yapamadığı için':'because the team could not pay the wages',
  'yenileme reddedildiği için':'because the renewal was declined',
  'sezon bitti, ilk ödeme yeni sezonda':'the season is over; the first payment comes next season',
  'yardımcı kaptan yapıldı':'was made assistant captain',
  'milli takıma alındı (kadro değişti)':'was called up to the national team (squad changed)',
  'takımı sattı/ayrıldı':'sold the team / left',
  'Yaşadığın sorunu, hatayı veya kural ihlalini yaz. Mümkünse takım/oyuncu adı ekle.':'Describe the problem, bug or rule violation. Include the team or player name if you can.',
  'Yeniden paylaşım şu an kullanılamıyor':'Resharing is unavailable right now',
  'Şu an takımımla mutluyum aslında.':'I am happy at my team right now, to be honest.',
  'İyi soru, biraz düşüneyim.':'Good question — let me think about it.',
  'Çok teşekkür ederim, motive oldum!':'Thank you so much, that is motivating!',
  'aynı e-posta ile GİRİŞ YAP. Sorun sürerse destekle iletişime geç.':'SIGN IN with the same e-mail. If the problem persists, contact support.',
  '— Aynı e-posta ile giriş yapmayı dene.':'— Try signing in with the same e-mail.',
  'yenileyip bakabilirsin. Yine olmazsa Ayarlar → Geri Bildirim üzerinden':'you can refresh and check. If it still fails, use Settings → Feedback'
});

/* ── 19. dalga · kalan dinamik kalıplar ── */
window.I18N_PATTERNS.en.push(
  [/^Tümü \((\d+)\)$/,                         'All ($1)'],
  [/^🌐 Tüm Ligler \((\d+)\)$/,                '🌐 All Leagues ($1)'],
  [/^Yarın (.+?) maçı var$/,                   'There is a $1 match tomorrow'],
  [/^Toplam: (\d+) puan · (\d+)G (\d+)B (\d+)M$/, 'Total: $1 points · $2W $3D $4L'],
  [/^· (\d+) dakika$/,                         '· $1 minutes'],
  [/^· (\d+) gol kaydı$/,                      '· $1 goals'],
  [/^· (\d+) gün kaldı$/,                      '· $1 days left'],
  [/^· (\d+) maç$/,                            '· $1 matches'],
  [/^· (\d+) sezon kaldı$/,                    '· $1 seasons left'],
  [/^· İmza: (.+)$/,                           '· Signing: $1'],
  [/^↳ Asist: (.+)$/,                          '↳ Assist: $1'],
  [/^→ (\d+) eş zamanlı$/,                     '→ $1 simultaneous'],
  [/^→ (\d+) oyuncu$/,                         '→ $1 players'],
  [/^→ −%(\d+) iyileşme$/,                     '→ −$1% recovery time'],
  [/^Yarı Final · (\d+)\. Maç$/,               'Semi-final · Leg $1'],
  [/^Çeyrek Final · (\d+)\. Maç$/,             'Quarter-final · Leg $1'],
  [/^Şampiyon · Sezon (\d+)$/,                 'Champion · Season $1'],
  [/^Şampiyon: (.+)$/,                         'Champion: $1'],
  [/^Grup (\d+) · 4 Ülke$/,                    'Group $1 · 4 Countries'],
  [/^🎫 Sezon (\d+) Hak Kazananları$/,         '🎫 Season $1 Qualifiers'],
  [/^📊 (.+?) Seçim Sonuçları$/,               '📊 $1 Election Results'],
  [/^🏛️ (.+?) Yeni Federasyon Başkanı$/,       '🏛️ $1 — New Federation President'],
  [/^🎉 (.+?) Federasyon Başkanı Seçildin!$/,  '🎉 You were elected $1 Federation President!'],
  [/^📜 (.+?) artık üye\.$/,                   '📜 $1 is now a member.'],
  [/^🎉 (.+?) takımı senin oldu!$/,            '🎉 $1 is now your team!'],
  [/^🎉 (.+?) takımına katıldın!$/,            '🎉 You joined $1!'],
  [/^🚀 (.+?) takımına katıldın!$/,            '🚀 You joined $1!'],
  [/^✅ (.+?) takımına katıldın \(sözleşmesiz — istediğin zaman ayrılabilirsin\)\.$/,
    '✅ You joined $1 (no contract — you can leave whenever you like).'],
  [/^👑 (.+?) takımını satın aldın! Artık kaptansın\.$/,
    '👑 You bought $1! You are now the captain.'],
  [/^🤝 (.+?) takımına katılma isteği gönderildi!$/, '🤝 Join request sent to $1!'],
  [/^📨 (.+?) kaptanına katılma isteği gönderildi$/, '📨 A join request was sent to the captain of $1'],
  [/^⚠️ (.+?) takımına zaten bekleyen bir isteğin var\.$/, '⚠️ You already have a pending request to $1.'],
  [/^📨 (.+?) davetinizi kabul etti ve takıma katıldı \((.+?)\)\.$/,
    '📨 $1 accepted your invitation and joined the team ($2).'],
  [/^✅ (.+?) takıma katıldı \((.+?)\)\.$/,     '✅ $1 joined the team ($2).'],
  [/^✅ (.+?) takıma katıldı! (.+?) kasadan ödendi\.$/, '✅ $1 joined the team! $2 paid from the treasury.'],
  [/^✅ (.+?) kişisi takımdan çıkartıldı \((.+?)\)\.$/, '✅ $1 players were removed from the team ($2).'],
  [/^✅ (.+?) satın alındı \((.+?)\)$/,         '✅ $1 purchased ($2)'],
  [/^✅ (.+?) satıştan geri alındı\.$/,         '✅ $1 was withdrawn from sale.'],
  [/^✅ (.+?) Seviye (\d+)! \((.+?)\)$/,        '✅ $1 Level $2! ($3)'],
  [/^✅ Alt mevki (.+?) olarak güncellendi\.$/, '✅ Secondary position updated to $1.'],
  [/^✅ Forma renkleri güncellendi \((.+?)\)$/, '✅ Kit colours updated ($1)'],
  [/^✅ Gönderildi: (.+)$/,                     '✅ Sent: $1'],
  [/^✅ Yenileme onaylandı: (.+)$/,             '✅ Renewal approved: $1'],
  [/^✅ Takımın satışa çıkarıldı: (.+)$/,       '✅ Your team was listed for sale: $1'],
  [/^✅ İlanın güncellendi: (.+)$/,             '✅ Your listing was updated: $1'],
  [/^✅ Ödül alındı[:·] (.+)$/,                 '✅ Reward claimed: $1'],
  [/^✅ Transfer kabul edildi! (.+?) → sözleşme imzalandı\.$/, '✅ Transfer accepted! $1 → contract signed.'],
  [/^✅ Transfer kabul edildi! (.+)$/,          '✅ Transfer accepted! $1'],
  
  
  
  
  
  
  [/^🏆 (.+?) hesabına eklendi!$/,             '🏆 $1 has been added to your account!'],
  [/^💎 \+(\d+) elmas kazandın!$/,             '💎 You won $1 diamonds!'],
  [/^💎 Yetersiz elmas! (.+?) daha gerekli\.$/, '💎 Not enough diamonds! $1 more needed.'],
  [/^❌ (.+?) daha gerek$/,                     '❌ $1 more needed'],
  [/^❌ Cüzdanında yeterli (.+?) yok\.$/,       '❌ You do not have enough $1 in your wallet.'],
  [/^Cüzdanında yeterli (.+?) yok\.$/,         'You do not have enough $1 in your wallet.',],
  [/^🤝 (.+?) kasaya bağışlandı!$/,            '🤝 $1 donated to the treasury!'],
  [/^🏷️ (.+?) satışa çıktı: (.+)$/,            '🏷️ $1 listed for sale: $2'],
  [/^💶 (.+?) piyasa değeri güncellendi: (.+)$/, '💶 $1 market value updated: $2'],
  [/^⭐ En güçlü: (.+)$/,                       '⭐ Strongest: $1'],
  [/^⭐ Milli Takım Kadrosu \((.+?)\)$/,        '⭐ National Team Squad ($1)'],
  [/^⏰ (.+?) vs (.+?) · (.+?)'de başlayacak$/, '⏰ $1 vs $2 · starts at $3'],
  [/^(.+?) vs (.+?) — (\d+) dakikaya başlıyor$/, '$1 vs $2 — kick-off in $3 minutes'],
  [/^Yeni kaptan (.+?) olsun mu\?$/,           'Make $1 the new captain?'],
  [/^Tüm mesajların \((\d+) adet\) silinecek\. Bu işlem geri alınamaz\.$/,
    'All your messages ($1) will be deleted. This cannot be undone.'],
  [/^Şu an (\d+) aktif teklif var, hepsi iptal olacak\.$/, 'There are $1 active offers; all will be cancelled.'],
  [/^Top 50 içinde (.+)$/,                     'In the top 50: $1'],
  [/^İlk 4 takım (.+?)e yükselir\.$/,          'The top 4 teams advance to $1.'],
  [/^İlk (\d+)$/,                              'Top $1'],
  [/^Gün (\d+) Hediyen Hazır$/,                'Day $1 Gift Ready'],
  [/^(\d+) sezon$/,                            '$1 seasons'],
  [/^(\d+) yıl$/,                              '$1 years'],
  [/^(\d+) antrenman$/,                        '$1 sessions'],
  [/^(\d+) asist$/,                            '$1 assists'],
  [/^(\d+) kulüp$/,                            '$1 clubs'],
  [/^(\d+) dakika$/,                           '$1 minutes']
);

/* ── 20. dalga · başarım hedefleri (desen) ── */
window.I18N_PATTERNS.en.push(
  [/^(\d+) galibiyet al$/,                    'Win $1 matches'],
  [/^Takım sohbetinde (\d+) mesaj at$/,       'Post $1 messages in team chat'],
  [/^(\d+) kez maçın adamı ol$/,              'Be man of the match $1 times'],
  [/^(\d+) kez takıma katıl$/,                'Join a team $1 times'],
  [/^(\d+)\. gün oyunda$/,                    'Day $1 in the game'],
  [/^90 dk performans$/,                      '90-minute performance']
);

/* ── 20. dalga · yetenek adları ve açıklamaları ── */
Object.assign(window.I18N.en, {
  'Refleks':'Reflexes', 'Top Tutma':'Handling', 'Degaj':'Goal Kicks',
  'Konsantrasyon':'Concentration', 'Markaj':'Marking', 'Blok':'Blocking',
  'Bitiricilik':'Finishing', 'Alan Kapatma':'Covering Space',
  'Ayakta Kalma':'Staying On Your Feet', 'Geriden Pas':'Passing From The Back',
  'Karar Verme':'Decision Making', 'Savunma Pozisyonu':'Defensive Positioning',
  'Teknik Beceri':'Technical Ability', 'Top Kontrol':'Ball Control',
  'Uzun Pas':'Long Passing', 'Kaleci Gücü':'Goalkeeper Strength',
  'Uzaktan Şut Kurtarma':'Long-range Shot Saves',
  'Yakın Mesafe Kurtarma':'Close-range Saves',
  'Havadaki toplar':'aerial balls',
  'Topu tutma kalitesi':'quality of handling',
  'Topu kontrol etme':'controlling the ball',
  'Teknik yetenek':'technical ability',
  'Rakipten top kapma':'winning the ball from opponents',
  'Dar alanda pas kalitesi':'passing quality in tight spaces',
  'Oyun ritmini kontrol':'controlling the tempo',
  'Pozisyon dengesi':'positional balance',

  // ── item adları ──
  'Penaltı Ustası Eldiveni':'Penalty Master Gloves',
  'Profesyonel Maç Eldiveni':'Professional Match Gloves',
  'Reaksiyon Eldiveni':'Reaction Gloves',
  'Refleks Eldiveni':'Reflex Gloves',
  'Markaj Eldiveni':'Marking Gloves',
  'Hafif Bileklik':'Light Wristband',
  'Hafif Krampon':'Light Boots',
  'Stoper Kramponu':'Centre-back Boots',
  'Kompresyon Forma':'Compression Shirt',
  'Liderlik Rozeti':'Leadership Badge',

  // ── kategori / rozet adları ──
  'Mental':'Mental', 'Oyun Kurucu':'Playmaker', 'Item':'Items',
  'Galip':'Winner', 'Koleksiyoner':'Collector', 
  'Milli Gurur':'National Pride', 'Sadık Oyuncu':'Loyal Player',
  'Çalışkan':'Hard Worker', 'COMMON':'COMMON', 'PRO':'PRO'
});

Object.assign(window.I18N.en, {
  'LİGİM':'MY LEAGUE',
  'MAÇ YOK':'NO MATCH',
  'Geçmiş':'Past',
  'İleri':'Ahead'
});
window.I18N_PATTERNS.en.push(
  [/^(Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) · G(\d+)$/,
    m => (window.I18N.en[m[1]] || m[1]) + ' · D' + m[2]],
  [/^G(\d+)$/, 'D$1']
);

/* ── 22. dalga · modal metinleri ── */
Object.assign(window.I18N.en, {
  'Devam':'Continue',
  'Dolap Dolu!':'Wardrobe Full!',
  'Kadroya Al':'Add To Squad',
  'Milli Takım Sıralaması — Kurallar':'National Team Rankings — Rules',
  'Oyuncu Sıralaması — Kurallar':'Player Rankings — Rules',
  'Takım Sıralaması — Kurallar':'Team Rankings — Rules',
  'Onay servisi yanıt vermedi':'The approval service did not respond',
  'Oyuncu seviyesi geçersiz, sayfayı yenile.':'Invalid player level — refresh the page.',
  'Oyunu Onayla':'Confirm Your Vote',
  'Sayfayı yenileyip tekrar deneyin':'Refresh the page and try again',
  'Sözleşme süresi 1-5 sezon arasında olmalı.':'The contract length must be between 1 and 5 seasons.',
  'Yetersiz Diamond':'Not Enough Diamonds',
  'Zaten Sahipsin':'You Already Own It',
  
  '📈 Aktif':'📈 Active',
  
});

/* ── 23. dalga · inbox mesaj gövdeleri (satır satır, <br> ile bölünüyor) ── */
Object.assign(window.I18N.en, {
  'Kulübünle sözleşmen sezon sonunda sona eriyor.':'Your contract with the club expires at the end of the season.',
  'sözleşmesini yenilemek istiyor.':'wants to renew their contract.',
  'kaptanı yenileme talebini ONAYLADI.':'the captain APPROVED the renewal request.',
  'ile sözleşmen başarıyla yenilendi.':'your contract has been successfully renewed.',
  'ile sözleşmeni yenilemedin.':'you did not renew your contract.',
  'takımına katılma isteği gönderdin.':'you sent a join request.',
  'takımına şartlarla katılma isteği gönderdin.':'you sent a join request with terms.',
  'adlı oyuncu takımına katılmak istiyor.':'wants to join your team.',
  ', takımına katılma isteğini reddetti.':'declined your join request.',
  'bonservis kasasına aktarıldı.':'the transfer fee was paid into the treasury.',
  'Önerdiği şartlar:':'The terms they propose:',
  'Kazandığın bonuslar:':'Bonuses you earned:',
  'Kazandığın ödülü henüz almadın.':'You have not claimed your reward yet.',
  'Performansın karşılığını buluyor.':'Your performance is paying off.',
  'Daha iyi bir teklif arıyorsan transfer yapabilirsin.':'If you are after a better offer, you can move on.',
  'İyi maçlar!':'Enjoy your matches!',
  'Yeni yarış Cuma 17:00\'da başlayacak. Bol şans!':'The new race starts on Friday at 17:00. Good luck!',
  'Kaptan veya yardımcı kaptan olarak onaylayabilir veya reddedebilirsin.':'As captain or assistant captain you can approve or decline it.',
  'Kaptan veya yardımcı kaptan onaylarsa sözleşme imzalanacak. Yanıt geldiğinde bilgilendirileceksin.':'If the captain or assistant captain approves, the contract will be signed. You will be notified when they reply.',
  'Takım yönetimi (kaptan ve yardımcı kaptanlar) isteğini değerlendirip yanıt verecek. Yanıt geldiğinde mesajlarına bildirim düşecek.':'The team management (captain and assistant captains) will review your request and reply. You will get a notification in your messages.',
  'Bu süreçte başka takımları görüntülemeye veya başka takımlara da istek göndermeye devam edebilirsin.':'In the meantime you can keep browsing other teams and sending requests to them.',
  'Kadroda oyuncunun kondisyonu kritik seviyede (%30 altı).':'A player in the squad is at critical fitness (below 30%).',
  'Not: Bot oyuncuların maaşı 0 €\'dur, sezonluk ödeme listesine eklenmez.':'Note: bot players have a wage of 0 €, so they are not on the seasonal payment list.',
  '• Artık takımdan istediğin an ayrılabilirsin':'• You can now leave the team at any time',
  '• Artık takımdan istediğin an ayrılabilirsin (Finans/Profil sayfasından)':'• You can now leave the team at any time (from the Finances/Profile page)',
  '• Başka takımlardan teklif gelebilir':'• Other teams may make you an offer',
  '• Güncel piyasa değerin: üzeri':'• Your current market value: above',
  '• Hediyeni Etkinlik > Görevler ekranından al.':'• Claim your gift from Events > Missions.',
  '• Kaptan veya yardımcı kaptan yeni sözleşme teklifi sunabilir':'• The captain or assistant captain can offer a new contract',
  '• Karar verildiğinde inbox\'una bildirim gelir.':'• You will get a notification in your inbox when it is decided.',
  '• Maaşın hâlâ ödeniyor — yenileme yapana kadar mevcut şartlarla devam edersin':'• Your wage is still being paid — you continue on the current terms until you renew',
  '• Mevcut maaş:':'• Current wage:',
  '• Onaylarsan: yeni maaşla devam':'• If you approve: continue on the new wage',
  '• Reddedersen: oyuncu ilk maaşa düşer + ayrılma serbestliği kazanır':'• If you decline: the player drops to the first wage and is free to leave',
  '• Sezon Maaşı:':'• Season Wage:',
  'Ara Transfer':'Mid-Season Transfer',
  'Sezon Arası':'Off-season',
  'Mevcut Üye':'Current Member',
  'Kaptan':'Captain'
});
window.I18N_PATTERNS.en.push(
  [/^\((.+?)\) takıma katıldı\.$/,                    '($1) joined the team.'],
  [/^Kaptan (.+?)'a sözleşme yenileme talebi gönderdin\.$/, 'You sent a contract renewal request to captain $1.'],
  [/^Enerjin tamamen doldu \((.+?)\)\.$/,             'Your energy is full ($1).'],
  [/^Giriş serin (\d+)\. günde\.$/,                   'Your login streak is on day $1.'],
  [/^Haftalık yarışını (\d+)\. sırada tamamladın\.$/, m => {
    var n=Number(m[1]), sf=['th','st','nd','rd'][(n%100-n%10!=10)*(n%10<4)*(n%10)]||'th';
    return 'You finished the weekly race in ' + n + sf + ' place.';
  }],
  [/^Tebrikler! Maçtaki performansınla XP kazanarak (\d+)\. seviyeye yükseldin\.$/,
    'Congratulations! Your performance earned XP and took you to level $1.'],
  [/^Tebrikler, (\d+)\. seviyeye ulaştın\.$/,         'Congratulations, you reached level $1.'],
  [/^Tebrikler! (.+?) yarışında \*\*#(\d+)\*\* sırada bitirdin\.$/,
    'Congratulations! You finished #$2 in the $1 race.'],
  [/^ile sözleşmen (\d+)\. sezon sonunda doldu\.$/,   'your contract expired at the end of season $1.'],
  [/^ile sözleşmen (\d+) gün içinde sona eriyor\.$/,  'your contract expires in $1 days.']
);

/* ── 24. dalga · maç anlatımı (kaleci, kafa, orta, kart) ── */
Object.assign(window.I18N.en, {
  'Kaleci ayağıyla kurtardı':'The keeper saved it with his foot',
  'Kaleci kafa vuruşunu kurtardı':'The keeper saved the header',
  'Kaleci sağ köşede son anda yetişti':'The keeper got there at the last moment in the right corner',
  'Kaleci yumrukla uzaklaştırdı':'The keeper punched it clear',
  'Kaleci çıkıp topu kucakladı':'The keeper came out and gathered the ball',
  'Kaleyle karşı karşıya kalan':'through on goal',
  'Kafa vuruşu yandan auta gitti':'The header went wide',
  'Kafa vuruşu üstten auta gitti':'The header went over',
  'Savunma kafayla uzaklaştırdı':'The defence headed it clear',
  'Savunmacı çizgide çıkardı!':'The defender cleared it off the line!',
  'Orta ilk adamda kesildi':'The cross was cut out at the near post',
  'Orta çok uzun, top auta gitti':'The cross was overhit and went out',
  'Tehlikeli bölgeden serbest vuruş kazanıldı!':'A free kick won in a dangerous area!',
  'MUHTEŞEM GOL! Tribünler çılgına döndü!':'WHAT A GOAL! The stands have gone wild!',
  'Kırmızı kart — oyundan atıldı':'Red card — sent off',
  'Sarı kart! Ankara oyuncusu uyarıldı':'Yellow card! The player has been booked',
  'Sezon sona erdi — yeni fikstürler oluşturuldu':'The season is over — new fixtures have been generated',
  'Sıradaki maçın hazırlanıyor, kadronu kontrol et':'Your next match is being prepared — check your squad',
  'Sezon öncesi son hazırlık — stadyum ve antrenman merkezini geliştir':'Final pre-season preparations — upgrade your stadium and training centre',
  'Kura bekleniyor — fikstür belli olunca burada görünecek.':'Awaiting the draw — the fixtures will appear here once set.',
  'Sıralama sezon sonunda kesinleşir':'The standings are finalised at the end of the season',
  'Sezon ortalama maç reytingleri':'Season average match ratings',
  
  'Otomatik hesaplanan değer':'Automatically calculated value',
  'Kaptan tarafından belirlendi':'Set by the captain',
  'Standart iyileşme süresi':'Standard recovery time',
  'Sakatlık iyileşme süresini kısaltır. Her seviye %5 daha hızlı iyileşme sağlar.':'Shortens injury recovery. Each level gives 5% faster recovery.',
  'Takımda başkan dahil bulunabilecek maksimum oyuncu sayısı.':'The maximum number of players the team can hold, including the president.',
  'Takımın felsefesi, hedeflerini ve değerlerini düzenleyebilirsin':'You can edit your team’s philosophy, goals and values',
  'Takımın kupa koleksiyonu ve tarihçesi':'The team’s trophy collection and history',
  'Takımının kupa koleksiyonu ve tarihçesi':'Your team’s trophy collection and history',
  'Takımın yöneticileri tarafından yazıldı':'Written by the team’s management',
  'Takım Bul, Satın Al veya katılma isteği gönder':'Find a team, buy one, or send a join request',
  'Satışa çıkarılan oyuncular':'Players listed for sale',
  'Sahadaki bir oyuncuya tıkla → yedeklerden birini seç. Veya yedeği sahaya sürükle.':'Tap a player on the pitch → pick someone from the bench. Or drag a substitute onto the pitch.',
  'Oyunda görmek istediğin özelliği veya iyileştirmeyi anlat.':'Describe the feature or improvement you would like to see in the game.',
  'Pas & Çıkış':'Passing & Distribution',
  'Taktik & Akıl':'Tactics & Intelligence',
  'Pazar yerinden satın alma':'Marketplace purchase',
  'Sözleşmeli oyuncu transferi':'Transfer of a contracted player',
  'Sözleşmeli oyuncuya teklif':'Offer for a contracted player',
  'Takım kasasına yatırıldı':'Paid into the team treasury',
  'Birleşik Arap Emirlikleri':'United Arab Emirates',
  'Orta Afrika Cumhuriyeti':'Central African Republic',
  'Saint Vincent ve Grenadinler':'Saint Vincent and the Grenadines',

  // ── bot diyalogları ──
  'Merhaba, nasıl gidiyor?':'Hello, how is it going?',
  'Sağ ol, devamı gelecek.':'Thanks, there is more to come.',
  'Memnun ettin beni, teşekkürler.':'You have made my day, thank you.',
  'Söylediğin mantıklı geliyor.':'What you say makes sense.',
  'Tam emin değilim aslında.':'I am not entirely sure, to be honest.',
  'Sonra detaylı konuşalım istersen.':'Let us talk it through later if you like.',
  'Kadro dengesini düşünmem lazım, sonra konuşalım.':'I need to think about the squad balance — let us talk later.',
  'Kontrat süresi bitmeden net bir şey diyemem.':'I cannot say anything definite before my contract is up.',
  'Menajerimle konuşman daha iyi olur.':'You would be better off speaking to my agent.',
  'Maç günü hazır olacağım, merak etme.':'I will be ready on matchday, do not worry.',
  'Takım için en doğru karar neyse onu yaparım.':'I will do whatever is right for the team.',
  'Takımın başarısı için elimden geleni yapıyorum.':'I am doing everything I can for the team’s success.',
  'Milli Takım kadrosuna alındınız.':'You have been called up to the national team squad.'
});

Object.assign(window.I18N.en, {
  'Sadece kaptan transfer yapabilir.':'Only the captain can make transfers.',
  'Sadece kaptan veya yardımcı diziliş kaydedebilir':'Only the captain or an assistant can save the line-up',
  'Sadece kaptan veya yardımcı diziliş kurabilir':'Only the captain or an assistant can set the line-up',
  'Sadece kaptan veya yardımcı kaptan onaylayabilir':'Only the captain or assistant captain can approve',
  'Sadece kaptan yardımcı atayabilir':'Only the captain can appoint assistants',
  'Kaptan satışa çıkarılamaz.':'The captain cannot be listed for sale.',
  'Kaptanlık devredilemedi, tekrar dene.':'Could not hand over the captaincy, please try again.',
  'Bu ürün bağlı hesabına ait, satın alınamaz.':'This item belongs to your linked account and cannot be bought.','Kendi ilanını satın alamazsın.':'You cannot buy your own listing.',
  'Kendine yardımcı atayamazsın.':'You cannot appoint yourself as an assistant.',
  'Kendini satışa çıkaramazsın.':'You cannot list yourself for sale.',
  'Sen artık bu takımın kaptanı değilsin':'You are no longer the captain of this team',
  'Sen kaptansın, kadrodan çıkarılamazsın':'You are the captain — you cannot be removed from the squad',
  'Takımda başka oyuncu yok, kaptanlığı devredemiyorsun.':'There is no other player in the team, so you cannot hand over the captaincy.',
  'Kontenjan dolu — yeni yabancı eklenemez':'Quota full — no more foreign players can be added',
  'Oyuncunun aktif sözleşmesi yok.':'The player has no active contract.',
  'Oyuncu Seviyesi Yetersiz':'Player Level Too Low',
  'Oyuncu kaydı bulunamadı.':'Player record not found.',
  'Oyuncu kaydı doğrulanamadı:':'Could not verify the player record:',
  'Oyuncu kaydı yazılamadı':'Could not save the player record',
  'Oyuncu taşınamadı, ödeme iade edildi.':'The player could not be moved; your payment was refunded.',
  'Takım bilgileri bulunamadı.':'Team information not found.',
  'Takım sayfası bulunamadı':'Team page not found',
  'Takım devredilemedi, ödemen iade edildi.':'The team could not be transferred; your payment was refunded.',
  'Kaydedilemedi, elmasların iade edildi.':'Could not be saved; your diamonds were refunded.',
  'Satın alma iptal edildi.':'The purchase was cancelled.',
  'Kasada yeterli bakiye yok.':'The treasury balance is too low.',
  'Kartında sorun olabilir ya da banka işlemi onaylamamış olabilir.':'There may be a problem with your card, or the bank may have declined the transaction.',
  'Maç anahtarı bulunamadı':'Match key not found',
  'Maç sunucuda bulunamadı':'The match was not found on the server',
  'Maç motoru yüklenemedi.':'The match engine could not be loaded.',
  'Maç verisi yükleniyor, lütfen tekrar dene…':'Loading match data, please try again…',
  'Maç henüz kabul edilmedi':'The match has not been accepted yet',
  
  'Lig sıralaması yeterli olmadı':'Your league position was not good enough',
  'Oturumun doğrulanamadı, tekrar giriş yap.':'Your session could not be verified — please sign in again.',
  'Oturumun düşmüş, tekrar giriş yap.':'Your session has expired — please sign in again.',
  'Sıralama okunamadı, birazdan tekrar dene.':'Could not read the standings — try again shortly.',
  'Bu yarışa katılmadığın için ödülün yok.':'You did not take part in this race, so there is no reward.',
  'Kullanıcı adı alanını doldurun.':'Please fill in the username field.',
  'Kullanıcı adı en az 3 karakter olmalı.':'The username must be at least 3 characters.',
  'Kullanıcı adı en fazla 30 karakter olmalı.':'The username must be at most 30 characters.',
  'Kullanıcı adı sadece harf, rakam, nokta, tire ve alt çizgi içerebilir.':'The username may only contain letters, digits, dots, hyphens and underscores.',
  'Soyisim zorunlu. Örnek: Ahmet Yılmaz':'A surname is required. Example: John Smith',
  'Soru ve en az 2 seçenek gir':'Enter a question and at least 2 options',
  'T.D. profilin güncellendi ✓':'Your manager profile has been updated ✓',
  'Seçim Sonuçları (19:00)':'Election Results (19:00)',
  '(sonraki sezon)':'(next season)',
  '(henüz sayaç yok)':'(no counter yet)',
  '. Başvurun, sonraki sezon seçiminde otomatik olarak aday listesine eklenir.':'. Your application is added automatically to the candidate list for next season’s election.',
  '. Tesis seviyelerini görebilirsin ama yükseltme veya bağış yapamazsın.':'. You can see the facility levels but cannot upgrade or donate.',
  '. Diziliş\'ten yedek oyuncularla rotasyon yapmanı öneririz.':'. We suggest rotating with substitutes from the Line-up screen.',
  'CSC Media\'da paylaş':'Share on CSC Media',
  'CSC Media\'da paylaşıldı':'Shared on CSC Media',
  'PAZARTESİ':'MONDAY', 'ÇARŞAMBA':'WEDNESDAY', 'PERŞEMBE':'THURSDAY', 'CUMARTESİ':'SATURDAY',
  '🔴 Bugün':'🔴 Today', '🔄 Transfer':'🔄 Transfer', '🏆 Final':'🏆 Final', 'Final':'Final',
  'Final 🏆':'Final 🏆', 'VE':'AND', 'YOK':'NONE', 'VAR':'VAR', 'yarı':'half',
  'dk önce':'min ago', 'sa önce':'h ago', 'g önce':'d ago', 'hf önce':'w ago',
  'gördü,':'was shown,', 'için Sezon':'for Season', 'takım · Sezon':'team · Season',
  'oyuncu kaldı — maça çıkabilmek için daha fazla çıkaramazsın':'players left — you cannot remove any more and still field a team',
  'pozisyonunda saha oyuncusu yok':'there is no outfield player in that position',
  'ilk imza maaşına düşer (4× 5) + takımdan ayrılma serbestliği kazanırsın.':'drops to the first signing wage and you gain the freedom to leave the team.',
  '€ tutarı...':'€ amount...', '💎 tutarı...':'💎 amount...',
  '→ senaryo moduna dön':'→ back to scenario mode', '↩ Taçı':'↩ Throw-in',
  '✅ Onayladın':'✅ You approved', '✓ AKTİF':'✓ ACTIVE', '✔ TAM SÜRÜ':'✔ FULL SQUAD',
  '⚽ Transfer Teklifi':'⚽ Transfer Offer',
  '⚽ Oyuncuna Gelen Transfer Teklifi':'⚽ Transfer Offer For Your Player',
  '💎 tutarı...':'💎 amount...', '· kaydetme AÇIK':'· saving ON', '· kaydetme KİLİTLİ':'· saving LOCKED'
});

/* ── 26. dalga · son dinamik kalıplar ── */
window.I18N_PATTERNS.en.push(
  [/^Seviye (\d+)$/,                          'Level $1'],
  [/^Seviye (\d+) Oldun!$/,                   'You reached Level $1!'],
  [/^Seviye (\d+) → (\d+)$/,                  'Level $1 → $2'],
  [/^Seviye (\d+)'a Yükseldin!$/,             'You have been promoted to Level $1!'],
  [/^Sv\.(\d+)'e yükseldi$/,                  'rose to Lv.$1'],
  [/^Oyuncu Sv\.(\d+)$/,                      'Player Lv.$1'],
  [/^Sezon (\d+) \(Aktif\)$/,                 'Season $1 (Active)'],
  [/^SEZON (\d+) SONA ERDİ$/,                 'SEASON $1 HAS ENDED'],
  [/^Sezon (\d+) sona erdi!$/,                'Season $1 has ended!'],
  [/^Sezon (\d+) Federasyon Başkanı:$/,       'Season $1 Federation President:'],
  // (bu desen 45c'deki sıra ekli sürümle değiştirildi)
  [/^Sezona (\d+) gün$/,                      '$1 days to the season'],
  [/^Sezonun (\d+)\. gününde · (\d+) gün kaldı$/, 'On day $1 of the season · $2 days left'],
  
  [/^Sezon Sonu \((.+?)\)$/,                  'End of Season ($1)'],
  [/^Slot (\d+) Aç\?$/,                       'Unlock Slot $1?'],
  [/^Slot (\d+) açma$/,                       'unlocking slot $1'],
  [/^Önce Slot (\d+)'i açmalısın!$/,          'You must unlock slot $1 first!'],
  [/^Evet, (.+?) ile Aç$/,                    'Yes, unlock with $1'],
  [/^Minimum fiyat (.+?) olmalı\.$/,          'The minimum price must be $1.',],
  [/^Son (\d+) · (\d+)\. Maç$/,               'Round of $1 · Leg $2'],
  [/^Penaltılar (\d+)-(\d+)$/,                'Penalties $1-$2'],
  [/^Penaltı! (.+)$/,                         'Penalty! $1'],
  [/^Kale vuruşu — (.+)$/,                    'Goal kick — $1'],
  [/^Taç — (.+)$/,                            'Throw-in — $1'],
  [/^Sakatlık · (.+)$/,                       'Injury · $1'],
  [/^Sarı kart · (.+)$/,                      'Yellow card · $1'],
  [/^Kırmızı kart · (.+)$/,                   'Red card · $1'],
  [/^KIRMIZI KART! (.+?) oyun dışı$/,         'RED CARD! $1 is off'],
  [/^Maç (.+?) dakika sonra başlayacak — şimdi izlenemez$/, 'The match starts in $1 minutes — it cannot be watched yet'],
  [/^Maç (.+?) otomatik başlayacak$/,         'The match will start automatically $1'],
  [/^Mağaza · (.+)$/,                         'Shop · $1'],
  [/^Oyuncu Analizi (.+)$/,                   'Player Analysis $1'],
  [/^Piyasa Değerin (.+?) Sınırını Geçti$/,   'Your market value has passed the $1 limit'],
  [/^Sözleşmen (\d+) Gün Sonra Bitiyor$/,     'Your Contract Expires In $1 Days'],
  [/^Bu sezon (.+?) maçı yok$/,               'No $1 match this season'],
  [/^Bu sezon: \+(.+)$/,                      'This season: +$1'],
  
  [/^TAKİP ETTİKLERİM · (.+)$/,               'FOLLOWING · $1'],
  [/^TAKİPÇİLERİM · (.+)$/,                   'MY FOLLOWERS · $1'],
  
  [/^Kullanıcı bulunamadı: @(.+)$/,           'User not found: @$1'],
  [/^Henüz mesaj yok\. (.+?) ile konuşmaya başla\.$/, 'No messages yet. Start a conversation with $1.'],
  [/^Antrenman Merkezi Sv\.(\d+) · Eş Zamanlı: (.+)$/, 'Training Centre Lv.$1 · Simultaneous: $2'],
  [/^Antrenman Merkezi Sv\.(\d+): Eş zamanlı en fazla (\d+) antrenman\. Tesisi yükselt!$/,
    'Training Centre Lv.$1: at most $2 simultaneous sessions. Upgrade the facility!'],
  [/^Sakatlık süresi −%(\d+)$/,               'Injury duration −$1%'],
  [/^⚡\+(\d+) bonus enerji takıma eklendi!$/, '⚡+$1 bonus energy added to the team!'],
  [/^Sezon başlangıcına (\d+) gün — şimdi antrenmanla seviyeni yükselt$/,
    '$1 days to the season — raise your level by training now'],
  
  [/^Yeterli paran yok! Gerekli: (.+?) · Mevcut: (.+)$/, 'Not enough money! Required: $1 · Current: $2'],
  [/^❌ Bonservis için kasa yetersiz! Gereken: (.+?) · Mevcut: (.+)$/,
    '❌ Treasury too low for the fee! Required: $1 · Current: $2'],
  [/^❌ İmza elması için kasa yetersiz! Gereken: (.+?) · Mevcut: (.+)$/,
    '❌ Treasury too low for signing diamonds! Required: $1 · Current: $2'],
  [/^❌ Kasada yeterli elmas yok! Mevcut: (.+)$/, '❌ Not enough diamonds in the treasury! Current: $1'],
  [/^❌ Teklif satıcı fiyatının altında olamaz \(min (.+?)\)\.$/,
    '❌ The offer cannot be below the seller’s price (min $1).'],
  [/^⚠️ Kadro dolu \((.+?)\)\. Tesisleri yükselt veya bir oyuncu kov\.$/,
    '⚠️ Squad full ($1). Upgrade your facilities or release a player.'],
  [/^⚠️ Mevcut takımın \((.+?)\) varken yeni takım satın alırsan, eski takımın senden ayrılır\.$/,
    '⚠️ If you buy a new team while you have $1, your old team will leave you.'],
  [/^⚠️ Takım kasasında yetersiz elmas\. Gerekli: (.+?), kasada: (.+?)\.$/,
    '⚠️ Not enough diamonds in the team treasury. Required: $1, available: $2.'],
  [/^⚠️ Bu numara (.+?) oyuncusunda kullanılıyor\.$/, '⚠️ That number is used by $1.'],
  [/^İmza elması için kasada yeterli elmas yok \(mevcut: (.+?)\)$/,
    'Not enough diamonds in the treasury for the signing fee (current: $1)'],
  [/^Bu slotu açmak için (.+?) harcanacak\. \(Mevcut: (.+?)\)$/,
    'Unlocking this slot costs $1. (Current: $2)'],
  [/^Bu item için (.+?) gerekli ama sende sadece (.+?) var\..*$/,
    'This item costs $1 but you only have $2. You can buy a diamond pack.'],
  [/^Avatar değişimi için (.+?) gerekli ama sende sadece (.+?) var\.$/,
    'An avatar change costs $1 but you only have $2.'],
  [/^(Senin|Rakip) takımın maçıyla çakışıyor: (.+?)\. En az 1 saat boşluk gerekli\.$/,
    'Clashes with a match: $2. At least 1 hour gap is required.'],
  [/^Senin maçınla çakışıyor: (.+?)\. En az 1 saat boşluk gerekli\.$/,
    'Clashes with your match: $1. At least 1 hour gap is required.'],
  [/^Rakip takımın maçıyla çakışıyor: (.+?)\. En az 1 saat boşluk gerekli\.$/,
    'Clashes with the opponent’s match: $1. At least 1 hour gap is required.'],
  [/^✓ Kaydedildi · (.+)$/,                   '✓ Saved · $1'],
  [/^✅ Ödül alındı · (.+)$/,                  '✅ Reward claimed · $1'],
  [/^🏆 ÖDÜLÜ AL[:·] (.+)$/,                   '🏆 CLAIM REWARD: $1'],
  [/^💰 Sezon Ödülü: (.+)$/,                   '💰 Season Prize: $1'],
  [/^💎 (.+?)'den başlıyor$/,                  '💎 starts from $1'],
  
  [/^🚪 Takım satıldı, (.+?) iade edildi\.$/,  '🚪 Team sold, $1 refunded.'],
  
  [/^🌍 (.+?): Çeviri yakında! Şimdilik Türkçe kullanılıyor\.$/,
    '🌍 $1: translation coming soon! Turkish is used for now.']
);

/* ── 27. dalga · tarih biçimleri (virgülsüz), takvim, sezon başlığı ── */
window.I18N_PATTERNS.en.push(
  // "Pzt 7 Eyl" — maç önizleme / fikstür (virgülsüz biçim)
  [/^(Pzr|Paz|Pzt|Sal|Çar|Per|Cum|Cmt) (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)$/,
    m => (window.I18N.en[m[1]] || m[1]) + ' ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3])],
  [/^(Pzr|Paz|Pzt|Sal|Çar|Per|Cum|Cmt) (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (\d{4})$/,
    m => (window.I18N.en[m[1]] || m[1]) + ' ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3]) + ' ' + m[4]],
  [/^(Pzr|Paz|Pzt|Sal|Çar|Per|Cum|Cmt) (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) · (.+)$/,
    m => (window.I18N.en[m[1]] || m[1]) + ' ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3]) + ' · ' + m[4]],
  // "Sezon 3 · Gün 23" — parçalı hâlleri de dahil (ana sayfa innerHTML ile yazıyor)
  [/^· Gün (\d+)$/,                    '· Day $1'],
  [/^- Gün (\d+)$/,                    '- Day $1'],
  [/^Gün (\d+)$/,                      'Day $1'],
  [/^· Gün (\d+) \/ (\d+)$/,           '· Day $1 / $2'],
  [/^Sezon$/,                          'Season'],
  // takvim alt açıklaması
  [/^Sezonun (\d+)\. gününde$/,        'On day $1 of the season'],
  [/^Sezonun (\d+)\. gününde · (\d+) gün kaldı$/, 'Day $1 of the season · $2 days left'],
  [/^(\d+) gün kaldı$/,                '$1 days left'],
  [/^(\d+)\. gününde$/,                'on day $1']
);

Object.assign(window.I18N.en, {
  'Sezonun 40 günü boyunca neler yaşanacak':'What happens over the 40 days of the season',
  'Sezon Takvimi':'Season Calendar',
  'Sıralama modları':'Ranking modes',
  'Sonraki Dönem':'Next Window',
  'Kadro Dolu':'Squad Full',
  'Bu istek, sistem güncellemesinden önce gönderilmiş. Oyuncudan yeni istek göndermesini iste.':'This request was sent before the system update. Ask the player to send a new one.',
  'Ödeme sağlayıcı işlemi tamamlayamadı.':'The payment provider could not complete the transaction.',
  'Ödemen alındı ama elmaslar henüz görünmüyor.':'Your payment went through but the diamonds are not showing yet.',
  'İnternet bağlantını kontrol et, tekrar dene.':'Check your internet connection and try again.',
  'Farklı bir kart veya ödeme yöntemiyle tekrar deneyebilirsin.':'You can try again with a different card or payment method.',
  'bize yaz, işlem kaydın bizde duruyor.':'write to us — we still have a record of your transaction.',
  'oyuncunun yeteneklerinin ortalamasıdır ve':'is the average of the player’s skills and',
  'Sonuç puanına eklenir (grup maçında bonus yok)':'Added to the result points (no bonus in group matches)',
  'Maç, lig ve turnuva ödülleri otomatik olarak':'Match, league and tournament rewards are automatically',
  '🎁 Günlük Giriş Ödülleri':'🎁 Daily Login Rewards',
  'Günlük Giriş Ödülleri':'Daily Login Rewards',
  'Seri başlamadı':'Streak not started',
  'Eksik çeviriler':'Missing translations',
  'dokun → kopyala':'tap → copy',
  'liste boş ✓':'list empty ✓',
  'önce İngilizceye geç':'switch to English first',
  'kopyalanamadı':'could not copy',
  'G / B / M':'W / D / L',
  'Kademe':'Tier',
  'resmi':'competitive'
});

/* ── 28. dalga · listenden çıkan GERÇEK eksikler ─────────────────────
   Gönderdiğin listenin geri kalanı şehir/takım/oyuncu adıydı —
   onlar özel isim, çevrilmiyor.
   ─────────────────────────────────────────────────────────────────── */
Object.assign(window.I18N.en, {
  'EURO Cup · Kura Çekimi 🎲':'EURO Cup · The Draw 🎲',
  'Kura Çekimi':'The Draw',
  '3. Sağ Forvet':'3. Right Forward',
  'Sağ Forvet':'Right Forward',
  'Sol Forvet':'Left Forward',
  'Sağ Kanat':'Right Wing',
  'Sol Kanat':'Left Wing',
  'Forvet Arkası':'Attacking Midfield',
  'Sağ Bek':'Right Back',
  'Sol Bek':'Left Back',
  'Stoper':'Centre Back',
  'Santrfor':'Striker'
});
window.I18N_PATTERNS.en.push(
  // "⚽ 3. Lig · Week 1"  →  "⚽ 3rd Division · Week 1"
  [/^(.*?)(\d+)\. Lig · Week (\d+)$/,
    m => m[1] + (['','','2nd','3rd','4th','5th','6th','7th','8th'][Number(m[2])] || m[2]+'.') + ' Division · Week ' + m[3]],
  [/^(.*?)(\d+)\. Lig · (.+)$/,
    m => m[1] + (['','','2nd','3rd','4th','5th','6th','7th','8th'][Number(m[2])] || m[2]+'.') + ' Division · ' + _ic(m[3])],
  // "⭐ Grup G · 4 Ülke"
  [/^(.*?)Grup ([A-H]) · (\d+) Ülke$/, m => m[1] + 'Group ' + m[2] + ' · ' + m[3] + ' Countries'],
  [/^(.*?)Grup ([A-H])$/,              m => m[1] + 'Group ' + m[2]],
  // "Today · 6 Eylül Pazar"  (gün adı sonda)
  [/^(.*?)(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi)$/,
    m => m[1] + (window.I18N.en[m[4]] || m[4]) + ' ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3])],
  // "🔄 Sıfırlanmaya: 7sa 55dk (🇹🇷 Türkiye)"
  
  
  // "🟨 1 maç" / "🟥 2 maç"
  [/^(🟨|🟥|⚽|🅰️) (\d+) maç$/, m => m[1] + ' ' + m[2] + (m[2] === '1' ? ' match' : ' matches')],
  [/^(🟨|🟥|⚽|🅰️) (\d+) gol$/,  m => m[1] + ' ' + m[2] + (m[2] === '1' ? ' goal' : ' goals')]
);

/* ── 29. dalga · ekran görüntülerinden · ödül sistemi ── */
Object.assign(window.I18N.en, {
  'LIG MAÇ ÖDÜLLERİ':'LEAGUE MATCH REWARDS',
  'KUPA MAÇ ÖDÜLLERİ':'CUP MATCH REWARDS',
  'TURNUVA TUR & ŞAMPİYONLUK BONUSU':'TOURNAMENT ROUND & TITLE BONUS',
  'LIG SEZON-SONU SIRALAMA (ŞAMPİYON)':'LEAGUE END-OF-SEASON RANKING (CHAMPION)',
  'ŞAMPİYON ÖDÜLÜ':'CHAMPION PRIZE',
  'Ödül Sistemi':'Reward System',
  'Maç, turnuva ve lig sıralama ödülleri':'Match, tournament and league ranking rewards',
  'AŞAMA':'STAGE',
  'Aşama':'Stage',
  'Gruba çıkış':'Group stage',
  'Çeyrek':'Quarter-final',
  'Yarı':'Semi-final',
  'Finalist':'Runner-up',
  'Şampiyon':'Champion',
  'İlk 16 sıraya ödül verilir; aşağı sıralar kademeli azalır. Değerler 1.\'lik içindir.':'The top 16 places receive a prize; lower places are reduced in steps. The figures shown are for 1st place.',
  'EURO National Cup finansal ödül vermez — yalnızca milli takım prestiji ve oyuncu istatistikleri.':'The EURO National Cup carries no financial prize — only national team prestige and player statistics.',
  'finansal ödül vermez — yalnızca milli takım prestiji ve oyuncu istatistikleri.':'carries no financial prize — only national team prestige and player statistics.',

  // ── takvim listesi ──
  'Elite Ligi':'Elite League',
  'Elite Ligi · Play-off':'Elite League · Play-off',
  'Özel Etkinlik':'Special Event',
  'Sezon Başı':'Start of Season',
  'Sezon Sonu':'End of Season',
  'Avrupa Play-off':'European Play-off',
  'Federasyon Seçimi':'Federation Election',

  'Süper Lig':'Super League',
  'SALI':'TUE', 'PAZAR':'SUN', 'CUMA':'FRI',
  'KAZANDIN':'YOU WON',
  
  'ÖDÜLÜ AL':'CLAIM REWARD',
  '🏆 ÖDÜLÜ AL':'🏆 CLAIM REWARD',

  'Yunanistan':'Greece', 'İsveç':'Sweden', 'İspanya':'Spain', 'Hırvatistan':'Croatia',
  'İtalya':'Italy', 'Rusya':'Russia', 'Türkiye':'Turkey', 'İngiltere':'England',
  'Fransa':'France', 'Hollanda':'Netherlands', 'Almanya':'Germany', 'Portekiz':'Portugal',
  'Belçika':'Belgium', 'İsviçre':'Switzerland', 'Avusturya':'Austria', 'Polonya':'Poland',
  'Çekya':'Czechia', 'Danimarka':'Denmark', 'Norveç':'Norway', 'Finlandiya':'Finland',
  'İrlanda':'Ireland', 'İskoçya':'Scotland', 'Sırbistan':'Serbia', 'Romanya':'Romania',
  'Bulgaristan':'Bulgaria', 'Macaristan':'Hungary', 'Ukrayna':'Ukraine', 'İsrail':'Israel',
  'Slovenya':'Slovenia', 'Bosna Hersek':'Bosnia and Herzegovina', 'Kuzey Makedonya':'North Macedonia',
  'Bulgar':'Bulgarian'
});

window.I18N_PATTERNS.en.push(
  // "Yunanistan · Süper Lig" → "Greece · Super League"
  [/^(.+?) · Süper Lig$/,  m => _ic(m[1]) + ' · Super League'],
  [/^(.+?) · (\d+)\. Lig$/, m => _ic(m[1]) + ' · '
      + (['','','2nd','3rd','4th','5th','6th','7th','8th'][Number(m[2])] || m[2]+'.') + ' Division'],
  // ülke filtresi çipi: "İtalya (34)"
  [/^(.+?) \((\d+)\)$/, m => _ic(m[1]) + ' (' + m[2] + ')'],
  // "6 Eyl · Pazar" / "7 Eyl · Pazartesi"
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) · (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi)$/,
    m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2]) + ' · ' + (window.I18N.en[m[3]] || m[3])],
  // "6 Eylül · Pazar"
  [/^(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) · (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi)$/,
    m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2]) + ' · ' + (window.I18N.en[m[3]] || m[3])],
  [/^(🏆 )?ÖDÜLÜ AL · (.+)$/,     m => (m[1] || '') + 'CLAIM REWARD · ' + m[2]],
  [/^Elite Ligi · (.+)$/,         'Elite League · $1'],
  [/^(\d+) maçlık$/,              '$1-match']
);

/* Desen içindeki alt metni çevirmek için: önce sözlük, sonra tam T().
   "12 maç · Süper Lig" gibi metinlerde iç kısım ("12 maç") yalnızca
   sözlüğe bakılınca çevrilemiyordu; T() desenleri de deniyor. */
window._i18nIcCevir = function (t) {
  if (window.I18N && window.I18N.en && window.I18N.en[t] != null) return window.I18N.en[t];
  try { if (typeof window.T === 'function') { var r = window.T(t); if (r != null) return r; } } catch (e) {}
  return t;
};
var _ic = window._i18nIcCevir;

/* ── 30. dalga · ARŞİV sayfası (tamamı) ─────────────────────────────
   Sayfa gövdesi JS'te string birleştirmeyle üretiliyor
   ('<div>'+deger+'Galibiyet</div>'), bu yüzden önceki taramalarımda
   görünmemişti.
   ─────────────────────────────────────────────────────────────────── */
Object.assign(window.I18N.en, {
  // ── sekmeler / başlıklar ──
  'ARŞİV':'ARCHIVE',
  'ÖZETİM':'MY SUMMARY',
  'LİGLER':'LEAGUES',
  'KUPALAR':'CUPS',

  // ── özet sekmesi ──
  'Lig Performansı':'League Performance',
  'Kazanımlar':'Achievements',
  'Sezon Ödülü':'Season Prize',
  'lig sıralama ödülü':'league placement prize',
  'Kasaya yatan':'Paid into treasury',
  'Galibiyet':'Won',
  'Beraber':'Drawn',
  'Mağlup':'Lost',
  'Attı':'Scored',
  'Yedi':'Conceded',
  'Averaj':'Goal Diff.',
  'Sıra':'Rank',
  'Takım':'Teams',
  'TAKIM':'TEAM',
  'SZN':'SSN',
  'ŞAMPİYON':'CHAMPION',
  '🏆 Şampiyon':'🏆 Champion',
  'Bir takımda değilsin.':'You are not in a team.',
  'Takıma katıldığında sezon özetin burada görünecek.':'Your season summary will appear here once you join a team.',

  // ── lig sekmesi ──
  'TÜM PUAN DURUMU ▾':'FULL TABLE ▾',
  '1-4 Yükselme':'1-4 Promotion',
  '1 CHM':'1 CHM', '2 CHM-PO':'2 CHM-PO', '3 ELI':'3 ELI',
  '4 ELI-PO':'4 ELI-PO', '5 CON':'5 CON', '6 CON-PO':'6 CON-PO',

  // ── kupa / arşiv sekmesi ──
  'Kupa Kazananlar':'Cup Winners',
  'Tüm takımlar':'All teams',
  '🌍 Tüm Ülkeler':'🌍 All Countries',
  'tüm turnuvalar':'all tournaments',
  '📋 TÜM TURNUVA DETAYLARI ▸':'📋 ALL TOURNAMENT DETAILS ▸',
  'Aşama verisi yok.':'No stage data.',
  'Bu sezon için maç kaydı yok.':'No match records for this season.',
  'Final oynandı · kazanan penaltılarla belirlendi (kayıt yok)':'The final was played · the winner was decided on penalties (no record)',
  '⏳ Final henüz oynanmadı.':'⏳ The final has not been played yet.',
  '⏳ Yükleniyor…':'⏳ Loading…',
  'Veri yüklenemedi.':'Could not load the data.',
  '● Devam ediyor':'● In progress',
  '· CANLI':'· LIVE',

  // ── turnuva aşama adları ──
  'Grup Aşaması':'Group Stage',
  'Son 32':'Round of 32',
  'Son 16':'Round of 16',
  'Çeyrek Final':'Quarter-final',
  'Yarı Final':'Semi-final',
  'Avrupa':'Europe'
});

window.I18N_PATTERNS.en.push(
  // "⬆️ Süper Lig'e yükseldi" / "⬇️ 2. Lig'e düştü" / "✔️ Süper Lig'de kaldı"
  [/^⬆️ (.+?)'e yükseldi$/,  m => '⬆️ Promoted to '  + (window.I18N.en[m[1]] || m[1])],
  [/^⬆️ (.+?)'a yükseldi$/,  m => '⬆️ Promoted to '  + (window.I18N.en[m[1]] || m[1])],
  [/^⬇️ (.+?)'e düştü$/,     m => '⬇️ Relegated to ' + (window.I18N.en[m[1]] || m[1])],
  [/^⬇️ (.+?)'a düştü$/,     m => '⬇️ Relegated to ' + (window.I18N.en[m[1]] || m[1])],
  [/^✔️ (.+?)'de kaldı$/,    m => '✔️ Stayed in '    + (window.I18N.en[m[1]] || m[1])],
  [/^✔️ (.+?)'da kaldı$/,    m => '✔️ Stayed in '    + (window.I18N.en[m[1]] || m[1])],
  [/^⬆️ (.+?)'e yükselenler$/, m => '⬆️ Promoted to '  + (window.I18N.en[m[1]] || m[1])],
  [/^⬇️ (.+?)'e düşenler$/,    m => '⬇️ Relegated to ' + (window.I18N.en[m[1]] || m[1])],
  // "🏆 Süper Lig Şampiyonu"
  [/^🏆 (.+?) Şampiyonu$/,   m => '🏆 ' + (window.I18N.en[m[1]] || m[1]) + ' Champion'],
  [/^🏅 Ligde (\d+)\.$/, m => {
    var n = Number(m[1]), sf = ['th','st','nd','rd'][(n % 100 - n % 10 != 10) * (n % 10 < 4) * (n % 10)] || 'th';
    return '🏅 ' + n + sf + ' in the league';
  }],
  // "Süper Lig · 3." / "Süper Lig · 3. sıra"
  [/^(.+?) · (\d+)\. sıra$/, m => (window.I18N.en[m[1]] || m[1]) + ' · rank ' + m[2]],
  [/^(.+?) · (\d+)\.$/,      m => (window.I18N.en[m[1]] || m[1]) + ' · ' + m[2]],
  // "Süper Lig · Sezon 3"
  [/^(.+?) · Sezon (\d+)$/,  m => _ic(m[1]) + ' · Season ' + m[2]],
  // "12 maç · Süper Lig"
  [/^(\d+) maç · (.+)$/,     m => m[1] + ' matches · ' + _ic(m[2])],
  // sezon şeridi: "SEZON 3" / "SEZON 3 · CANLI"
  [/^SEZON (\d+)$/,          'SEASON $1'],
  [/^SEZON (\d+) · CANLI$/,  'SEASON $1 · LIVE'],
  // "Antakya için Sezon 3 lig kaydı bulunamadı."
  [/^(.+?) için Sezon (\d+) lig kaydı bulunamadı\.$/, 'No league record found for $1 in Season $2.'],
  [/^Sezon (\d+) için (.+?) lig kaydı yok\.$/,        'No league record for $2 in Season $1.'],
  // "Champions League · Sezon 3 · 4 kupa"
  [/^(.+?) · Sezon (\d+) · (\d+) kupa$/,
    m => (window.I18N.en[m[1]] || m[1]) + ' · Season ' + m[2] + ' · ' + m[3] + (m[3] === '1' ? ' cup' : ' cups')],
  [/^Sezon (\d+) Kazananlar$/,  'Season $1 Winners'],
  // "🌍 Avrupa kupası katılım hakkı · Sezon 4"
  [/^🌍 Avrupa kupası katılım hakkı · Sezon (\d+)$/, '🌍 European qualification · Season $1'],
  [/^(\d+) takım · Sezon (\d+)$/, '$1 teams · Season $2']
);

/* ── 30b · arşivde kalan iki metin ── */
Object.assign(window.I18N.en, {
  'Avrupa kupası katılım hakkı':'European qualification',
  '🌍 Avrupa kupası katılım hakkı':'🌍 European qualification',
  'Sezon Kazananlar':'Season Winners',
  'Şampiyonu':'Champion'
});

/* ── 30c · arşiv filtre mesajı ── */
window.I18N_PATTERNS.en.push(
  [/^Bu filtrede Sezon (\d+) kupası yok\.$/, 'No Season $1 cups match this filter.'],
  [/^Bu filtrede (.+?) kupası yok\.$/, m => 'No ' + (window.I18N.en[m[1]] || m[1]) + ' cups match this filter.']
);

/* ── 31. dalga · arşiv: kademe altyazıları, rekorlar, sayaçlar ── */
Object.assign(window.I18N.en, {
  'en üst kademe':'top tier',
  'orta kademe':'mid tier',
  'alt kademe':'lower tier',
  'milli takımlar':'national teams',
  'Rekorlar':'Records',
  '🌍 Rekorlar için yukarıdan bir ülke seç.':'🌍 Choose a country above to see records.',
  'Rekorlar için yukarıdan bir ülke seç.':'Choose a country above to see records.',
  'MİLLİ TAKIMLAR KUPASI':'NATIONS CUP',
  'CHAMPIONSHIP LEAGUE':'CHAMPIONSHIP LEAGUE',
  'ELITE LEAGUE':'ELITE LEAGUE',
  'CONVERGENCE LEAGUE':'CONVERGENCE LEAGUE'
});

window.I18N_PATTERNS.en.push(
  // "Sezon 3 · en üst kademe"
  [/^Sezon (\d+) · (.+)$/, m => 'Season ' + m[1] + ' · ' + _ic(m[2])],
  // "16 takım" / "16 takım · Sezon 3"
  [/^(\d+) takım$/,               '$1 teams'],
  [/^(\d+) takım · (.+)$/,        m => m[1] + ' teams · ' + _ic(m[2])],
  // "37 PUAN · +12"
  [/^(\d+) PUAN · (.+)$/,         '$1 POINTS · $2'],
  [/^(\d+) PUAN$/,                '$1 POINTS'],
  [/^(\d+) puan · (.+)$/,         m => m[1] + ' points · ' + _ic(m[2])],
  // "20 maç · 12 puan · +5 av."
  [/^(\d+) maç · (\d+) puan · (.+) av\.$/, '$1 matches · $2 points · $3 GD'],
  [/^(\d+) maç$/,                 m => m[1] + (m[1] === '1' ? ' match' : ' matches')],
  [/^(.+?) · Sezon (\d+) · (\d+) kupa$/,
    m => _ic(m[1]) + ' · Season ' + m[2] + ' · ' + m[3] + (m[3] === '1' ? ' cup' : ' cups')]
);

/* ── 31b · küçük harfli varyantlar ── */
Object.assign(window.I18N.en, {
  'Tüm ülkeler':'All countries',
  'Tüm takımlar':'All teams',
  'tüm ülkeler':'all countries',
  'tüm takımlar':'all teams'
});

/* ── 32. dalga · sıralama birim etiketleri + destek formu ───────────
   Bu etiketler koda küçük harfle yazılıp CSS ile büyütülüyor
   (text-transform:uppercase), o yüzden ekranda "YETENEK" görünüyor
   ama sözlük anahtarı "yetenek".
   ─────────────────────────────────────────────────────────────────── */
Object.assign(window.I18N.en, {
  'yetenek':'skill',
  'puan':'points',
  'toplam':'total',
  'gol':'goals',
  'asist':'assists',
  'piyasa değeri':'market value',
  'seviye':'level',
  'Serbest':'Free',
  'Aranıyor…':'Searching…',
  'Eşleşen sonuç yok':'No matching result',
  'Bağlantı yok':'No connection',

  // ── destek / talep formları ──
  'Buraya yaz…':'Write here…',
  'Buraya yaz...':'Write here...',
  'Mesajını yaz...':'Write your message...',
  'Milli takıma mesaj yaz...':'Write a message to the national team...',
  'Sorunu Bildir':'Report a Problem',
  'İstek Gönder':'Send Request',
  'Talep İlet':'Submit Request',
  'Şikayet, istek ve taleplerin admine iletilir. Genelde 24 saat içinde yanıtlanır.':'Your complaints, requests and suggestions go to the admin. Usually answered within 24 hours.'
});

/* ── 32b · kalan kısa etiketler ── */
Object.assign(window.I18N.en, {
  'Pas':'Passes',
  'seçim gününde':'on election day',
  'yönetimsiz':'unmanaged'
});

Object.assign(window.I18N.en, {
  'ALTIN':'GOLD',
  
  
  'AL':'CLAIM',
  'Altın':'Gold', 'Bronz':'Bronze', 'Gümüş':'Silver',
    

  // ── transfer ──
  '📭 Satışta oyuncu yok.':'📭 No players for sale.',
  'Satışta oyuncu yok.':'No players for sale.',
  'Takım liderleri buraya oyuncu ekleyebilir.':'Team leaders can add players here.',
  'Oyuncu veya mevki ara...':'Search player or position...',
  'Satış Listesi':'Sale List',
  'Serbest Oyuncu Listesi':'Free Agent List',

  // ── oyuncu kartı ──
  'Yrd. Kaptan':'Asst. Captain',
  'YRD. KAPTAN':'ASST. CAPTAIN',
  'Yrd. Kaptan · Sen':'Asst. Captain · You',
  '⭐ Yrd. Kaptan':'⭐ Asst. Captain',
  '👑 Kaptan':'👑 Captain',
  '★ Sen':'★ You',
  'Kariyer:':'Career:',
  '🎬 Kariyer:':'🎬 Career:',
  'Lig':'League',
  'Piyasa':'Market',
  'Maaş':'Wage',
  'Sözleşme':'Contract',
  'Profili Gör':'View Profile',
  'Mesaj Gönder':'Send Message',
  'Teklif Yap':'Make Offer',
  'Takımı Gör':'View Team',
  'Milli Takım':'National Team',
  'Forvet':'Forward',
  'Sol Forvet':'Left Forward',
  'Sağ Forvet':'Right Forward',
  'Kaleci':'Goalkeeper',
  'Defans':'Defence',
  'Orta Saha':'Midfield'
});

window.I18N_PATTERNS.en.push(
  // "Sv. 12" / "Sv.12" — seviye rozeti
  [/^Sv\.\s?(\d+)$/,                     'Lv. $1'],
  [/^Sv\.(\d+) · (.+)$/,   m => 'Lv.' + m[1] + ' · ' + _ic(m[2])],
  // "🎬 Kariyer: 17 Tem 2026 · S2"
  [/^🎬 Kariyer: (.+)$/,   m => '🎬 Career: ' + _ic(m[1])],
  [/^Kariyer: (.+)$/,      m => 'Career: ' + _ic(m[1])],
  // "17 Tem 2026 · S2"
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (\d{4}) · S(\d+)$/,
    m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2]) + ' ' + m[3] + ' · S' + m[4]],
  // "Artvin · Lig"
  [/^(.+?) · Lig$/,        m => m[1] + ' · League'],
  // günlük ücretsiz bilet
);

/* ── 34. dalga · turnuva ağacı (eşleşme durumları, tarihler) ── */
Object.assign(window.I18N.en, {
  'Bekliyor':'Pending',
  'BEKLİYOR':'PENDING',
  'belirleniyor':'to be decided',
  'tarih bekleniyor':'date pending',
  'Planlı':'Planned',
  'PLANLI':'PLANNED',
  'tek maç':'single leg',
  'Bu turnuva için takvim olayı bulunamadı.':'No calendar event found for this tournament.',
  'Final':'Final',
  'Final 🏆':'Final 🏆',
  'UZT':'AET',
  'Pen':'Pen'
});

window.I18N_PATTERNS.en.push(
  // ağaç tarihi: "8 Eyl · 9 Eyl"
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) · (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)$/,
    m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2]) + ' · ' + m[3] + ' ' + (window.I18N.en[m[4]] || m[4])],
  // "1.M 8 Eyl · 2.M 9 Eyl"  /  "1.M 2-1 · 2.M 0-0"
  [/^1\.M (.+?) · 2\.M (.+)$/, m => 'Leg 1 ' + _ic(m[1]) + ' · Leg 2 ' + _ic(m[2])],
  [/^(\d+)\.M (.+)$/,          m => 'Leg ' + m[1] + ' ' + _ic(m[2])],
  // "8 Eyl · tek maç"
  [/^(.+?) · tek maç$/,        m => _ic(m[1]) + ' · single leg'],
  // "5. Maç Günü · 8 Eyl"
  [/^(\d+)\. Maç Günü · (.+)$/, m => 'Matchday ' + m[1] + ' · ' + _ic(m[2])],
  // "Sezon 3 sonu sıralamasından · Play-Off'a gidecek takımlar"
  [/^Sezon (\d+) sonu sıralamasından · Play-Off'a gidecek takımlar$/,
    'From the end-of-season $1 standings · teams going to the Play-Off'],
  [/^(.+?) — Senin Takımın$/,  m => _ic(m[1]) + ' — Your Team']
);

Object.assign(window.I18N.en, {
  
  
});
window.I18N_PATTERNS.en.push(
);

/* ── 35b · maç motoru canvas uyarıları (oyuncu adı korunur) ── */
window.I18N_PATTERNS.en.push(
  [/^(.+?) vurdu, top auta gitti$/,          '$1 shot, the ball went wide'],
  [/^(.+?) vurdu — (.+?) kurtardı$/,         '$1 shot — $2 saved it'],
  [/^(.+?)['’](in|ın|nin|nın) şutu direkten döndü!$/, '$1’s shot came back off the post!'],
  [/^(.+?)['’](in|ın|nin|nın) vuruşu direğe çarptı!$/, '$1’s strike hit the post!'],
  [/^(.+?): (.+?) çıktı, (.+?) girdi$/,      '$1: $2 off, $3 on'],
  [/^(.+?) topu kaptı$/,                     '$1 won the ball'],
  [/^(.+?) ofsayta düştü$/,                  '$1 was caught offside'],
  [/^(.+?) kafayla gol attı!$/,              '$1 scored with a header!'],
  [/^(.+?) penaltıyı gole çevirdi\.?$/,      '$1 converted the penalty'],
  [/^(.+?) penaltıyı kaçırdı!$/,             '$1 missed the penalty!'],
  [/^(.+?) sakatlandı$/,                     '$1 is injured']
);

/* ── 36. dalga · milli takım kadrosu, sohbet, turnuva maç günleri ── */
Object.assign(window.I18N.en, {
  // ── kadro / sohbet rozetleri ──
  'SEN':'YOU',
  'Sen':'You',
  'Yrd. Kpt.':'Asst. Cpt.',
  'YRD. KPT.':'ASST. CPT.',
  'Kpt.':'Cpt.',
  'Kaptan':'Captain',
  'İlk 11':'Starting XI',
  'Yedek':'Substitute',
  'BOT':'BOT',
  'Milli Takım Kadrosu':'National Team Squad',
  '⭐ Milli Takım Kadrosu':'⭐ National Team Squad',

  // ── büyük harfli ay kısaltmaları (turnuva maç günü şeridi) ──
  'OCA':'JAN', 'ŞUB':'FEB', 'MAR':'MAR', 'NİS':'APR', 'MAY':'MAY', 'HAZ':'JUN',
  'TEM':'JUL', 'AĞU':'AUG', 'EYL':'SEP', 'EKİ':'OCT', 'KAS':'NOV', 'ARA':'DEC',

  'Güncel aşama:':'Current stage:',
  'Güncel aşama':'Current stage'
});

window.I18N_PATTERNS.en.push(
  // "1. MAÇ GÜNÜ · 17 EYL Per"  (ay BÜYÜK, gün adı normal — CSS büyütüyor)
  [/^(\d+)\. MAÇ GÜNÜ · (\d{1,2}) (OCA|ŞUB|MAR|NİS|MAY|HAZ|TEM|AĞU|EYL|EKİ|KAS|ARA) (Paz|Pzt|Sal|Çar|Per|Cum|Cmt)$/,
    m => 'MATCHDAY ' + m[1] + ' · ' + (window.I18N.en[m[4]] || m[4]) + ' ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3])],
  [/^(\d+)\. MAÇ GÜNÜ · (.+)$/,  m => 'MATCHDAY ' + m[1] + ' · ' + _ic(m[2])],
  [/^(\d+)\. MAÇ GÜNÜ$/,         'MATCHDAY $1'],
  // "1. Maç Günü · 17 Eyl Per"
  [/^(\d+)\. Maç Günü · (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (Paz|Pzt|Sal|Çar|Per|Cum|Cmt)$/,
    m => 'Matchday ' + m[1] + ' · ' + (window.I18N.en[m[4]] || m[4]) + ' ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3])],
  // "17 EYL Per" / "17 Eyl Per"  (tek başına tarih)
  [/^(\d{1,2}) (OCA|ŞUB|MAR|NİS|MAY|HAZ|TEM|AĞU|EYL|EKİ|KAS|ARA) (Paz|Pzt|Sal|Çar|Per|Cum|Cmt)$/,
    m => (window.I18N.en[m[3]] || m[3]) + ' ' + m[1] + ' ' + (window.I18N.en[m[2]] || m[2])],
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (Paz|Pzt|Sal|Çar|Per|Cum|Cmt)$/,
    m => (window.I18N.en[m[3]] || m[3]) + ' ' + m[1] + ' ' + (window.I18N.en[m[2]] || m[2])],
  // "Türkiye · Güncel aşama: Group Stage"
  [/^(.+?) · Güncel aşama: (.+)$/, m => _ic(m[1]) + ' · Current stage: ' + _ic(m[2])],
  [/^(.+?) · Güncel aşama:$/,      m => _ic(m[1]) + ' · Current stage:'],
  // "MİLLİ TAKIM KADROSU (17/18)"
  [/^⭐ Milli Takım Kadrosu \((\d+)\/(\d+)\)$/, '⭐ National Team Squad ($1/$2)'],
  [/^Milli Takım Kadrosu \((\d+)\/(\d+)\)$/,   'National Team Squad ($1/$2)']
);

/* ── 37. dalga · finans, kit renkleri, manifesto, maaş detayı ── */
Object.assign(window.I18N.en, {
  // ── finans / son işlemler ──
  'Son İşlemler':'Recent Transactions',
  'Galibiyet Primi':'Win Bonus',
  'Beraberlik Primi':'Draw Bonus',
  'Mağlubiyet':'Defeat',
  'Bilet Geliri':'Ticket Income',
  'Maaş Ödemesi':'Wage Payment',
  'Finans Merkezi Bonus':'Finance Centre Bonus',
  'Sezon Sonu':'End of Season',
  'Kasa':'Treasury',
  'TREASURY':'TREASURY',
  'Gelir':'Income',
  'Gider':'Expense',

  // ── kit renkleri ──
  'Beyaz':'White', 'Siyah':'Black', 'Kırmızı':'Red', 'Koyu Mavi':'Navy',
  'Açık Mavi':'Sky Blue', 'Yeşil':'Green', 'Sarı':'Yellow', 'Turuncu':'Orange',
  'Mor':'Purple', 'Pembe':'Pink', 'Bordo':'Maroon', 'Lacivert':'Dark Navy',
  'Camgöbeği':'Cyan', 'Gri':'Grey', 'Altın':'Gold',
  'Forma':'Shirt', 'Şort':'Shorts', 'Çorap':'Socks',
  'Takım Formaları':'Team Kits',
  'elmas':'diamonds',

  // ── manifesto ──
  'Bu takımın henüz manifestosu yazılmadı.':'This team has not written a manifesto yet.',
  'Henüz manifesto yazılmadı':'No manifesto written yet',
  'Takımın yöneticileri tarafından yazıldı':'Written by the team’s management'
});

window.I18N_PATTERNS.en.push(
  // maaş detayı: "Yetenek 10"
  [/^Yetenek (\d+)$/,                        'Skill $1'],
  [/^Seviye (\d+) → (\d+)$/,                 'Level $1 → $2'],
  [/^🎉 Yetenek (\d+) → (\d+)$/,             '🎉 Skill $1 → $2'],
  // finans satırları
  [/^Galibiyet Primi @ (.+)$/,               'Win Bonus @ $1'],
  [/^Galibiyet Primi vs (.+)$/,              'Win Bonus vs $1'],
  [/^Beraberlik Primi @ (.+)$/,              'Draw Bonus @ $1'],
  [/^Beraberlik Primi vs (.+)$/,             'Draw Bonus vs $1'],
  [/^Bilet Geliri: (.+)$/,                   'Ticket Income: $1'],
  [/^Bilet Geliri \((.+?) \/ (.+?) kapasite\)$/, 'Ticket Income ($1 / $2 capacity)'],
  [/^Bilet Geliri \((.+)\)$/,                'Ticket Income ($1)'],
  [/^Maaş Ödemesi: (.+?) \(Sezon (\d+) Gün (\d+)\)$/, 'Wage Payment: $1 (Season $2 Day $3)'],
  [/^Maaş Ödemesi: (.+)$/,                   'Wage Payment: $1'],
  [/^Finans Merkezi Bonus \(\+%(\d+)\)$/,    'Finance Centre Bonus (+$1%)'],
  [/^Sezon Sonu \((.+)\)$/,                  'End of Season ($1)'],
  [/^(.+?) Bonusu \((.+?)\)$/,     m => _ic(m[1]) + ' Bonus (' + m[2] + ')'],
  // kit: "Sonraki değişim: 300 elmas"
  [/^Sonraki değişim: (\d+) elmas$/,         'Next change: $1 diamonds'],
  [/^(\d+) elmas$/,                          '$1 diamonds'],
  [/^Maliyet kasadan düşülür · her değişimde \+(\d+) artar$/,
    'Cost is deducted from the treasury · rises by +$1 each change']
);

/* ── 38. dalga · oyuncu mevkileri (tam adlar) + kariyer başlangıcı ── */
Object.assign(window.I18N.en, {
  'Kaleci':'Goalkeeper',
  'Sağ Bek':'Right Back',
  'Stoper':'Centre Back',
  'Sol Bek':'Left Back',
  'Defansif Orta Saha':'Defensive Midfielder',
  'Merkez Orta Saha':'Central Midfielder',
  'Sağ Kanat':'Right Winger',
  'Sol Kanat':'Left Winger',
  'Forvet Arkası':'Attacking Midfielder',
  'Sağ Forvet':'Right Forward',
  'Sol Forvet':'Left Forward',
  'Forvet':'Striker',
  'Kariyer başlangıcı:':'Career start:',
  '🎬 Kariyer başlangıcı:':'🎬 Career start:',
  'Piyasa Değeri':'Market Value',
  'Güncel Maaş':'Current Salary',
  'Uluslararası':'International'
});

window.I18N_PATTERNS.en.push(
  // "1. Sol Forvet"  /  "2. Forvet"  /  "3. Sol Kanat"
  [/^(\d+)\. (Kaleci|Sağ Bek|Stoper|Sol Bek|Defansif Orta Saha|Merkez Orta Saha|Sağ Kanat|Sol Kanat|Forvet Arkası|Sağ Forvet|Sol Forvet|Forvet)$/,
    m => m[1] + '. ' + (window.I18N.en[m[2]] || m[2])],
  // "🎬 Kariyer başlangıcı: 27 May 2026 · S1"
  [/^🎬 Kariyer başlangıcı: (.+)$/,  m => '🎬 Career start: ' + _ic(m[1])],
  [/^Kariyer başlangıcı: (.+)$/,     m => 'Career start: ' + _ic(m[1])],
  // "27 May 2026 · S1"   (ay kısaltması + sezon)
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (\d{4}) · S(\d+)$/,
    m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2]) + ' ' + m[3] + ' · S' + m[4]],
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (\d{4})$/,
    m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2]) + ' ' + m[3]]
);

/* ── 38b · mevki grubu kısaltmaları + seviye rozeti ──────────────────
   KL = Kaleci, OS = Orta Saha (DF/FW zaten İngilizce).
   Bunlar hem bar etiketi hem de eski mevki kodu; her iki bağlamda da
   GK / MF doğru karşılık.
   ─────────────────────────────────────────────────────────────────── */
Object.assign(window.I18N.en, {
  'KL':'GK',
  'OS':'MF',
  'SV':'LV',
  'Sv':'Lv',
  'STB':'CB', 'SB':'RB', 'DOS':'DM', 'SAK':'RM', 'SOK':'LM'
});
window.I18N_PATTERNS.en.push(
  [/^SV (\d+)$/,   'LV $1'],
  [/^SV(\d+)$/,    'LV$1'],
  [/^→ ?LV\.(\d+)$/, '→ LV.$1']
);

/* ── 39. dalga (1/4) · turnuva & lig istatistik başlıkları ── */
Object.assign(window.I18N.en, {
  'Gol Krallığı':'Top Scorers',
  'Asist Krallığı':'Top Assists',
  'En Yüksek Reyting':'Highest Rating',
  'EN YÜKSEK REYTİNG':'HIGHEST RATING',
  'EN YÜKSEK':'HIGHEST',
  'Reyting':'Rating',
  'Ortalama Reyting':'Average Rating',
  'En iyi savunma':'Best defence',
  'En yüksek puan':'Highest points',
  'En çok gol atan':'Top scorer',
  'Toplam gol':'Total goals',
  'Takım sayısı':'Number of teams',
  'Top Kapma':'Ball Winning',
  'Yükselme':'Promotion',
  'Önceki Sezonlar':'Previous Seasons',
  'ÇİFTE KUPA':'THE DOUBLE',
  'ÜÇLEME':'THE TREBLE',
  '🔥 DERBİ':'🔥 DERBY',
  '👑 BAŞKAN':'👑 PRESIDENT',
  '✓ Top 10':'✓ Top 10',
  'Konuşma':'Conversation',
  'Senin Maaş Yükün':'Your Wage Bill',
  'Alıcının Ödeyeceği Maaş':'Wage The Buyer Will Pay',
  'Her Taksit (×4/sezon)':'Each Instalment (×4/season)',
  'İmza Elması (oyuncuya)':'Signing Diamonds (to the player)',
  'Takım Sahibi · Kontrat Yok':'Team Owner · No Contract',
  'TAKIMDAN ÇIKARSIN':'REMOVE FROM TEAM',
  '⭐ Senin Ülken':'⭐ Your Country',
  'EN İYİ DEĞER':'BEST VALUE',
  '🎒 Aktif slot · maçlarda yetenek bonusu aktif':'🎒 Active slot · skill bonus applies in matches',
  '📋 Detay & Kaptana Talep Gönder':'📋 Details & Send Request To Captain',
  '⚽ Takım seç…':'⚽ Choose a team…',
  '🏆 Klasman seç…':'🏆 Choose a division…',
  '↕ daha eski sezonlar için kaydır':'↕ scroll for older seasons',
  'Sezonluk dereceler için “Lig Şampiyonluğu” veya “Avrupa Kupası” kutusuna dokun.':'For seasonal honours, tap the “League Title” or “European Cup” box.',
  'Kaptan doğrudan ayrılamaz; aksi halde takım':'The captain cannot leave directly; otherwise the team',
  'Bir oyuncuyu kaptan yap, üye olarak kal.':'Make another player captain and stay on as a member.',
  'Kovulan veya takımı dağılan oyuncular burada listelenir.':'Players who were released or whose team disbanded are listed here.',
  'Başkanlığa aday olanlar · oylama sezon başında açılır · oy verme':'Candidates for the presidency · voting opens at the start of the season · voting',
  'sözleşmesiz oyuncu kabul ediyor':'accepts players without a contract',
  'sözleşmesiz oyuncu kabul etmiyor':'does not accept players without a contract',
  'katılım şartlarını (min yetenek/seviye) karşılamıyorsun':'you do not meet the entry criteria (min skill/level)',
  'En fazla 3 kelime: 1-2 ad + 1 soyad.':'At most 3 words: 1–2 first names + 1 surname.',
  'Kullanıcı adı 3-20 karakter olmalı; harf, rakam, nokta, alt çizgi ve tire içerebilir.':'The username must be 3–20 characters and may contain letters, digits, dots, underscores and hyphens.',
  'Engellenme Sebebi':'Reason',
  'Tekrar Oyna':'Ban ends',
  'Hesabın Engellendi':'Your Account Is Blocked',
  'Bu hesap yönetici tarafından askıya alındı. Aşağıdaki süre boyunca oyuna giriş yapamazsın.':'This account has been suspended by an admin. You cannot sign in for the period shown below.',
  'Hata olduğunu düşünüyorsan yöneticiyle iletişime geç.':'If you think this is a mistake, contact an admin.',
  'Elmasların Hazır':'Your Diamonds Are Ready'
});

/* ── 39. dalga (2/4) · "veri yok" boş durum mesajları ── */
Object.assign(window.I18N.en, {
  'Avrupa geçmişi yok.':'No European history.',
  'Lig geçmişi yok.':'No league history.',
  'Takım geçmişi henüz yok':'No team history yet',
  'Henüz fikstür yok':'No fixtures yet',
  'Henüz işlem yok':'No transactions yet',
  'Bu sezon henüz işlem yok.':'No transactions this season yet.',
  'Henüz kupa kazanılmadı.':'No trophies won yet.',
  'Henüz oyuncu profili yok':'No player profile yet',
  'Henüz teklif yok.':'No offers yet.',
  'Henüz yardımcı atanmadı.':'No assistants appointed yet.',
  'Henüz yarışma verisi yok':'No competition data yet',
  'Henüz seçim yapılmadı — ilk başkan seçimle belirlenecek.':'No election has been held yet — the first president will be elected.',
  'Bu lig için henüz veri yok.':'No data for this league yet.',
  'Bu sezon için veri yok.':'No data for this season.',
  'Bu kategoride üye yok.':'No members in this category.',
  'Bu mevkide oyuncu yok.':'No players in this position.',
  'Bu filtreye uygun olay bulunamadı.':'No events match this filter.',
  'Bu görünümde maç bulunmuyor':'No matches in this view',
  'Bu tarihte maç bulunmuyor':'No matches on this date',
  'Kadroda oyuncu yok.':'No players in the squad.',
  'Dolabında satılacak item yok.':'No items in your wardrobe to sell.',
  'Diziliş bulunamadı.':'Line-up not found.',
  'Diziliş verisi yok':'No line-up data',
  'Yedek listesi bulunamadı.':'Substitute list not found.',
  'Yedek yok.':'No substitutes.',
  'Sezon verisi bulunamadı':'Season data not found',
  'Sezon verisi yok':'No season data',
  'Sonuç bulunamadı':'No results found',
  '🔍 Sonuç bulunamadı':'🔍 No results found',
  'Sonuç verisi yok':'No result data',
  'İstatistik verisi yok':'No statistics data',
  'Piyasa değeri geçmişi yok':'No market value history',
  'Piyasa değeri verisi yok':'No market value data',
  'Grafik için yeterli veri yok':'Not enough data for a chart',
  'Yetenek bonusu yok':'No skill bonus',
  'Tur bilgisi yok':'No round information',
  'Ülke bulunamadı.':'Country not found.',
  'Şu an aktif oylama yok':'No active vote right now',
  'Şu anda canlı maç yok':'No live matches right now',
  'Oynanmış maçlar burada görünmez.':'Played matches are not shown here.',
  'Backend bağlandığında burada gözükecek.':'This will appear once the backend is connected.',
  'EURO Cup için takvim olayı bulunamadı.':'No calendar event found for the EURO Cup.',
  '11 oyuncu yok. Önce takım sayfasında diziliş yap.':'You do not have 11 players. Set your line-up on the team page first.',
  '🆓 Boşta oyuncu yok.':'🆓 No free agents.',
  '📭 Mesaj yok':'📭 No messages',
  '📭 Şu anda satışta takım yok.':'📭 No teams for sale right now.',
  
  '⏳ Fikstür yükleniyor…':'⏳ Loading fixtures…',
  'Maç akışı birazdan başlıyor…':'The match feed starts shortly…',
  '• yakında':'• coming soon',
  'Yok':'None',
  'Transfer':'Transfer'
});

/* ── 39. dalga (3/4) · strateji seviyeleri, sakatlık şiddeti ──────────
   'Orta' burada "cross" değil, orta SEVİYE demek (pres yoğunluğu ve
   sakatlık şiddeti). Yanlış çevirmemek için ayrı tutuldu.
   ─────────────────────────────────────────────────────────────────── */
Object.assign(window.I18N.en, {
  'Orta':'Medium',
  'Yüksek':'High',
  'Minimal':'Minimal',
  'Düşük':'Low',
  'Hafif':'Minor',
  'Ağır':'Serious',
  'Normal':'Normal',
  'Dengeli':'Balanced'
});

/* ── 39. dalga (4/4) · kalan desenler (değişken içeren metinler) ── */
window.I18N_PATTERNS.en.push(
  [/^İlk (\d+)$/,                              'Top $1'],
  [/^(.+?) \(Top (\d+)\)$/,       m => _ic(m[1]) + ' (Top ' + m[2] + ')'],
  [/^(.+?) \(Toplam (\d+)-(\d+)\)$/, m => _ic(m[1]) + ' (Total ' + m[2] + '-' + m[3] + ')'],
  [/^(\d+) lig · (\d+) takım$/,                '$1 leagues · $2 teams'],
  [/^(\d+) şehir · (\d+) lig$/,                '$1 cities · $2 leagues'],
  [/^(.+?) · (.+?) · (.+?) nüfus$/, m => _ic(m[1]) + ' · ' + _ic(m[2]) + ' · population ' + m[3]],
  [/^(\d+) maç sonuçları$/,                    '$1 match results'],
  [/^(\d+) asist \+(\d+)XP$/,                  '$1 assists +$2XP'],
  [/^(\d+) gol \+(\d+)XP$/,                    '$1 goals +$2XP'],
  [/^(\d+) dk (\d+) sn sonra$/,                'in $1 min $2 s'],
  [/^(\d+) sa (\d+) dk sonra$/,                'in $1 h $2 min'],
  [/^(\d+) gün (\d+) sa sonra$/,               'in $1 d $2 h'],
  [/^(\d+) saniye sonra$/,                     'in $1 seconds'],
  [/^(\d+) gün sonra$/,                        'in $1 days'],
  [/^(\d+) dakika · (.+)$/,       m => m[1] + ' minutes · ' + _ic(m[2])],
  [/^(\d+)\. atış ·$/,                         'Kick $1 ·'],
  [/^(\d+)\/4 TAKSİT \(GÜN (\d+)\)$/,          '$1/4 INSTALMENTS (DAY $2)'],
  [/^(\d+)\/(\d+) · yabancı (\d+)\/(\d+)$/,    '$1/$2 · foreign $3/$4'],
  [/^(\d+)K \/ hafta$/,                        '$1K / week'],
  [/^(.+?) · Seviye$/,            m => _ic(m[1]) + ' · Level'],
  [/^(.+?) · Takım: (.+)$/,       m => _ic(m[1]) + ' · Team: ' + m[2]],
  [/^(.+?) · Satıcı: (.+)$/,      m => _ic(m[1]) + ' · Seller: ' + m[2]],
  [/^(.+?) · Kupa Koleksiyonu$/,  m => _ic(m[1]) + ' · Trophy Collection'],
  [/^(.+?) · (\d+) Lig$/,         m => _ic(m[1]) + ' · ' + m[2] + ' Leagues'],
  [/^(.+?) — Henüz Hazır Değil$/, m => _ic(m[1]) + ' — Not Ready Yet'],
  [/^(.+?) — (\d+)\. günde \((\d+) günlük\)$/, m => _ic(m[1]) + ' — on day ' + m[2] + ' (' + m[3] + ' days)'],
  [/^(.+?)'dan (.+?)'a transfer$/,             'transfer from $1 to $2'],
  [/^(.+?) Başarım Açıldı — Ödüllerini Al$/,   m => _ic(m[1]) + ' Achievement Unlocked — Claim Your Rewards'],
  [/^Başarım Açıldı — Ödülünü Al$/,            'Achievement Unlocked — Claim Your Reward'],
  [/^(.+?) Boşta · Bonservis yok$/,            m => _ic(m[1]) + ' Free · no transfer fee'],
  [/^(.+?) Kontratlı oyuncu\. Bonservis kasandan$/, m => _ic(m[1]) + ' Player under contract. The fee comes from your treasury'],
  [/^(.+?) Oyuncu Bitkin — Rotasyon Öner$/,    m => _ic(m[1]) + ' Player Exhausted — Suggest Rotation'],
  [/^(.+?) Yönetimi$/,            m => _ic(m[1]) + ' Management'],
  [/^(.+?) Milli Takım$/,         m => _ic(m[1]) + ' National Team'],
  [/^(.+?) işlemi sadece transfer dönemlerinde yapılabilir$/,
    m => _ic(m[1]) + ' can only be done during transfer windows'],
  
  [/^(.+?) takımı şu an dolu$/,                m => _ic(m[1]) + ' is currently full'],
  [/^(.+?) milli takımıyla kazanılan kupalar$/, m => 'trophies won with the ' + _ic(m[1]) + ' national team'],
  [/^(.+?) sakatlığı \((\d+) maç\)$/,          '$1 injury ($2 matches)'],
  [/^(.+?) sakatlığı · ~(\d+) maç dışında$/,   '$1 injury · out for about $2 matches'],
  [/^(.+?) seyirci · €(.+?)\/maç \(Süper Lig\)$/, '$1 spectators · €$2/match (Super League)'],
  [/^→ (.+?) seyirci · €(.+?)\/maç$/,          '→ $1 spectators · €$2/match'],
  [/^(.+?) ile olan tüm konuşma silinecek\. Bu işlem geri alınamaz\.$/,
    'Your whole conversation with $1 will be deleted. This cannot be undone.'],
  [/^(.+?) pazar yerinden geri alınacak\.$/,   '$1 will be withdrawn from the marketplace.'],
  [/^(.+?) pazar yerinden geri alınacak ve dolabında tekrar kullanılabilir olacak\.$/,
    '$1 will be withdrawn from the marketplace and usable in your wardrobe again.'],
  [/^(.+?) transfer pazarından geri alınacak ve takımında kalmaya devam edecek\.$/,
    '$1 will be withdrawn from the transfer market and stay with your team.'],
  [/^(.+?) kişisini KAPTAN yapacaksın\..*$/,
    'You will make $1 the CAPTAIN. Authority passes to them and you become an ordinary member. Do you confirm?'],
  [/^Sezon (\d+) Sonu \(Gün 40\) · (.+)$/,     'End of Season $1 (Day 40) · $2'],
  [/^Sezon (\d+) sonu · (.+)$/,                'End of season $1 · $2'],
  [/^Sezon (\d+) başkanlık seçimi · (\d+)\. günün$/, 'Season $1 presidential election · on day $2 at'],
  [/^Sezonda atılan toplam (\d+)$/,            '$1 scored in total this season'],
  [/^Sezona (\d+) gün kaldı — sezon başlayınca her gün canlanacak$/,
    '$1 days to the season — it comes alive daily once it starts'],
  [/^Sezon başlangıcına (\d+) gün — turnuvalar 1\. sezon sonunda hak kazananlarla başlar\.$/,
    '$1 days to the season — tournaments begin at the end of season 1 with the qualifiers.'],
  [/^Takım Satın Alma: (.+)$/,                 'Team Purchase: $1'],
  [/^Satışta: (.+?) · İlanı Düzenle$/,         'For sale: $1 · Edit Listing'],
  [/^Piyasa Değeri(.+)$/,         m => 'Market Value' + m[1]],
  
  [/^(.+?) Gönder$/,              m => _ic(m[1]) + ' Send'],
  [/^(.+?) MAÇ$/,                 m => _ic(m[1]) + ' MATCHES'],
  [/^(.+?) Mesaj Gönder$/,        m => _ic(m[1]) + ' Send Message'],
  [/^(.+?) Profili Görüntüle$/,   m => _ic(m[1]) + ' View Profile'],
  [/^(.+?) Takımını Gör$/,        m => _ic(m[1]) + ' View Team'],
  [/^(.+?) × 4 \(gün 10\/20\/30\/40\)$/,       '$1 × 4 (days 10/20/30/40)'],
  [/^(.+?) özelliğine sahip bu itemi pazar yerinde satışa çıkar\..*$/,
    m => 'List this item with the ' + _ic(m[1]) + ' attribute on the marketplace. Suggested price range: 100–800 💎.'],
  [/^(.+?)\. Diziliş'ten yedek oyuncularla rotasyon yapmanı öneririz\.$/,
    m => _ic(m[1]) + '. We suggest rotating with substitutes from the Line-up screen.'],
  [/^(.+?) kadromuz hazır\..*$/,  m => _ic(m[1]) + ' our squad is ready. Let us have a good game.'],
  [/^(.+?) → (.+?) · (\d+) gün(.*)$/, m => _ic(m[1]) + ' → ' + _ic(m[2]) + ' · ' + m[3] + ' days' + m[4]],
  [/^(.+?) \/ (.+?) oyuncu — önce kadroda yer aç$/, '$1 / $2 players — make room in the squad first'],
  [/^(.+?) uyruklu · (.+?) oyuncu havuzu · (.+)$/, m => _ic(m[1]) + ' nationality · $2 player pool · $3'.replace('$2',m[2]).replace('$3',m[3])],
  [/^(.+?) bugün maç yapmıyor\. Yarın yeni maçlar var\.$/, m => _ic(m[1]) + ' is not playing today. There are new matches tomorrow.'],
  [/^(.+?) katılımı kazandın!$/,  m => 'You qualified for ' + _ic(m[1]) + '!'],
  [/^Bugün(\d+)$/,                'Today $1'],
  [/^(.+?) · (\d+)-(\d+)\. günler$/, m => _ic(m[1]) + ' · days ' + m[2] + '–' + m[3]]
);

/* ── 40. dalga · son kalanlar ── */
Object.assign(window.I18N.en, {
  'Bu ülkede lig yok.':'There are no leagues in this country.',
  
  'ŞL/AVL/KL':'CL/EL/GK'
});
window.I18N_PATTERNS.en.push(
  // maç anlatımı — oyuncu/takım adı korunur
  [/^(.+?) hız kazanıyor sağ kanattan$/,      '$1 picks up speed down the right'],
  [/^(.+?) hız kazanıyor sol kanattan$/,      '$1 picks up speed down the left'],
  [/^(.+?) kafası üstten geçti$/,             '$1’s header went over'],
  [/^(.+?) sol alt köşeyi kapattı$/,          '$1 covered the bottom-left corner'],
  [/^(.+?) sağ alt köşeyi kapattı$/,          '$1 covered the bottom-right corner'],
  [/^(.+?)['’]?(in|ın|nin|nın)? şutu yanından geçti!$/, '$1’s shot went just wide!'],
  [/^(.+?) tek başına alan buluyor!$/,        '$1 finds space on his own!'],
  [/^(.+?) pres uyguluyor$/,                  '$1 are pressing'],
  [/^GOOOL! (.+?) farka gidiyor!$/,           'GOAAAL! $1 are pulling away!'],
  [/^GOOOL! (.+?) eşitledi!$/,                'GOAAAL! $1 have equalised!'],
  [/^GOOOL! (.+?) öne geçiyor!$/,             'GOAAAL! $1 take the lead!'],
  [/^GOL! (.+?) eşitledi!$/,                  'GOAL! $1 have equalised!'],
  [/^GOL! GOL! GOL! (.+?) öne geçiyor!$/,     'GOAL! GOAL! GOAL! $1 take the lead!'],
  // haftalık yarış sonucu
  [/^(\d+)\. oldun! Haftalık turnuva ödülleri hesabına yatırıldı$/,
    m => {
      var n = Number(m[1]), sf = ['th','st','nd','rd'][(n%100-n%10!=10)*(n%10<4)*(n%10)] || 'th';
      return 'You finished ' + n + sf + '! The weekly tournament rewards have been credited to your account';
    }],
  // örnek/demo bildirim metni
  [/^(.+?): "Maç sonrası nasıldın\?"$/,       '$1: "How did you feel after the match?"'],
  [/^İlk 11 tamamlanmadan kaydedilemez \((.*)$/, 'Cannot be saved before the starting XI is complete ($1']
);

/* ── 41. dalga · ÖDÜL SİSTEMİ modalı (gerçek yazımlarla) ─────────────
   Bu başlıklar koda NORMAL harfle yazılmış, ekranda CSS büyütüyor.
   Daha önce BÜYÜK harfli eklediğim için hiç tutmamıştı. Ayrıca alt
   nottaki kesme işareti tipografik (’), düz (') değil.
   ─────────────────────────────────────────────────────────────────── */
Object.assign(window.I18N.en, {
  'Lig Maç Ödülleri':'League Match Rewards',
  'Kupa Maç Ödülleri':'Cup Match Rewards',
  'Turnuva Tur & Şampiyonluk Bonusu':'Tournament Round & Title Bonus',
  'Lig Sezon-Sonu Sıralama (Şampiyon)':'League End-of-Season Standings (Champion)',
  'Şampiyon ödülü':'Champion prize',
  'Beraberlik':'Draw',
  'İlk 16 sıraya ödül verilir; aşağı sıralar kademeli azalır. Değerler 1.’lik içindir.':'The top 16 places receive a prize; lower places are reduced in steps. The figures shown are for 1st place.',
  'İlk 16 sıraya ödül verilir; aşağı sıralar kademeli azalır. Değerler 1.\'lik içindir.':'The top 16 places receive a prize; lower places are reduced in steps. The figures shown are for 1st place.',

  // ── lig istatistik alt başlığı ──
  'Sezonda atılan toplam gol':'Total goals scored this season',
  'Sezonda atılan toplam asist':'Total assists made this season',
  'Sezonda yapılan toplam asist':'Total assists made this season'
});

window.I18N_PATTERNS.en.push(
  // "Çar 2 Eylül 2026"  (kısaltma gün + TAM ay + yıl)
  [/^(Paz|Pzt|Sal|Çar|Per|Cum|Cmt) (\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (\d{4})$/,
    m => (window.I18N.en[m[1]] || m[1]) + ' ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3]) + ' ' + m[4]],
  // "Çarşamba, 2 Eylül 2026"
  [/^(Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi), (\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (\d{4})$/,
    m => (window.I18N.en[m[1]] || m[1]) + ', ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3]) + ' ' + m[4]],
  // "2 Eylül 2026"
  [/^(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (\d{4})$/,
    m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2]) + ' ' + m[3]],
  [/^Sezonda atılan toplam (gol|asist)$/,
    m => 'Total ' + (m[1] === 'gol' ? 'goals scored' : 'assists made') + ' this season']
);

/* ── 41b · sezon takvimi bilgi kutuları (çok satırlı metinler) ── */
Object.assign(window.I18N.en, {
  'Bu günlerde lig maçları oynanmaz. Takımlar transfer pazarı açık kalır; kadronu güçlendirmek, sakat veya formdan düşen oyuncularını değiştirmek için sezon ortasındaki son fırsattır.':'No league matches are played on these days. The transfer market stays open — this is the last chance mid-season to strengthen your squad and replace injured or out-of-form players.',
  'Lig sezonu sona erdi. Bu dönemde sezon sonu transfer pazarı açılır ve milli takımların katıldığı':'The league season is over. The end-of-season transfer market opens and the',
  'turnuvası başlar. Bir sonraki sezon hazırlıkları için kadronu yeniden şekillendirme zamanı.':'tournament for national teams begins. Time to reshape your squad for next season.',
  'Ara Transfer Dönemi':'Mid-Season Transfer Window',
  'Sezon Sonu Dönemi':'End of Season Period'
});

/* ── 42. dalga · TESİSLER sekmesi ── */
Object.assign(window.I18N.en, {
  'Takım Kapasitesi':'Team Capacity',
  'Stadyum Kapasitesi':'Stadium Capacity',
  'Antrenman Merkezi':'Training Centre',
  'Sağlık Merkezi':'Medical Centre',
  'Performans Merkezi':'Performance Centre',
  'Finans Merkezi':'Finance Centre',
  'Takım Kasası':'Team Treasury',
  'Maksimum':'Maximum',
  'Bütçe':'Budget',
  'İlerleme':'Progress',
  'Yükselt':'Upgrade',
  'Standart iyileşme süresi':'Standard recovery time'
});

window.I18N_PATTERNS.en.push(
  // seviye rozeti: "Sv 8/10"
  [/^Sv (\d+)\/(\d+)$/,                        'Lv $1/$2'],
  // etki etiketleri
  [/^(\d+) oyuncu kapasitesi$/,                '$1 player capacity'],
  [/^→ (\d+) oyuncu kapasitesi$/,              '→ $1 player capacity'],
  [/^(.+?) seyirci · €(.+?)\/maç \(Süper Lig\)$/, '$1 spectators · €$2/match (Super League)'],
  [/^(.+?) seyirci · €(.+?)\/maç$/,            '$1 spectators · €$2/match'],
  [/^→ (.+?) seyirci · €(.+?)\/maç$/,          '→ $1 spectators · €$2/match'],
  [/^Eş zamanlı (\d+) antrenman$/,             '$1 simultaneous sessions'],
  [/^→ Eş zamanlı (\d+) antrenman$/,           '→ $1 simultaneous sessions'],
  [/^Sakatlık süresi −%(\d+)$/,                'Injury duration −$1%'],
  [/^→ Sakatlık süresi −%(\d+)$/,              '→ Injury duration −$1%'],
  [/^\+(\d+) bonus enerji\/gün$/,              '+$1 bonus energy/day'],
  [/^→ \+(\d+) bonus enerji\/gün$/,            '→ +$1 bonus energy/day'],
  [/^\+%(\d+) bilet geliri$/,                  '+$1% ticket income'],
  [/^→ \+%(\d+) bilet geliri$/,                '→ +$1% ticket income'],
  [/^\+%(\d+) gelir$/,                         '+$1% income'],
  [/^→ \+%(\d+) gelir$/,                       '→ +$1% income'],
  // yüzde biçimi: Türkçe "%70" → İngilizce "70%"
  [/^%(\d+)$/,                                 '$1%'],
  [/^%(\d+) (.+)$/,           m => m[1] + '% ' + _ic(m[2])],
  [/^\+%(\d+)$/,                               '+$1%'],
  [/^−%(\d+)$/,                                '−$1%']
);

/* ── 42b · eksi işaretli yüzde varyantları ── */
window.I18N_PATTERNS.en.push(
  [/^→ −%(\d+) (.+)$/,  m => '→ −' + m[1] + '% ' + _ic(m[2])],
  [/^−%(\d+) (.+)$/,    m => '−' + m[1] + '% ' + _ic(m[2])],
  [/^→ \+%(\d+) (.+)$/, m => '→ +' + m[1] + '% ' + _ic(m[2])],
  [/^\+%(\d+) (.+)$/,   m => '+' + m[1] + '% ' + _ic(m[2])],
  [/^gelir$/,           'income'],
  [/^bilet geliri$/,    'ticket income']
);

/* ── 42c · tesis son kalanlar ── */
Object.assign(window.I18N.en, { 'Standart':'Standard' });
window.I18N_PATTERNS.en.push(
  [/^\+(\d+) enerji$/,   '+$1 energy'],
  [/^→ \+(\d+) enerji$/, '→ +$1 energy']
);

/* ── 43. dalga · sonuçlar sayfası tarih şeridi + canlı maç dakikası ── */
Object.assign(window.I18N.en, {
  'dakika':'min',
  'Sonuçlar':'Results',
  'Ülke':'Country',
  'Puan Durumu':'Standings',
  'Canlı':'Live',
  'Turnuva':'Tournament'
});

window.I18N_PATTERNS.en.push(
  // "6 Eylül Pazar"  (tam ay + gün adı, ayraçsız)
  [/^(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi)$/,
    m => (window.I18N.en[m[3]] || m[3]) + ' ' + m[1] + ' ' + (window.I18N.en[m[2]] || m[2])],
  // "Dün · 6 Eylül Pazar"  /  "Bugün · 7 Eylül Pazartesi"
  [/^(Bugün|Dün|Yarın) · (\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi)$/,
    m => (window.I18N.en[m[1]] || m[1]) + ' · ' + (window.I18N.en[m[4]] || m[4]) + ' ' + m[2] + ' ' + (window.I18N.en[m[3]] || m[3])],
  // canlı maç: "64' dakika"
  [/^(\d+)' dakika$/,        "$1' min"],
  [/^(\d+)'$/,               "$1'"]
);

/* ── 43b · canlı maç durum satırları (<b> ile bölünen parçalar) ── */
Object.assign(window.I18N.en, {
  'MAÇ BİTTİ':'FULL TIME',
  'Maç bitti':'Match over',
  'DEVRE ARASI':'HALF TIME',
  'Maç sona erdi.':'The match has ended.',
  'Sonuç kaydedildi.':'The result has been saved.'
});

/* ── 44. dalga · CSC Media ── */
Object.assign(window.I18N.en, {
  'Aklından ne geçiyor? (en fazla 280 karakter)':'What’s on your mind? (max 280 characters)',
  'Takip Et':'Follow',
  'Takipten Çık':'Unfollow',
  'Gönderilerim':'Your Posts',
  'Beğeni':'Like',
  'Beğenme':'Dislike',
  'Takipçi':'Follower',
  'Takip':'Follow',
  'Gönderi':'Post',
  'Takım Arıyorum':'Looking For A Team',
  'Kulüp Arıyorum':'Looking for a Club',
  'Profilim':'My Profile',
  'Küresel':'Global',
  'Ulusal':'National'
});
window.I18N_PATTERNS.en.push(
  [/^Aklından ne geçiyor\? \(en fazla (\d+) karakter\)$/, 'What’s on your mind? (max $1 characters)'],
  [/^\(en fazla (\d+) karakter\)$/,  '(max $1 characters)'],
  [/^en fazla (\d+) karakter$/,      'max $1 characters']
);

/* ── 45. dalga (1/2) · INBOX gövde satırları (sabit metinler) ────────
   Inbox gövdeleri \n → <br> ile bölünüyor, her satır ayrı metin
   düğümü oluyor. Bu yüzden satır satır çevriliyor.
   ─────────────────────────────────────────────────────────────────── */
Object.assign(window.I18N.en, {
  '📊 Sistemce hesaplanan yeni maaş teklifi:':'📊 New wage calculated by the system:',
  '📊 Sistemce hesaplanan yeni maaş:':'📊 New wage calculated by the system:',
  '• Yeni sezon maaşı:':'• New season wage:',
  '• Yeni yıllık maaş:':'• New annual wage:',
  '• İlk imza maaşı:':'• First signing wage:',
  '• İmza primi:':'• Signing bonus:',
  '• Yeni bitiş: 1 sezon uzatma':'• New end: extended by 1 season',
  'Mesaj kaydedilemedi.':'The message could not be saved.',
  'Yeni Mesaj':'New Message',
  'Maç Başlıyor':'Match Starting',
  'Haftalık Yarış Bitti':'Weekly Race Over',
  'Tüm mesajları sil':'Delete all messages',
  'Mesajı sil':'Delete message',
  'Okundu işaretle':'Mark as read',
  'Gelen Kutusu':'Inbox',
  'Yeni mesaj yok':'No new messages'
});

window.I18N_PATTERNS.en.push(
  // ── sözleşme / maaş satırları ──
  [/^• Sezon maaşı: (.+?) \((.+?)\)$/,          '• Season wage: $1 ($2)'],
  [/^• Sezon maaşı: (.+)$/,                     '• Season wage: $1'],
  [/^• Yeni maaş: (.+?) \((.+?)\)$/,            '• New wage: $1 ($2)'],
  [/^• Yeni maaş: (.+)$/,                       '• New wage: $1'],
  [/^• Yeni sezon maaşı: (.+)$/,                '• New season wage: $1'],
  [/^• Yeni sezon maaşın: (.+?) \(ilk imza maaşı\)$/, '• Your new season wage: $1 (first signing wage)'],
  [/^• Yeni sezon maaşın: (.+?) \(ilk imzaladığın maaş — büyüme yansıtılmadı\)$/,
    '• Your new season wage: $1 (the wage you first signed — growth not applied)'],
  [/^• Yeni sezon maaşın: (.+)$/,               '• Your new season wage: $1'],
  [/^• Yeni yıllık maaş: (.+)$/,                '• New annual wage: $1'],
  [/^• İlk imza maaşı: (.+)$/,                  '• First signing wage: $1'],
  [/^• İmza primi: (.+)$/,                      '• Signing bonus: $1'],
  [/^• İmza Talebi: (.+)$/,                     '• Signing request: $1'],
  [/^• Süre: (\d+) sezon$/,                     '• Length: $1 seasons'],
  [/^• Yeni bitiş: (\d+)\. sezon sonu$/,        '• New end: end of season $1'],
  [/^• Sözleşme bir sezon daha uzadı: (\d+)\. sezon sonu$/,
    '• The contract was extended by one more season: end of season $1'],
  [/^⚠️ Reddedersen: maaşın ilk imza seviyene \((.+?)\) düşer \+ takımdan ayrılma serbestliği kazanırsın\.$/,
    '⚠️ If you decline: your wage drops to the first signing level ($1) and you gain the freedom to leave the team.'],
  [/^ile sözleşmen (\d+)\. sezon sonunda doldu\.$/,  'your contract expired at the end of season $1.'],
  [/^ile sözleşmen (\d+) gün içinde sona eriyor\.$/, 'your contract expires in $1 days.'],
  [/^Sözleşmen (\d+) Gün Sonra Bitiyor$/,       'Your Contract Expires In $1 Days'],
  [/^Kaptan (.+?)'a sözleşme yenileme talebi gönderdin\.$/,
    'You sent a contract renewal request to captain $1.']
);

window.I18N_PATTERNS.en.push(
  // ── seviye / XP bildirimleri ──
  [/^Seviye (\d+)'a Yükseldin!$/,               'You Reached Level $1!'],
  [/^Seviye (\d+)'e Yükseldin!$/,               'You Reached Level $1!'],
  [/^(.+?) Sv\.(\d+)'e yükseldi$/,              '$1 rose to Lv.$2'],
  [/^(.+?) maçta \+(\d+) XP kazandı$/,          '$1 earned +$2 XP in the match'],
  [/^Tebrikler, (\d+)\. seviyeye ulaştın\.$/,   'Congratulations, you reached level $1.'],
  [/^Tebrikler! Maçtaki performansınla XP kazanarak (\d+)\. seviyeye yükseldin\.$/,
    'Congratulations! Your performance earned XP and took you to level $1.'],
  
  [/^💰 Ödül: (.+)$/,                           '💰 Reward: $1'],
  [/^💎 (.+?) elmas hesabına yansıdı\.$/,        '💎 $1 diamonds have been credited to your account.'],
  [/^(.+?): (.+?) 💎 ödülün hesabına eklendi$/, '$1: $2 💎 reward credited to your account'],
  [/^Tebrikler! (.+?) yarışında \*\*#(\d+)\*\* sırada bitirdin\.$/,
    'Congratulations! You finished #$2 in the $1 race.'],
  [/^Haftalık yarışını (\d+)\. sırada tamamladın\.$/, m => {
    var n=Number(m[1]), sf=['th','st','nd','rd'][(n%100-n%10!=10)*(n%10<4)*(n%10)]||'th';
    return 'You finished the weekly race in ' + n + sf + ' place.';
  }],
  // ── giriş serisi / hediye ──
  [/^Giriş serin (\d+)\. günde\.$/,             'Your login streak is on day $1.'],
  [/^Gün (\d+) Hediyen Hazır$/,                 'Day $1 Gift Ready'],
  // ── oylama ──
  [/^(.+?) adayına oy vermek üzeresin\..*$/,
    'You are about to vote for $1. ⚠️ A cast vote cannot be changed or cancelled.'],
  // ── kadro / transfer uyarıları ──
  [/^Bu takımda yabancı oyuncu kontenjanı dolu \((\d+)\/(\d+)\)\.$/,
    'This team’s foreign player quota is full ($1/$2).'],
  [/^Takımda başka gerçek oyuncu yok\. (.+?) \(bot\) kaptan olacak.*$/,
    'There is no other real player in the team. $1 (bot) will become captain and you will be an ordinary member, which lets you leave. Do you confirm?'],
  [/^Tüm mesajların \((\d+) adet\) silinecek\. Bu işlem geri alınamaz\.$/,
    'All your messages ($1) will be deleted. This cannot be undone.'],
  [/^Sezon (\d+) Sonuçlandı — (\d+)\. Sıra$/, m => {
    var n=Number(m[2]), sf=['th','st','nd','rd'][(n%100-n%10!=10)*(n%10<4)*(n%10)]||'th';
    return 'Season ' + m[1] + ' Finished — ' + n + sf + ' Place';
  }],
  [/^Slot (\d+) Aç\?$/,                         'Unlock Slot $1?']
);

/* ── 45c · inbox başlıkları "Konu — Ad" kalıbı ── */
window.I18N_PATTERNS.en.push(
  [/^Resmi Transfer Teklifi — (.+)$/,        'Official Transfer Offer — $1'],
  [/^Transfer Tamamlandı — (.+)$/,           'Transfer Completed — $1'],
  [/^Transfer Bildirimi — (.+)$/,            'Transfer Notice — $1'],
  [/^Teklif Gönderildi — (.+)$/,             'Offer Sent — $1'],
  [/^Kişisel Teklif — (.+)$/,                'Personal Offer — $1'],
  [/^Katılma İsteğin Reddedildi — (.+)$/,    'Your Join Request Was Declined — $1'],
  [/^Bildirim Gönderildi — (.+)$/,           'Notification Sent — $1'],
  [/^Sözleşmen Sona Erdi — (.+)$/,           'Your Contract Has Expired — $1'],
  [/^Sözleşmen Yenilendi — (.+)$/,           'Your Contract Was Renewed — $1'],
  [/^Yenileme Onaylandı — (.+)$/,            'Renewal Approved — $1'],
  [/^Yenileme Reddedildi — (.+)$/,           'Renewal Declined — $1'],
  [/^Yenileme Talebi Gönderildi — (.+)$/,    'Renewal Request Sent — $1'],
  [/^Sözleşme Yenileme Talebi — (.+)$/,      'Contract Renewal Request — $1'],
  [/^Milli Takıma Davet — (.+)$/,            'National Team Call-Up — $1'],
  [/^Maaş Ödemesi — (.+)$/,                  'Wage Payment — $1']
);

/* ── 46. dalga · oyuncu KARİYER sekmesi ── */
Object.assign(window.I18N.en, {
  '🔁 Transferler':'🔁 Transfers',
  'Transferler':'Transfers',
  '📅 Sezonluk Performans':'📅 Seasonal Performance',
  'Sezonluk Performans':'Seasonal Performance',
  'oyuna katılım':'joined the game',
  'ilk maç kaydı':'first match record',
  'Kariyer başlangıcı':'Career start',
  '🎬 Kariyer başlangıcı':'🎬 Career start',
  'Aktif':'Active',
  'gün':'days',
  'Piyasa Değeri Gelişimi':'Market Value Progression',
  'Başarımlar':'Achievements',
  'Serbest':'Free'
});
window.I18N_PATTERNS.en.push(
  [/^🎬 Kariyer başlangıcı → (.+)$/,   '🎬 Career start → $1'],
  [/^Kariyer başlangıcı → (.+)$/,      'Career start → $1'],
  [/^(.+?) · oyuna katılım$/,     m => _ic(m[1]) + ' · joined the game'],
  [/^(.+?) · ilk maç kaydı$/,     m => _ic(m[1]) + ' · first match record'],
  [/^(\d+) maç · ortalama (.+?) gol$/, '$1 matches · $2 goals per game'],
  [/^(\d+) gün$/,                      m => m[1] + (m[1] === '1' ? ' day' : ' days')]
);

/* ── 46b · ortalama gol/asist ifadeleri ── */
window.I18N_PATTERNS.en.push(
  [/^ortalama (.+?) gol$/,    '$1 goals per game'],
  [/^ortalama (.+?) asist$/,  '$1 assists per game'],
  [/^ortalama (.+?) reyting$/,'$1 average rating'],
  [/^ortalama (.+)$/,         'average $1']
);

/* ── 47. dalga · avatar isimleri + inbox bildirimleri ── */
Object.assign(window.I18N.en, {
  // ── avatar seçimi ──
  'Klasik':'Classic',
  'Esmer':'Dark-haired',
  'Sarışın':'Blond',
  'Kızıl':'Red-haired',
  'Sakallı':'Bearded',
  'Asyalı':'Asian',
  'Avatar Değiştir':'Change Avatar',
  'Profilinde görünecek avatarı seç':'Choose the avatar shown on your profile',
  'Değiştir':'Change',
  'İptal':'Cancel',

  // ── inbox bildirim başlıkları ──
  '✅ Ceza Bitti':'✅ Suspension Over',
  'Ceza Bitti':'Suspension Over',
  '💰 Kulüp Kasası':'💰 Club Treasury',
  'Kulüp Kasası':'Club Treasury',
  '⭐ Maçın Adamı':'⭐ Man of the Match',
  'Maçın Adamı':'Man of the Match',
  'Maçın Adamı Seçildin!':'You were named Man of the Match!',
  '🏋️ Antrenman Yıldızı':'🏋️ Training Star',
  'Antrenman Yıldızı':'Training Star',
  '⭐ Haftanın Yıldızı':'⭐ Player of the Week',
  'Haftanın Yıldızı':'Player of the Week',
  '🏥 Sakatlık İyileşti':'🏥 Injury Healed',
  '📅 Yaklaşan Maç':'📅 Upcoming Match',
  '⚽ Maç Günü':'⚽ Matchday',
  '🗳️ Oylama Sonuçlandı':'🗳️ Voting Closed',
  'Kaptan Oylaması':'Captain Vote',
  'Formasyon Oylaması':'Formation Vote',
  'Oylama süresi doldu.':'The voting period has ended.',
  'Maç Geliri':'Match Income',
  'GALİBİYET':'WIN',
  'BERABERLİK':'DRAW',
  'MAĞLUBİYET':'DEFEAT',
  'Pozisyon:':'Position:',
  'Reyting:':'Rating:',
  'Hazırlıklarını yap. Strateji ve kadro ayarlarını gözden geçir.':'Get ready. Review your strategy and squad settings.',
  'sakatlığı atlattı ve antrenmanlara döndü.':'has recovered from injury and is back in training.',
  'kart cezasını tamamladı ve tekrar maçlara çıkmaya hazır.':'has served the card suspension and is available again.'
});

window.I18N_PATTERNS.en.push(
  // "Onur Onur cezası bitti"
  [/^(.+?) cezası bitti$/,                     '$1 suspension is over'],
  [/^(.+?) kart cezasını tamamladı ve tekrar maçlara çıkmaya hazır\.$/,
    '$1 has served the card suspension and is available again.'],
  [/^(.+?) sakatlığı atlattı ve antrenmanlara döndü\.$/,
    '$1 has recovered from injury and is back in training.'],
  // "Pozisyon: LB Reyting: 10"   (tek satırda birleşik hâli)
  [/^Pozisyon: (.+?) Reyting: (\d+)$/,         'Position: $1 Rating: $2'],
  [/^Pozisyon: (.+)$/,                         'Position: $1'],
  [/^Reyting: (\d+)$/,                         'Rating: $1'],
  // "Maç Geliri — Artvin 4-0 Antakya"
  [/^Maç Geliri — (.+)$/,                      'Match Income — $1'],
  [/^GALİBİYET — (.+)$/,                       'WIN — $1'],
  [/^BERABERLİK — (.+)$/,                      'DRAW — $1'],
  [/^MAĞLUBİYET — (.+)$/,                      'DEFEAT — $1'],
  // "Antrenman Yıldızı — 1. Oldun!"
  [/^Antrenman Yıldızı — (\d+)\. Oldun!$/, m => {
    var n=Number(m[1]), sf=['th','st','nd','rd'][(n%100-n%10!=10)*(n%10<4)*(n%10)]||'th';
    return 'Training Star — you finished ' + n + sf + '!';
  }],
  [/^Haftanın Yıldızı — (\d+)\. Oldun!$/, m => {
    var n=Number(m[1]), sf=['th','st','nd','rd'][(n%100-n%10!=10)*(n%10<4)*(n%10)]||'th';
    return 'Player of the Week — you finished ' + n + sf + '!';
  }],
  [/^(\d+)\. Oldun!$/, m => {
    var n=Number(m[1]), sf=['th','st','nd','rd'][(n%100-n%10!=10)*(n%10<4)*(n%10)]||'th';
    return 'You finished ' + n + sf + '!';
  }],
  // "Bugün Artvin ile maç var!" / "Yarın Artvin maçı var"
  [/^Bugün (.+?) ile maç var!$/,               'You have a match against $1 today!'],
  [/^Yarın (.+?) maçı var$/,                   'You have a match against $1 tomorrow'],
  // inbox zaman damgası: "08 Eyl 11:31"
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (\d{1,2}:\d{2})$/,
    m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2]) + ' ' + m[3]]
);

/* ── 48. dalga · Avrupa sahnesi aşama başlıkları ─────────────────────
   "Championship · Son 16" tek metin düğümü olarak geliyor; aşama adı
   sunucudan ham Türkçe ("Son 16", "Çeyrek Final" …) gelebiliyor.
   ─────────────────────────────────────────────────────────────────── */
Object.assign(window.I18N.en, {
  'Son 16':'Round of 16',
  'Son 32':'Round of 32',
  'Son 8':'Quarter-finals',
  'Son 4':'Semi-finals',
  'Çeyrek Final':'Quarter-final',
  'Yarı Final':'Semi-final',
  'Grup Aşaması':'Group Stage',
  'Play-off':'Play-off',
  'Play-off 2':'Play-off 2',
  'Avrupa Sahnesi':'Europe Stage',
  'Lig Sahnesi':'League Stage',
  'Turnuva':'Tournament',
  'Eleme':'Knockout',
  'Eleme Turu':'Knockout Round'
});

window.I18N_PATTERNS.en.push(
  // "Championship · Son 16"  /  "EURO Cup · Çeyrek Final"
  [/^(.+?) · (Son 16|Son 32|Son 8|Son 4|Çeyrek Final|Yarı Final|Grup Aşaması|Play-off 2|Play-off|Final|Eleme|Eleme Turu)$/,
    m => _ic(m[1]) + ' · ' + (window.I18N.en[m[2]] || m[2])],
  [/^(.+?) - (Son 16|Son 32|Son 8|Son 4|Çeyrek Final|Yarı Final|Grup Aşaması|Play-off 2|Play-off|Final)$/,
    m => _ic(m[1]) + ' - ' + (window.I18N.en[m[2]] || m[2])],
  // "Son 16 · 1. Maç"  (çift maçlı turlarda ayak numarası)
  [/^Son (\d+) · (\d+)\. Maç$/,         'Round of $1 · Leg $2'],
  [/^Çeyrek Final · (\d+)\. Maç$/,      'Quarter-final · Leg $1'],
  [/^Yarı Final · (\d+)\. Maç$/,        'Semi-final · Leg $1'],
  [/^Final · (\d+)\. Maç$/,             'Final · Leg $1'],
  [/^Son (\d+)$/,                       'Round of $1'],
  [/^Son (\d+):$/,                      'Round of $1:'],
  [/^Son (\d+) ·$/,                     'Round of $1 ·'],
  // "Son 16 Geçiş Primi" gibi ödül satırları zaten sözlükte
  [/^Son (\d+) Geçiş Primi$/,           'Round of $1 Bonus']
);

/* ─── Dalga 49 · Ana sayfa sıralama özeti + maç motoru büyük harf etiketleri ─── */
Object.assign(window.I18N.en, {
  // Ana sayfa "Ranking Summary" kutusu (kaynakta BÜYÜK harf yazılı)
  'OYUNCULAR':'PLAYERS',
  'TAKIMLAR':'TEAMS',
  'Sıralamalar':'Rankings',

  // Maç olay şeridi (msEventStrip)
  'KORNER':'CORNER',
  'FAUL':'FOUL',
  'PENALTI!':'PENALTY!',

  // Maç motoru canvas uyarıları
  'OFSAYT':'OFFSIDE',
  'PENALTI':'PENALTY',

  // Eleme maçı uzatma / penaltı rozetleri
  'UZ 1':'ET 1',
  'UZ 2':'ET 2',
  'UZATMADA KAZANAN':'WINNER AFTER EXTRA TIME',
  'PENALTILARLA KAZANAN':'WINNER ON PENALTIES',

  // Başkanlık seçimi
  'OY VER':'VOTE',
  '✓ OYUM':'✓ MY VOTE',

  // Gelen kutusu etiketi
  'UYARI':'WARNING',

  // Takımsız oyuncu (sıralama satırlarında takım adı yerine)
  'SERBEST':'FREE AGENT'
});

/* ─── Dalga 50 · Çelişkili tekrar eden anahtarların düzeltmesi ───
   Sözlükte aynı anahtar birden çok kez yazılmış; JS'te SON yazılan geçerli.
   Aşağıdakiler yanlış olan sürümü geçersiz kılar. Dosyanın en sonunda kalmalı. */
Object.assign(window.I18N.en, {
  'Takım':'Team',            // tekil — "Teams" yanlıştı
  'Galibiyet':'Win',         // isim — "Won" fiil, etiket olarak yanlıştı
  'Yarı':'Half',             // devre; yarı final değil (o "Yarı Final")
  '1. Yarı':'1st Half',
  '2. Yarı':'2nd Half',
});

/* ─── Dalga 51 · Transfer sayfası + gelen kutusu transfer modalı ─── */
Object.assign(window.I18N.en, {
  'Teklifler':'Offers',
  '✓ Kabul Et':'✓ Accept',
  '✓ Kabul Et, Sat':'✓ Accept & Sell',
  '✕ Reddet':'✕ Decline',
  '✅ Kabul Edildi':'✅ Accepted',
  '❌ Reddedildi':'❌ Declined',
  '❌ Teklif reddedildi.':'❌ Offer declined.',
  '🔒 Sadece kaptan/yardımcı kaptan teklif sunabilir.':'🔒 Only the captain or assistant captain can make an offer.',
  'Kadro dolu.':'Squad is full.',
  'Kadro dolu (18/18) — önce oyuncu çıkar.':'Squad is full (18/18) — release a player first.',
  '⚠️ En az birini (€ veya 💎) 0\'dan büyük belirle.':'⚠️ Set at least one of them (€ or 💎) above 0.',
  '⚠️ En az birini (€ veya 💎) 0’dan büyük belirle.':'⚠️ Set at least one of them (€ or 💎) above 0.',
  'Bu oyuncu ':'This player is ',
  'serbest':'a free agent',
  ' — bonservis yok.':' — no transfer fee.',
  'Kabul edersen bonservis ':'If you accept, the transfer fee goes to the ',
  'takım kasasına':'team treasury'
});

window.I18N_PATTERNS.en.push(
  [/^\((\d+)\/(\d+) yardımcı\)$/, '($1/$2 assistants)'],   // Kaptan Yetkileri (3/3 yardımcı)
  [/^Teklif: (.+)$/, 'Offer: $1'],   // Teklif: 250K €
  [/^(.+) · gün 10\/20\/30\/40$/, '$1 · days 10/20/30/40'],   // 24.500 € · gün 10/20/30/40
  [/^(.+) — (\d+)\. günde \((\d+) günlük\)$/, '$1 — on day $2 ($3 days)'],   // ilk ödeme
  [/^Bonservis \((.+) kasasına\)$/, 'Transfer Fee (to $1)'],   // Bonservis (Artvin kasasına)
  [/^ ?yatar, oyuncu (.+?) kadrosuna geçer ve maaşı artık onların kasasından ödenir\.$/, '; the player joins $1 and their wages are paid by that club from now on.'],  // jr-not cümlesi
);

/* ─── Dalga 52 · Gelen kutusu mesaj GÖVDELERİ ───────────────────────
   index.html'de 6 gövde dalı artık \n → <br> yapıyor; her satır ayrı
   metin düğümü. 45. dalga bu varsayımla yazılmıştı ama bayrak+takım adı
   satırın başında olduğu için desenlerin çoğu tutmuyordu; burada
   gerçek şablonlardan (index.html) birebir çıkarılan satırlar var.
   Takım/oyuncu adları çevrilmez; ülke adları sözlükteki karşılığıyla
   (_ic) yazılır — arayüzün geri kalanıyla aynı ("Türkiye" → "Turkey"). */
Object.assign(window.I18N.en, {
  '• Süre: 1 sezon':'• Length: 1 season',
  '1 gol +50XP':'1 goal +50XP',
  '1 asist +30XP':'1 assist +30XP',
  'Galibiyet +20XP':'Win +20XP',
  'Beraberlik +5XP':'Draw +5XP',
  'Bir başarımı tamamladın.':'You completed an achievement.',
  'Gönderdiğin mesaj:':'Your message:',
  '— Yönetim cevabı —':'— Reply from the team —',
  '📊 Oy sonuçları:':'📊 Vote results:',
  'Yetkilerin:':'Your powers:',
  '• Milli takım kadrosu seçimi':'• National team squad selection',
  '• Diziliş ve taktik':'• Formation and tactics',
  '• 3 yardımcı atama':'• Appoint 3 assistants',
  'Durum: 🆓 Serbest (kontratsız)':'Status: 🆓 Free agent (no contract)',
  'Kulüp onayı gerekmiyor — kabul edersen sözleşme imzalanır.':'No club approval needed — if you accept, the contract is signed.',
  'Kulüp yönetimi olarak teklifi değerlendirip oyuncu ile görüşme izni verip vermeyeceğimize karar vereceğiz.':'As the club management, we will review the offer and decide whether to allow talks with the player.',
  'Kulüp onay verirse oyuncu ile kişisel görüşmeye geçebilirsin.':'If the club approves, you can move on to personal talks with the player.',
  '💰 Ödül:':'💰 Reward:',
  '• Yeteneklerin gelişti, piyasa değerin arttı.':'• Your skills improved and your market value rose.',
  '• Ödülünü Etkinlik > Yarış ekranından almayı unutma.':'• Don’t forget to claim your reward from Events > Race.',
  '• Yenileme talebini Takımım > Sözleşme ekranından gönderebilirsin.':'• You can send a renewal request from My Team > Contract.',
  '• Diziliş ekranından yedeklerle rotasyon yap.':'• Rotate with substitutes from the Formation screen.',
  '• Antrenman sayfasından yeteneklerini geliştirebilirsin.':'• You can improve your skills on the Training page.',
  '• Ödüllerini Etkinlik > Başarımlar ekranından "Topla" butonuyla alabilirsin.':'• Claim your rewards from Events > Achievements with the "Collect" button.'
});

(function () {
  var AY = /(Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)/.source;
  function sira(n) {
    n = Number(n);
    return n + (['th','st','nd','rd'][(n % 100 - n % 10 != 10) * (n % 10 < 4) * (n % 10)] || 'th');
  }
  function gun(n) { return n + (String(n) === '1' ? ' day' : ' days'); }
  function tarih(t) { return /^\d{2}\.\d{2}\.\d{4}$/.test(t) ? t.replace(/\./g, '/') : t; }

  // Öne alınanlar: önceki dalgalarda aynı satırı YANLIŞ/yarım çeviren
  // genel desenler var (ör. "(.+?) × 4 (gün …)" → "• Taksit: … (days …)").
  window.I18N_PATTERNS.en.unshift(
    [/^• Taksit: (.+?) × 4 \(gün 10\/20\/30\/40\)$/, '• Instalment: $1 × 4 (days 10/20/30/40)'],
    [/^• (Sezon maaşı|Yeni maaş): (.+?) \((\+?)%(-?\d+)\)$/,
      m => '• ' + (m[1] === 'Yeni maaş' ? 'New wage' : 'Season wage') + ': ' + m[2] + ' (' + m[3] + m[4] + '%)'],
    [/^Final Sıralaman: (\d+)\. \((.+)\)$/,      m => 'Your final position: ' + sira(m[1]) + ' (' + _ic(m[2]) + ')'],
    [/^(.+?) ŞAMPİYONU!$/,                      m => _ic(m[1]) + ' CHAMPION!'],
    [/^Tebrikler! (.+?) yarışında \*\*#(\d+)\*\* sırada bitirdin\.$/,
      m => 'Congratulations! You finished #' + m[2] + ' in the ' + _ic(m[1]) + ' race.'],
    [/^(\d+) başarımı tamamladın\.$/,           'You completed $1 achievements.'],
    [/^(.+?) kadromuz hazır\. (.+?) (\d{1,2}:\d{2})'de iyi bir maç çıkaralım\.$/,
      m => 'The ' + m[1] + ' squad is ready. Let’s have a good match on ' + tarih(m[2]) + ' at ' + m[3] + '.']
  );

  window.I18N_PATTERNS.en.push(
    // ── detay ekranı gönderen satırı: "Kimden: X · 10 Eyl 10:10" ──
    [new RegExp('^· (\\d{1,2}) ' + AY + ' (\\d{1,2}:\\d{2})$'),
      m => '· ' + m[1] + ' ' + (window.I18N.en[m[2]] || m[2]) + ' ' + m[3]],
    // ── maç günü / yarın maç / oylama ──
    [/^Saat (\d{1,2}):(\d{2})$/,                'Time $1:$2'],
    [/^Sonuç: "(.+)" \((\d+)\/(\d+) oy\)$/,      'Result: "$1" ($2/$3 votes)'],
    // ── sözleşme ──
    [/^(.+?) ile sözleşmen (\d+) gün içinde sona eriyor\.$/, m => 'Your contract with ' + m[1] + ' expires in ' + gun(m[2]) + '.'],
    [/^(.+?) ile sözleşmen (\d+)\. sezon sonunda doldu\.$/,  'Your contract with $1 expired at the end of season $2.'],
    [/^(.+?) ile sözleşmen başarıyla yenilendi\.$/,         'Your contract with $1 was renewed successfully.'],
    [/^(.+?) ile sözleşmeni yenilemedin\.$/,                'You did not renew your contract with $1.'],
    [/^(.+?) sözleşmesini yenilemek istiyor\.$/,            '$1 wants to renew their contract.'],
    [/^• Mevcut maaş: (.+)$/,                               '• Current wage: $1'],
    [/^• Reddedersen: oyuncu (.+?) ilk maaşa düşer \+ ayrılma serbestliği kazanır$/,
      '• If you decline: the player drops to the first wage of $1 and gains the freedom to leave'],
    [/^(.+?) kaptanı yenileme talebini ONAYLADI\.$/,        'The $1 captain APPROVED the renewal request.'],
    [/^(.+?) kaptanı yenileme talebini REDDETTİ\.(?: \(Gerekçe: (.+)\))?$/,
      m => 'The ' + m[1] + ' captain DECLINED the renewal request.' + (m[2] ? ' (Reason: ' + _ic(m[2]) + ')' : '')],
    // ── katılma isteği ──
    [/^(.+?) takımına şartlarla katılma isteği gönderdin\.$/, 'You sent $1 a request to join, with your terms.'],
    [/^(.+?) takımına katılma isteği gönderdin\.$/,         'You sent $1 a request to join.'],
    [/^(.+?) adlı oyuncu (.+?) takımına katılmak istiyor\.$/, '$1 wants to join $2.'],
    [/^(.+?), (.+?) takımına katılma isteğini reddetti\.$/,  '$1 declined your request to join $2.'],
    [/^• Sezon Maaşı: (.+?)( \(sistem maaşı\)| \(sistem\))?$/, m => '• Season Wage: ' + m[1] + (m[2] ? ' (system wage)' : '')],
    // ── maç sonrası seviye ──
    [/^Tebrikler! Maçtaki performansınla (\d+) XP kazanarak (\d+)\. seviyeye yükseldin\.$/,
      'Congratulations! Your match performance earned you $1 XP and took you to level $2.'],
    // ── federasyon seçimi ──
    [/^Tebrikler! (.+?) Futbol Federasyonu (\d+)\. sezon başkanı olarak seçildin\.$/,
      m => 'Congratulations! You have been elected president of the ' + _ic(m[1]) + ' Football Federation for season ' + m[2] + '.'],
    [/^Maalesef (\d+)\. sezon başkan seçimini kazanamadın\.$/, 'Unfortunately you did not win the season $1 presidential election.'],
    [/^(\d+)\. sezon (.+?) Futbol Federasyonu başkan seçimi tamamlandı\.$/,
      m => 'The season ' + m[1] + ' presidential election of the ' + _ic(m[2]) + ' Football Federation is complete.'],
    [/^• Aldığın oy: (\d+)\/(\d+)$/,                        '• Votes received: $1/$2'],
    
    [/^(🏛️ )?Yeni başkan: (.+)$/,                           m => (m[1] || '') + 'New president: ' + m[2]],
    [/^Toplam oy: (\d+)$/,                                  'Total votes: $1'],
    // ── milli takım daveti (tek satır) ──
    [/^Tebrikler! (.+?) Milli Takım kadrosuna alındınız\. Forma numaranız (.+?), kadrodaki rolünüz: (İlk 11|Yedek kadro)\. Bu davet zorunludur — milli takım maçlarında oynamakla yükümlüsünüz\. (.+?) formasını gururla taşıyın!(.*)$/,
      m => 'Congratulations! You have been called up to the ' + _ic(m[1]) + ' national team squad. Your shirt number is ' + m[2]
         + ', your role: ' + (m[3] === 'İlk 11' ? 'Starting XI' : 'Substitute') + '. This call-up is mandatory — you are required to play in national team matches. Wear the '
         + _ic(m[4]) + ' shirt with pride!' + m[5]],
    // ── transfer ──
    [/^(.+?) \((\d+) OVR\) takıma katıldı\.$/,               '$1 ($2 OVR) joined the team.'],
    [/^(.+?) bonservis (.+?) kasasına aktarıldı\.$/,
      m => (m[1] === 'Ücretsiz' ? 'No transfer fee was paid' : m[1] + ' transfer fee was paid') + ' to ' + (m[2] === 'satıcı' ? 'the seller' : m[2]) + '.'],
    [/^(.+?) sana doğrudan kişisel bir transfer teklifi sundu\.$/, '$1 has made you a direct personal transfer offer.'],
    [/^(.+?), oyuncumuz (.+?) için kulübümüze resmi bir transfer teklifi sundu\.$/,
      '$1 has made our club an official transfer offer for our player $2.'],
    [/^(.+?) adlı boştaki oyuncuya kişisel teklif gönderdin\.$/, 'You sent a personal offer to free agent $1.'],
    [/^(.+?) kulübüne (.+?) için resmi transfer teklifi gönderdin\.$/, 'You sent $1 an official transfer offer for $2.'],
    [/^Kontrat Durumu: (.+)$/,                              m => 'Contract Status: ' + _ic(m[1])],
    [/^• Bonservis: (.+?) \((.+?) kasasına\)$/,
      m => '• Transfer Fee: ' + m[1] + ' (' + (m[2] === 'satıcı kulüp' ? 'to the selling club’s treasury' : 'to the ' + m[2] + ' treasury') + ')'],
    [/^• Sezonluk Maaş: (.+?) \(4 taksit, gün 10\/20\/30\/40\)$/, '• Season Wage: $1 (4 instalments, days 10/20/30/40)'],
    [/^↳ Her taksit: (.+)$/,                                '↳ Each instalment: $1'],
    [/^• İmza Parası: (.+?) \(oyuncu elmas cüzdanına\)$/,    '• Signing Fee: $1 (to the player’s diamond wallet)'],
    
    [/^• Güncel piyasa değerin: (.+?) üzeri$/,              '• Current market value: over $1'],
    [/^Haftalık (.+?) yarışını (\d+)\. sırada tamamladın\.(.*)$/,
      m => 'You finished the weekly ' + _ic(m[1]) + ' race in ' + sira(m[2]) + ' place.' + m[3]],
    [/^Kadroda (\d+) oyuncunun kondisyonu kritik seviyede \(%30 altı\)\.$/,
      '$1 players in the squad have critical fitness (below 30%).'],
    [/^Davet için teşekkürler\. (.+?) tarihinde (\d{1,2}:\d{2})'de sahada görüşürüz\.$/,
      m => 'Thanks for the invitation. See you on the pitch on ' + tarih(m[1]) + ' at ' + m[2] + '.'],
    [/^Maalesef (.+?) (\d{1,2}:\d{2})'de takvimimiz uygun değil\. Başka bir zaman tekrar deneyebilirsin\.$/,
      m => 'Unfortunately our schedule does not allow ' + tarih(m[1]) + ' at ' + m[2] + '. You can try again another time.']
  );
})();

/* ─── Dalga 53 · Antrenman kartı butonları ───────────────────────────
   "⚡ 9💎 Bitir" tek metin düğümü (sayı içinde) → sözlük yetmiyor.
   Tesis satırı "Sv.10 · 4/10 Aktif": iç kısım _ic ile bu desene düşüyor. */
Object.assign(window.I18N.en, {
  'Bitir':'Finish'
});
window.I18N_PATTERNS.en.push(
  [/^(⚡\s*)?\d+\s*💎\s*Bitir$/,  m => m[0].replace(/Bitir$/, 'Finish')],
  [/^(\d+)\/(\d+) Aktif$/,       '$1/$2 Active']
);

/* ─── Dalga 54 · Sunucudan (Edge) gelen gelen kutusu mesajları + kalan başlık/gönderenler ───
   Kaynak: tick-matches (maaş, lig sıralama ödülü), approve-join-request
   (katılma onayı). Bu mesajlar Supabase'e Türkçe yazılıyor; çeviri
   gösterim anında yapıldığı için ESKİ mesajlar da çevrilir. */
Object.assign(window.I18N.en, {
  'Sözleşme şartların:':'Your contract terms:',
  '• Takım kasasına yatırıldı.':'• Paid into the team treasury.',
  '• Tür: Sözleşmesiz (istediğin zaman ayrılabilirsin)':'• Type: No contract (you can leave at any time)',
  'Duyuru':'Announcement',
  'Pazar Yeri':'Marketplace',
  'Teknik Ekip':'Technical Staff',
  'Performans':'Performance',
  'Sistem':'System'
});

(function () {
  function sira(n) {
    n = Number(n);
    return n + (['th','st','nd','rd'][(n % 100 - n % 10 != 10) * (n % 10 < 4) * (n % 10)] || 'th');
  }
  // Öne alınanlar: genel desenler "Taksit" ve yarış adını Türkçe bırakıyordu.
  window.I18N_PATTERNS.en.unshift(
    [/^Maaş Ödemesi — (\d+)\/4 Taksit$/,                 'Wage Payment — Instalment $1/4'],
    [/^(.+?): (.+?) 💎 ödülün hesabına eklendi$/,         m => _ic(m[1]) + ': ' + m[2] + ' 💎 reward credited to your account']
  );
  window.I18N_PATTERNS.en.push(
    // ── maaş ödemesi (tick-matches) ──
    [/^(.+?) kasasından maaş ödemen yatırıldı\.$/,       'Your wage has been paid from the $1 treasury.'],
    [/^• Taksit: (\d+)\/4$/,                            '• Instalment: $1/4'],
    [/^• Tutar: (.+)$/,                                 '• Amount: $1'],
    [/^• Sezon (\d+) · Gün (\d+)$/,                     '• Season $1 · Day $2'],
    [/^• Gönderen: (.+)$/,                              '• From: $1'],
    // ── lig sıralama ödülü (tick-matches) ──
    [/^Sezon (\d+) (.+?) Sıralama Ödülü$/,             m => 'Season ' + m[1] + ' ' + _ic(m[2]) + ' Ranking Prize'],
    [/^(.+?), (.+?)'nde sezonu (\d+)\. sırada tamamladı\.$/, m => m[1] + ' finished the season ' + sira(m[3]) + ' in the ' + _ic(m[2]) + '.'],
    [/^• Sıralama ödülü: (.+)$/,                        '• Ranking prize: $1'],
    // ── katılma onayı (approve-join-request) ──
    [/^Sözleşmen Onaylandı — (.+)$/,                    'Your Contract Was Approved — $1'],
    [/^Takıma Katıldın — (.+)$/,                        'You Joined the Team — $1'],
    [/^(.+?) İçin Sözleşme Onayladın$/,                 'You Approved a Contract for $1'],
    [/^(.+?) Takıma Katıldı$/,                          '$1 Joined the Team'],
    [/^🎉 Tebrikler! (.+?), (.+?) takımına katılma isteğini onayladı\.$/, '🎉 Congratulations! $1 approved your request to join $2.'],
    [/^• İmza Parası: (.+?) \(cüzdanına yatırıldı\)$/,  '• Signing Fee: $1 (paid into your wallet)'],
    [/^• İmza Parası: (.+?) \(kasadan oyuncu cüzdanına\)$/, '• Signing Fee: $1 (from the treasury to the player’s wallet)'],
    [/^Artık (.+?) takımının kontratlı oyuncususun\.$/,  'You are now a contracted player of $1.'],
    [/^Artık (.+?) takımının üyesisin\.$/,               'You are now a member of $1.'],
    [/^(.+?) adlı oyuncuyu takıma kattın( \(sözleşmesiz üye\))?\.$/,
      m => 'You added ' + m[1] + ' to the team' + (m[2] ? ' (member without a contract)' : '') + '.'],
    // ── index.html başlık / gönderen kalıntıları ──
    [/^(.+?) sahada$/,                                  '$1 is back on the pitch'],
    [/^(Şikayet|İste[kğ]|Tale[pb]|Bildirim)ine Cevap Geldi$/,
      m => 'Reply to your ' + ({ 'Şikayet':'complaint', 'İstek':'request', 'Talep':'request', 'Bildirim':'report' })[m[1].replace('ğ', 'k').replace(/b$/, 'p')]],
    [/^Resmi Teklif — (.+)$/,                           'Official Offer — $1'],
    [/^(.+?) Federasyonu$/,                             m => _ic(m[1]) + ' Federation'],
    [/^Federasyon (Başkanı|Yardımcısı) · (.+)$/,        m => 'Federation ' + (m[1] === 'Başkanı' ? 'President' : 'Assistant') + ' · ' + m[2]],
    [/^(.+?) Kaptanı$/,                                 '$1 Captain']
  );
})();

Object.assign(window.I18N.en, {
  // ── başlıklar / gönderenler ──
  'Kasa Yetersiz — Maaşlar Ödenemiyor':'Insufficient Funds — Wages Cannot Be Paid',
  'Başkanlık görevin sona erdi':'Your presidency has ended',
  'Federasyon Yardımcısı Oldun':'You Became Federation Vice President',
  'Federasyon Seçimi Sonuçlandı':'Federation Election Concluded',
  'Milli Takıma Seçildin!':'You Were Called Up to the National Team!',
  'Milli Takım Kadrosundan Çıkarıldın':'You Were Dropped from the National Team Squad',
  'Kırmızı Kart — Ceza Aldın':'Red Card — You Are Suspended',
  'Sakatlandın':'You Got Injured',
  'Sezon Ödülleri':'Season Awards',
  'Disiplin Kurulu':'Disciplinary Committee',
  'Sağlık Ekibi':'Medical Team',
  'Kulüp Yönetimi':'Club Management',
  // ── gövde satırları ──
  '• Şampiyonluk ödülü kulüp kasasına yatırıldı.':'• The championship prize was paid into the club treasury.',
  'Kupa dolabında yerini aldı. Tebrikler!':'The trophy has taken its place in the cabinet. Congratulations!',
  '• Yeni sezon fikstürü kısa süre içinde açılacak.':'• The new season fixtures will be published shortly.',
  'Kadronu güçlendirmeyi unutma.':'Don’t forget to strengthen your squad.',
  '• Gelecek sezon geri dönmek için kadroyu ve tesisleri güçlendir.':'• Strengthen your squad and facilities to bounce back next season.',
  'Borç 2 taksite ulaşırsa serbest kalma hakkın doğar.':'If the debt reaches 2 instalments, you earn the right to leave as a free agent.',
  '• Oyuncular 2 taksit borçta serbest kalma hakkı kazanır.':'• Players earn the right to leave as free agents once 2 instalments are unpaid.',
  'Gelir artırmak için tesisleri yükselt, oyuncu sat veya bağış topla.':'To raise income, upgrade facilities, sell players or collect donations.',
  'Yeni seçim açıldı, tekrar aday olabilirsin.':'A new election has opened; you can stand again.',
  '• Milli takım kaptanlığı da sende — kadroyu sen belirlersin.':'• You are also national team captain — you pick the squad.',
  'Milli Takım sayfasından kadro ve dizilişi düzenleyebilirsin.':'You can edit the squad and formation on the National Team page.',
  'Milli takım kararlarında görüş bildirebilirsin.':'You can give your input on national team decisions.',
  'Sezonu en yüksek ortalama maç reytingiyle tamamladın. ⭐':'You finished the season with the highest average match rating. ⭐',
  'Ödülünü Etkinlik > Başarımlar ekranından almayı unutma.':'Don’t forget to claim your reward from Events > Achievements.',
  '• Milli takım maçları EURO Nations Cup takviminde.':'• National team matches follow the EURO Nations Cup calendar.',
  'Formayı hak ettin, sahada göster!':'You earned the shirt — now prove it on the pitch!',
  '• Kulübünde iyi performans göstererek kadroya geri dönebilirsin.':'• You can earn a recall by performing well for your club.',
  '• Kadroyu federasyon başkanı (milli takım kaptanı) belirler.':'• The squad is picked by the federation president (national team captain).',
  'Maç detaylarını Sonuçlar sayfasından inceleyebilirsin.':'You can review the match details on the Results page.',
  '• Bir sonraki lig maçında forma giyemezsin.':'• You will miss the next league match.',
  '• Ceza durumunu Takımım > Kadro ekranından takip edebilirsin.':'• Track your suspension on My Team > Squad.',
  '• İyileşme süren dolana kadar maçlarda oynayamazsın.':'• You cannot play until your recovery time is over.',
  '• Kalan süreyi Takımım > Kadro ekranında görebilirsin.':'• You can see the remaining time on My Team > Squad.',
  '• Bilet geliri (ev sahibi)':'• Ticket revenue (home team)',
  '• Galibiyet primi':'• Win bonus',
  '• Beraberlik primi':'• Draw bonus',
  '• Prim yok':'• No bonus',
  'Ayrıntılar için Takımım > Kasa ekranına bak.':'See My Team > Treasury for details.',
  'Pazar yerindeki ilanın satıldı.':'Your marketplace listing has sold.',
  'Elmaslar cüzdanına yatırıldı.':'The diamonds have been paid into your wallet.',
  'Cüzdanına yatırıldı. İyi antrenmanlar!':'Paid into your wallet. Enjoy your training!',
  'Final tek maç oynanır. Kadronu ve taktiğini hazırla.':'The final is a single match. Get your squad and tactics ready.',
  '• Aşama ödülü kulüp kasasına işlendi.':'• The stage prize was credited to the club treasury.',
  'Yeni sezonda tekrar!':'Again next season!',
  // ── turnuva mesaj kartı (trnData) ──
  'Elendin':'Knocked Out',
  'Turnuva geliri':'Tournament revenue',
  'Tek maç':'Single match',
  'Gruba Git →':'Go To Group →'
});

(function () {
  function sira(n) {
    n = Number(n);
    return n + (['th','st','nd','rd'][(n % 100 - n % 10 != 10) * (n % 10 < 4) * (n % 10)] || 'th');
  }
  function cogul(n, tek) { return n + ' ' + tek + (String(n) === '1' ? '' : 's'); }
  function mac(ad) { return _ic(ad); }
  var TRN = '(Championship League|Elite League|Convergence League|EURO Nations Cup|Turnuva)';
  window.I18N_PATTERNS.en.push(
    // ── başlıklar ──
    [/^ŞAMPİYON OLDUK! — (.+)$/,                  m => 'WE ARE CHAMPIONS! — ' + _ic(m[1])],
    [/^Üst Lige Yükseldik! — (.+)$/,              m => 'Promoted! — ' + _ic(m[1])],
    [/^Alt Lige Düştük — (.+)$/,                  m => 'Relegated — ' + _ic(m[1])],
    [/^Maaşın Ödenemedi — (\d+)\. Taksit Borcu$/, m => 'Your Wage Was Not Paid — ' + cogul(m[1], 'Instalment') + ' Owed'],
    [/^GOL KRALI OLDUN! — Sezon (\d+)$/,          'TOP SCORER! — Season $1'],
    [/^ASİST KRALI OLDUN! — Sezon (\d+)$/,        'TOP ASSIST PROVIDER! — Season $1'],
    [/^SEZONUN OYUNCUSU — Ortalama (.+)$/,        'PLAYER OF THE SEASON — Average $1'],
    [/^Ürünün Satıldı — (.+)$/,                   m => 'Your Item Sold — ' + _ic(m[1])],
    [/^Kaptanlık Sende — (.+)$/,                  'You Are Now Captain — $1'],
    [/^(.+?) — #(\d+) Ödülün$/,                   m => _ic(m[1]) + ' — Your #' + m[2] + ' Reward'],
    [/^(.+?) Rakibin Belli Oldu$/,                m => 'Your ' + _ic(m[1]) + ' Opponent Is Set'],
    [/^(.+?) Grubuna Kaldın — Rakiplerin$/,       'You Are in Group $1 — Your Opponents'],
    [/^FİNALDEYİZ! — (.+)$/,                      'WE ARE IN THE FINAL! — $1'],
    [/^(.+?)'desin!$/,                            m => 'You Are in the ' + _ic(m[1]) + '!'],
    [/^(.+?) Turunda Elendin$/,                   m => 'Knocked Out in the ' + _ic(m[1])],
    [/^(.+?) Milli Takımı$/,                      m => _ic(m[1]) + ' National Team'],
    // ── şampiyonluk / terfi / düşme ──
    [/^(.+?) Sezon (\d+) (.+?) şampiyonu! 🏆$/,   m => m[1] + ' are Season ' + m[2] + ' ' + _ic(m[3]) + ' champions! 🏆'],
    [/^• Sıralama: (\d+)\.$/,                     m => '• Position: ' + sira(m[1])],
    [/^(.+?) sezonu (.+?)'nde (\d+)\. sırada bitirdi ve bir üst lige yükseldi\.$/,
      m => m[1] + ' finished ' + sira(m[3]) + ' in the ' + _ic(m[2]) + ' and won promotion.'],
    [/^(.+?) sezonu (.+?)'nde (\d+)\. sırada tamamladı ve alt lige düştü\.$/,
      m => m[1] + ' finished ' + sira(m[3]) + ' in the ' + _ic(m[2]) + ' and were relegated.'],
    [/^• Yeni lig: (.+)$/,                        m => '• New league: ' + _ic(m[1])],
    // ── maaş borcu / kasa ──
    [/^(.+?) kasasında yeterli bakiye olmadığı için bu taksit ödenemedi\.$/,
      'This instalment could not be paid because the $1 treasury has insufficient funds.'],
    [/^• Sezon (\d+), Gün (\d+)$/,                '• Season $1, Day $2'],
    [/^• Toplam borç: (\d+) taksit$/,             m => '• Total owed: ' + cogul(m[1], 'instalment')],
    [/^🔓 (\d+) taksit borç birikti — sözleşmeni tek taraflı feshedip serbest kalabilirsin\.$/,
      '🔓 $1 instalments are owed — you can terminate your contract unilaterally and become a free agent.'],
    [/^(.+?) kasasında maaş ödemeleri için yeterli bakiye yok\.$/, 'The $1 treasury does not have enough funds to pay wages.'],
    [/^• Ödenemeyen taksit: (.+)$/,               '• Unpaid instalment: $1'],
    // ── federasyon ──
    [/^(\d+) gün boyunca oyuna girmediğin için federasyon başkanlığı ve milli takım teknik direktörlüğü görevin sona erdi\.$/,
      'Because you did not log in for $1 days, your federation presidency and national team manager role have ended.'],
    [/^(.+?) federasyon başkanlığını kazandın\. 🏛️$/, 'You won the $1 federation presidency. 🏛️'],
    [/^(.+?) federasyonunda başkan yardımcısı oldun\.$/, 'You became vice president of the $1 federation.'],
    [/^(.+?) federasyon seçimi tamamlandı\.$/,     'The $1 federation election is complete.'],
    [/^• Yardımcılar: (.+)$/,                     '• Vice presidents: $1'],
    [/^• Başkan: (.+)$/,                          '• President: $1'],
    // ── sezon liderleri ──
    [/^Sezonu (\d+) golle en golcü oyuncu olarak tamamladın\. 👑$/, 'You finished the season as top scorer with $1 goals. 👑'],
    [/^Sezonu (\d+) asistle lider tamamladın\. 🎯$/, 'You finished the season as assist leader with $1 assists. 🎯'],
    [/^• Takım: (.+)$/,                           '• Team: $1'],
    [/^• Gol: (\d+)$/,                            '• Goals: $1'],
    [/^• Asist: (\d+)$/,                          '• Assists: $1'],
    [/^• Ortalama reyting: (.+)$/,                '• Average rating: $1'],
    // ── milli takım kadrosu ──
    [/^(.+?) milli takım kadrosuna çağrıldın\.$/,  m => 'You have been called up to the ' + _ic(m[1]) + ' national team squad.'],
    [/^(.+?) milli takım kadrosunda artık yer almıyorsun\.$/, m => 'You are no longer in the ' + _ic(m[1]) + ' national team squad.'],
    [/^• Forma numaran: (.+)$/,                   '• Your shirt number: $1'],
    // ── maç sonu ──
    [/^(.+?) maçı tamamlandı\.$/,                  m => 'The ' + mac(m[1]) + ' match is over.'],
    [/^• Skor: (.+)$/,                            '• Score: $1'],
    [/^• Maç reytingin: (.+)$/,                   '• Your match rating: $1'],
    [/^(.+?) - (.+?) maçının en iyi oyuncusu sensin\.$/, 'You were the best player in $1 - $2.'],
    [/^• Turnuva: (.+)$/,                         m => '• Competition: ' + _ic(m[1])],
    [/^(.+?) - (.+?) maçında kırmızı kart gördün\.$/, 'You were shown a red card in $1 - $2.'],
    [/^(.+?) - (.+?) maçında sakatlandın\.$/,      'You got injured in $1 - $2.'],
    [/^(.+?) maçının gelirleri kasaya işlendi\.$/, m => 'Revenue from the ' + mac(m[1]) + ' match has been credited to the treasury.'],
    // ── pazar yeri / kaptanlık / yenileme ──
    [/^• Ürün: (.+)$/,                            m => '• Item: ' + _ic(m[1])],
    [/^(.+?) takımdan ayrıldı\.$/,                 '$1 has left the team.'],
    [/^(.+?) takımının yeni kaptanı sensin\. Kadro, taktik ve kasa yetkileri artık senin sorumluluğunda\.$/,
      'You are the new captain of $1. Squad, tactics and treasury permissions are now your responsibility.'],
    [/^Kaptan (.+?) sözleşme yenileme talebini ONAYLADI\.$/, 'Captain $1 APPROVED your contract renewal request.'],
    [/^Kaptan (.+?) sözleşme yenileme talebini REDDETTİ\.$/, 'Captain $1 DECLINED your contract renewal request.'],
    [/^(.+?) haftası (.+?) yarışını #(\d+)\. sırada tamamladın\.$/,
      m => 'You finished #' + m[3] + ' in the ' + _ic(m[2]) + ' race for the week of ' + m[1] + '.'],
    [/^• Ödül: (.+)$/,                            '• Reward: $1'],
    
    
    // ── turnuva ──
    [new RegExp('^Bu sezon ' + TRN + ' (.+?) turunda (.+?) ile eşleştin\\.$'),
      m => 'This season you were drawn against ' + m[3] + ' in the ' + _ic(m[1]) + ' ' + _ic(m[2]) + '.'],
    [new RegExp('^' + TRN + " grup aşamasında (.+?) Grubu'na düştün\\. Gruptaki rakiplerin aşağıda\\.$"),
      m => 'You were drawn into Group ' + m[2] + ' in the ' + _ic(m[1]) + ' group stage. Your group opponents are below.'],
    [new RegExp('^(.+?) ' + TRN + ' finaline yükseldi!$'), m => m[1] + ' reached the ' + _ic(m[2]) + ' final!'],
    [/^(.+?) turunu geçtin ve (.+?) turuna yükseldin\.$/, m => 'You got through the ' + _ic(m[1]) + ' and advanced to the ' + _ic(m[2]) + '.'],
    [new RegExp('^(.+?) ' + TRN + ' yolculuğunu (.+?) turunda tamamladı\\.$'),
      m => m[1] + '’s ' + _ic(m[2]) + ' run ended in the ' + _ic(m[3]) + '.'],
    [/^• Ulaşılan aşama: (.+)$/,                  m => '• Stage reached: ' + _ic(m[1])],
    // ── turnuva mesaj kartı (trnData) ──
    [/^(🎯 )?([A-Z]) Grubu$/,                     m => (m[1] || '') + 'Group ' + m[2]],
    [/^(\d+) (Takım|Ülke)$/,                      m => m[1] + ' ' + (m[2] === 'Takım' ? 'Teams' : 'Countries')],
    [/^✅ (.+?) Sonucu$/,                          m => '✅ ' + _ic(m[1]) + ' Result'],
    [/^(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)(?: (\d{4}))? (\d{1,2}:\d{2})$/,
      m => m[1] + ' ' + (window.I18N.en[m[2]] || m[2]) + (m[3] ? ' ' + m[3] : '') + ' ' + m[4]]
  );
})();

/* ─── Dalga 56 · Antrenman başlatma penceresi ────────────────────────
   Süre kartı "⚡ 3 · +100 puan" ve özet "⚡ 3 (463 mevcut)" sayı içeren
   tek metin düğümü; sözlük yetmiyor. Seviye atlama önizlemesi de aynı pencerede. */
Object.assign(window.I18N.en, {
  'Yetersiz Enerji':'Not Enough Energy'
});
window.I18N_PATTERNS.en.push(
  [/^(⚡\s*)?(\d+) · \+(\d+) puan$/,     m => (m[1] || '') + m[2] + ' · +' + m[3] + ' points'],
  [/^(⚡\s*)?(\d+) \((\d+) mevcut\)$/,   m => (m[1] || '') + m[2] + ' (' + m[3] + ' available)'],
  [/^Sv\.(\d+) → Sv\.(\d+)$/,           'Lv.$1 → Lv.$2']
);

Object.assign(window.I18N.en, {
  
  
  'İSTATİSTİK':'STATISTICS',
  
  'KAZANDI':'WON',
  'KAYBETTİ':'LOST',
  'DEVAM EDİYOR':'IN PROGRESS',
  'ödül bekliyor':'reward pending',
  'Maç ·':'Matches ·',
  'Gol ·':'Goals ·',
  // ── kalan arayüz ──
  'Hızlı Atak':'Quick Attack',
  'Üst lige yükseldin':'You have been promoted',
  'Alt lige düştün':'You have been relegated',
  'Henüz mesaj yok — ilk yazan sen ol.':'No messages yet — be the first to write.',
  'Henüz takipçin yok.':'You have no followers yet.',
  'Fikstür verisi yok':'No fixture data'
});

(function () {
  // ── (1) TARİH ÇEVİRİCİSİ ──────────────────────────────────────────
  var GUN = {
    'Pazartesi':'Monday','Salı':'Tuesday','Çarşamba':'Wednesday','Perşembe':'Thursday',
    'Cuma':'Friday','Cumartesi':'Saturday','Pazar':'Sunday',
    'Pzt':'Mon','Sal':'Tue','Çar':'Wed','Per':'Thu','Cum':'Fri','Cmt':'Sat','Paz':'Sun','Pzr':'Sun'
  };
  var AY = {
    'Ocak':'January','Şubat':'February','Mart':'March','Nisan':'April','Mayıs':'May','Haziran':'June',
    'Temmuz':'July','Ağustos':'August','Eylül':'September','Ekim':'October','Kasım':'November','Aralık':'December',
    'Oca':'Jan','Şub':'Feb','Mar':'Mar','Nis':'Apr','May':'May','Haz':'Jun',
    'Tem':'Jul','Ağu':'Aug','Eyl':'Sep','Eki':'Oct','Kas':'Nov','Ara':'Dec'
  };
  var OZEL = { 'Bugün':'Today','Dün':'Yesterday','Yarın':'Tomorrow','Saat':'Time','Gün':'Day','Sezon':'Season' };
  var HARITA = {};
  [GUN, AY, OZEL].forEach(function (o) { for (var k in o) HARITA[k] = o[k]; });
  var ANAHTARLAR = Object.keys(HARITA).sort(function (a, b) { return b.length - a.length; });
  var PARCA = new RegExp('(' + ANAHTARLAR.join('|') + ')', 'g');
  // Tarih dışı harf kalmadıysa çevir: "📅 Bugün · 12 Eylül 2026 · Cuma" → "📅 Today · 12 September 2026 · Friday"
  // Yalnızca TAMAMEN tarih parçalarından oluşan düğümler eşleşsin: aralarda
  // harf geçmemeli, yoksa normal cümleler de bu kurala düşerdi.
  var SINIR = '[^A-Za-zÇĞİÖŞÜçğıöşü]*';
  var TARIH_RE = new RegExp('^' + SINIR + '(?:(?:' + ANAHTARLAR.join('|') + ')' + SINIR + ')+$');
  window.I18N_PATTERNS.en.push(
    [TARIH_RE, function (m) {
      return m[0].replace(PARCA, function (t) { return HARITA[t]; })
                 .replace(/(^|[\s·|(])(\d{2})\.(\d{2})\.(\d{4})(?=$|[\s·|),])/g, '$1$2/$3/$4');
    }],
    [/^(\d{2})\.(\d{2})\.(\d{4})$/,                   '$1/$2/$3'],
    [/^(\d{2})\.(\d{2})\.(\d{4}) (\d{1,2}:\d{2})$/,   '$1/$2/$3 $4'],

    [/^(\d+) Gol$/,                                   m => m[1] + ' Goal' + (m[1] === '1' ? '' : 's')],
    [/^(\d+) Asist$/,                                 m => m[1] + ' Assist' + (m[1] === '1' ? '' : 's')],
    [/^Serbest · (.+)$/,                              'Free · $1'],
    [/^(.+?) · Seviye$/,                              m => _ic(m[1]) + ' · Level'],

    // ── (3) CSC Media otomatik paylaşım metinleri ──

    // ── (4) kalan arayüz ──
    [/^(.+?)'e yükseldin$/,                           m => 'Promoted to ' + _ic(m[1])],
    [/^(.+?)'a yükseldin$/,                           m => 'Promoted to ' + _ic(m[1])],
    [/^(.+?) · ([A-Z]{2,3})$/,                        m => _ic(m[1]) + ' · ' + m[2]],
    [/^([\d.,]+)M kişi$/,                             '$1M people'],
    [/^([\d.,]+)K kişi$/,                             '$1K people']
  );
})();

/* ─── Dalga 58 · Yayın taramasının son kalanları ─────────────────── */
Object.assign(window.I18N.en, {
  '13-16 Düşme':'13-16 Relegation',
  'Az':'Rarely'                     // şut sıklığı seçeneği (Çok Az / Az / Orta / Sık / Çok Sık)
});
window.I18N_PATTERNS.en.push(
  [/^(\d+)’LÜ KUPA$/,                  '$1 TROPHIES'],
  [/^(.+?) tam puan durumu$/,          m => _ic(m[1]) + ' full table'],
  [/^(.+?) turnuvasına git$/,          m => 'Go to ' + _ic(m[1])],
  [/^(.+?)'e düştün$/,                 m => 'Relegated to ' + _ic(m[1])],
  [/^(.+?)'a düştün$/,                 m => 'Relegated to ' + _ic(m[1])],
  [/^(.+?) turu geçti$/,               m => _ic(m[1]) + ' advanced']
);


/* "A – B" düğümünde takım/ülke adını çevirir; baştaki-sondaki sayı,
   işaret ve boşlukları olduğu gibi bırakır ("1 Azerbaycan" → "1 Azerbaijan"). */
window._i18nEsAd = function (s) {
  try {
    var m = String(s).match(/^([^A-Za-zÇĞİÖŞÜçğıöşü]*)([\s\S]*?)([^A-Za-zÇĞİÖŞÜçğıöşü]*)$/);
    if (!m || !m[2]) return s;
    return m[1] + _ic(m[2]) + m[3];
  } catch (e) { return s; }
};
var _esAd = window._i18nEsAd;

I18N_PATTERNS.en.push(
  /* göreli zaman: 30sn · 5dk · 2sa · 1g */
  [/^(\d+)sn$/, '$1s'],
  [/^(\d+)dk$/, '$1m'],
  [/^(\d+)sa$/, '$1h'],
  [/^(\d+)g$/,  '$1d'],

  /* lig başlığı: "4. Lig · Kademe 4" ikinci düğümü */
  [/^· Kademe (\d+)$/, '· Tier $1'],



  /* eşleşme satırları: "Norveç – İngiltere", "1 Azerbaycan–Hollanda 1-2",
     " Azerbaycan–Hollanda · " — iki tarafı ayrı ayrı çevir. */
  [/^[^–\n]{2,40}–[^–\n]{2,40}$/, m => m[0].split('–').map(_esAd).join('–')]
);

/* ── 60. dalga · MODAL TARAMASI (20 Eylül) ──────────────────────────
   Transfer / takıma katılma / gelen teklif / takım satın alma / kaptan
   ayrılma modalları tarandı; kalan Türkçe düğümler. */
Object.assign(window.I18N.en, {
  '✅ Yenilendi':'✅ Renewed',
  '❌ Reddettin':'❌ You declined',
  '❌ Teklif verisi bozuk':'❌ Offer data is corrupt',

  /* Kaptan ayrılamaz modalı */
  'KAPTAN AYRILAMAZ':'CAPTAIN CANNOT LEAVE',
  'Yetkiyi Devret':'Hand Over Captaincy',
  'TAKIMDA KALIRSIN':'YOU STAY IN THE TEAM',
  'TAKIMDAN ÇIKARSIN':'YOU LEAVE THE TEAM',
  'NEDEN?':'WHY?',
  'takımının kaptanısın. Ayrılabilmen için önce kaptanlığı devretmen ya da takımı satman gerekiyor.':
    '— you are the captain of this team. To leave you must first hand over the captaincy or sell the team.',
  'Kaptan doğrudan ayrılamaz; aksi halde takım':'The captain cannot leave directly; otherwise the team is left',
  'yönetimsiz':'leaderless.',
  'kalır. Takımda başka gerçek oyuncu yoksa yetkiyi bir':
    'If there is no other real player in the team, you can hand the captaincy over',
  'bota':'to a bot',
  'devredebilirsin.':'instead.',

  /* Enerji bilgi kutusu */
  'ile başlarsın. Takım tesisin (Performans Merkezi) her seviye için':
    'to start with. Your team facility (Performance Centre) adds',
  '. Yani toplamda':'. So in total',

});

I18N_PATTERNS.en.unshift(
  /* Takımı sat kartı: "%40 iade: 1.200 💎. Takım pazara döner." */
  [/^%(\d+) iade: (.+?) 💎\. Takım pazara döner\.$/,
    '$1% refund: $2 💎. The team returns to the market.']
);

I18N_PATTERNS.en.push(
  [/^Kulübü: (.+)$/,            m => 'Club: ' + _ic(m[1])],
  [/^(.+?) Slot (\d+)'e kuşanıldı$/, m => _ic(m[1]) + ' equipped in slot ' + m[2]],
  [/^(\d+)\. Klas\.$/,          'Tier $1'],
  [/^En iyi 50'de (.+?) yok\. Tümü'ne dönüp listeye bak\.$/,
    m => 'No ' + _ic(m[1]) + ' in the top 50. Go back to All and check the list.']
);

/* ── 61. dalga · giriş ekranı dil seçici (509) ─────────────────── */
Object.assign(window.I18N.en, {
  'hazır. Diğer diller için çeviri yakında.':'are ready. More languages coming soon.',
  'Dil / Language':'Language'
});

/* ── 62. dalga · maç motoru düzeltmeleri (511) ─────────────────── */
Object.assign(window.I18N.en, {
  'Bitti':'Ended','Uzatma':'Extra time',
  '🟥 Kırmızı kart gören oyuncunun yerine oyuncu alınamaz':'🟥 A sent-off player cannot be replaced',
  'Bu oyuncu artık sahada değil':'This player is no longer on the pitch',
  '⏳ Değişiklik gönderiliyor…':'⏳ Sending substitution…',
  '⚠️ Oyuncu numarası bulunamadı':'⚠️ Player number not found',
  '❌ Bu oyuncu artık sahada değil':'❌ This player is no longer on the pitch',
  '❌ Oyundan çıkan oyuncu tekrar giremez':'❌ A substituted player cannot come back on',
  '❌ Bu yedek maç kadrosunda yok':'❌ This substitute is not in the matchday squad',
  '❌ Maç bitti':'❌ The match is over',
  '❌ Değişiklik yetkin yok':'❌ You are not allowed to make substitutions',
  '❌ Bu maç senin takımının değil':'❌ This is not your team’s match',
  '❌ Değişiklik sunucuya iletilemedi':'❌ The substitution could not be sent to the server'
});
I18N_PATTERNS.en.unshift(
  [/^🚑 (.+) sakat — (\d+) gün sonra oynayabilir$/,  m => '🚑 ' + m[1] + ' is injured — available in ' + m[2] + (m[2] === '1' ? ' day' : ' days')],
  [/^🚑 (.+) sakat — (\d+) saat sonra oynayabilir$/, m => '🚑 ' + m[1] + ' is injured — available in ' + m[2] + (m[2] === '1' ? ' hour' : ' hours')],
  [/^🟥 (.+) cezalı — (\d+) resmi maç oynayamaz$/,   m => '🟥 ' + m[1] + ' is suspended — out for ' + m[2] + (m[2] === '1' ? ' official match' : ' official matches')]
);

/* ── 63. dalga · sakatlık geri sayımı (512) ─────────────────────── */
Object.assign(window.I18N.en, {
  'Sakat':'Injured',
  'İyileşmeye kalan':'Back in',
  'Her sakatlık 50 saat sürer. Her seviye iyileşme süresini %5 kısaltır.':'Every injury lasts 50 hours. Each level cuts recovery time by 5%.'
});
I18N_PATTERNS.en.unshift(
  [/^(.+?) sakatlığı · (.+) sahalardan uzak$/, m => _ic(m[1]) + ' injury · out for ' + m[2]]
);

/* ── 64. dalga · maç detayı modalı (512) ───────────────────────── */
Object.assign(window.I18N.en, {
  'DEVAM':'ONGOING','Rövanş maçı bekleniyor':'Second leg to come','tur atladı':'advanced',
  'Penaltılarla':'On penalties,','Uzatmada':'In extra time,','Eşleşme':'Tie','TOPLAM':'AGGREGATE',
  'UZATMA SONU':'AFTER EXTRA TIME','Gol yok':'No goals','Penaltı atışları':'Penalty shoot-out',
  'Tüm atışlar':'All kicks','Kaleci kurtardı':'Saved','Direkten döndü':'Hit the post','Auta gitti':'Wide',
  'Kaçtı':'Missed','Maç Detayı ›':'Match Details ›',
  'Atış ayrıntısı bu maç için kayıtlı değil':'Kick-by-kick details were not recorded for this match',
  'Uzatma/penaltı kaydı yok (eski maç)':'No extra time / penalty record (older match)'
});
I18N_PATTERNS.en.unshift(
  [/^(\d)\. MAÇ$/, 'LEG $1'],
  [/^(\d)\. maç$/, 'Leg $1'],
  [/^(\d)\. Maç ›$/, 'Leg $1 ›'],
  [/^İlk atan: (.+)$/, m => 'First to shoot: ' + m[1]],
  [/^Toplam (\d+)-(\d+)( \(uzt\. (\d+)-(\d+)\))?$/, m => 'Aggregate ' + m[1] + '-' + m[2] + (m[3] ? ' (a.e.t. ' + m[4] + '-' + m[5] + ')' : '')],
  [/^90' (\d+)-(\d+) · Uzatma (\d+)-(\d+)$/, "90' $1-$2 · Extra time $3-$4"]
);

Object.assign(window.I18N.en, {
  'Kartlar':'Cards','Topla oynama':'Possession','İsabetli şut':'Shots on target','Pas isabeti':'Pass accuracy',
  'Ofsayt':'Offsides','Oyuncu reytingleri':'Player ratings'
});
Object.assign(window.I18N.en, { 'Çıkış yapılıyor…':'Signing out…' });
Object.assign(window.I18N.en, { 'Giriş başarılı, oyun yükleniyor…':'Signed in, loading the game…' });

/* ── 522 · Kadro durum bildirimi (zil + modal) ── */
Object.assign(window.I18N.en, {
  'Durum bildirimleri':'Status alerts','Bildirim yok':'No alerts','Oyuncu maça hazır':'Player is match-ready',
  'İyileşme süresi — geri sayım':'Recovery time — countdown',
  'Kırmızı kart cezası · resmi maçlarda oynayamaz':'Red card ban · cannot play official matches',
  '4 sarı kart cezası · resmi maçlarda oynayamaz':'4 yellow cards ban · cannot play official matches',
  'Sezon birikimi · 4. sarıda 1 maç ceza':'Season tally · 4th yellow = 1-match ban',
  'Yorgunluk':'Fatigue','Yorgun':'Tired','Kondisyon düşük · dinlenmesi gerekiyor':'Low stamina · needs rest',
  'Düşük moral':'Low morale','Maç performansı düşebilir':'Match performance may drop',
  'Yüksek moral':'High morale','Formunun zirvesinde':'At the peak of his form',
  'Satış ilanı aktif':'Sale listing active','Transferde':'On transfer list'
});
I18N_PATTERNS.en.unshift([/^🏷️ Transferde(?: · (.+))?$/, m => '🏷️ On transfer list' + (m[1] ? ' · ' + m[1] : '')]);

/* ── 524 · Federasyon seçim kuralları ── */
Object.assign(window.I18N.en, {
  'Kulüp kaptanları seçim açılana kadar istediği zaman aday olabilir; adaylar burada listelenir':'Club captains may stand at any time until the election opens; candidates are listed here',
  '\'da biter — öncesinde oy verilemez':' ends — no voting before then',
  'Oy çıkmazsa:':'No votes cast:',
  'Tek aday varsa o aday başkan olur; birden fazla aday varsa etkisi yüksek olan kazanır':'a sole candidate becomes president; with several candidates the one with the highest influence wins',
  'Aday yoksa:':'No candidates:',
  'Başkanlığa bot kaptanlı en güçlü kulüp atanır':'the strongest club with a bot captain is appointed president',
  'Gerçek aday çıkmazsa başkanlığa bot kaptanlı en güçlü kulüp atanır.':'If no real candidate stands, the strongest club with a bot captain is appointed president.'
});

/* ── 525 · Kovma engeli + sözleşme modalı ── */
Object.assign(window.I18N.en, {
  'Oyuncu Satış Listesinde':'Player Is Listed for Sale',
  'Satış listesindeki oyuncu kovulamaz.':'A player on the sale list cannot be released.',
  'Önce oyuncuyu satış listesinden çıkar, sonra takımdan kovabilirsin.':'Remove the player from the sale list first, then you can release him.',
  'Satış listesindeki oyuncu kovulamaz. Önce satış listesinden çıkar.':'A listed player cannot be released. Remove him from the sale list first.',
  'Sözleşmen Aktif':'Your Contract Is Active','ile sözleşmen var':'— you are under contract',
  'Sözleşme bitişi':'Contract ends','Kalan süre':'Time left','Sezon maaşı':'Season salary',
  'sezon':'season(s)','· 4 taksit':'· 4 instalments',
  'Sözleşmeli oyuncu kendi isteğiyle takımdan ayrılamaz.':'A player under contract cannot leave the team voluntarily.',
  'Ayrılma hakkı şu durumlarda doğar':'You may leave if',
  'Takım 2 maaş taksitini ödeyemezse (kasa yetersiz)':'The team misses 2 salary instalments (insufficient funds)',
  'Sözleşme süresi dolarsa':'Your contract expires',
  'Sezon sonu yenileme reddedildiyse':'The end-of-season renewal was declined',
  'Ayrılamazsın':'You cannot leave','Takımın yok.':'You have no team.','Şu anda ayrılamazsın.':'You cannot leave right now.'
});

/* ── 526 · Milli takım ziyaretçi modu ── */
Object.assign(window.I18N.en, {
  'Ziyaretçi görünümü — milli takım kadrosunda olmadığın için sohbet ve diziliş kapalı.':'Visitor view — chat and line-up are closed because you are not in the national squad.',
  'Milli takım sohbetine yalnızca kadrodaki oyuncular yazabilir.':'Only players in the squad can write in the national team chat.'
});

/* ── 527 · Banner bantları (alt yazılar) ── */
Object.assign(window.I18N.en, {
  'Elit şehirler':'Elite cities','Yeni şehirler':'New cities','Güçlü şehirler':'Stronger cities',
  'Yükselen yetenekler':'Rising talents','Küçük şehir, büyük tutku':'Small city, big passion',
  'Bir maç, büyük yarın':'One game, a bigger tomorrow',
  'Avrupa’nın en iyisi':'The best of Europe','Avrupa’nın elitleri':'Europe’s elite',
  'Daha çok kulüp':'More clubs','Ülkeler yarışır':'Nations compete',
  'En iyi performans':'Top performers','Çok çalış, yüksel':'Hard work, higher levels',
  'Keşfet ve yüksel':'Discover and rise','Şehirler, kulüpler':'Cities and clubs',
  'Ülkeler ve gurur':'Nations and pride','Daha çok şehir':'More cities'
});

/* ── 528 · Yeni sezon fikstürü ── */
Object.assign(window.I18N.en, { 'Yeni Sezon':'New Season' });

/* ── 538 · Bildirimler ── */
Object.assign(window.I18N.en, {
  'Maç başlıyor!':'Kick-off is close!',
  'maçına 2 dakika kaldı. Yerini al!':'— 2 minutes to kick-off. Take your place!',
  'Maç hatırlatmaları':'Match reminders',
  'Maç başlamadan önce hatırlatma':'A reminder before your match starts',
  'Maç başlangıcı (2 dk önce)':'Match start (2 min before)',
  'Bildirim izni kapalı':'Notifications are blocked',
  'Bildirimleri açmak için telefon ayarlarından izin vermelisin.':'To enable notifications, allow them in your phone settings.'
});

/* ── 540 · Bildirim türleri ── */
Object.assign(window.I18N.en, {
  'Maç bitti!':'Match finished!',
  'maçının sonucu hazır. Sonuca bak!':'— the result is in. Check it out!',
  'Günlük hediyen hazır!':'Your daily gift is waiting!',
  'Bugünkü giriş hediyeni henüz almadın. Serini bozma!':'You haven’t claimed today’s login gift. Keep your streak alive!',
  'Federasyon seçimi başladı':'Federation election is open',
  'Oyunu kullan — seçim 3. günün akşamı kapanıyor.':'Cast your vote — voting closes on the evening of day 3.',
  'Yeni sezon başlıyor!':'A new season begins!',
  'Yeni fikstür ve ligler belli oldu. Kadronu kontrol et!':'New fixtures and leagues are out. Check your squad!',
  'Maç sonucu':'Match result',
  'Günlük giriş hediyesi':'Daily login gift',
  'Federasyon seçimi':'Federation election',
  'Yeni sezon ve fikstür':'New season and fixtures',
  'Mesaj ve anlık olaylar':'Messages and live events'
});

/* ── 541 · Test bildirimi ── */
Object.assign(window.I18N.en, {
  'Test bildirimi gönder':'Send test notification',
  'Test bildirimi':'Test notification',
  'Bildirimler çalışıyor! Maç hatırlatmaları telefonuna gelecek.':'Notifications work! Match reminders will reach your phone.',
  '10 saniye içinde bildirim gelecek':'A notification will arrive in 10 seconds',
  'Uygulamayı arka plana alıp bekle.':'Put the app in the background and wait.',
  'Planlı bildirim:':'Scheduled notifications:',
  'Tarayıcı modunda sayfa açık kalmalı.':'In browser mode, keep the page open.',
  'Bildirim eklentisi yüklü değil':'Notification plugin not installed',
  'APK bildirim eklentisi olmadan derlenmiş. Uygulamayı güncellemelisin.':'This app version was built without the notification plugin. Please update the app.',
  'Test bildirimi gönderilemedi':'Test notification failed'
});

/* ── 544 · EURO Cup kura bekleme ── */
Object.assign(window.I18N.en, {
  'Yeni turnuvaya':'New tournament:',
  'Kura bugün çekiliyor':'The draw takes place today'
});

/* ── 547 · Federasyon seçim sekmesi ── */
Object.assign(window.I18N.en, {
  'Adaylar — Oyunu Ver':'Candidates — Cast Your Vote',
  'Seçim Adayları':'Election Candidates',
  'Sonraki Sezon Adayları':'Next Season Candidates',
  'Üye Değil':'Not a Member',
  'Başkanlığa aday olanlar · oy verme yalnızca':'Candidates for the presidency · voting only',
  'Henüz aday yok.':'No candidates yet.',
  'Başkan:':'President:'
});

/* ── 548 · Bildirim ayarları modalı ── */
Object.assign(window.I18N.en, {
  'Bildirim Ayarları':'Notification Settings',
  'Açık':'On',
  'Kapalı':'Off',
  'Bildirimler, uygulama kapalıyken de telefonuna gelir.':'Notifications reach your phone even when the app is closed.'
});

/* ── 550 · Push kanalı ── */
Object.assign(window.I18N.en, {
  'Mesajlar ve teklifler':'Messages and offers',
  'Yeni mesaj, transfer teklifi ve katılma isteği':'New messages, transfer offers and join requests'
});

/* ── 553 · Lig: geçen sezon tablosu ── */
Object.assign(window.I18N.en, {
  'Final tablosu':'Final table',
  'Geçen sezonun son hâli — renkler o sezon kazanılan Avrupa bileti ve küme düşmeyi gösterir.':'Last season’s final standings — colours show the European places and relegation earned that season.',
  'Bu lig için geçen sezon kaydı bulunamadı.':'No record of last season was found for this league.'
});

// 🆕 554 — mağaza kartı
Object.assign(window.I18N.en, {
  'Stok Yok':'Out Of Stock'
});

// 🆕 556 — sıralama kuralları (son 5 sezon · ülke puanı 1.-2. kademe)
Object.assign(window.I18N.en, {
  'Takım Puanı yalnızca son 5 sezonun maçlarından hesaplanır; 6. sezon başlayınca en eski sezon düşer.':'Team Points are calculated only from matches of the last 5 seasons; when season 6 starts the oldest season drops off.',
  'Milli takım puanı yalnızca son 5 sezonun maçlarından hesaplanır; 6. sezon başlayınca en eski sezon düşer.':'National team points are calculated only from matches of the last 5 seasons; when season 6 starts the oldest season drops off.',
  'Ülke puanına yalnızca':'Only',
  '1. ve 2. kademe':'1st and 2nd tier',
  'lig maçları ile':'league matches and',
  'maçları sayılır.':'matches count towards the country coefficient.',
  'Böylece alt ligi çok olan ülkeler, kulüp sayısı fazla diye avantajlı olmaz.':'This way countries with many lower divisions gain no advantage just from having more clubs.',
  '🌍 Ülke Puanı — 1. ve 2. kademe + Avrupa kupaları · son 5 sezon':'🌍 Country Points — 1st & 2nd tier + European cups · last 5 seasons'
});

// 🆕 557 — pazar yeri (filtre, sıralama, ilan detayı)
Object.assign(window.I18N.en, {
  'Fiyat':'Price', 'Mağaza fiyatı':'Shop price', 'İlanı Geri Al':'Withdraw Listing',
  'En yeni':'Newest', 'En ucuz':'Cheapest', 'En pahalı':'Priciest',
  'ilan':'listings', 'SENİN':'YOURS', 'Bu filtrede ilan yok.':'No listings match this filter.'
});

// 🆕 558 — satıştaki takımlar
Object.assign(window.I18N.en, {
  'Euro':'Euro', 'En güçlü':'Strongest', 'Bu filtrede takım yok.':'No teams match this filter.'
});

// 🆕 560 — antrenman toplama sunucu hatası
Object.assign(window.I18N.en, {
  'Sunucuya ulaşılamadı, antrenman toplanmadı. Biraz sonra tekrar dene.':'Could not reach the server, training was not collected. Please try again shortly.'
});

Object.assign(window.I18N.en, {
  "Son 3 gün": "Last 3 days",
  
  
  
  "devam ediyor": "in progress",
  
  
});

/* 571 — Menü grup başlıkları */
Object.assign(window.I18N.en, {
  "Dünya": "World",
  "Ekstra": "Extras"
});

/* ─── 572 · Milli takım: uyruk kuralı, yetkiler (başkan + yardımcılar), otomatik kadro,
   milli maç cezası, gizli oy, EURO Nations Cup şampiyonluğu ─────────────────── */
Object.assign(window.I18N.en, {
  "Milli Takım Yardımcıları": "National Team Assistants",
  "En fazla 3 · başkan seçer": "Up to 3 · chosen by the president",
  "1 kişi · milli takımın teknik direktörü": "1 person · national team manager",
  "✓ Milli takım kadrosunu seçer (18 kişi)": "✓ Picks the national squad (18 players)",
  "✓ Diziliş ve taktiği belirler": "✓ Sets the line-up and tactics",
  "✓ En fazla 3 yardımcı seçer": "✓ Chooses up to 3 assistants",
  "✗ Kadroyu kurmazsa en güçlü 18 oyuncu otomatik oynar": "✗ If no squad is set, the 18 strongest players play automatically",
  "✓ Kadroya oyuncu çağırır / çıkarır": "✓ Calls up / drops players",
  "✓ Diziliş ve taktiği düzenler": "✓ Edits the line-up and tactics",
  "✗ Yardımcı atayamaz (yalnız başkan)": "✗ Cannot appoint assistants (president only)",
  "Kulüp kaptanları": "Club captains",
  "✓ Başkan seçiminde kulübü adına 1 oy": "✓ 1 vote on behalf of the club in the presidential election",
  "✓ Başkanlığa aday olabilir": "✓ Can run for president",
  "✗ Kadroya doğrudan müdahale yok": "✗ No direct say in the squad",
  "Kaptan olmayan oyuncular": "Players who are not captains",
  "✓ Federasyonu ve milli takımı görüntüler": "✓ Views the federation and the national team",
  "Federasyonun üyeleri bu ülkedeki kulüplerin kaptanlarıdır. Milli takım ise uyruğa göre kurulur: başka ülkede oynayan oyuncular da kendi ülkelerinin milli takımına çağrılabilir.": "The federation’s members are the captains of the clubs in this country. The national team, however, is built by nationality: players at clubs abroad can also be called up by their own country.",
  "Başkan seçimle belirlenir": "The president is chosen by election",
  "⚽ Milli Takımı Yönet": "⚽ Manage the National Team",
  "Başkan henüz yardımcı seçmedi.": "The president has not chosen any assistants yet.",
  "Yardımcıları başkan, milli takım oyuncuları arasından seçer (en fazla 3).": "The president chooses the assistants from the national team players (up to 3).",
  "Yeni sezon başkanlık seçimi · 1.–3. günler · bitiş saati": "New season presidential election · days 1–3 · closes at",
  "Yeni sezonda oylama başlayana kadar": "Until voting starts in the new season",
  "Federasyon üyeleri kulüp kaptanlarıdır. Kaptan olmadığın için aday olamaz ve oy veremezsin (izleyici).": "Federation members are club captains. As you are not a captain, you cannot stand or vote (observer).",
  "🔒 Kaptan Değil": "🔒 Not a Captain",
  "Üyeler:": "Members:",
  "Bu ülkedeki kulüplerin kaptanları (kaptan yoksa yardımcı kaptanı)": "Captains of the clubs in this country (the vice-captain if there is no captain)",
  "Kulüp kaptanları seçim açılana kadar istediği zaman aday olabilir": "Club captains can stand at any time until the election opens",
  "Sezonun 1. günü başlar, 3. gün saat": "Opens on day 1 of the season and closes on day 3 at",
  "itibarıyla sonuçlanır — öncesinde oy verilemez": "— no voting before it opens",
  "Her kulübün 1 oyu vardır; oyu kulüp kaptanı kullanır — adaylar da oy verebilir": "Each club has 1 vote, cast by the club captain — candidates can vote too",
  "En çok oyu alan kulübün kaptanı başkan olur; eşitlikte daha güçlü kulüp kazanır": "The captain of the club with the most votes becomes president; on a tie the stronger club wins",
  "Tek aday varsa o başkan olur; aday yoksa bot kaptanlı en güçlü kulüp atanır": "With a single candidate, that candidate becomes president; with none, the strongest bot-captained club is appointed",
  "Milli takımın teknik direktörüdür — kadroyu, dizilişi belirler ve en fazla 3 yardımcı seçer": "Is the national team manager — picks the squad and line-up and chooses up to 3 assistants",
  "20 gün kuralı:": "20-day rule:",
  "Oyuna 20 gün girmeyen başkan görevden alınır; yeni başkan sonraki sezon seçilir": "A president who does not log in for 20 days is removed; a new one is elected next season",
  "Aday çıkmadı · otomatik atandı": "No candidates · appointed automatically",
  "Kulüp": "Club",
  "Aday": "Candidate",
  "Final:": "Final:",
  "Oy verilemedi": "Could not cast the vote",
  "Seçimler her sezonun 1–3. günleri arasında yapılır; sonuçlar 3. gün açıklanır.": "Elections take place on days 1–3 of each season; results are announced on day 3.",
  "🔒 Kulübün oyunu zaten kullandı": "🔒 Your club has already voted",
  "Oyu kulüp kaptanı kullanır": "The club captain casts the vote",
  "Seçim şu an açık değil": "The election is not open right now",
  "Bu aday oy pusulasında yok": "This candidate is not on the ballot",
  "Bu federasyonun üyesi değilsin": "You are not a member of this federation",
  "Teknik direktör olarak yönetiyorsun": "You are managing as head coach",
  "· Teknik direktör olarak yönetiyorsun": "· You are managing as head coach",
  "↩ Kendi Milli Takımım": "↩ My National Team",
  "Yalnız teknik direktör ve yardımcıları değiştirebilir": "Only the manager and assistants can make changes",
  "Yardımcıları yalnız federasyon başkanı seçer": "Only the federation president chooses assistants",
  "En fazla 3 yardımcı seçilebilir": "You can choose up to 3 assistants",
  "Milli takım kadrosu en fazla 18 kişi olabilir": "The national squad can have at most 18 players",
  "Milli takım sohbetine yalnızca kadrodakiler ve teknik ekip yazabilir.": "Only squad members and the coaching staff can post in the national team chat.",
  "Bu milli takımda yetkin yok (yalnız başkan ve yardımcıları)": "You have no permission for this national team (president and assistants only)",
  "İşlem yapılamadı": "The action could not be completed",
  "Kadro kaydedilemedi": "The squad could not be saved",
  "Kadro kaydedilemedi — bağlantını kontrol et": "The squad could not be saved — check your connection",
  "Yardımcı kaydedilemedi": "The assistant could not be saved",
  "Yalnız gerçek oyuncular yardımcı olabilir": "Only real players can be assistants",
  "Kendini yardımcı yapamazsın": "You cannot make yourself an assistant",
  "Bu oyuncu boş yere otomatik geldi — yerine başka birini çağırabilirsin": "This player filled an empty spot automatically — you can call up someone else instead",
  "🎩 T.D.": "🎩 Manager",
  "© KAPTAN": "© CAPTAIN",
  "🎽 Yardımcı": "🎽 Assistant",
  "OTO": "AUTO",
  "🟥 Milli maç cezalı": "🟥 Suspended (national team)",
  "Kadroyu henüz kurmadın.": "You have not set up the squad yet.",
  "Maçlarda bu otomatik kadro (en güçlü 18 oyuncu) oynar. Analiz sekmesinden oyuncu çağırarak ya da buradan çıkararak kendi kadronu kurabilirsin.": "This automatic squad (the 18 strongest players) plays in matches. Build your own by calling up players from the Analysis tab or dropping them here.",
  "OTO: boş yerlere maç günü sunucu aynı mevkiden en güçlü uygun oyuncuyu koyar.": "AUTO: on matchday the server fills empty spots with the strongest available player in that position.",
  "🚑 / 🟥 Sakat ya da milli maç cezalı oyuncunun yerine maçta aynı mevkiden oyuncu oynar.": "🚑 / 🟥 An injured or suspended player is replaced in the match by a player in the same position.",
  "Bu ülkenin uyruğunda oyuncu bulunamadı.": "No players of this nationality were found.",
  "Bu uyruktan bu mevkide oyuncu bulunamadı.": "No players of this nationality found in this position.",
  "Diziliş kaydedilemedi": "The line-up could not be saved",
  "Oyuncu yok": "No player",
  "Havuz yükleniyor…": "Loading the player pool…",
  "Turnuva Tamamlandı": "Tournament Completed",
  "⛔ Yardımcılıktan Al": "⛔ Remove as Assistant",
  "⭐ Yardımcı Yap": "⭐ Make Assistant",
  "Bu oyuncu boş yere otomatik geldi. Yerine Analiz sekmesinden başka birini çağırabilirsin.": "This player filled an empty spot automatically. You can call up someone else from the Analysis tab.",
  "Oyuncular yükleniyor…": "Loading players…",
  "Kadroda · OTO": "In Squad · AUTO",
  "⭐ Yetenek puanına göre sıralı · Davet ile oyuncuyu kadroya çağırabilirsin": "⭐ Sorted by skill points · Use Invite to call a player up",
  "📊 Maç reytingine göre sıralı (eşitlikte yetenek) · Davet ile oyuncuyu kadroya çağırabilirsin": "📊 Sorted by match rating (skill breaks ties) · Use Invite to call a player up",
  "⭐ Yetenek puanına göre sıralı · Oyuncu profilini incelemek için tıkla": "⭐ Sorted by skill points · Tap to view the player profile",
  "📊 Maç reytingine göre sıralı (eşitlikte yetenek) · Oyuncu profilini incelemek için tıkla": "📊 Sorted by match rating (skill breaks ties) · Tap to view the player profile",
  "EURO Nations Cup'ı kazanınca kupa burada görünür. Turnuvaya her ülke katılır: 8 grup, ardından Son 16, Çeyrek Final, Yarı Final ve Final.": "The trophy appears here once you win the EURO Nations Cup. Every country takes part: 8 groups, then the Round of 16, quarter-finals, semi-finals and the final.",
  "🥈 Final": "🥈 Finals",
  "📜 EURO Nations Cup Şampiyonları": "📜 EURO Nations Cup Champions",
  "EURO Nations Cup Şampiyonları": "EURO Nations Cup Champions",
  "Başkan seçimle belirlenir.": "The president is chosen by election.",
  "Milli takıma 18 kişilik kadro seçimi (başkan ve yardımcıları)": "Picking the 18-player national squad (president and assistants)",
  "Diziliş ve maç taktiği (başkan ve yardımcıları)": "Line-up and match tactics (president and assistants)",
  "Yardımcıları seçme / değiştirme (en fazla 3)": "Choosing / changing assistants (up to 3)",
  "Bu ülkedeki kulüplerin kaptanları otomatik olarak federasyon üyesidir. Sezon başındaki seçimde her kulübün 1 oyu vardır.": "The captains of the clubs in this country are automatically federation members. In the election at the start of the season each club has 1 vote.",
  "• Milli takım oyuncuları arasından en fazla 3 yardımcı seçebilirsin.": "• You can choose up to 3 assistants from the national team players.",
  "Federasyon sayfasındaki \"Milli Takımı Yönet\" düğmesinden kadroyu düzenleyebilirsin.": "You can edit the squad with the \"Manage the National Team\" button on the Federation page.",
  "Yeni başkan bir sonraki sezonun başındaki seçimle belirlenecek; tekrar aday olabilirsin.": "The new president will be chosen in the election at the start of next season; you can stand again.",
  "• Kupa milli takım vitrinine eklendi.": "• The trophy has been added to the national team showcase.",
  "• Bir sonraki milli maçta forma giyemezsin.": "• You will miss the next national team match.",
  "• Kulübündeki maçlar bu cezadan etkilenmez.": "• Your club matches are not affected by this suspension.",
  "• Kadroyu federasyon başkanı (milli takım teknik direktörü) belirler.": "• The squad is picked by the federation president (national team manager)."
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.unshift(
    [/^Sezon (\d+) görev süresi$/, "Season $1 term of office"],
    [/^Onaylarsan (.+?) milli takım kadrosuna alınacak; oyuncuya sunucudan bilgilendirme mesajı gider\.\s+Çağrı zorunludur, oyuncunun onayı gerekmez\.$/, "If you confirm, $1 will be called up to the national team; the server notifies the player. The call-up is compulsory; the player’s consent is not required."],
    [/^(.+?) milli takımdan çıkarılacak\. Boşalan yere maç günü otomatik oyuncu gelir; istersen Analiz sekmesinden başka birini çağırabilirsin\.$/, "$1 will be dropped from the national team. An automatic pick fills the spot on matchday; you can also call up someone else from the Analysis tab."],
    [/^(.+?) milli takımdan çıkarılacak\. Boşalan yere maç günü otomatik oyuncu gelir; istersen başka birini çağırabilirsin\.$/, "$1 will be dropped from the national team. An automatic pick fills the spot on matchday; you can also call up someone else."],
    [/^(.+?) uyruklu · (\d+) oyuncu havuzu · En iyi (\d+) oyuncu listede$/, m => (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' nationality · ' + m[2] + ' player pool · top ' + m[3] + ' players listed'],
    [/^(.+?) uyruklu · (\d+) oyuncu havuzu · En iyi (\d+) · (kaleciler|defans|orta saha|forvet)$/, m => (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' nationality · ' + m[2] + ' player pool · top ' + m[3] + ' · ' + ({'kaleciler':'goalkeepers','defans':'defenders','orta saha':'midfielders','forvet':'forwards'}[m[4]])],
    [/^T\.D\. (.+?) \(SEN\)$/, "Manager $1 (YOU)"],
    [/^(.+?) federasyon başkanlığını kazandın\. 🏛️$/, m => 'You won the ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' federation presidency. 🏛️'],
    [/^(.+?) federasyon seçimi tamamlandı\.$/, m => 'The ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' federation election is complete.']
  );
  P.push(
    [/^Sezon (\d+) başkanlık seçimi · bitiş: 3\. gün, saat$/, "Season $1 presidential election · closes on day 3 at"],
    [/^(.+?) milli takımının kazandığı kupalar$/, m => 'Trophies won by the ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' national team'],
    [/^(Kaleci|Defans|Orta saha|Forvet) yerleri dolu \((\d+)\/(\d+)\) — önce bu mevkiden birini çıkar$/, m => ({'Kaleci':'Goalkeeper','Defans':'Defender','Orta saha':'Midfielder','Forvet':'Forward'}[m[1]]) + ' spots are full (' + m[2] + '/' + m[3] + ') — drop a player in this position first'],
    [/^Kadroda (\d+) oyuncu kaldı — maça çıkabilmek için daha fazla çıkaramazsın$/, "Only $1 players left in the squad — you cannot drop more and still field a team"],
    [/^🎽 (.+?) milli takıma çağrıldı$/, "🎽 $1 has been called up to the national team"],
    [/^⭐ (.+?) yardımcı yapıldı$/, "⭐ $1 is now an assistant"],
    [/^(.+?) yardımcılıktan alındı$/, "$1 is no longer an assistant"],
    [/^Bu saatlerde milli maçlar oynanıyor \((.+?)\)\. Başka bir saat seç\.$/, "National team matches are played at these times ($1). Pick another time."],
    [/^T\.D\. (.+)$/, "Manager $1"],
    [/^• (.+?) milli takımının teknik direktörü artık sensin: kadroyu ve dizilişi sen belirlersin\.$/, m => '• You are now the ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' national team manager: you pick the squad and the line-up.'],
    [/^• Yeni başkan: (.+)$/, "• New president: $1"],
    [/^(.+?) EURO Nations Cup Şampiyonu!$/, m => 'EURO Nations Cup Champions: ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + '!'],
    [/^(.+?) milli takımı (\d+)\. sezon EURO Nations Cup şampiyonu oldu\.$/, m => 'The ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' national team won the Season ' + m[2] + ' EURO Nations Cup.'],
    [/^• Final: (.+)$/, "• Final: $1"]
  );
})();

/* ─── 573 · Canlı maç değişiklikleri: tekrar giremez uyarısı, olay satırı ─── */
Object.assign(window.I18N.en, {
  "⛔ Oyundan çıkanlar tekrar giremez:": "⛔ Substituted players cannot come back on:",
  "⛔ Bu oyuncu oyundan çıktı — tekrar oyuna giremez": "⛔ This player has been substituted — they cannot come back on",
  "Oyuncu Değişikliği · sakatlık": "Substitution · injury",
  "Yedeği sahadaki oyuncunun üstüne sürükle ya da önce sahadaki oyuncuya, sonra yedeğe dokun.": "Drag a substitute onto a player on the pitch, or tap the player first and then the substitute."
});
window.I18N_PATTERNS.en.unshift(
  [/^⛔ (.+?) oyundan çıktı — tekrar oyuna giremez$/, "⛔ $1 was substituted — cannot come back on"]
);

/* ─── 574 · Canlı maç Gece Mavisi: skorbord, atak şeridi, taktik, istatistik ─── */
Object.assign(window.I18N.en, {
  "Önemli olaylar": "Key events",
  "Strateji": "Strategy",
  "Formasyon seç": "Choose formation",
  "Uygula": "Apply",
  "Anlık strateji": "Live strategy",
  "Kalan dakikalara etki eder": "Affects the remaining minutes",
  "Tempo": "Tempo",
  "Maç başlamadı": "Not started",
  "Devre arası": "Half-time",
  "Maç sonu": "Full-time",
  "Santra": "Kick-off",
  "Top kontrolü": "In possession",
  "Oyun kuruyor": "Building up",
  "Büyük fırsat!": "Big chance!",
  "Penaltı kaçtı": "Penalty missed",
  "Serbest vuruş": "Free kick",
  "Tehlikeli atak": "Dangerous attack",
  "Atak": "Attack",
  "Faul kazanıldı": "Foul won",
  "Top kazanıldı": "Ball won",
  "Top kaybı": "Ball lost",
  "Hava topu": "Aerial duel",
  "Oyuncu değişikliği": "Substitution",
  "İzleyici modu": "Spectator mode",
  "Bu maçta yetkin yok — taktikleri görebilir, değiştiremezsin.": "You have no authority in this match — you can view the tactics but not change them.",
  "Teknik direktör": "Head coach",
  "Kaptan yardımcısı": "Vice-captain",
  "Değişiklikler anında maça işler": "Changes apply to the match instantly",
  "Değişiklik hakkı": "Subs left",
  "aktif taktik": "active tactics",
  "Stil": "Style",
  "Agresif baskı": "Aggressive press",
  "Defansif blok": "Defensive block",
  "Geç pres": "Mid press",
  "Tiki-taka": "Tiki-taka",
  "Hızlı & direkt": "Fast & direct",
  "Çok hızlı": "Very fast",
  "Sol kanat": "Left wing",
  "Sağ kanat": "Right wing",
  "Orta alan": "Through the middle",
  "Uzun top": "Long balls",
  "Çok derin": "Very deep",
  "Yüksek hat": "High line",
  "Çok yüksek": "Very high",
  "Çok az": "Very rarely",
  "Çok sık": "Very often",
  "Hücum ve savunma dengede.": "Attack and defence in balance.",
  "Önde baskı: top kazanma artar, kart riski yükselir.": "High press: more balls won, higher card risk.",
  "Geride kompakt blok, az gol yeme.": "Compact low block, concede fewer goals.",
  "Rakibi kendi yarı sahanda karşılar.": "Meets the opponent in your own half.",
  "Top kaybında anında baskı; kondisyon hızlı düşer.": "Instant press after losing the ball; stamina drops fast.",
  "Kısa paslarla topa sahip olma.": "Keep the ball with short passes.",
  "Oyunu soğutur, skoru korur.": "Slows the game down, protects the score.",
  "Sabırlı, kontrollü kuruluş.": "Patient, controlled build-up.",
  "Dengeli tempo.": "Balanced tempo.",
  "Direkt geçiş, daha çok şut.": "Direct transitions, more shots.",
  "Maksimum tempo; kondisyon hızla düşer.": "Maximum tempo; stamina drops quickly.",
  "Ataklar tüm alana dağılır.": "Attacks spread across the pitch.",
  "Ataklar sol kanattan gelir.": "Attacks come down the left.",
  "Ataklar sağ kanattan gelir.": "Attacks come down the right.",
  "Merkezden kombinasyon oyunu.": "Combination play through the middle.",
  "Forvete direkt uzun toplar.": "Direct long balls to the striker.",
  "Ceza sahası önünde bekler.": "Waits in front of the box.",
  "Dengeli savunma hattı.": "Balanced defensive line.",
  "Ofsayt taktiği; arkası riskli.": "Offside trap; space in behind is risky.",
  "Agresif hat; kontra riski yüksek.": "Aggressive line; high counter-attack risk.",
  "Yalnız net pozisyonda şut.": "Only shoots from clear chances.",
  "Dengeli şut kararı.": "Balanced shooting.",
  "Ceza sahası dışından da dener.": "Also tries from outside the box.",
  "Her fırsatta şut.": "Shoots at every opportunity.",
  "Maç içi değişiklikler": "In-match changes",
  "Genel": "General",
  "Savunma": "Defence",
  "Disiplin": "Discipline",
  "✓ Aktif": "✓ Active",
  "Klasik denge": "Classic balance",
  "Alternatif": "Alternative",
  "Değişiklik maçın kalan dakikalarına etki eder.": "The change affects the remaining minutes of the match.",
  "Zaten aktif": "Already active",
  "uygula": "apply",
  "çıktı · giremez": "off · can't return"
});

/* ─── 576 · Takımım › Diziliş (tasarım A) ─── */
Object.assign(window.I18N.en, {
  "Aktif strateji": "Active strategy",
  "Çubuk: kondisyon": "Bar: fitness",
  "🔒 Diziliş ve stratejiyi sadece kaptan ve yardımcı kaptan değiştirebilir. Sen sadece görüntülüyorsun.": "🔒 Only the captain and vice-captain can change the formation and strategy. You are only viewing."
});

/* ─── 578 · Gelen kutusu: fiş, maç kartı, liste ─── */
Object.assign(window.I18N.en, {
  "Bu hafta": "This week",
  "Daha eski": "Older",
  "Kaybetti": "Lost",
  "Cüzdanı aç": "Open wallet",
  "Kasayı aç": "Open treasury",
  "Sözleşmem": "My contract",
  "Milli takım": "National team",
  "Maaş bordrosu": "Payslip",
  "Ödenmedi": "Unpaid",
  "Kasa uyarısı": "Treasury alert",
  "Yetersiz": "Insufficient",
  "Maç gelir fişi": "Match revenue receipt",
  "Lig ödülü": "League prize",
  "Kazandı": "Won",
  "Pazar satış fişi": "Market sale receipt",
  "Satıldı": "Sold",
  "Yarış ödülü": "Race prize",
  "Fiş": "Receipt",
  "kulüp kasası": "club treasury",
  "Ödeyen": "Payer",
  "Alan": "Recipient",
  "cüzdan": "wallet",
  "Bu taksit": "This instalment",
  "Borçlu": "Debtor",
  "Ödenemeyen taksit": "Unpaid instalment",
  "Toplam borç": "Total debt",
  "taksit": "instalment(s)",
  "Bilet geliri": "Ticket revenue",
  "Beraberlik primi": "Draw bonus",
  "Galibiyet primi": "Win bonus",
  "seyirci": "spectators",
  "Prim": "Bonus",
  
  "Ürün": "Item",
  "Yarış": "Race",
  "Sonraki ödeme": "Next payment",
  "Elmas bakiyen": "Your diamond balance",
  "Cüzdan bakiyen": "Your wallet balance",
  "2 taksit borç birikti — sözleşmeni tek taraflı feshedip serbest kalabilirsin.": "2 instalments are overdue — you can terminate your contract and become a free agent.",
  "Senin maçın": "Your match",
  "Maçın adamı": "Man of the match"
});

/* ─── 580 · Kondisyon + sağlık kiti ─── */
Object.assign(window.I18N.en, {
  "Diamond": "Diamonds",
  "İtemler": "Items",
  "Sağlık": "Medical",
  "Dinç": "Fresh",
  "Bitkin": "Exhausted",
  "Kondisyon": "Fitness",
  "bitkin (kondisyon %40 altı)": "exhausted (fitness below 40%)",
  "İlk 11 kondisyon": "XI fitness",
  "yorgun": "tired",
  "kit": "kits",
  "Dinlendir": "Rest",
  "Kaptan ve yardımcılar": "Captain & vices",
  "Hızlı dinlendirme": "Quick rest",
  "1 kit = +40 kondisyon · en fazla %100": "1 kit = +40 fitness · max 100%",
  "Stok": "Stock",
  "Bugün kullanılan": "Used today",
  "Bugünkü 5 kit hakkı doldu · yarın yenilenir": "Today's 5-kit limit reached · resets tomorrow",
  "Kit kalmadı · kaptan mağazadan sağlık çantası alabilir": "No kits left · the captain can buy a medical bag in the shop",
  "Kadro dışı": "Not in squad",
  "oyuncu": "players",
  "Tüm oyuncular dinç · kit gerekmiyor": "Everyone is fresh · no kits needed",
  "oyuncu dinç": "players fresh",
  "%90 ve üstü, kit gerekmez": "90% or higher, no kit needed",
  "Oyuncu başına günde 1 kez": "Once per player per day",
  "Takım günde 5 kit": "Team: 5 kits per day",
  "Maç sırasında kullanılamaz": "Not usable during a match",
  "Çanta al": "Buy bag",
  "✓ Bugün dinlendi": "✓ Rested today",
  "1 kit": "1 kit",
  "Oturum bulunamadı": "Session not found",
  "Bunu yalnızca kaptan ve yardımcılar yapabilir": "Only the captain and vice-captains can do this",
  "Maç sürerken dinlendirme yapılamaz": "Players can't be rested during a match",
  "Sağlık kiti kalmadı": "No med kits left",
  "Bugünkü 5 kit hakkı doldu": "Today's 5-kit limit reached",
  "Bu oyuncu bugün zaten dinlendirildi": "This player has already rested today",
  "Oyuncu zaten dinç (%90+)": "Player is already fresh (90%+)",
  "Dinlendirildi": "Rested",
  "✓ Dinlendi": "✓ Rested",
  "Hızlı dinlendir": "Quick rest",
  "Bugün dinlendirildi": "Rested today",
  "1 kit harcanır": "Uses 1 kit",
  "stok": "stock",
  "bugün": "today",
  "Kondisyon toparlanma": "Fitness recovery",
  "sa": "h",
  "Sağlık kiti": "Med kits",
  "Kaptan satın alır": "Captain buys",
  "Takım kasası": "Team treasury",
  "Kit stoğu": "Kit stock",
  "Sağlık çantası takım için alınır · önce bir takıma katıl": "Medical bags are bought for a team · join a team first",
  "🩹 Sağlık kiti yorgun bir oyuncuyu anında +40 kondisyon dinlendirir. Çantayı kaptan takım kasasındaki elmasla alır, kitler takım deposuna eklenir. Kaptan ve yardımcılar kullanır.": "🩹 A med kit instantly gives a tired player +40 fitness. The captain buys bags with diamonds from the team treasury, and the kits go into the team's storage. The captain and vice-captains use them.",
  "Takım gerekli": "Team required",
  "Kasadan al": "Buy from treasury",
  "🔒 Yalnız kaptan": "🔒 Captain only",
  "En avantajlı": "Best value",
  "Küçük çanta": "Small bag",
  "Standart çanta": "Standard bag",
  "Büyük çanta": "Large bag",
  "Dev sandık": "Giant chest",
  "/ kit": "/ kit",
  "Nasıl çalışır?": "How does it work?",
  "1 kit = 1 dinlendirme": "1 kit = 1 rest",
  "+40 kondisyon, en fazla %100": "+40 fitness, up to 100%",
  "Günlük sınır": "Daily limit",
  "Aynı oyuncuya günde 1 · takım günde 5 kit": "Same player once a day · team 5 kits a day",
  "Yetki": "Permissions",
  "Kaptan satın alır · kaptan ve yardımcılar kullanır": "Captain buys · captain and vice-captains use",
  "Süresiz": "No expiry",
  "Kitler takımın; kaptan değişse de kalır, başka takıma aktarılmaz": "Kits belong to the team; they stay if the captain changes and can't be moved to another team",
  "sağlık kiti": "med kits",
  "Takım kasasından ödenir · kasa kaydına ve gelen kutusuna fiş düşer": "Paid from the team treasury · logged in the treasury, receipt sent to your inbox",
  "Takım kasasında yeterli elmas yok · üyeler kasaya bağış yapabilir": "Not enough diamonds in the team treasury · members can donate",
  "Kasadan al ✓": "Buy from treasury ✓",
  "Kasa yetersiz": "Insufficient funds",
  "Çantayı yalnızca kaptan alabilir": "Only the captain can buy bags",
  "Takım kasasında yeterli elmas yok": "Not enough diamonds in the team treasury",
  "Geçersiz paket": "Invalid package",
  "Bu işlem zaten yapıldı": "This purchase was already made",
  "Satın alma yapılamadı": "Purchase failed",
  "Sağlık çantası alındı": "Medical bag purchased",
  "Sağlık çantası takım deposuna eklendi.": "The medical bag was added to the team's storage.",
  "Maç gücü": "Match strength",
  "tam": "full",
  "tam dolmasına": "full in",
  "dk": "min",
  "Tam dinç": "Fully fresh",
  "Sağlık çantası": "Medical bag",
  "Teslim edildi": "Delivered",
  "kaptan": "captain",
  "Adet": "Quantity",
  "Kasa bakiyesi": "Treasury balance",
  "Kitler takım deposunda. Diziliş ekranında Dinlendir ile kullanılır.": "The kits are in the team's storage. Use them with Rest on the Line-up screen."
});

/* ─── 582 · Milli takım kuralları (i) ─── */
Object.assign(window.I18N.en, {
  "Milli takım kuralları": "National team rules",
  "Kimler oynar?": "Who can play?",
  "Uyruğu bu ülke olan tüm oyuncular çağrılabilir; oynadıkları kulübün ülkesi fark etmez.": "Every player with this country's nationality can be called up; the country of their club doesn't matter.",
  "Federasyon başkanı milli takımın teknik direktörüdür: kadroyu ve dizilişi belirler, en fazla 3 yardımcı seçer. Oyuna 20 gün girmeyen başkan görevden alınır.": "The federation president is the national team's head coach: sets the squad and the formation and picks up to 3 assistants. A president who doesn't log in for 20 days is removed.",
  "18 oyuncu: 2 kaleci, 6 defans, 6 orta saha, 4 forvet. Kaptan (pazubandı) ilk 11’in en güçlü oyuncusudur.": "18 players: 2 goalkeepers, 6 defenders, 6 midfielders, 4 forwards. The captain (armband) is the strongest player in the starting XI.",
  "Boş yerlere maç günü sunucu aynı mevkiden en güçlü uygun oyuncuyu koyar. Kadro hiç kurulmadıysa maçlarda en güçlü 18 oyuncu oynar.": "On match day the server fills empty spots with the strongest available player in the same position. If no squad has been set, the strongest 18 players play the matches.",
  "Sakat ve cezalı": "Injured and suspended",
  "Sakat ya da milli maç cezalı oyuncunun yerine maçta aynı mevkiden oyuncu oynar.": "An injured player, or one suspended for national team matches, is replaced in the match by a player in the same position.",
  "Kulüpteki kart cezaları milli maçı etkilemez. Milli maçta kırmızı kart gören oyuncu bir sonraki milli maçta oynayamaz; milli maç kartları kulübe yansımaz.": "Club card suspensions don't affect national team matches. A player sent off in a national team match misses the next national team match; national team cards don't carry over to the club.",
  "EURO Nations Cup": "EURO Nations Cup",
  "32 ülke, 4’erli 8 grup. Kura sezonun 17. günü çekilir; grup maçları 34–36. günlerde oynanır ve her gruptan ilk iki Son 16’ya çıkar. Son 16, çeyrek final, yarı final ve final (37–40. gün) tek maçtır; beraberlikte uzatma ve penaltılar oynanır.": "32 countries in 8 groups of 4. The draw takes place on day 17 of the season; group matches are played on days 34–36 and the top two in each group reach the Round of 16. The Round of 16, quarter-finals, semi-finals and the final (days 37–40) are single matches; a draw goes to extra time and penalties.",
  "Tarafsız saha": "Neutral venue",
  "Milli maçlarda ev sahibi avantajı yoktur.": "There is no home advantage in national team matches.",
  "Oyuncunun kondisyonu kulübüyle ortaktır; milli maçlar da yorar. Sağlık kitini yalnız oyuncunun kulüp kaptanı ve yardımcıları kullanabilir.": "A player's fitness is shared with their club, so national team matches tire them too. Med kits can only be used by the player's club captain and vice-captains."
});

/* ─── 583 · Milli takım 20 kişilik esnek kadro ─── */
Object.assign(window.I18N.en, {
  "En fazla 20 oyuncu: 2 kaleci, 6 defans, 6 orta saha, 6 forvet; en az 12. Maç günü sahaya 18 kişi çıkar: ilk 11 ve 7 yedek. Kaptan (pazubandı) ilk 11’in en güçlü oyuncusudur.": "Up to 20 players: 2 goalkeepers, 6 defenders, 6 midfielders, 6 forwards; at least 12. On match day 18 players are in the squad: the starting XI and 7 substitutes. The captain (armband) is the strongest player in the starting XI.",
  "Kadrodan çıkardığın oyuncunun yeri boş kalır. Kadro 12’nin altına inecekse ya da son kaleci çıkarsa, yerine aynı mevkiden en güçlü uygun oyuncu otomatik gelir. Kadro hiç kurulmadıysa en güçlü 20 oyuncu otomatik seçilir.": "The spot of a player you drop stays empty. If the squad would fall below 12, or the last goalkeeper is dropped, the strongest available player in the same position is added automatically. If no squad has been set, the 20 strongest players are picked automatically.",
  "Milli takım kadrosu en fazla 20 kişi olabilir": "The national squad can have at most 20 players",
  "Maçlarda bu otomatik kadro (en güçlü 20 oyuncu) kullanılır. Analiz sekmesinden oyuncu çağırarak ya da buradan çıkararak kendi kadronu kurabilirsin.": "This automatic squad (the 20 strongest players) is used in matches. Build your own by calling up players from the Analysis tab or dropping them here.",
  "Milli takıma 20 kişilik kadro seçimi (başkan ve yardımcıları)": "Picking the 20-player national squad (president and assistants)",
  "✓ Milli takım kadrosunu seçer (12–20 kişi)": "✓ Picks the national squad (12–20 players)",
  "✗ Kadroyu kurmazsa en güçlü 20 oyuncu otomatik seçilir": "✗ If no squad is set, the 20 strongest players are picked automatically",
  "Bu oyuncu kadroyu 12’ye tamamlamak için otomatik geldi.": "This player was added automatically to bring the squad up to 12.",
  "Yerine Analiz sekmesinden başka birini çağırabilirsin.": "You can call up someone else from the Analysis tab instead.",
  "Kadro en az 12 kişi olmalı.": "The squad must have at least 12 players.",
  "Yerine gelecek uygun oyuncu yok — önce başka birini çağır.": "No available player to replace him — call up someone else first.",
  "Bu oyuncu çıkarılırsa yerine aynı mevkiden en güçlü uygun oyuncu otomatik gelir:": "If this player is dropped, the strongest available player in the same position comes in automatically:",
  "Yerine gelecek": "Replacement",
  "milli takımdan çıkarılacak.": "will be dropped from the national team.",
  "Yeri boş kalır; istersen Analiz sekmesinden başka birini çağırabilirsin.": "His spot stays empty; you can call up someone else from the Analysis tab if you like.",
  "· en az 12": "· minimum 12",
  "Bu oyuncu kadroyu 12’ye tamamlamak için otomatik geldi — yerine başka birini çağırabilirsin": "This player was added automatically to bring the squad up to 12 — you can call up someone else instead",
  "Kadro en az 12 kişi olmalı ve yerine gelecek uygun oyuncu yok — önce başka birini çağır": "The squad needs at least 12 players and no replacement is available — call up someone else first"
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.unshift(
    [/^🔁 (.+?) çıkarıldı · yerine (.+?) otomatik geldi \(kadro en az (\d+)\)$/, "🔁 $1 dropped · $2 added automatically (squad minimum $3)"],
    [/^(.+?) kadrodan çıkarıldı · kadro (\d+)\/(\d+)$/, "$1 was removed from the squad · squad $2/$3"]
  );
})();

/* ─── 584 · Canlı maç taktiği + Diziliş kilidi ─── */
Object.assign(window.I18N.en, {
  "Maç oynanıyor": "Match in progress",
  "Milli maç oynanıyor": "National team match in progress",
  "Diziliş ve taktik maç bitene kadar kilitli. Maç içi değişiklikleri Maç Merkezi'nden yap, yalnız bu maçı etkiler.": "Line-up and tactics are locked until the match ends. Make in-match changes from the Match Center; they only affect this match.",
  "Kadro ve diziliş maç bitene kadar kilitli. Maç içi değişiklikleri Maç Merkezi'nden yap, yalnız bu maçı etkiler.": "Squad and line-up are locked until the match ends. Make in-match changes from the Match Center; they only affect this match.",
  "Maça git ›": "Go to match ›",
  "🔴 Maç oynanıyor — diziliş ve taktik maç bitince değiştirilebilir. Maç içi değişiklik için Maç Merkezi'ne git.": "🔴 Match in progress — line-up and tactics can be changed after the match. Go to the Match Center for in-match changes.",
  "🔴 Milli maç oynanıyor — kadro ve taktik maç bitince değiştirilebilir": "🔴 National team match in progress — squad and tactics can be changed after the match",
  "Maç bitti — Diziliş yeniden düzenlenebilir": "Match over — you can edit the line-up again",
  "Milli maç bitti — kadro ve diziliş yeniden düzenlenebilir": "National team match over — you can edit the squad and line-up again",
  "Maç taktiği · yalnız bu maç": "Match tactics · this match only",
  "Buradaki değişiklikler yalnız bu maçı etkiler ve bir sonraki dakikadan geçerli olur. Maç bitince Takımım'daki maç öncesi taktiğe dönülür.": "Changes here only affect this match and apply from the next minute. When the match ends, your pre-match tactics in My Team are restored.",
  "Oyun stili": "Playing style",
  "Hücum yönü": "Attack direction",
  "Savunma hattı": "Defensive line",
  "Pres": "Pressing",
  "Şut tercihi": "Shooting",
  "Maç bitti — taktik değiştirilemez": "Match over — tactics can't be changed",
  "Maç henüz başlamadı — taktiği Takımım sayfasından kur": "The match hasn't started yet — set your tactics on the My Team page",
  "Bu maçta taktik yetkin yok": "You don't have tactical control in this match",
  "Değişiklik yok": "No changes",
  "Taktik gönderilemedi — tekrar dene": "Couldn't send tactics — try again",
  "Taktik gönderilemedi — bağlantını kontrol et": "Couldn't send tactics — check your connection"
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.unshift(
    [/^✓ Taktik (\d+)\. dakikadan itibaren geçerli$/, "✓ Tactics apply from minute $1"]
  );
})();

/* ─── 585 · Formasyon seçici ─── */
Object.assign(window.I18N.en, {
  "Takımım · Diziliş": "My Team · Formation",
  "Milli takım · Diziliş": "National team · Formation",
  "Seçili": "Selected",
  "Genişlik": "Width",
  "Merkez": "Centre",
  "Kadrona uygunluk": "Fit for your squad",
  "Çift ön libero savunmayı korur, pres için ideal": "Double pivot shields the defence, ideal for pressing",
  "Tek forvet yalnız kalabilir": "The lone striker can get isolated",
  "Kanat genişliği, yüksek pres": "Width on the wings, high press",
  "Bek arkası boşluk, tek ön libero": "Space behind the full-backs, single holding midfielder",
  "Tüm genişliği korur, 2 forvetle kontra": "Covers the full width, counters with 2 strikers",
  "Merkezde 3 orta sahaya sayıca az": "Outnumbered by a 3-man midfield",
  "4-4-2 sağlamlığı ve forvet arkasında 10 numara": "4-4-2 solidity plus a number 10 behind the striker",
  "Forvet çoğu zaman yalnız": "The striker is often isolated",
  "Orta blok, merkez kalabalık": "Mid block, crowded centre",
  "Gol üretmek zor, forvet yalnız": "Hard to create goals, striker isolated",
  "Merkezde üstünlük, 2 forvet": "Control of the centre, 2 strikers",
  "Kanatlar açık kalır": "The flanks are left open",
  "Kontra-pres, merkezde 4 hücumcu": "Counter-press, 4 attackers in the middle",
  "Genişlik yalnız beklerden gelir": "Width comes only from the full-backs",
  "Hücumda 5 kişi, iç koridorlarda 2 on numara": "5 players in attack, two 10s in the half-spaces",
  "Kanat bekinin arkası, 2 kişilik orta saha": "Space behind the wing-backs, 2-man midfield",
  "En geniş ve en kalabalık hücum": "The widest and most crowded attack",
  "Orta saha 2 kişi, kontraya açık": "Only 2 in midfield, exposed to counters",
  "Orta saha kontrolü, 2 forvetle kontra": "Midfield control, counters with 2 strikers",
  "3 forvetli prese karşı zorlanır, kanat bekleri yorulur": "Struggles against a 3-man press, wing-backs tire",
  "Sağlam blok, hızlı kontra": "Solid block, fast counters",
  "Pasif, topu rakibe bırakır": "Passive, gives the ball to the opponent",
  "Otobüsü park et: en kapalı blok": "Park the bus: the tightest block",
  "Gol üretmek çok zor": "Very hard to create goals"
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.unshift(
    [/^Şu an ([0-9-]{3,12})$/, "Now $1"],
    [/^Tümü (\d+)$/, "All $1"],
    [/^✓ ([0-9-]{3,12}) ile devam$/, "✓ Continue with $1"]
  );
})();

/* ─── 586 · Oyun planı + milli analiz ─── */
Object.assign(window.I18N.en, {
  "Oyun planı": "Game plan",
  "Kalıcı": "Saved",
  "Yalnız bu maç": "This match only",
  "Takımım · maç öncesi taktik": "My Team · pre-match tactics",
  "Milli takım · maç öncesi taktik": "National team · pre-match tactics",
  "Maç · anlık taktik": "Match · live tactics",
  "Özel plan — hazır stillerden farklı": "Custom plan — differs from the preset styles",
  "Bu planın etkisi": "Effect of this plan",
  "Dengeli: belirgin bir artı ya da bedel yok": "Balanced: no clear upside or cost",
  "Özel": "Custom",
  "Mentalite": "Mentality",
  "Savunma yaklaşımı": "Defensive approach",
  "Pas stili": "Passing style",
  "şut sıklığı dahil": "includes shooting frequency",
  "pres ve savunma hattı": "pressing and defensive line",
  "faul ve kart": "fouls and cards",
  "Yön": "Direction",
  "Gegenpres": "Gegenpress",
  "Kontra atak": "Counter-attack",
  "Kanat oyunu": "Wing play",
  "Otobüsü park et": "Park the bus",
  "Alçak blok": "Low block",
  "Orta blok": "Mid block",
  "Yüksek pres": "High press",
  "Kısa": "Short",
  "Karışık": "Mixed",
  "Direkt": "Direct",
  "Kanatlar": "Wings",
  "Sabırlı": "Patient",
  "Hızlı": "Fast",
  "Dikkatli": "Careful",
  "Sert": "Hard",
  "Daha çok şut": "More shots",
  "Rakibe kontra fırsatı": "Counter chances for the opponent",
  "Rakibe az pozisyon": "Few chances for the opponent",
  "Daha az şut": "Fewer shots",
  "İleride top kazanma": "Winning the ball high up",
  "Kısa pasa karşı etkili": "Effective against short passing",
  "Kondisyon hızlı düşer": "Fitness drops quickly",
  "Direkt oynayan rakibe karşı zayıf": "Weak against direct play",
  "Arkada boşluk yok": "No space in behind",
  "Direkt oyuna karşı etkili": "Effective against direct play",
  "Top rakipte kalır": "Opponent keeps the ball",
  "Kısa pas ve sabırlı rakibe karşı zayıf": "Weak against short, patient play",
  "Top hakimiyeti": "Possession",
  "Alçak bloğa karşı etkili": "Effective against a low block",
  "Yüksek prese karşı zayıf": "Weak against a high press",
  "Forvete hızlı top": "Quick ball to the striker",
  "Yüksek prese karşı etkili": "Effective against a high press",
  "Pas isabeti düşer": "Pass accuracy drops",
  "Alçak bloğa karşı zayıf": "Weak against a low block",
  "Kanat ve orta": "Wing play and crosses",
  "Dar dizilişe (Elmas, Kutu) karşı etkili": "Effective against narrow shapes (Diamond, Box)",
  "Kanat oyuncusu yoksa etkisiz": "No effect without wide players",
  "5'li savunmaya karşı zayıf": "Weak against a back five",
  "10 numara ve forvet": "Number 10 and striker",
  "Merkezi zayıf dizilişe karşı etkili": "Effective against a thin centre",
  "Hızlı hücum": "Fast attacks",
  "Hücuma çıkan rakibe karşı etkili": "Effective against an attacking opponent",
  "Pas isabeti ve kondisyon düşer": "Pass accuracy and fitness drop",
  "Kapanan rakibi açar": "Breaks down a deep defence",
  "Daha az pozisyon": "Fewer chances",
  "Top kazanma": "Ball winning",
  "Kart ve sakatlık riski": "Risk of cards and injuries",
  "Az faul ve kart": "Few fouls and cards",
  "Rakibe biraz daha alan": "A little more room for the opponent",
  "Her mevkiden en iyi 20": "Top 20 in each position"
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.unshift(
    [/^(.+?) uyruklu · (\d+) oyuncu havuzu · Her mevkiden en iyi (\d+)$/, m => (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' nationality · ' + m[2] + ' player pool · top ' + m[3] + ' in each position']
  );
})();

/* ─── 587 · Canlı maç ─── */
Object.assign(window.I18N.en, {
  "Özel plan": "Custom plan"
});

Object.assign(window.I18N.en, {
  "Eski takımı": "Former club",
  "Tüm zamanlar": "All time",
  "Milli ceza": "National team ban",
  "Sakat": "Injured"
});

/* ─── 589 · Serbest oyuncular kartı ─── */
Object.assign(window.I18N.en, {
  "Takıma Al": "Sign player",
  "Gerçek oyuncu": "Real player",
  "Gerçek oyuncular": "Real players",
  "Botlar": "Bots",
  "Kadro dolu": "Squad full",
  "Kadroya yalnız kaptan alabilir": "Only the captain can sign players",
  "Boşta oyuncu yok.": "No free agents.",
  "teklifi oyuncu kabul eder": "the player accepts the offer",
  "takımdan çıkan botlar · kaptan doğrudan alır": "bots released by clubs · the captain signs directly"
});

/* ─── 590 · Takıma katılım: forma töreni · sohbet CSC satırları ─── */
Object.assign(window.I18N.en, {
  "İmza atıldı": "Contract signed",
  "İmzalandı": "Signed",
  "Artık bu takımdasın!": "You're in the team now!",
  "Rol": "Role",
  "Takımıma Git": "Go to my team",
  "Sohbette Merhaba De": "Say hello in chat",
  "Takım sohbetinde ona merhaba demeyi unutma!": "Don't forget to say hello in the team chat!"
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.unshift(
    [/^(.+?) takıma katıldı\. Merhaba de!$/, "$1 joined the team. Say hello!"],
    [/^(.+?) takımın yeni kaptanı oldu\. Merhaba de!$/, "$1 is the team's new captain. Say hello!"],
    [/^(.+?) takımdan kovuldu\.$/, "$1 was kicked from the team."],
    [/^(.+?) sözleşmesi bitti, takımdan ayrıldı\.$/, "$1's contract ended and they left the team."],
    [/^(.+?) takımdan ayrıldı\. Yeni kaptan: (.+)$/, "$1 left the team. New captain: $2"],
    [/^(.+?) takımdan ayrıldı\.$/, "$1 left the team."],
    [/^(.+?) transfer oldu, yeni takımı: (.+)$/, "$1 transferred to $2."],
    [/^(.+?) transfer teklifini kabul etti ve (.+?) kadrosuna katıldı\.$/, "$1 accepted the transfer offer and joined the $2 squad."],
    [/^• Forma numarası: #(\d+)$/, "• Shirt number: #$1"],
    [/^• Sözleşme: (\d+) sezon$/, "• Contract: $1 season(s)"]
  );
})();

/* ─── 591 · Maç sonu ekranı · serbest oyuncular listesi ─── */
Object.assign(window.I18N.en, {
  "Maç İstatistikleri": "Match stats",
  "Kasaya Giren": "Paid into treasury",
  "Kadrolar ve Reytingler": "Line-ups & ratings",
  "Sahaya çıkan herkes": "Everyone who played",
  "Oyuna Girenler": "Came on",
  "Ort.": "Avg.",
  "Şutlar": "Shots",
  "Ana Menüye Dön": "Back to Main Menu",
  "Kadro bilgisi yok": "No line-up data",
  "çıktı": "off",
  "girdi": "on",
  "kafa golü": "header",
  "korner golü": "goal from a corner",
  "frikik golü": "free-kick goal",
  "uzaktan gol": "long-range goal",
  "kendi kalesine": "own goal",
  "gol attı": "goal",
  "kırmızı kart": "red card",
  "kafa": "header",
  "korner": "corner",
  "frikik": "free kick",
  "penaltı": "penalty",
  "uzaktan": "long range",
  "k.k.": "o.g.",
  "gündür serbest": "days free",
  "kaptan doğrudan alır": "the captain signs directly"
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.push(
    [/^(.+) kazandı$/, "$1 won"],
    [/^(.+) Stadyumu$/, "$1 Stadium"]
  );
})();

/* ─── 592 · Sözleşme süresi (sezon bazlı) · teklif/katılma/ayrılma kuralları ─── */
Object.assign(window.I18N.en, {
  "süresi doldu": "expired",
  "Bu sezon yenileme kararı zaten verildi.": "The renewal decision for this season has already been made.",
  "Bu teklif eski sürümde gönderildi. Kulüpten yeniden teklif göndermesini iste.": "This offer was sent with an older version. Ask the club to send a new offer.",
  "Oyuncu artık serbest değil, başka bir takıma katılmış.": "The player is no longer a free agent; he has joined another team.",
  "Oyuncunun başka bir takımla sözleşmesi sürüyor": "The player is under contract with another team",
  "Oyuncunun bu takıma bekleyen bir isteği yok (geri çekilmiş, onaylanmış ya da 14 günü geçmiş olabilir)": "The player has no pending request for this team (it may have been withdrawn, approved or be older than 14 days)",
  "Şartlar Değişmiş": "Terms Changed",
  "İsteğin şartları değişmiş. Oyuncudan yeni istek göndermesini iste.": "The request terms have changed. Ask the player to send a new request.",
  "Oyuncunun bu sezon gönderdiği bir yenileme talebi yok.": "The player has not sent a renewal request this season.",
  "Oyuncunun sözleşmesi henüz yenileme döneminde değil.": "The player's contract is not in its renewal period yet.",
  "Yenilenecek bir sözleşmen yok.": "You have no contract to renew.",
  "Yenileme talebi yalnız kendi takımının kaptanına gönderilebilir.": "A renewal request can only be sent to your own team's captain.",
  "Sözleşme süresi 1-4 sezon arasında olmalı.": "Contract length must be 1–4 seasons.",
  "Sözleşmen henüz yenileme döneminde değil.": "Your contract is not in its renewal period yet.",
  "Sözleşmen sürüyor, süresi bitmeden ayrılamazsın.": "Your contract is running; you cannot leave before it ends.",
  "⛔ Sözleşmen sürüyor, süresi bitmeden ayrılamazsın.": "⛔ Your contract is running; you cannot leave before it ends.",
  "Sözleşmen sürüyor; transfer için kulübünün onayı gerekir.": "Your contract is running; a transfer needs your club's approval.",
  "Sözleşmesi Sürüyor": "Under Contract",
  "Teklif artık geçerli değil (teklifi yapan kulüpten ayrılmış ya da oyuncu takım değiştirmiş).": "The offer is no longer valid (the sender has left the club or the player has changed teams).",
  "Teklif okunamadı, biraz sonra tekrar dene.": "Could not read the offer, try again shortly.",
  "Transfer teklifini yalnız takım kaptanı ya da yardımcısı yapabilir.": "Only the team captain or vice-captain can make a transfer offer.",
  "Yenileme talebi işlenemedi.": "The renewal request could not be processed.",
  "İstek Bulunamadı": "Request Not Found",
  "• Artık istediğin an takımdan ayrılabilirsin.": "• You can now leave the team whenever you like.",
  "• Kalmak istiyorsan Sözleşmem ekranından yenileme talebi gönder.": "• If you want to stay, send a renewal request from the My contract screen.",
  "• Takımda kalmaya devam ediyorsun, maaşın ödenmeye devam eder.": "• You stay in the team and your wage keeps being paid.",
  "• Yenileme talebini Sözleşmem ekranından gönderebilirsin.": "• You can send a renewal request from the My contract screen.",
  "• Yenilemezsen takımda kalırsın ama istediğin an ayrılabilirsin.": "• If you don't renew, you stay in the team but can leave whenever you like.",
  "• Yeniden ilk 11'de oynayabilir.": "• Can play in the starting XI again.",
  "• Takımda kalabilirsin; artık istediğin an ayrılabilirsin": "• You can stay in the team; you can now leave whenever you like",
  "✅ Sözleşmen yenilendi": "✅ Your contract has been renewed",
  "❌ Yenileme reddedildi": "❌ Renewal declined",
  "Sözleşme Süresi (1-4 sezon)": "Contract Length (1–4 seasons)",
  "Sözleşmesiz: oyuncu istediği zaman ayrılır. Sözleşmeli: süre (1-4 sezon) bitene dek ayrılamaz. İkisinde de oyuncu sistem maaşını alır.": "Without a contract the player may leave at any time. Under contract they cannot leave until the term (1–4 seasons) ends. In both cases the player receives the system wage."
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.push(
    [/^(\d+)\. sezon sonu · (\d{2}\/\d{2}\/\d{4})$/, "end of season $1 · $2"],
    [/^• Bitiş: (\d+)\. sezon sonu$/, "• Ends: end of season $1"],
    [/^• Sözleşme uzatılmadı, bitiş: (\d+)\. sezon sonu$/, "• Contract not extended; ends: end of season $1"],
    [/^(.+) Cezasını Tamamladı$/, "$1 Has Served the Ban"],
    [/^(.+) kart cezasını tamamladı ve yeniden maçlarda oynayabilir\.$/, "$1 has served the card ban and can play in matches again."],
    [/^(.+) Sakatlığı Atlattı$/, "$1 Has Recovered from Injury"],
    [/^⚠️ Sözleşmen (\d+)\. sezon sonunda sona erdi$/, "⚠️ Your contract expired at the end of season $1"],
    [/^• Pozisyon: (.+)$/, "• Position: $1"],
    [/^• Reyting: (\d+)$/, "• Rating: $1"]
  );
})();

/* ─── 595 · Kariyer sekmesi (yeniden tasarım) ─── */
Object.assign(window.I18N.en, {
  "M. Adamı": "MotM",
  "reyting": "rating",
  "En yüksek": "Highest",
  "Henüz resmi maç yok": "No official matches yet",
  "Sezon Sezon": "Season by Season",
  "satıra dokun → turnuvalar": "tap a row → competitions",
  "Kulübe ayrılamadı": "Not split by club",
  "Reyting ortalaması yalnız bütün maçlarının reytingi kayıtlı olan satırlarda gösterilir.": "The average rating is shown only on rows where every match has a recorded rating.",
  "Değer geçmişi bu güncellemeyle kaydedilmeye başladı. Değer değiştikçe grafik oluşur.": "Value history started being recorded with this update. The chart builds up as the value changes.",
  "Kulüp Kariyeri": "Club Career",
  "Henüz kulüp kaydı yok": "No club record yet",
  "Transfer Geçmişi": "Transfer History",
  "Kayıtlı kulüp değişikliği yok": "No recorded club changes",
  "tarih kaydı yok": "date not recorded",
  "Serbest oyuncu olarak katıldı": "Joined as a free agent",
  "Katıldı": "Joined",
  "Kariyer yükleniyor…": "Loading career…",
  "Kariyer verisi yüklenemedi": "Could not load career data"
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.push(
    [/^son (\d+) maç$/, "last $1 matches"],
    [/^(\d+) sezon · (\d+) kulüp$/, "$1 seasons · $2 clubs"],
    [/^(\d+)\. gün$/, "day $1"],
    [/^Değer (.+) tarihinden beri değişmedi\.$/, "The value has not changed since $1."],
    [/^Tabloda resmi maçlar var\. Kariyer toplamındaki diğer (\d+) maç \(sezon kaydı tutulmadan önceki maçlar\) tabloda yer almıyor\.$/, "The table lists official matches. Not included from the career total: $1 (matches from before season records were kept)."],
    [/^Kulübü kayıtlı olmayan (\d+) maç kulüp toplamlarına eklenmedi \((.+)\)\.$/, "$1 matches with no recorded club are not included in the club totals ($2)."]
  );
})();

/* ─── 596 · Cüzdan hareketleri (sunucu kayıtları) ─── */
Object.assign(window.I18N.en, {
  "Harcama": "Spending",
  "İmza parası": "Signing bonus",
  "Başlangıç bakiyesi": "Starting balance",
  "Mağaza alımı": "Shop purchase",
  "Mağaza iadesi": "Shop refund",
  "Pazar yeri alımı": "Marketplace purchase",
  "Pazar yeri iadesi": "Marketplace refund",
  "Pazar yeri satışı": "Marketplace sale",
  "Mevki değişimi": "Position change",
  "Mevki değişimi iadesi": "Position change refund",
  "Takım satın alma": "Team purchase",
  "Takım satışı": "Team sale",
  "Takım satın alma iadesi": "Team purchase refund",
  "Takım iadesi": "Team refund",
  "Haftalık yarış ödülü": "Weekly race prize",
  "Hareketler yükleniyor…": "Loading transactions…",
  "Hareketler yüklenemedi": "Could not load transactions"
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.push(
    [/^Maaş \((\d+)\. taksit\)$/, "Wage (instalment $1)"]
  );
})();

/* ─── 597 · Takım kasası (bağış tek işlem) ─── */
Object.assign(window.I18N.en, {
  "Bağış yapılamadı.": "The donation could not be made.",
  "Cüzdanında yeterli elmas yok.": "You don't have enough diamonds in your wallet.",
  "Cüzdanında yeterli euro yok.": "You don't have enough euros in your wallet."
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.push(
    [/^Bağış: (.+)$/, "Donation: $1"]
  );
})();

/* ─── 598 · Güvenlik (katılma, antrenman, tesis, slot, ilan) ─── */
Object.assign(window.I18N.en, {
  "⛔ Bu takıma katılmak için kaptan onayı gerekiyor.": "⛔ Joining this team requires the captain's approval.",
  "⛔ Takımın katılım şartlarını karşılamıyorsun.": "⛔ You don't meet this team's joining requirements.",
  "⛔ Takım kadrosu dolu.": "⛔ The team's squad is full.",
  "⛔ Önce mevcut takımından ayrılmalısın.": "⛔ You must leave your current team first.",
  "Bu antrenmanın enerjisi sunucuya ulaşmamış; antrenman iptal edildi.": "The energy for this training never reached the server; the training was cancelled.",
  "Antrenman toplanamadı.": "The training could not be collected.",
  "🏁 Bu tesis en üst seviyede.": "🏁 This facility is already at the top level.",
  "❌ İlan verilemedi, tekrar dene.": "❌ Could not create the listing, please try again.",
  "❌ En fazla 20 açık ilanın olabilir.": "❌ You can have at most 20 open listings."
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.push(
    [/^Slot (\d+) kilidi açıldı!$/, "Slot $1 unlocked!"],
    [/^Yetersiz Diamond! Gerekli: (.+) 💎 · Mevcut: (.+) 💎$/, "Not enough diamonds! Required: $1 💎 · Current: $2 💎"],
    [/^✅ (.+) Seviye (\d+)! \(-(\S+) 💎 kasadan\) ⚡\+(\d+) bonus enerji takıma eklendi!$/, "✅ $1 Level $2! (-$3 💎 from the treasury) ⚡+$4 bonus energy added to the team!"]
  );
})();

/* ─── 599 · Oyuncum hero (item bonusu ipucu) ─── */
(function () {
  var P = window.I18N_PATTERNS.en;
  P.push(
    [/^Taban (\d+) · Itemden \+(\d+)$/, "Base $1 · Item +$2"]
  );
})();

/* ─── 600 · Ekipman (Kart Koleksiyonu) ─── */
Object.assign(window.I18N.en, {
  "Aktif Slotlar": "Active Slots",
  "Dolap": "Wardrobe",
  "Mağaza İtemler": "Shop Items",
  "Aktif bonuslar": "Active bonuses",
  "Dolaptan item sürükleyip slota bırak · slottan dolaba sürükleyince çıkar": "Drag an item from the wardrobe onto a slot · drag it back to the wardrobe to unequip"
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.push(
    [/^maçlarda geçerli · yetenek başına en fazla %(\d+)$/, "applies in matches · max $1% per skill"]
  );
})();

/* ─── 604 · Lig sayfası (Karbon Kupa) ─── */
Object.assign(window.I18N.en, {
  "Takımın": "Your team",
  "Sezon başlamadı": "Season not started",
  "Ara transfer": "Mid-season transfers",
  "Sezon sonu": "Season end",
  "1. Devre": "1st half",
  "2. Devre": "2nd half",
  "CHM Play-off": "CHM Play-off",
  "ELI Play-off": "ELI Play-off",
  "CON Play-off": "CON Play-off",
  "Küme Düşme": "Relegation",
  "Alt Lige Düşme": "Relegation",
  "Üst Lige Yükselme": "Promotion",
  "Gol Kralı": "Top Scorer",
  "Asist Kralı": "Top Assists",
  "Sezon Reytingi": "Season Rating",
  "Senin sıralaman": "Your rank"
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.push(
    [/^H(\d+) · M(\d+)$/, "W$1 · M$2"]
  );
})();

/* ─── 607 · Turnuvalar (Karbon Ağaç) ─── */
Object.assign(window.I18N.en, {
  "Play-Off": "Play-Off",
  "Play-Off 2": "Play-Off 2",
  "Gruplar": "Groups",
  "Belirleniyor": "To be decided",
  "Elenir": "Eliminated",
  "Tamamlandı": "Completed",
  "Rakip bekleniyor": "Awaiting opponent",
  "PEN": "PEN",
  "1.M": "Leg 1",
  "2.M": "Leg 2",
  "tur atladı ·": "advanced ·",
  "Turnuva Reytingi": "Tournament Rating",
  "Turnuvada atılan toplam gol": "Total goals scored in the tournament",
  "Turnuvada yapılan toplam asist": "Total assists in the tournament",
  "Turnuva ortalama maç reytingi": "Average match rating in the tournament",
  "Ortalama maç reytingi (en az 2 maç)": "Average match rating (min. 2 matches)",
  "Elite Son 32'ye düşer": "Drops to Elite Round of 32",
  "Convergence Son 32'ye düşer": "Drops to Convergence Round of 32",
  "Gruplar Play-Off maçları bitince kurulur.": "Groups are drawn once the Play-Off matches are over.",
  "Kura sezonun 17. gününde çekilir.": "The draw takes place on day 17 of the season.",
  "Play-Off eşleşmeleri sezon başında çekilir.": "Play-Off pairings are drawn at the start of the season.",
  "Play-Off 2 eşleşmeleri Play-Off maçları bitince belirlenir.": "Play-Off 2 pairings are set once the Play-Off matches are over.",
  "Turnuvada henüz gol atılmadı.": "No goals scored in the tournament yet.",
  "Turnuvada henüz asist yapılmadı.": "No assists in the tournament yet.",
  "Turnuvada henüz maç oynanmadı.": "No matches played in the tournament yet.",
  "16 maç · Liglerin 2.'leri kendi aralarında eşleşir. Kazanan gruplara yükselir, kaybeden Elite Play-Off 2'ye düşer. Beraberlikte uzatma ve penaltı.": "16 matches · League runners-up are drawn against each other. The winner goes to the groups, the loser drops to the Elite Play-Off 2. A draw goes to extra time and penalties.",
  "16 maç · Liglerin 4.'leri kendi aralarında eşleşir. Kazanan Play-Off 2'ye yükselir, kaybeden Convergence Play-Off 2'ye düşer. Beraberlikte uzatma ve penaltı.": "16 matches · Fourth-placed league teams are drawn against each other. The winner goes to Play-Off 2, the loser drops to the Convergence Play-Off 2. A draw goes to extra time and penalties.",
  "16 maç · Liglerin 6.'ları kendi aralarında eşleşir. Kazanan Play-Off 2'ye yükselir, kaybeden elenir. Beraberlikte uzatma ve penaltı.": "16 matches · Sixth-placed league teams are drawn against each other. The winner goes to Play-Off 2, the loser is eliminated. A draw goes to extra time and penalties.",
  "16 maç · Elite Play-Off galipleri ile Championship Play-Off'tan düşenler eşleşir. Kazanan gruplara yükselir, kaybeden elenir. Beraberlikte uzatma ve penaltı.": "16 matches · Elite Play-Off winners face the teams that dropped from the Championship Play-Off. The winner goes to the groups, the loser is eliminated. A draw goes to extra time and penalties.",
  "16 maç · Convergence Play-Off galipleri ile Elite Play-Off'tan düşenler eşleşir. Kazanan gruplara yükselir, kaybeden elenir. Beraberlikte uzatma ve penaltı.": "16 matches · Convergence Play-Off winners face the teams that dropped from the Elite Play-Off. The winner goes to the groups, the loser is eliminated. A draw goes to extra time and penalties.",
  "8 grubun 1. ve 2.'leri Son 16'da çapraz eşleşir (A1–B2, B1–A2 …). Aynı gruptan iki takım ancak finalde karşılaşabilir. Final hariç turlar çift maç.": "The top two of the 8 groups meet crosswise in the Round of 16 (A1–B2, B1–A2 …). Two teams from the same group can only meet in the final. All rounds except the final are two-legged.",
  "Elite gruplarının 1-2.'leri ile Championship gruplarının 3-4.'leri Son 32'de eşleşir. Yan yana iki eşleşmenin galipleri bir sonraki turda karşılaşır. Final hariç turlar çift maç.": "The top two of the Elite groups meet the third- and fourth-placed teams of the Championship groups in the Round of 32. Winners of two neighbouring ties meet in the next round. All rounds except the final are two-legged.",
  "Convergence gruplarının 1-2.'leri ile Elite gruplarının 3-4.'leri Son 32'de eşleşir. Yan yana iki eşleşmenin galipleri bir sonraki turda karşılaşır. Final hariç turlar çift maç.": "The top two of the Convergence groups meet the third- and fourth-placed teams of the Elite groups in the Round of 32. Winners of two neighbouring ties meet in the next round. All rounds except the final are two-legged.",
  "8 grubun ilk 2'si Son 16'ya yükselir. Tüm turlar tek maç; beraberlikte uzatma ve penaltı.": "The top two of the 8 groups reach the Round of 16. Every round is a single match; a draw goes to extra time and penalties."
});
(function () {
  var P = window.I18N_PATTERNS.en;
  P.unshift(
    [/^(\d+) takım · (\d+) maç günü$/, "$1 teams · $2 matchdays"],
    [/^\/(\d+) oynandı$/, "/$1 played"],
    [/^Grup (\d+)\. Maç Günü$/, "Group matchday $1"],
    [/^(Championship|Elite|Convergence|EURO Nations Cup) · Play-Off( 2)?$/, "$1 · Play-Off$2"],
    [/^Toplam (\d+)-(\d+) ·$/, "Aggregate $1-$2 ·"]
  );
})();

/* ─── 611 · Ana sayfa maç önizleme (Gece Bileti) ─── */
Object.assign(window.I18N.en, {
  "Başlama saati": "Kick-off time",
  "Sıradaki maç": "Next match",
  "Başlamaya": "Kick-off in",
  "Takım bekleniyor": "Waiting for a team",
  "Henüz bir takımın yok": "You don't have a team yet",
  "Bir takıma katıldığında sıradaki maçın, rakip karşılaştırması ve geri sayım burada görünecek.": "Once you join a team, your next match, the opponent comparison and the countdown will appear here.",
  "Takım bul": "Find a team",
  "Turnuva Maçı": "Tournament Match"
});

/* ─── 617 · Avatar seçimi Erkek / Kadın sekmeleri ─── */
Object.assign(window.I18N.en, {
  "Erkek": "Male",
  "Kadın": "Female"
});

/* ─── 618 · Mevki / Avatar Değiştir modalları ─── */
Object.assign(window.I18N.en, {
  "Aynı grupta alt mevki değişimi": "Changing sub-position within the same group",
  "500 Diamond": "500 Diamonds",
  "Mevcut": "Current"
});
// 622 — CSC Media (Gece Akışı)
Object.assign(window.I18N.en, {
  "Takiptesin": "Following"
});

// 623 — Ekonomi: elmasla takım satışı, antrenman sunucuda, mevki değişimi, stadyum bileti
Object.assign(window.I18N.en, {
  "Antrenman başlatılamadı.": "Could not start training.",
  "Takımlar yalnız elmasla satılır.": "Teams can only be sold for diamonds.",
  "İlan fiyatı en düşük fiyatın altında.": "The listing price is below the minimum price.",
  "Önce kendi takımının kaptanlığını devretmelisin.": "You must hand over the captaincy of your own team first.",
  "Takım satılınca elmaslar cüzdanına geçer ve takımdan ayrılırsın.": "When the team is sold, the diamonds go to your wallet and you leave the team.",
  "Fiyatı sen belirlersin; satılınca elmaslar cüzdanına geçer.": "You set the price; once sold, the diamonds go to your wallet.",
  "Alternatif: Takımı Sat — fiyatı sen belirlersin, satılınca elmaslar cüzdanına geçer.": "Alternative: Sell Team — you set the price, and once sold the diamonds go to your wallet.",
  "Ev sahibi maçlarda bilet geliri sağlayan taraftar kapasitesi. Süper Lig'de €14/bilet, alt liglerde daha az.": "The crowd capacity that generates ticket income in home matches. €14 per ticket in the Super League, less in the lower divisions."
});
(function () {
  window.I18N_PATTERNS.en.unshift(
    [/^✅ Mevki (.+?)'e değiştirildi!\s+Tüm yeteneklerin olduğu gibi korundu\.$/, "✅ Position changed to $1!\nAll your skills were kept as they are."]
  );
})();

// 625 — Canlı maç: kırmızı kartın boş yuvası, sakat oyuncu, değişiklik bağlantısı
Object.assign(window.I18N.en, {
  "❌ Bu oyuncu için bekleyen bir değişiklik var": "❌ This player already has a substitution pending",
  "❌ Bağlantı yavaş — değişiklik iletilemedi, tekrar dene": "❌ Slow connection — the substitution could not be sent, try again"
});
window.I18N_PATTERNS.en.unshift(
  [/^🚑 (.+?) sakatlandı — yerine yedekten oyuncu al$/, "🚑 $1 is injured — bring on a substitute from the bench"],
  [/^🟥 (.+?) oyundan atıldı — sahadan bir oyuncuyu bu boşluğa kaydırabilirsin$/, "🟥 $1 was sent off — you can move a player from the pitch into this gap"]
);

// 625 — Takım finansı: bot oyuncuların maaşı (sunucu 623'ten beri öder)
Object.assign(window.I18N.en, {
  ". Bot oyuncular da aynı hesapla takım kasasından maaş alır.": ". Bot players are paid from the team treasury by the same formula.",
  "Bot": "Bot"
});
window.I18N_PATTERNS.en.unshift(
  [/^Maaş Ödemesi: (.+?) · bot \(Sezon (\d+) Gün (\d+)\)$/, "Wage Payment: $1 · bot (Season $2 Day $3)"]
);

// 626 — Mağaza: Ekipman / Takımlar alt sekmeleri, sistem takımları; Transfer: Serbest / Satış Listesinde
Object.assign(window.I18N.en, {
  "Satış Listesinde": "Listed for Sale",
  "Mağazanın kendi stoğu — fiyat ve stok sistemden.": "The shop's own stock — price and stock are set by the system.",
  "Oyuncuların satışa çıkardığı itemler — dolabından item satmak için + Sat.": "Items put up for sale by players — to sell an item from your locker, tap + Sell.",
  "Oyuncuların satışa koyduğu takımlar — yalnız 💎 ile satılır.": "Teams put up for sale by players — sold for 💎 only.",
  "Takımı olmayan oyuncular — oyuncuya teklif sunulur, botu kaptan doğrudan alır.": "Players without a team — make an offer to the player; the captain signs bots directly.",
  "Takımların transfer listesine koyduğu oyuncular — bonservis teklifiyle alınır.": "Players put on the transfer list by their teams — signed with a transfer fee offer.",
  "Takım ara": "Search team",
  "Bütçen": "Your budget",
  "Sırala": "Sort",
  "Bütçeme uygun": "Within my budget",
  "Güç": "Strength",
  "Durum": "Status",
  "Satıcı takım": "Selling team",
  "İlan": "Listing",
  "Senin": "Yours",
  "Senin ilanın": "Your listing",
  "Takımının ilanı": "Your team's listing",
  "Liste yüklenemedi.": "The list could not be loaded.",
  "Şu anda satışta takım yok.": "No teams are for sale right now.",
  "Daha fazla": "Show more",
  "Takım gücü": "Team Strength",
  "Tesis ortalaması": "Facility average",
  "Şehir nüfusu": "City population",
  "Stadyum kapasitesi": "Stadium Capacity",
  "Tesisler": "Facilities",
  "İlan fiyatı": "Listing price",
  "Fiyat · kaptan olarak katılırsın": "Price · you join as captain",
  "🔒 Satın alınamaz": "🔒 Cannot be bought",
  "Bütçe yetersiz": "Not enough budget",
  "🔒 Teklif sunabilmek için takıma katıl veya takım satın al.": "🔒 To make offers, join a team or buy one."
});
window.I18N_PATTERNS.en.unshift(
  [/^([\d.,]+) 💎 daha gerekli\.$/, "$1 💎 more needed."],
  [/^(\d+) \/ (\d+) takım gösteriliyor$/, "Showing $1 of $2 teams"],
  [/^Zaten bir takımdasın \((.+?)\)\. Takım satın almak için önce takımından ayrılmalısın — listeyi inceleyebilirsin\.$/, "You're already in a team ($1). To buy a team, you must leave your team first — you can still browse the list."],
  [/^🔒 Zaten bir takımdasın \((.+?)\)\. Takım satın almak için önce takımından ayrılmalısın\.$/, "🔒 You're already in a team ($1). To buy a team, you must leave your team first."],
  [/^(\d+) bot$/, m => m[1] + (m[1] === '1' ? ' bot' : ' bots')]
);

// 627 — Mağaza: kaptanı bot olan takımlar satılır; Ülke / Lig / Sırala seçim penceresi
Object.assign(window.I18N.en, {
  "Kaptanı bot olan takımlar — sistemden 💎 ile alınır, kaptan olursun; takımdaki gerçek oyuncular kadroda kalır.": "Teams with a bot captain — bought from the system with 💎; you become captain and the team's real players stay in the squad.",
  "Şu anda kaptanı bot olan takım yok.": "There are no teams with a bot captain right now.",
  "Ülke ara": "Search country"
});
window.I18N_PATTERNS.en.unshift(
  [/^Yeni Kaptan — (.+)$/, "New Captain — $1"],
  [/^(.+?) takımı sistemden satın aldı ve yeni kaptan oldu\.$/, "$1 bought the team from the system and became the new captain."],
  [/^(.+?) takımında kalmaya devam ediyorsun\. Kadro, taktik ve kasa yetkileri artık yeni kaptanda\.$/, "You remain in $1. Squad, tactics and treasury permissions now belong to the new captain."]
);

/* ── 630 · Arşiv yeni görünüm, vekil federasyon başkanı ── */
Object.assign(window.I18N.en, {
  "FİNAL": "FINAL",
  "Final henüz oynanmadı.": "The final has not been played yet.",
  "TÜM TURNUVA DETAYLARI": "ALL TOURNAMENT DETAILS",
  "Turnuva Şampiyonları": "Tournament Champions",
  "tüm sezonlar · tüm turnuvalar": "all seasons · all tournaments",
  "Vekil başkan": "Acting president",
  "Federasyon başkanlığı sana devredildi": "The federation presidency has passed to you"
});
window.I18N_PATTERNS.en.push(
  [/^(.+?)'[ae] yükseldi$/, m => "Promoted to " + _ic(m[1])],
  [/^(.+?)'[ae] düştü$/, m => "Relegated to " + _ic(m[1])],
  [/^(.+?)'[dt][ae] kaldı$/, m => "Stayed in " + _ic(m[1])],
  [/^(.+?)'[ae] yükselenler$/, m => "Promoted to " + _ic(m[1])],
  [/^(.+?)'[ae] düşenler$/, m => "Relegated to " + _ic(m[1])],
  [/^Avrupa kupası katılım hakkı · Sezon (\d+)$/, "European qualification · Season $1"],
  [/^Ligde (\d+)\.$/, m => { var n = Number(m[1]), sf = ['th','st','nd','rd'][(n % 100 - n % 10 != 10) * (n % 10 < 4) * (n % 10)] || 'th'; return n + sf + ' in the league'; }]
);
window.I18N_PATTERNS.en.unshift(
  [/^Kulüp kaptanlığın sona erdiği için (.+?) federasyon başkanlığı ve milli takım teknik direktörlüğü görevin de sona erdi\.$/, m => "Because your club captaincy ended, your " + _ic(m[1]) + " federation presidency and national team head coach role have also ended."],
  [/^(.+?) federasyon başkanlığı ve milli takım teknik direktörlüğü bir sonraki başkanlık seçimine kadar sana devredildi\.$/, m => "The " + _ic(m[1]) + " federation presidency and national team head coach role have passed to you until the next presidential election."]
);

/* ── 633 · Elmas satın alma fişi ── */
Object.assign(window.I18N.en, {
  "ELMAS SATIN ALMA": "DIAMOND PURCHASE",
  "Paket": "Pack",
  "Bonus": "Bonus",
  "HESABA GEÇTİ": "CREDITED"
});

/* ── 635 · Oyuncu kartı ── */
Object.assign(window.I18N.en, {
  "Ort. puan": "Avg. rating",
  "Kaptan · Sen": "Captain · You"
});
window.I18N_PATTERNS.en.push(
  [/^(\d+) kupa$/, m => m[1] + (m[1] === '1' ? ' trophy' : ' trophies')]
);

/* ── 637 · EURO Cup kadro kilidi ── */
Object.assign(window.I18N.en, {
  "🔒 EURO Cup sürüyor — turnuva bitene kadar milli kadroya yeni oyuncu alınamaz": "🔒 EURO Cup in progress — no new players can join the national squad until the tournament ends"
});

/* ── 639 · Takım ve oyuncu sözleşmesi, pasif kaptan bildirimleri ── */
Object.assign(window.I18N.en, {
  "Takım Satın Alma Sözleşmesi": "Team Purchase Agreement",
  "Kaptanlık Sözleşmesi": "Captaincy Agreement",
  "Oyuncu Sözleşmesi": "Player Agreement",
  "Maddeler": "Terms",
  "Toplam Bedel": "Total Price",
  "İmza": "Signature",
  "İmzala ve Satın Al": "Sign and Buy",
  "İmzala": "Sign",
  "İmzalanıyor…": "Signing…",
  "Takıma Git": "Go to Team",
  "Kabul Et": "Accept",
  "Kabul Edildi": "Accepted",
  "Hadi Başlayalım": "Let's Get Started",
  "Sözleşme imzalanamadı.": "The agreement could not be signed.",
  "Önce mevcut takımından ayrılmalısın.": "You must leave your current team first.",
  "Takımda üye olarak kalmaya devam ediyorsun.": "You remain in the team as a member.",
  "Takımın **kaptanı** olursun; kadro, taktik, transfer ve kasa yetkisi sende.": "You become the team's **captain**; squad, tactics, transfers and the treasury are in your hands.",
  "**21 gün** üst üste oyuna girmezsen kaptanlığın düşer, takımda **üye** olarak kalırsın. 14. ve 20. günde uyarılırsın.": "If you don't log in for **21 days** in a row, you lose the captaincy and stay in the team as a **member**. You are warned on day 14 and day 20.",
  "Kaptanlık **aktif yardımcılarından** birine geçer. Aktif yardımcı yoksa kadroyu otomatik kuran **bot kaptan** olur ve takım yeniden satışa çıkar.": "The captaincy passes to one of your **active vice-captains**. If there is no active vice-captain, a **bot captain** that picks the line-up automatically takes over and the team goes back on sale.",
  "Ödenen elmas iade edilmez.": "Diamonds paid are non-refundable.",
  "**21 gün** üst üste oyuna girmezsen **pasif oyuncu** olursun.": "If you don't log in for **21 days** in a row, you become an **inactive player**.",
  "Pasif kaldığın her gün yeteneklerin, antrenmanla yükselme hızının **dörtte biri** kadar yavaş düşer. Hiçbir yetenek **10**'un altına inmez.": "For every inactive day your skills slowly drop at **a quarter** of the speed they rise with training. No skill drops below **10**.",
  "Hoş Geldin": "Welcome",
  "Bu takımın yabancı oyuncu kontenjanı dolu (12/12).": "This team's foreign player quota is full (12/12).",
  "Takımının yabancı oyuncu kontenjanı dolu (12/12).": "Your team's foreign player quota is full (12/12).",
  "Alıcı takımın yabancı oyuncu kontenjanı dolu (12/12).": "The buying team's foreign player quota is full (12/12).",
  "Yabancı Kontenjanı Dolu": "Foreign Quota Full",
  "Şehrini Temsil Et": "Represent Your City",
  "Oyuncun": "Your Player",
  "Takımını Bul": "Find Your Team",
  "Avrupa Kupaları": "European Cups",
  "Ülkeni Temsil Et": "Represent Your Country",
  "Başla": "Start",
  "Dünya Sıralaması": "World Ranking",
  "En İyi 50": "Top 50",
  "Katıl": "Join",
  "32 ülke · 8 grup": "32 countries · 8 groups",
  "Milli kadroyu kurar · Kaptanlar aday olur": "Picks the national squad · Captains can run",
  "{ulke} milli takım kadrosuna çağrıldın.": "You've been called up to the {ulke} national team.",
  "Her gün aktifim. Kadrosu eksik takım var mı?": "I'm active every day. Any team with an open spot?",
  "Burada her kulüp bir **şehir**. Şehrinin formasını giy; onu ligde, Avrupa'da ve dünyada temsil et.": "Here every club is a **city**. Wear your city’s shirt and represent it in the league, in Europe and around the world.",
  "Gücün (**OVR**), mevkin ve **45 yeteneğin** burada. Geliştikçe **dünyanın en iyi 50** oyuncusu sıralamasına girersin.": "Your rating (**OVR**), position and **45 skills** are here. As you improve, you can enter the **world’s top 50** players ranking.",
  "Günlük **enerjini** antrenmana harca, yeteneklerini yükselt. Enerjin her gece yenilenir, kullanmadığın enerji ertesi güne kalmaz.": "Spend your daily **energy** on training to raise your skills. Energy refills every night; unused energy doesn’t carry over.",
  "**Şehrinin** ya da istediğin bir takıma katıl, maçlara çık ve maaş al. Lideri olmayan bir takımı satın alıp **kaptan** da olabilirsin.": "Join your **city’s** team or any team you like, play matches and earn a salary. You can also buy a leaderless team and become **captain**.",
  "Her ülkede kademeli ligler var; ilk 4 üst lige çıkar, son 4 düşer. Gol, asist ve reyting listelerinde **ülkenin en iyisi** ol.": "Every country has tiered leagues: the top 4 go up, the bottom 4 go down. Be **your country’s best** in the goals, assists and rating charts.",
  "Süper Lig'in ilk 6'sı Championship, Elite ve Convergence'ta yarışır. Gol ve asist listelerinde **Avrupa'nın en iyisi** ol.": "The Super League’s top 6 compete in the Championship, Elite and Convergence. Be **Europe’s best** in the goals and assists charts.",
  "Uyruğunun en iyileri arasına gir, **milli takıma** seçil ve EURO Cup'ta 32 ülke arasında **ülkeni** temsil et.": "Get among the best of your nationality, earn a **national team** call-up and represent **your country** among 32 nations at the EURO Cup.",
  "Oyunun sosyal ağı. Paylaşım yap, oyuncuları takip et; takım ya da futbolcu ararken buradan **duyur**.": "The game’s social network. Post, follow players and **announce** here when you’re looking for a team or a player.",
  "Oyuna girmediğin **22. günde** ve sonra her **10 günde** bir eşyalarından biri geri alınır ve mağazaya döner. Önce dolabındaki en değersiz eşyan, en son da takılı en değerli eşyan alınır.": "On your **22nd day** away and every **10 days** after that, one of your items is taken back and returned to the shop. Your least valuable item in the wardrobe goes first, your most valuable equipped item goes last.",
  "Takımdaysan maçlara çıkmaya devam edersin ama **maaş alamazsın**; maaşın takım kasasından düşer ve yanar.": "If you are in a team you keep playing in matches but you **receive no salary**; your salary is deducted from the team treasury and is lost.",
  "Oyuna döndüğün an pasifliğin biter.": "Your inactivity ends the moment you return to the game."
});
window.I18N_PATTERNS.en.push(
  [/^([\d.,]+) daha gerek$/, "$1 more needed"],
  [/^Kaptanlığın Tehlikede — (.+)$/, "Your Captaincy Is at Risk — $1"],
  [/^Kaptanlığın Düştü — (.+)$/, "You Lost the Captaincy — $1"],
  [/^(\d+) gündür oyuna girmedin\.$/, "You haven't logged in for $1 days."],
  [/^(\d+) gün içinde girmezsen (.+?) takımının kaptanlığı düşer ve takımda üye olarak kalırsın\.$/, "If you don't log in within $1 days, you will lose the captaincy of $2 and stay in the team as a member."],
  [/^(\d+) gün üst üste oyuna girmediğin için (.+?) takımının kaptanlığı düştü\.$/, "You lost the captaincy of $2 because you didn't log in for $1 days in a row."],
  [/^(.+?) (\d+) gün üst üste oyuna girmediği için kaptanlığı düştü\.$/, "$1 lost the captaincy after not logging in for $2 days in a row."],
  [/^Yeni kaptan: (.+)$/, "New captain: $1"]
);

/* ── 641 · Federasyon (yeni tasarım) ── */
Object.assign(window.I18N.en, {
  "Rolün": "Your Role",
  "Kadro + Diziliş": "Squad + Line-up",
  "3 Yardımcı": "3 Assistants",
  "Boş yuva": "Empty slot",
  "Oy hakkı olan": "Can vote",
  "Bot kaptan": "Bot captain",
  "Adaylık": "Candidacy",
  "Sezon boyunca": "All season",
  "Oylama": "Voting",
  "Oylamanın bitmesine": "Voting ends in",
  "İzleyicisin": "You're a spectator",
  "Oy vermek ve aday olmak için kulüp kaptanı olmalısın.": "You must be a club captain to vote and run for office.",
  "Oyunu kullandın": "You have voted",
  "Oyunu kullan": "Cast your vote",
  "kulüp oy kullandı": "clubs have voted",
  "Adaysın; oylama başladığı için çekilemezsin.": "You're a candidate; voting has started, so you can't withdraw.",
  "Yeni adaylık başvuruları kapalı.": "New candidacies are closed.",
  "Oylama başlayana kadar çekilebilirsin.": "You can withdraw until voting starts.",
  "Görevdesin; yeniden seçilmek için başvur.": "You're in office; apply to be re-elected.",
  "Başvurun, sonraki seçimde aday listesine eklenir.": "Your application is added to the next election's candidate list.",
  "Tek aday · oylamasız": "Sole candidate · no vote",
  "oy": "votes",
  "Son Seçim Sonuçları": "Latest Election Results",
  "Oy Ver": "Vote",
  "Oyum": "My vote",
  "aday": "candidates",
  "Henüz aday yok — ilk başvuran sen ol.": "No candidates yet — be the first to apply.",
  "Oy hakkı:": "Voting rights:",
  "kulüp kaptanları, her kulübe 1 oy. Adaylar da oy verir.": "club captains, 1 vote per club. Candidates vote too.",
  "Gizli oy:": "Secret ballot:",
  "kimin kime verdiği görünmez, yalnız toplamlar.": "who voted for whom is hidden; only totals are shown.",
  "en çok oy alan başkan olur; eşitlikte güçlü kulüp kazanır. Tek aday varsa oylamasız seçilir.": "the most votes wins; ties go to the stronger club. A sole candidate is elected without a vote.",
  "bot kaptanlı en güçlü kulüp atanır.": "the strongest bot-captained club is appointed.",
  "oyuna 20 gün girmeyen başkan görevden alınır.": "a president who doesn't log in for 20 days is removed.",
  "Başkanlar": "Presidents",
  "Otomatik": "Automatic",
  "Seçildi": "Elected",
  "Oy": "Votes",
  "Oylar gizlidir; yalnız toplamlar gösterilir.": "Votes are secret; only totals are shown.",
  "Milli takım uyruğa göre kurulur; başka ülkede oynayan oyuncular da kendi ülkelerinin milli takımına çağrılabilir.": "The national team is based on nationality; players at clubs abroad can also be called up by their own country.",
  "Milli Takımı Yönet": "Manage the National Team",
  "Diziliş ve taktiği belirler": "Sets the line-up and tactics",
  "En fazla 3 yardımcı seçer": "Chooses up to 3 assistants",
  "Kadroyu kurmazsa en güçlü 20 oyuncu otomatik seçilir": "If no squad is set, the 20 strongest players are picked automatically",
  "Kadroya oyuncu çağırır / çıkarır": "Calls up / drops players",
  "Diziliş ve taktiği düzenler": "Edits the line-up and tactics",
  "Yardımcı atayamaz (yalnız başkan)": "Cannot appoint assistants (president only)",
  "Başkan seçiminde kulübü adına 1 oy": "1 vote on behalf of the club in the presidential election",
  "Başkanlığa aday olabilir": "Can run for president",
  "Kadroya doğrudan müdahale yok": "No direct say in the squad",
  "Federasyonu ve milli takımı görüntüler": "Views the federation and the national team",
  "Oy hakkı yok": "No voting rights",
  "Aday olamaz": "Cannot run",
  "Milli takım kadrosunu seçer (12–20 kişi)": "Picks the national squad (12–20 players)"
});
window.I18N_PATTERNS.en.push(
  [/^Sezon (\d+) seçimine$/, "Until the Season $1 election:"],
  [/^Sezon (\d+) seçimine adaysın$/, "You're a candidate for the Season $1 election"],
  [/^Sezon (\d+) seçimine aday ol$/, "Run in the Season $1 election"],
  [/^Sezon (\d+) Sonucu$/, "Season $1 Result"],
  [/^Sezon (\d+) Adayları$/, "Season $1 Candidates"]
);

/* ── 642 · Haftalık yarış saatleri oyuncunun kendi saatiyle ── */
(function () {
  const TR = ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
  const G = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const N = ["Next Sunday", "Next Monday", "Next Tuesday", "Next Wednesday", "Next Thursday", "Next Friday", "Next Saturday"];
  const g = x => G[TR.indexOf(x)];
  window.I18N_PATTERNS.en.push(
    [/^(Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi) (\d{2}:\d{2})$/, m => g(m[1]) + ' ' + m[2]],
    [/^Bir sonraki (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi) (\d{2}:\d{2})$/, m => N[TR.indexOf(m[1])] + " " + m[2]],
    [/^(Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi) (\d{2}:\d{2}) — (?:(Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi) )?(\d{2}:\d{2}) \(10 saat\)$/,
      m => g(m[1]) + ' ' + m[2] + ' — ' + (m[3] ? g(m[3]) + ' ' : '') + m[4] + ' (10 hours)']
  );
})();

/* ── 643 · Şikayet · Engelleme ── */
Object.assign(window.I18N.en, {
  "Gönderiyi şikayet et": "Report post",
  "Mesajı şikayet et": "Report message",
  "Profili şikayet et": "Report profile",
  "Engeli kaldır": "Unblock",
  "Neden şikayet ediyorsun?": "Why are you reporting this?",
  "Küfür veya hakaret": "Swearing or insults",
  "Taciz veya zorbalık": "Harassment or bullying",
  "Spam veya reklam": "Spam or advertising",
  "Uygunsuz içerik": "Inappropriate content",
  "Şikayetin alındı.": "Your report has been received.",
  "Şikayet gönderilemedi.": "Report could not be sent.",
  "Engellensin mi?": "Block this user?",
  "Engelle": "Block",
  "Engellendi.": "Blocked.",
  "Engellenemedi.": "Could not block.",
  "Engel kaldırıldı.": "Unblocked.",
  "Engel kaldırılamadı.": "Could not unblock.",
  "Engellenen Kullanıcılar": "Blocked Users",
  "Engellediğin kimse yok.": "You haven't blocked anyone.",
  "Bu oyuncuya mesaj gönderemezsin.": "You can't send messages to this player.",
  "Küfür, hakaret, taciz ve uygunsuz içeriğe **izin verilmez**. Şikayet edilen içerik kaldırılır, hesabın kapatılabilir.": "Swearing, insults, harassment and inappropriate content are **not allowed**. Reported content is removed and your account may be closed.",
  "Uygunsuz içeriğe ve taciz eden kullanıcılara hiçbir şekilde izin verilmez. Gönderileri ve mesajları şikayet edebilir, kullanıcıları engelleyebilirsin. Şikayetler 24 saat içinde incelenir; kurala aykırı içerik kaldırılır ve hesap kapatılabilir.": "Inappropriate content and abusive users are not tolerated in any way. You can report posts and messages and block users. Reports are reviewed within 24 hours; content that breaks the rules is removed and the account may be closed."
});
window.I18N_PATTERNS.en.push(
  [/^(.+)'y?[ıiuü] engelle$/, "Block $1"],
  [/^(.+)'n?[ıiuü]n gönderilerini ve mesajlarını artık görmezsin, sana mesaj gönderemez\.$/, "You won't see $1's posts and messages anymore, and they can't message you."]
);

/* ── 659 · Penaltı Düellosu ── */
Object.assign(window.I18N.en, {
  'Penaltı Düellosu': 'Penalty Duel',
  '5 atış · eşitlikte seri penaltılar': '5 kicks each · sudden death if level',
  'G · B · M': 'W · D · L',
  'G 3 · B 2 · M 1': 'W 3 · D 2 · L 1',
  'Günlük Hak': 'Daily Duels',
  'Rakip Seç': 'Pick Opponent',
  'Davetler': 'Invites',
  'Son Düellolar': 'Recent Duels',
  'Bu hafta henüz düello yok': 'No duels yet this week',
  'Penaltı Ustası Sıralaması': 'Penalty Master Standings',
  'Bekleniyor': 'Waiting',
  'Kabul': 'Accept',
  'Oyuncu ara': 'Search player',
  'Şu an çevrim içi rakip yok': 'No opponents online right now',
  'Gönderildi': 'Sent',
  'Düelloda': 'In a duel',
  'Bugün oynadın': 'Played today',
  'Davet Et': 'Invite',
  'Penaltı Düellosu Daveti': 'Penalty Duel Invite',
  'Kura': 'Coin Toss',
  'İlk atış': 'First kick',
  'Sende': 'You',
  'Rakibin gelmesi bekleniyor': 'Waiting for your opponent',
  'Rakip gelmedi': 'Opponent didn’t show up',
  'Ücretin iade edildi': 'Your fee was refunded',
  'Seri Penaltılar': 'Sudden Death',
  'Atış Sende': 'Your Kick',
  'Kaledesin': 'You’re in Goal',
  'Köşeni seç': 'Pick your corner',
  'Atlayacağın yeri seç': 'Pick where to dive',
  'Rakip seçiyor': 'Opponent is choosing',
  'Süre doldu': 'Time’s up',
  'Sola vurdun': 'You shot left',
  'Ortaya vurdun': 'You shot down the middle',
  'Sağa vurdun': 'You shot right',
  'Sola atladın': 'You dived left',
  'Ortada kaldın': 'You stayed in the middle',
  'Sağa atladın': 'You dived right',
  'Kurtardı!': 'Saved!',
  'Kazandın': 'You Won',
  'Berabere': 'Draw',
  'Kaybettin': 'You Lost',
  'Seri penaltılarda': 'In sudden death',
  'Penaltı Ustası': 'Penalty Master',
  'PENALTI USTASI': 'PENALTY MASTER',
  'Puanı': 'Points',
  'Yeni Rakip': 'New Opponent',
  'Davet gönderildi': 'Invite sent',
  'Davetin reddedildi': 'Your invite was declined',
  'Davetin yanıtlanmadı · ücretin iade edildi': 'No reply to your invite · fee refunded',
  'Düello': 'Duel',
  'Bakiyen yetersiz': 'Not enough balance',
  'Bugünkü düello hakkın doldu': 'You’ve used all your duels for today',
  'Rakibin bugünkü hakkı doldu': 'Your opponent has no duels left today',
  'Bu oyuncuyla bugün düello yaptın': 'You already dueled this player today',
  'Takım arkadaşınla düello yapamazsın': 'You can’t duel a teammate',
  'Oyuncu çevrim dışı': 'Player is offline',
  'Oyuncu şu an düelloda': 'Player is in a duel right now',
  'Devam eden bir düellon var': 'You have a duel in progress',
  'Bekleyen bir davetin var': 'You already have a pending invite',
  'Bu oyuncu seni zaten davet etti': 'This player has already invited you',
  'Bu oyuncuyla düello yapamazsın': 'You can’t duel this player',
  'Hesabın kısıtlı': 'Your account is restricted',
  'Davet artık geçerli değil': 'This invite is no longer valid',
  'Düello bulunamadı': 'Duel not found',
  'Bağlantı hatası, tekrar dene': 'Connection error, try again',
  'Penaltı düellosu': 'Penalty duel',
  'Penaltı düellosu iadesi': 'Penalty duel refund',
  'Bu yarışmada her hafta penaltı düellolarından en çok puan toplayan oyuncular yarışır. Galibiyet 3, beraberlik 2, mağlubiyet 1 puan getirir.': 'Every week the players who collect the most points in penalty duels compete in this race. A win is worth 3 points, a draw 2 and a loss 1.',
  'Günde en fazla 10 düello oynayabilir, aynı rakiple günde bir kez karşılaşabilirsin. Takım arkadaşınla düello yapamazsın.': 'You can play up to 10 duels a day and face the same opponent once a day. You can’t duel a teammate.',
  'Her gün düello yap — mağlubiyet bile 1 puan getirir.': 'Duel every day — even a loss earns 1 point.',
  'Hep aynı köşeyi seçme; rakibin seni okumasın.': 'Don’t always pick the same corner — keep your opponent guessing.',
  'Atışta süre dolarsa penaltın gol olmaz, kararını zamanında ver.': 'If time runs out on your shot, your penalty won\'t be a goal, so decide in time.',
  'Düello ücreti seviyenle birlikte artar.': 'The duel fee rises with your level.',
  'Çevrim içi bir oyuncuya meydan oku: sırayla şut çek, kalede kal. Kazandıkça haftalık **Penaltı Ustası** yarışında yüksel.': 'Challenge an online player: take turns shooting and keeping goal. Every win lifts you in the weekly **Penalty Master** race.',
  '3. Penaltı Düellosu': '3. Penalty Duel',
  
  '9. Üçüncü taraf içerikler': '9. Third-party content',
  'Penaltı düellosundaki kale modeli, romullus tarafından hazırlanan “Football Goal” modelinden (Sketchfab) uyarlanmıştır ve CC BY-SA 4.0 lisansıyla kullanılır; değiştirilmiş hâli de aynı lisansa tabidir.': 'The goal model in the penalty duel is adapted from “Football Goal” by romullus (Sketchfab) and used under the CC BY-SA 4.0 licence; the modified version is shared under the same licence.',
  'Kaleci modeli: “Football player” (Sketchfab, Standart lisans). 3B görüntüleme: three.js (MIT lisansı).': 'Goalkeeper model: “Football player” (Sketchfab, Standard licence). 3D rendering: three.js (MIT licence).',
  'takım, kadro, yetenek seviyeleri, maç istatistikleri, kupalar, cüzdan bakiyesi (oyun içi € ve 💎), penaltı düellosu kayıtları, envanter.': 'team, squad, skill levels, match statistics, trophies, wallet balance (in-game € and 💎), penalty duel records and inventory.',
  'Cüzdanın (€ ve 💎) ve envanterin silinir': 'Your wallet (€ and 💎) and inventory will be deleted',
  'Antrenman, mağaza ve penaltı düellosu ile gelişimine devam et': 'Keep improving through training, the shop and penalty duels',
  '⚽ Penaltı düellosunda rakiplerine meydan oku': '⚽ Challenge opponents in penalty duels',
});

/* ── 660 · Etkinlik Akışı ── */
Object.assign(window.I18N.en, {
  "Düello Daveti": "Duel Invite",
  "Şut çek, kurtar": "Shoot and save",
  "Tam liste — Penaltı Ustası": "Full list — Penalty Master",
  "Penaltı Ustası tam listesi": "Penalty Master full list",
});

/* ── 661 · Düello kuralları ── */
Object.assign(window.I18N.en, {
  "Düello Kuralları": "Duel Rules",
  "Puan ve Hak": "Points and Limits",
  "2 dk": "2 min",
  "30 sn": "30 s",
  "10 sn": "10 s",
  "5 tur": "5 rounds",
  "Davet bu süre içinde yanıtlanmazsa düşer ve ücretin iade edilir.": "If the invite isn't answered within this time, it expires and your fee is refunded.",
  "Aynı anda gönderebileceğin davet sayısı. Yalnız çevrim içi oyuncular davet edilebilir.": "Invites you can send at a time. Only online players can be invited.",
  "Takım arkadaşınla, engellediğin ya da seni engelleyen oyuncuyla düello yapılmaz. Takımsız oyuncular herkesle oynayabilir.": "You can't duel a teammate, a player you blocked or a player who blocked you. Players without a team can play anyone.",
  "Senin düello ücretin: (seviye + 4) × 20 €, en az 100 €. Davet eden davet ederken, kabul eden kabul ederken öder.": "Your duel fee: (level + 4) × 20 €, at least 100 €. The inviter pays when inviting, the other player when accepting.",
  "Kabulden sonra iki oyuncu da bu sürede düelloya girmeli; giremeyen olursa düello iptal olur ve iki ücret de iade edilir.": "After accepting, both players must enter the duel within this time; if someone doesn't, the duel is cancelled and both fees are refunded.",
  "Reddedilen, iptal edilen ya da süresi dolan davetin ücreti iade edilir. Oynanan düellonun ücreti oyuna gider; düellodan € kazanılmaz.": "The fee for a declined, cancelled or expired invite is refunded. The fee for a played duel goes to the game; duels don't pay out €.",
  "Her oyuncunun atış sayısı. Kura ile ilk atan belirlenir, sonra sırayla şut çekilir; rakip artık yetişemiyorsa düello erken biter.": "Kicks per player. A coin toss decides who shoots first, then players take turns; the duel ends early once one side can no longer catch up.",
  "6 sn": "6 s",
  "Her seçim için süren. Şut çekerken köşeyi, kalede atlayacağın köşeyi seçersin: köşeler farklıysa gol, aynıysa kurtarış. Atışta seçmezsen penaltın gol olmaz, kalede seçmezsen kaleci rastgele atlar.": "Your time for each pick. When shooting you pick the corner, in goal you pick where to dive: different corners mean a goal, the same corner a save. If you don't pick when shooting, your penalty won't count as a goal; if you don't pick in goal, the keeper dives at random.",
  "Eşitlikte seri penaltılar: turu farkla bitiren kazanır. 5 turdan sonra da eşitlik bozulmazsa düello berabere biter.": "If level, sudden death: whoever finishes a round ahead wins. If it's still level after 5 rounds, the duel ends in a draw.",
  "Galibiyet, beraberlik ve mağlubiyet puanı. Puanlar haftalık Penaltı Ustası yarışına yazılır.": "Points for a win, draw and loss. Points count toward the weekly Penalty Master race.",
  "Bir günde oynayabileceğin en fazla düello.": "Maximum duels you can play in a day.",
  "Aynı rakiple bir günde oynayabileceğin düello.": "Duels you can play against the same opponent in a day.",
  "Günlük hakların her gün bu saatte yenilenir.": "Your daily duels reset at this time every day.",
});

/* ── 663 · Rehber pencereleri ── */
Object.assign(window.I18N.en, {
  "{takim} senin olabilir": "{takim} can be yours",
  "Bu takımı şu an sistem yönetiyor.": "This team is currently run by the system.",
  "Kaptanlık bu oyunun kalbi. Takımın bir bota kalmasın!": "Captaincy is the heart of this game. Don’t leave your team to a bot!",
  "Teklife bak": "See offer",
  "Kadro ve taktik": "Squad and tactics",
  "İlk 11, formasyon ve oyun planı senin": "Starting XI, formation and game plan are yours",
  "Canlı maç": "Live match",
  "Maç sırasında değişiklik yap, taktiği çevir": "Make subs during the match, switch tactics",
  "Transfer ve kasa": "Transfers and treasury",
  "Oyuncu al-sat, kasayı ve tesisleri yönet": "Buy and sell players, run the treasury and facilities",
  "Takımına hoş geldin": "Welcome to your team",
  "Artık {takim} kadrosundasın.": "You’re now in the {takim} squad.",
  "Takım bir aile. Sohbette kendini tanıt, kaptanına destek ol!": "A team is a family. Introduce yourself in chat and back your captain!",
  "Kaptan ilk 11’i seçer; güçlendikçe şansın artar": "The captain picks the XI; the stronger you get, the better your chances",
  "Takım sohbeti": "Team chat",
  "Kaptan ve takım arkadaşlarınla konuş": "Talk to your captain and teammates",
  "Takım kasasından sezonda 4 taksit maaş alırsın": "You get paid 4 times a season from the team treasury",
  "{takim} artık senin": "{takim} is yours now",
  "Kadro, taktik ve kasa artık sende.": "Squad, tactics and treasury are now in your hands.",
  "Artık patron sensin! Transfer günlerini kaçırma, takvime göz at.": "You’re the boss now! Don’t miss the transfer days, check the calendar.",
  "Takvime bak": "Open calendar",
  "Transfer dönemi": "Transfer window",
  "Sezonun 16–18. ve 34–40. günleri": "Days 16–18 and 34–40 of the season",
  "Yardımcı kaptan": "Assistant captain",
  "En fazla 3 yardımcı atayabilirsin": "You can appoint up to 3 assistants",
  "21 gün kuralı": "21-day rule",
  "21 gün üst üste girmezsen kaptanlık düşer": "Stay away 21 days in a row and you lose the captaincy",
  "Başkanlığa aday ol": "Run for president",
  "Kulüp kaptanları federasyon başkanı olabilir.": "Club captains can become federation president.",
  "Bir kulübü yönetiyorsun. Sırada bütün ülke var!": "You run a club. Next up: the whole country!",
  "Federasyona git": "Go to federation",
  "Başvuru sezon boyunca açık": "Applications are open all season",
  "Sezonun 1.–3. günü kaptanlar oy verir": "Captains vote on days 1–3 of the season",
  "Başkan milli kadroyu ve dizilişi kurar": "The president picks the national squad and lineup",
  "Takımını bul": "Find your team",
  "Maçlara çıkmak için bir takıma katıl.": "Join a team to play matches.",
  "Şehrinin formasını giy! Her şey bir takımla başlar.": "Wear your city’s shirt! It all starts with a team.",
  "Her oyuncu sezonda 4 taksit maaş alır": "Every player is paid 4 times a season",
  "Kendini geliştir": "Level yourself up",
  "Antrenmanla yeteneklerini tek tek yükselt.": "Raise your skills one by one through training.",
  "Her antrenman seni bir adım öne taşır. İlk 11’e güçlü olan çıkar!": "Every session moves you a step ahead. The strongest make the XI!",
  "Antrenmana git": "Go to training",
  "Şut, pas, hız… her yeteneği ayrı çalış": "Shooting, passing, pace… train each skill separately",
  "OVR ve değer": "OVR and value",
  "OVR arttıkça değerin ve maaşın büyür": "As your OVR rises, so do your value and wage",
  "Ekipmanla daha da güçlen": "Get even stronger with equipment",
  "Ekipmanla güçlen": "Gear up",
  "Taktığın ekipman yeteneklerine bonus verir.": "Gear gives your skills a bonus.",
  "İyi ekipman sahada fark yaratır. OVR’ni bir anda yükseltebilir!": "Good gear makes the difference. It can boost your OVR instantly!",
  "Mağazaya git": "Go to shop",
  "Yetenek bonusu": "Skill bonus",
  "Her ekipman yeteneklerini yüzde olarak artırır": "Each item raises your skills by a percentage",
  "5 slot": "5 slots",
  "İlk slot ücretsiz, diğerleri elmasla açılır": "The first is free, the rest cost diamonds",
  "Pazar yeri": "Marketplace",
  "Ekipman al, kullanmadığını sat": "Buy gear, sell what you don’t use",
  "Enerjin bitti": "Out of energy",
  "Bugünlük antrenman enerjin tükendi.": "Your training energy is used up for today.",
  "Bugün iyi çalıştın! Dinlen, yarın daha güçlü dön.": "Great work today! Rest up and come back stronger tomorrow.",
  "Görevlere git": "Go to quests",
  "Gece yenilenir": "Refills overnight",
  "Her gece yarısı enerjin yeniden dolar": "Your energy refills every midnight",
  "Giriş hediyesi": "Login gift",
  "Günlük giriş hediyesi enerji de verir": "The daily login gift also gives energy",
  "Performans merkezi": "Performance centre",
  "Takım tesisi enerji tavanını artırır": "This team facility raises your energy cap",
  "Biraz daha çalış": "Keep on training",
  "Milli takıma seçilme adayısın.": "You’re in the running for the national team.",
  "Bayrağını göğsünde taşımaya az kaldı. Bırakma!": "You’re close to wearing your flag on your chest. Don’t stop!",
  "Antrenmana devam": "Back to training",
  "Milli kadro": "National squad",
  "20 kişi, uyruğunun en iyileri arasından": "20 players, chosen from the best of your nationality",
  "Federasyon başkanı": "Federation president",
  "Milli kadroyu ve dizilişi başkan kurar": "The president picks the squad and the lineup",
  "32 ülke, 8 grup; ülkeni temsil et": "32 countries, 8 groups: represent your country",
  "Günlük hediye": "Daily gift",
  "Her gün gir, ödülünü topla.": "Log in every day and collect your reward.",
  "Küçük adımlar büyük ödüller getirir. Hediyeni almayı unutma!": "Small steps bring big rewards. Don’t forget your gift!",
  "7 günlük seri": "7-day streak",
  "Ödül her gün büyür, 7. gün en büyüğü": "The reward grows daily; day 7 is the biggest",
  "Başarılar": "Achievements",
  "100 görev; € ve elmas ödüllü": "100 quests with € and diamond rewards",
  "Pro görevler": "Pro quests",
  "Şampiyonluk ve milli takım gibi büyük zaferler": "Big wins like titles and the national team",
  "Saygılı ol": "Be respectful",
  "Oyuncularla konuş, birlikte kazan.": "Talk with players, win together.",
  "Burada herkes bir takım arkadaşı. Saygı göster, saygı gör!": "Everyone here is a teammate. Show respect, get respect!",
  "Küfür filtresi": "Profanity filter",
  "Yasaklı kelimeler otomatik gizlenir": "Banned words are hidden automatically",
  "Rahatsız eden mesajı yönetime bildir": "Report abusive messages to the moderators",
  "Engellediğin oyuncu sana özel mesaj atamaz": "Players you block can’t send you private messages",
  "Maçları canlı izle": "Watch matches live",
  "Takımının maçı şu an canlı.": "Your team’s match is live now.",
  "Bütün maçlar Sonuçlar sayfasında.": "Every match is on the Results page.",
  "Maç başlayınca tribündeki yerini al, her golü canlı yaşa!": "At kick-off, take your seat in the stands and live every goal!",
  "Canlı izle": "Watch live",
  "Sonuçlara git": "Go to results",
  "Canlı skorlar": "Live scores",
  "Bütün liglerin maçları anlık": "Every league’s matches, in real time",
  "Maça dokun": "Tap a match",
  "Sahayı ve maç olaylarını canlı takip et": "Follow the pitch and match events live",
  "Gol anı": "Goal moment",
  "Gol olduğunda sesli haberin olur": "A sound lets you know when a goal goes in",
  "Çevrim içi bir oyuncuya meydan oku.": "Challenge an online player.",
  "Hem golcü hem kaleci sensin. Rakibini oku, köşeyi seç!": "You’re striker and keeper. Read your rival, pick your corner!",
  "Düelloya git": "Go to duel",
  "5 atış": "5 kicks",
  "Sırayla şut çek, kalede kal": "Take turns shooting and saving",
  "Canlı rakip": "Live opponent",
  "Çevrim içi oyunculara davet gönder": "Send invites to online players",
  "Galibiyet 3, beraberlik 2, mağlubiyet 1 puan": "Win 3, draw 2, loss 1 point",
  "Haftalık yarış": "Weekly race",
  "Her hafta üç yarış, herkese ödül.": "Three races every week, rewards for all.",
  "Birinciye 75 elmas! Katılan herkes en az 1 elmas alır.": "75 diamonds for first place! Everyone who takes part gets at least 1.",
  "Yarışa git": "Go to race",
  "En yüksek maç reytingi ortalaması": "Highest average match rating",
  "Antrenmana en çok enerji harcayan": "Most energy spent on training",
  "Düellolarda en çok puan toplayan": "Most points earned in duels",
  "Avrupa kupaları": "European cups",
  "Süper Lig’in ilk 6’sı Avrupa’da yarışır.": "The Super League’s top 6 compete in Europe.",
  "Avrupa gecelerinde heyecan bambaşka. Takımını oraya taşı!": "European nights are something else. Take your team there!",
  "Turnuvalara git": "Go to tournaments",
  "Süper Lig 1. ve 2. sıra": "Super League 1st and 2nd",
  "Süper Lig 3. ve 4. sıra": "Super League 3rd and 4th",
  "Süper Lig 5. ve 6. sıra": "Super League 5th and 6th",
  "Oyunun sosyal ağı.": "The game’s social network.",
  "Takım mı arıyorsun, oyuncu mu? Buradan duyur!": "Looking for a team or a player? Announce it here!",
  "CSC Media’ya git": "Go to CSC Media",
  "Maç yorumu, transfer haberi, ne istersen": "Match takes, transfer news, anything you like",
  "Global ve Ulusal": "Global and National",
  "En çok beğenilenler öne çıkar": "The most liked posts rise to the top",
  "Takip et": "Follow",
  "Oyuncuları takip et, akışını kur": "Follow players and build your feed",
  "Sonra": "Later",
});

/* ── 667 · Federasyon üyeliği ── */
Object.assign(window.I18N.en, {
  "Bu ülke uyruklu kulüp kaptanları": "Club captains of this nationality",
  "Kaptan olmayanlar ve yabancı kaptanlar": "Non-captains and foreign captains",
});

/* ── 668 · Tesis/Finans rehberleri · takım arkadaşı düellosu ── */
Object.assign(window.I18N.en, {
  "Takım tesisleri": "Team facilities",
  "Altı tesis, her biri 10 seviye.": "Six facilities, 10 levels each.",
  "Kadro ve stadyum": "Squad and stadium",
  "Daha geniş kadro, daha çok bilet geliri": "Bigger squad, more ticket income",
  "Antrenman ve sağlık": "Training and medical",
  "Aynı anda daha çok antrenman, kısa sakatlık": "More trainings at once, shorter injuries",
  "Performans ve finans": "Performance and finance",
  "Herkese günlük bonus enerji, bilet gelirine ek": "Daily bonus energy for all, extra ticket income",
  "Tesisleri kaptan, kasadaki elmasla geliştirir. Güçlü tesis, güçlü takım!": "The captain upgrades them with treasury diamonds. Strong facilities, strong team!",
  "Maç, lig ve turnuva gelirleri kasaya girer.": "Match, league and tournament income goes here.",
  "Kaptan cüzdanından kasaya € ve elmas koyar": "The captain adds € and diamonds from their wallet",
  "Kaptan kasadaki euroyla oyuncu alır": "The captain buys players with treasury euros",
  "Kaptan kasadaki elmasla tesisleri geliştirir": "The captain upgrades facilities with treasury diamonds",
  "Maaşlar sezonda 4 taksit kasadan ödenir. Kasayı boş bırakma!": "Salaries are paid from it in 4 instalments a season. Don’t let it run dry!",
  "Takım Arkadaşı Düellosu": "Teammate Duel",
  "Penaltı Ustası puanı yazılmaz": "No Penalty Master points",
  "Günlük düello hakkından düşmez": "Doesn’t count toward your daily duels",
  "Takım arkadaşı": "Teammate",
  "Çevrim içi oyuncuya davet bu süre içinde yanıtlanmazsa düşer ve ücretin iade edilir.": "An invite to an online player expires if not answered within this time, and your fee is refunded.",
  "10 dk": "10 min",
  "Çevrim dışı oyuncuya davet bildirim olarak gider ve bu süre boyunca geçerlidir.": "An invite to an offline player is sent as a notification and stays valid for this long.",
  "Aynı anda gönderebileceğin davet sayısı. Listede çevrim içi oyuncular var; herkesi oyuncu kartından davet edebilirsin.": "Invites you can send at once. The list shows online players; you can invite anyone from their player card.",
  "Engellediğin ya da seni engelleyen oyuncuyla düello yapılmaz.": "You can’t duel a player you blocked or who blocked you.",
  "Takım arkadaşınla düello yalnız eğlence içindir: puan yazılmaz ve günlük hakkından düşmez.": "A duel with a teammate is just for fun: no points, and it doesn’t count toward your daily duels.",
});

/* ── 669 · tesis haritası ── */
Object.assign(window.I18N.en, {
  "Kapasite": "Capacity",
});

/* ── 670 · ziyaretçi tesis özeti ── */
window.I18N_PATTERNS.en.push(
  [/^Sv (\d+)$/, 'Lv $1'],
);

/* ── 671 · arşiv: tüm zamanlar en çok kupa ── */
Object.assign(window.I18N.en, { 'En Çok Kupa': 'Most Trophies' });
window.I18N_PATTERNS.en.push(
  [/^(.+?) · tüm zamanlar · ilk (\d+)$/, m => (typeof _ic === 'function' ? _ic(m[1]) : m[1]) + ' · all time · top ' + m[2]],
);

/* ── 672 · CSC Media: arıyorum paylaşımı sınırı ── */
Object.assign(window.I18N.en, { 'Bu paylaşımı 24 saatte 1 kez yapabilirsin.': 'You can share this once every 24 hours.' });

/* ── 674 · Bizi Puanla ── */
Object.assign(window.I18N.en, { 'Bizi puanla': 'Rate us', 'Google Play’deki yorumun yeni oyunculara yol gösterir.': 'Your Google Play review helps new players find their way.', 'Google Play’de puanla': 'Rate on Google Play' });

/* ── 675 · arşiv açılır düğmeleri ── */
Object.assign(window.I18N.en, { 'DAHA ESKİ SEZONLAR ▾': 'OLDER SEASONS ▾', 'TAM LİSTE ▾': 'FULL LIST ▾' });

/* ── 678 · transfer kabulü ── */
Object.assign(window.I18N.en, { 'Alıcı takımın kadrosu dolu.': "The buying team's squad is full.", 'Bu teklif zaten işleniyor.': 'This offer is already being processed.' });

/* ── 679 · kovma hakedişi · takım ilanı fiyatı ── */
Object.assign(window.I18N.en, { 'Kalan maaş ödemesi': 'Remaining wage payment', 'Maaş borcu dahil': 'Unpaid wages included', 'Kasada kalan maaşı ödeyecek kadar para yok.': 'The treasury cannot cover the remaining wages.', 'İlan fiyatı değişti. Yeni fiyatı görüp tekrar dene.': 'The listing price has changed. Check the new price and try again.' });
window.I18N_PATTERNS.en.push([/^Kalan Maaş Ödemesi: (.+)$/, 'Remaining Wage Payment: $1']);

/* ── 680 · kaptan transferi · maaş iadesi ── */
Object.assign(window.I18N.en, { 'Kaptan transfer olamaz. Önce kaptanlığı bir takım arkadaşına devret.': 'The captain cannot be transferred. Hand the captaincy to a teammate first.' });
window.I18N_PATTERNS.en.push([/^Maaş İadesi: (.+?) \(Sezon (\d+) Gün (\d+)\)$/, 'Wage Refund: $1 (Season $2 Day $3)']);

/* ── 681 · maaş borcu ödemesi · kaydedilemedi · takıma katıldı ── */
Object.assign(window.I18N.en, { 'Maaş borcu ödemesi': 'Unpaid wage payment', 'Kaydedilemedi, tekrar dene.': 'Could not be saved, try again.' });
window.I18N_PATTERNS.en.push([/^• Maaş borcu ödemesi: (.+)$/, '• Unpaid wage payment: $1'], [/^✅ (.+?) takıma katıldı!$/, '✅ $1 joined the team!']);

/* ── 683 · destek talebine cevap ── */
Object.assign(window.I18N.en, { 'Cevapla': 'Reply', 'Cevabın iletildi': 'Reply sent', '✅ Cevabın gönderildi': '✅ Your reply has been sent', 'Bu cevaba zaten yanıt verdin.': 'You have already replied to this message.', 'En az 2 karakter yaz.': 'Write at least 2 characters.' });
window.I18N_PATTERNS.en.push([/^(Şikayet|İste[kğ]|Tale[pb]|Bildirim)ine Yeni Cevap$/, m => 'New reply to your ' + ({ 'Şikayet':'complaint', 'İstek':'request', 'Talep':'request', 'Bildirim':'report' })[m[1].replace('ğ', 'k').replace(/b$/, 'p')]]);

/* ── 685 · destek talebi kapandı ── */
Object.assign(window.I18N.en, { 'Talep kapandı': 'Request closed' });

/* ── 686 · mevki kontenjanı ── */
Object.assign(window.I18N.en, {"Açılacak koltuk": "Seat to unlock", "Kaleci koltuğu açıldı": "Goalkeeper seat unlocked", "Defans koltuğu açıldı": "Defence seat unlocked", "Orta Saha koltuğu açıldı": "Midfield seat unlocked", "Forvet koltuğu açıldı": "Forward seat unlocked", "Bu takımda kaleci kontenjanı dolu.": "This team’s goalkeeper quota is full.", "Bu takımda defans kontenjanı dolu.": "This team’s defender quota is full.", "Bu takımda orta saha kontenjanı dolu.": "This team’s midfielder quota is full.", "Bu takımda forvet kontenjanı dolu.": "This team’s forward quota is full.", "Mevki Kontenjanı Dolu": "Position Quota Full"});

/* ── 688 · taraftar ── */
Object.assign(window.I18N.en, {"Taraftar": "Supporters", "Kimi destekliyorsun?": "Who do you support?", "Destekle": "Support", "Tarafsız": "Neutral"});

/* ── 692 · finans sekmeleri ── */
Object.assign(window.I18N.en, {"İşlemler": "Transactions", "Bağışla": "Donate", "Bağışlar geri alınamaz.": "Donations cannot be reversed.", "Kasa nasıl işler?": "How does the treasury work?", "Gelir ve gider": "Income and expenses"});

/* ── 696 · kayıt: cinsiyet ve isim kuralı ── */
Object.assign(window.I18N.en, {"Cinsiyet": "Gender", "Cinsiyet seçin.": "Choose your gender.", "Adın ve soyadın": "Your first and last name", "Soyisim zorunlu.": "A surname is required.", "Ad ve soyaddaki her kelime en az 2 harf olmalı.": "Each word of your name must have at least 2 letters."});

/* ── 699 · Takımı Al etiketi · takım satışı ── */
Object.assign(window.I18N.en, {"TAKIMI AL": "BUY TEAM", "KAPTAN SEN OL": "BE THE CAPTAIN", "Takımı sen yönet": "Run the team yourself", "Kadro & Taktik": "Squad & Tactics", "Diziliş, taktik": "Formation, tactics", "Oyuncu al, sat": "Buy and sell players", "Tesis & Kasa": "Facilities & Treasury", "Tesisleri büyüt": "Upgrade facilities", "Yardımcı ata": "Appoint vice-captains", "Başkanlığa aday ol": "Run for president", "Formanı tasarla": "Design your kit", "Elmasla sat": "Sell for diamonds", "İlk satın alan kaptan olur": "The first buyer becomes captain", "FİYAT": "PRICE", "BAKİYEN": "YOUR BALANCE", "ELMAS AL": "GET DIAMONDS", "Takım satılınca elmaslar cüzdanına geçer. Takım arkadaşın alırsa üye olarak kalırsın, dışarıdan biri alırsa takımdan ayrılırsın.": "When the team is sold, the diamonds go to your wallet. If a teammate buys it you stay as a member; if an outsider buys it you leave the team.", "Takım Pazarı": "Team Market", "• Elmaslar cüzdanına geçti.": "• The diamonds went to your wallet.", "• Takımdan ayrıldın; yeni bir takıma katılabilir ya da takım satın alabilirsin.": "• You left the team; you can join a new team or buy one."});
window.I18N_PATTERNS.en.push([/^([\d.,]+) elmas eksik$/, "$1 diamonds short"], [/^(.+?) takımın ([\d.,]+) 💎 karşılığında satıldı\.$/, "Your team $1 was sold for $2 💎."], [/^• Takım arkadaşın (.+?) yeni kaptan oldu; sen takımda üye olarak kalıyorsun\.$/, "• Your teammate $1 is the new captain; you stay in the team as a member."], [/^(.+?) Satıldı$/, "$1 Sold"]);
/* ── 699 · uzatma ve penaltılar canlı ── */
Object.assign(window.I18N.en, {"Uzatmalarda": "After extra time", "1. UZATMA": "EXTRA TIME 1", "2. UZATMA": "EXTRA TIME 2", "UZATMA ARASI": "EXTRA-TIME BREAK", "NORMAL SÜRE BİTTİ": "END OF NORMAL TIME", "Direkte!": "Off the post!", "Dışarı!": "Wide!", "TURU GEÇTİ": "ADVANCES"});
/* ── 711 · Ana sayfa Futbolcu Odası ── */
Object.assign(window.I18N.en, {"Futbolcu Odası": "Player Room", "Milliyet": "Nationality", "Futbolcu": "Player"});
/* ── 715 · Futbolcu Odası Ev/Dep forma ── */
Object.assign(window.I18N.en, { "Ev": "Home", "Dep": "Away" });
/* ── 716 · Forma ücreti ── */
Object.assign(window.I18N.en, { "Ücretsiz Kaydet": "Save for Free", "İlk değişim ücretsiz · sonrakiler 25 elmas, kasadan düşülür": "First change is free · later changes cost 25 diamonds from the treasury", "✅ Forma renkleri güncellendi": "✅ Kit colours updated" });

/* ── 719 · Hesap engeli: giriş mesajı · engel sebepleri · sohbet satırı ── */
Object.assign(window.I18N.en, { "Hakaret / küfür / kötü dil": "Insults / swearing / bad language", "Hile / bug istismarı": "Cheating / bug exploitation", "Spam / reklam": "Spam / advertising", "Çoklu hesap kullanımı": "Using multiple accounts", "Uygunsuz isim / avatar / içerik": "Inappropriate name / avatar / content", "Takım & sohbet tacizi": "Team & chat harassment", "Şike / adil olmayan oyun": "Match fixing / unfair play" });
(function () {
  var D = window.I18N.en, P = window.I18N_PATTERNS.en;
  var S = function (x) { return D[x] || x; };
  var K = function (x) { return x ? ' New captain: ' + x : ''; };
  P.unshift(
    [/^Bu hesap (.+?) tarihine kadar engellidir\. Sebep: (.+)$/, function (m) { return 'This account is banned until ' + m[1] + '. Reason: ' + S(m[2]); }],
    [/^Bu hesap süresiz engellidir\. Sebep: (.+)$/, function (m) { return 'This account is permanently banned. Reason: ' + S(m[1]); }],
    [/^(.+?) sistem tarafından süresiz engellendi\.(?: Yeni kaptan: (.+))?$/, function (m) { return m[1] + ' was permanently banned by the system.' + K(m[2]); }],
    [/^(.+?) sistem tarafından (\d+) gün engellendi\.(?: Yeni kaptan: (.+))?$/, function (m) { return m[1] + ' was banned by the system for ' + m[2] + (m[2] === '1' ? ' day.' : ' days.') + K(m[3]); }]
  );
})();

/* ─── 727 · Mevki Değiştir: 150 elmas, yetenekler korunur ─── */
Object.assign(window.I18N.en, {
  "ödenir; yeteneklerin olduğu gibi korunur.": "is paid; your attributes stay as they are.",
  "150 Diamond": "150 Diamonds",
  "Yetersiz Diamond! Mevki değişimi 150 💎.": "Not enough diamonds! A position change costs 150 💎."
});

/* ─── 730 · Başlangıç Paketi ─── */
Object.assign(window.I18N.en, {
  "BAŞLANGIÇ PAKETİ": "STARTER PACK",
  "Sınırlı süre": "Limited time",
  "150 Elmas + Hafif Krampon": "150 Diamonds + Light Boots",
  "Hafif Krampon dolabına eklendi!": "Light Boots added to your wardrobe!",
  "Hafif Krampon yerine 110 elmas eklendi.": "110 diamonds added instead of Light Boots."
});

/* ─── 734 · CSC Media paylaşım kartı tuşu ─── */
Object.assign(window.I18N.en, {
  "Oyuncu Kartı": "Player Card"
});

/* ─── 744 · Forma numarası modalı (sade) ─── */
Object.assign(window.I18N.en, {
  "Numara 1-99 arasında olmalı.": "Number must be between 1 and 99."
});
window.I18N_PATTERNS.en.push(
  [/^Bu numara (.+) oyuncusunda zaten kullanılıyor\.$/, "That number is already used by $1."]
);

/* ─── 747 · CSC News ─── */
Object.assign(window.I18N.en, {
  "GLOBAL": "GLOBAL",
  "ULUSAL": "NATIONAL",
  "SON DAKİKA": "BREAKING",
  "SON HABERLER": "LATEST NEWS",
  "SATIŞ LİSTESİNDE ÖNE ÇIKANLAR": "TOP PLAYERS FOR SALE",
  "TURNUVA": "TOURNAMENT",
  "ŞAMPİYON": "CHAMPION",
  "KULÜP SATIŞI": "CLUB SALE",
  "MİLLİ TAKIM": "NATIONAL TEAM",
  "Henüz haber yok": "No news yet",
  "TOPLAM": "AGG",
  "Play-Off": "Play-Off",
  "Play-Off 2": "Play-Off 2",
  "Son 16 eşleşmeleri belli oldu": "Round of 16 ties are set",
  "Çeyrek final eşleşmeleri belli oldu": "Quarter-final ties are set",
  "Yarı final eşleşmeleri belli oldu": "Semi-final ties are set",
  "Final eşleşmesi belli oldu": "The final is set"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.en, x)) ? window.I18N.en[x] : x;
  window.I18N_PATTERNS.en.push(
  [/^(.+) şampiyon!$/, m => "$1 are champions!".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (Championship|Elite|Convergence|EURO Cup)'[ae] veda etti$/, m => "$1 knocked out of the $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) grup aşamasında$/, m => "$1 reach the group stage".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) Play-Off 2\. turunda$/, m => "$1 into Play-Off round 2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) son 16'da$/, m => "$1 into the round of 16".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) çeyrek finalde$/, m => "$1 into the quarter-finals".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) yarı finalde$/, m => "$1 into the semi-finals".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) finalde$/, m => "$1 into the final".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Finalde (.+) karşısında$/, m => "Final vs $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) karşısında$/, m => "vs $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) transferini bitirdi$/, m => "$1 complete the signing of $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) ile anlaştı$/, m => "$1 sign $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) yeni sahibini buldu: (.+)$/, m => "$1 has a new owner: $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) satışa çıktı$/, m => "$1 is up for sale".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Zirve el değiştirdi: (.+) lider$/, m => "Change at the top: $1 lead".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) zirvede$/, m => "$1 top the table".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) şampiyon oldu$/, m => "$1 win the title".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) (\d+)–(\d+) (.+)$/, m => "$1 $2–$3 $4".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();

/* ─── 752 · CSC News: röportaj, krallık, ligler, yarışlar, federasyon, sezon sonu ─── */
Object.assign(window.I18N.en, {
  "KRALLIK": "LEADERS",
  "SEZON SONU": "SEASON END",
  "TOPLULUK": "COMMUNITY",
  "Özel röportaj": "Exclusive interview",
  "Oylama 3 gün sürecek": "Voting lasts 3 days",
  "ort.": "avg",
  "enerji": "energy",
  "Liglerde zirve yarışı": "Title races across the leagues",
  "Alt liglerde liderler": "Leaders in the lower leagues",
  "Süper Lig liderleri": "Top-flight leaders",
  "Alt ligler": "Lower leagues",
  "YENİ LİDER": "NEW LEADER",
  "Kura çekildi": "Draw made",
  "EURO Cup grupları belli oldu": "EURO Cup groups are set",
  "İLK 3": "TOP 3",
  "İlk 3": "Top 3",
  "Haftalık yarışta liderler": "Weekly race leaders",
  "Haftanın kazananları belli oldu": "This week’s winners are in",
  "AVRUPA'YA GİDENLER": "TO EUROPE",
  "YÜKSELENLER": "PROMOTED",
  "DÜŞENLER": "RELEGATED",
  "Soyunma odasına ilk adımını attın. Aklından neler geçiyor?": "You’ve just stepped into the dressing room for the first time. What’s on your mind?",
  "İmzayı attığım an tüylerim diken diken oldu. Bir an önce sahaya çıkmak istiyorum.": "I got goosebumps the moment I signed. I can’t wait to get out on the pitch.",
  "Kendimi evimde gibi hissediyorum. Takım arkadaşlarım beni çok sıcak karşıladı.": "I feel right at home. My teammates gave me a really warm welcome.",
  "Bu transfer kariyerimin dönüm noktası. Bana güvenenleri mahcup etmeyeceğim.": "This move is a turning point in my career. I won’t let down the people who believed in me.",
  "Görüşmeler başladığında hiç tereddüt etmedim. Kalbim zaten buradaydı.": "I didn’t hesitate for a second once talks began. My heart was already here.",
  "Hayalim gerçek oldu. Bu armayı göğsümde taşımak için çok çalıştım.": "My dream has come true. I worked so hard to wear this badge on my chest.",
  "Atmosfer inanılmaz. Daha ilk günden kazanma hırsını hissettim.": "The atmosphere is incredible. I felt the hunger to win from day one.",
  "Bu formayı giymek büyük sorumluluk. Hazırım ve çok istekliyim.": "Wearing this shirt is a big responsibility. I’m ready and really eager.",
  "Buraya geldiğim için çok heyecanlıyım": "I’m so excited to be here",
  "İmzayı attığım an tüylerim diken diken oldu": "I got goosebumps the moment I signed",
  "Kendimi evimde gibi hissediyorum": "I feel right at home",
  "Bu transfer kariyerimin dönüm noktası": "This move is a turning point in my career",
  "Görüşmeler başladığında hiç tereddüt etmedim": "I didn’t hesitate for a second once talks began",
  "Hayalim gerçek oldu": "My dream has come true",
  "Atmosfer inanılmaz": "The atmosphere is incredible",
  "Bu formayı giymek büyük sorumluluk": "Wearing this shirt is a big responsibility",
  "Taraftarlar senden gol bekliyor. Bu baskı seni etkiler mi?": "The fans expect goals from you. Does that pressure get to you?",
  "Baskı beni besler. Ceza sahası dünyada en mutlu olduğum yer.": "Pressure fuels me. The penalty box is my happy place.",
  "Gol atmak benim işim. Her maçta fileleri sarsmak için sahada olacağım.": "Scoring is my job. I’ll be out there every game to hit the back of the net.",
  "Gol krallığı yarışında iddialı mısın?": "Are you aiming for the golden boot?",
  "Rakam vermek istemem ama krallık yarışında adımı sık sık duyacaksınız.": "I won’t give you a number, but you’ll hear my name a lot in the scoring race.",
  "Takım kazansın yeter. Ama gol tacını da çok isterim.": "As long as the team wins, I’m happy. But I’d love the golden boot too.",
  "Orta sahada nasıl bir rol üstleneceksin?": "What role will you take on in midfield?",
  "Topu ayağımda tutup oyunun temposunu belirlemek istiyorum.": "I want to keep the ball and set the tempo of the game.",
  "Hem savunmaya yardım edip hem de ileride fark yaratacağım.": "I’ll help out in defence and make a difference going forward.",
  "Oyunu yönlendirmeyi mi, gol atmayı mı seversin?": "Do you prefer running the game or scoring goals?",
  "Oyunu kurmayı ve arkadaşlarımı gole hazırlamayı seviyorum. Bir asist benim için gol kadar değerli.": "I love building play and setting up my teammates. An assist is worth as much as a goal to me.",
  "İkisini de. Ama en çok, attığımız her golde payım olmasını seviyorum.": "Both. But most of all I love having a hand in every goal we score.",
  "Savunmaya ne katacaksın?": "What will you bring to the defence?",
  "Benim için en güzel skor, kalemizi gole kapattığımız maçtır.": "For me, the best scoreline is a clean sheet.",
  "Hava toplarında güçlüyüm. Duran toplarda gol de atarım, sürpriz yapabilirim.": "I’m strong in the air. I can score from set pieces too, I might surprise you.",
  "Rakip forvetlere bir mesajın var mı?": "Any message for opposing strikers?",
  "Her ikili mücadeleye son topmuş gibi gireceğim. Kolay geçit yok.": "I’ll go into every duel like it’s the last ball. No easy way through.",
  "Benim bölgemden geçmek isteyen iki kere düşünsün.": "Anyone trying to get past me should think twice.",
  "Kaleyi sana emanet ediyorlar. Hazır mısın?": "They’re trusting you with the goal. Are you ready?",
  "Eldivenlerimi giydim bile. Rakip forvetler işlerinin zor olduğunu bilsin.": "My gloves are already on. Opposing strikers should know it won’t be easy.",
  "Hazırım. Kalesini gole kapatan bir kaleci olarak hatırlanmak istiyorum.": "I’m ready. I want to be remembered as a keeper who keeps clean sheets.",
  "Bir kaleci için en önemli şey nedir?": "What matters most for a goalkeeper?",
  "Sakin kalmak. Konuşmayı kurtarışlarıma bırakıyorum.": "Staying calm. I’ll let my saves do the talking.",
  "Konsantrasyon. Doksan dakika boyunca tek bir an bile kopmamak.": "Concentration. Not switching off for a single moment for ninety minutes.",
  "Orada çok şey öğrendim. Şimdi bunu yeni takımımda sahaya yansıtacağım.": "I learned a lot there. Now I’ll show it on the pitch with my new team.",
  "Bir süredir takımsızdın. Bu süreç nasıl geçti?": "You were without a club for a while. How did that go?",
  "Her gün antrenman yaptım, formumu korudum. Doğru teklifi bekliyordum ve geldi.": "I trained every day and kept in shape. I was waiting for the right offer, and it came.",
  "Sabırlı oldum. Şimdi o sabrın karşılığını sahada vereceğim.": "I was patient. Now I’ll repay that patience on the pitch.",
  "Bedel sadece bir rakam. Sahada bunun karşılığını fazlasıyla vereceğim.": "The fee is just a number. I’ll more than repay it on the pitch.",
  "Bana duyulan güven beni motive ediyor. Cevabımı sahada vereceğim.": "The faith they’ve shown in me motivates me. I’ll give my answer on the pitch.",
  "Bu sezon hedefin ne?": "What’s your goal this season?",
  "Taraftarlara bir mesajın var mı?": "Any message for the fans?",
  "Sezon sonunda nerede olmak istiyorsun?": "Where do you want to be at the end of the season?",
  "Hedefimiz şampiyonluk. Zirveden başka yere bakmıyoruz.": "Our goal is the title. We’re only looking at the top spot.",
  "Önce takıma uyum sağlamak, sonra kupaları kaldırmak istiyorum.": "First I want to settle into the team, then lift some trophies.",
  "Bu takımı üst lige taşımak için geldim. Sezon sonunda birlikte kutlayacağız.": "I came here to take this team up a league. We’ll celebrate together at the end of the season.",
  "Her maçı final gibi oynayıp ligi zirvede bitirmek istiyoruz.": "We want to play every match like a final and finish top of the league.",
  "Avrupa'da da adımızdan söz ettirmek istiyoruz. Kupaya kadar yürüyebiliriz.": "We want to make a name for ourselves in Europe too. We can go all the way.",
  "Tribünler bizi ittikçe sahada daha çok koşacağız. Hep birlikte başaracağız.": "The more the stands push us, the harder we’ll run. We’ll do it together.",
  "Bizi yalnız bırakmasınlar. Onların sesi bizim en büyük gücümüz.": "Don’t leave us alone. Their voice is our greatest strength.",
  "Formamı terletmeden sahadan çıkmayacağım. Bunu herkes bilsin.": "I won’t leave the pitch without sweating for this shirt. Everyone should know that.",
  "HAFTANIN YILDIZI": "PLAYER OF THE WEEK",
  "ANTRENMAN YILDIZI": "TRAINING STAR",
  "PENALTI USTASI": "PENALTY MASTER"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.en, x)) ? window.I18N.en[x] : x;
  window.I18N_PATTERNS.en.unshift(
  [/^“(.+)”$/, m => "“$1”".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+): “(.+)”$/, m => "$1: “$2”".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) formasıyla ilk röportajın\. Nasıl hissediyorsun\?$/, m => "Your first interview in the $1 shirt. How do you feel?".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Hoş geldin (.+)\. İmzayı attıktan sonra ilk hislerin neler\?$/, m => "Welcome, $1. What were your first feelings after signing?".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), transferin günün en çok konuşulan haberi oldu\. Ne dersin\?$/, m => "$1, your transfer is the talk of the day. What do you make of it?".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Buraya geldiğim için çok heyecanlıyım\. (.+) formasını giymek benim için büyük bir onur\.$/, m => "I’m so excited to be here. Wearing the $1 shirt is a huge honour for me.".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) ile yollarını ayırmak zor oldu mu\?$/, m => "Was it hard to part ways with $1?".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) ailesine her şey için teşekkür ederim\. Ama yeni bir sayfa açma zamanıydı\.$/, m => "I thank everyone at $1 for everything. But it was time to turn a new page.".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Bonservis bedelin (.+)\. Bu rakam üzerinde baskı yaratıyor mu\?$/, m => "Your transfer fee was $1. Does that figure put pressure on you?".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) seriye bağladı: (\d+) maçtır kazanıyor$/, m => "$1 on a roll: $2 wins in a row".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) (\d+) maçtır kazanamıyor$/, m => "$1 winless in $2 games".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(\d+)\. sıra$/, m => "Position $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Federasyonun yeni başkanı (.+)$/, m => "New federation president: $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) Federasyonu'nun yeni başkanı (.+)$/, m => "New $1 federation president: $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Federasyon seçimi başladı: (\d+) aday$/, m => "Federation election under way: $1 candidates".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) Federasyonu'nda seçim başladı: (\d+) aday$/, m => "$1 federation election under way: $2 candidates".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^%(\d+) oyla seçildi$/, m => "Elected with $1% of the vote".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) gol krallığında zirvede$/, m => "$1 tops the scoring charts".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) ve (.+)'[dt][ae] zirve değişti$/, m => "Change at the top in $1 and $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+)'[dt][ae] zirve değişti$/, m => "Change at the top in $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(\d+) ligde zirve değişti$/, m => "Change at the top in $1 leagues".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(\d+) ülkede zirve değişti$/, m => "Change at the top in $1 countries".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+)'n?[ıiuü]n EURO Cup grubu belli oldu$/, m => "$1’s EURO Cup group is set".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^GRUP ([A-H])$/, m => "GROUP $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Haftalık yarışlarda (.+)'n?[ıiuü]n en iyileri$/, m => "$1’s best in the weekly races".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) · İlk 3$/, m => "$1 · Top 3".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+)'[dt][ae] sezon tamamlandı$/, m => "The $1 season is over".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 754 · CSC News: manşetteki Avrupa kupaları tablosu ─── */
Object.assign(window.I18N.en, {
  "Grup aşamasında": "Group stage",
  "Play-Off 2. turunda": "Play-off round 2",
  "Son 16'da": "Round of 16",
  "Çeyrek finalde": "Quarter-finals",
  "Yarı finalde": "Semi-finals",
  "Finalde": "In the final",
  "Elendi": "Out"
});
/* ─── 755 · CSC News: özel haber (kulüp satın alma) ─── */
Object.assign(window.I18N.en, {
  "ÖZEL HABER": "EXCLUSIVE",
  "Kulüp satışı": "Club sale",
  "YENİ SAHİBİ": "NEW OWNER"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.en, x)) ? window.I18N.en[x] : x;
  window.I18N_PATTERNS.en.unshift(
  [/^(\d+) kulübün yeni sahibi belli oldu$/, m => "$1 clubs have new owners".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+)'n?[ıiuü]n yeni sahibi belli oldu$/, m => "New owner for $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 756 · Haftanın Yıldızı: en az 5 maç kuralı ─── */
Object.assign(window.I18N.en, {
  "Bir hafta boyunca oynadığın tüm maçların (lig, kupa ve milli) reyting ortalaması alınır.": "Your score is the average rating of all the matches you play in a week (league, cup and national team).",
  "Sıralamaya girmek için haftada en az 5 maç oynaman gerekir.": "You need at least 5 matches in the week to be ranked.",
  "Hafta başında bu sayı, tamamlanan lig günü kadardır.": "Early in the week, the minimum equals the number of league days played so far.",
  "Maç kaçırma — 5 maçı tamamlamadan sıralamaya giremezsin.": "Don't skip matches — you can't be ranked before completing 5 matches."
});
/* ─── 759 · Başarım mesajı detayı ─── */
Object.assign(window.I18N.en, {
  "Toplam ödül": "Total reward"
});
/* ─── 760 · Enerji ürünleri ─── */
Object.assign(window.I18N.en, {
  "Antrenmanı güçlendirir": "Boosts your training",
  "Enerji İçeceği": "Energy Drink",
  "Tavuklu Pilav": "Chicken Rice",
  "Donut": "Donut",
  "Antrenman süresini kısaltır": "Shortens training time",
  "Yetenek puanını artırır": "Increases skill points",
  "Antrenman XP’sini artırır": "Increases training XP",
  "Yeşil Şimşek": "Green Bolt",
  "Mavi Şimşek": "Blue Bolt",
  "Altın Şimşek": "Golden Bolt",
  "Bol Tavuklu": "Extra Chicken",
  "Izgara Tavuklu": "Grilled Chicken",
  "Çilekli": "Strawberry",
  "Çikolatalı": "Chocolate",
  "Böğürtlenli": "Blackberry",
  "Uzat": "Extend",
  "7 gün geçerli": "Valid for 7 days",
  "Süre dolunca ürün slottan kalkar, etkisi de biter": "When time runs out, the item leaves its slot and its effect ends",
  "Alınca hemen takılır": "Equipped as soon as you buy it",
  "Süre, yetenek ve XP slotları aynı antrenmanda birlikte çalışır": "Time, skill and XP slots all work together in the same training",
  "Aynı ürün süreyi uzatır": "Buying the same item extends the time",
  "Başka model alırsan yenisi hemen geçer, eskisinin kalan süresi silinir": "A different model replaces it right away; the old one's remaining time is lost",
  "7 günlük ürün": "7-day item",
  "Yeni bitiş": "New end",
  "Elmasın": "Your diamonds",
  "Aktif ürünün süresi 7 gün uzar": "Your active item is extended by 7 days",
  "Mevcut ürün slottan kalkar, kalan süresi silinir": "Your current item leaves the slot and its remaining time is lost",
  "Alır almaz slotuna takılır, 7 gün sonra etkisiyle birlikte kalkar": "Equipped to its slot right away; removed with its effect after 7 days",
  "En fazla 4 hafta ileriye uzatabilirsin": "You can extend up to 4 weeks ahead",
  "Süreyi uzat": "Extend",
  "Elmas yetersiz": "Not enough diamonds",
  "Bu ürün şu an satışta değil": "This item is not on sale right now",
  "Süre 7 gün uzatıldı": "Extended by 7 days",
  "Enerji slota takıldı": "Energy equipped"
});
/* ─── 762 · Enerji ürün bilgisi ─── */
Object.assign(window.I18N.en, {
  "Antrenmanların daha kısa sürer": "Your training sessions are shorter",
  "Antrenmandan kazandığın yetenek puanı artar": "You earn more skill points from training",
  "Antrenmandan kazandığın XP artar": "You earn more XP from training"
});
/* ─── 763 · Antrenman üst alanı ─── */
Object.assign(window.I18N.en, {
  "Enerjiyi değiştir": "Change energy",
  "Şu an kullanıyorsun": "You're using now",
  "Değiştirmek istediğine emin misin?": "Are you sure you want to change it?",
  "Eski enerjinin etkisi ve kalan süresi biter": "The old energy's effect and remaining time end"
});
/* ─── 767 · Federasyon yardımcıları ─── */
Object.assign(window.I18N.en, {
  "Federasyon Yardımcıları": "Federation Assistants",
  "Federasyon Yardımcısı Ata": "Appoint Federation Assistant",
  "Ata": "Appoint",
  "Atanabilecek üye yok.": "No members can be appointed.",
  "Yardımcıları başkan, federasyon üyesi kaptanlar arasından seçer (en fazla 3).": "The president picks assistants from the federation's member captains (up to 3).",
  "Yardımcıyı yalnız başkan atar": "Only the president can appoint assistants",
  "Bu kişi federasyon üyesi değil": "This person is not a federation member",
  "Kaydedilemedi, tekrar dene": "Couldn't save, try again",
  "Federasyon yardımcısı atandı": "Federation assistant appointed",
  "Yardımcılıktan çıkarıldı": "Removed as assistant",
  "Yardımcılıktan Çıkar": "Remove Assistant",
  "Federasyon yardımcılığından çıkarılsın mı?": "Remove from federation assistants?",
  "Kadrodan en fazla 3 milli takım yardımcısı seçer": "Picks up to 3 national team assistants from the squad",
  "Üyelerden en fazla 3 federasyon yardımcısı seçer": "Picks up to 3 federation assistants from members",
  "En fazla 3 · başkan, üyelerden seçer": "Up to 3 · picked by the president from members",
  "Federasyon yönetiminde yer alır": "Sits on the federation board",
  "Üye hakları sürer (oy, adaylık)": "Keeps member rights (vote, candidacy)",
  "Bu görevle milli takıma karışamaz": "Can't manage the national team in this role",
  "Milli Takım Yardımcısı": "National Team Assistant",
  "En fazla 3 · başkan, kadrodan seçer": "Up to 3 · picked by the president from the squad",
  "Federasyon yardımcısı sayılmaz": "Doesn't count as federation assistant"
});
/* ─── 771 · Futbolcu Odası: Milli forma ─── */
Object.assign(window.I18N.en, {
  "Milli": "National"
});
/* ─── 773 · CSC News: milli takıma çağrılanlar ─── */
Object.assign(window.I18N.en, {
  "Milli takım kadrosu": "National team squad",
  "Milli takımlar": "National teams"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.en, x)) ? window.I18N.en[x] : x;
  window.I18N_PATTERNS.en.unshift(
  [/^(.+) ve (.+) milli takıma çağrıldı$/, m => "$1 and $2 called up to the national team".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) milli takımına çağrıldı$/, m => "$2 call up $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) milli takıma çağrıldı$/, m => "$1 called up to the national team".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Milli takıma (\d+) yeni isim$/, m => "$1 new names in the national team squad".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Milli takımlara (\d+) yeni isim$/, m => "$1 new national team call-ups".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) milli takımına (\d+) yeni isim$/, m => "$2 new names in the $1 squad".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 774 · Antrenman bitince bildirim ─── */
Object.assign(window.I18N.en, {
  "Antrenman bitince": "Training finished"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.en, x)) ? window.I18N.en[x] : x;
  window.I18N_PATTERNS.en.unshift(
  [/^(.+) antrenmanın bitti\. Puanlarını topla!$/, m => "Your $1 training is done. Collect your points!".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 776 · CSC News: canlı maçlar ─── */
Object.assign(window.I18N.en, {
  "İY": "HT",
  "ELİ": "ELI"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.en, x)) ? window.I18N.en[x] : x;
  window.I18N_PATTERNS.en.unshift(
  [/^UZT (\d+)'$/, m => "ET $1'".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 778 · Toplu antrenman bildirimi ─── */
window.I18N_PATTERNS.en.unshift(
  [/^(\d+) antrenmanın bitti\. Puanlarını topla!$/, m => "$1 trainings are done. Collect your points!".replace(/\$(\d)/g, (_, n) => m[+n])]
);
/* ─── 782 · CSC News maç haberleri ─── */
Object.assign(window.I18N.en, {
  "İLK MAÇ": "1ST LEG",
  "İlk maç": "1st leg",
  "Rövanş": "Return leg"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.en, x)) ? window.I18N.en[x] : x;
  const T = {"son 32 ilk": "in the round of 32 first leg", "son 16 ilk": "in the round of 16 first leg", "çeyrek final ilk": "in the quarter-final first leg", "yarı final ilk": "in the semi-final first leg", "grup": "in the group stage"};
  window.I18N_PATTERNS.en.unshift(
  [/^Lider (.+), (.+) karşısında (\d+)–(\d+) yenildi$/, m => "Leaders $1 lost $3–$4 to $2".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Lider (.+), (.+) ile (\d+)–(\d+) berabere kaldı$/, m => "Leaders $1 held $3–$4 by $2".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Zirve maçında (.+), (.+) karşısında (\d+)–(\d+) kazandı$/, m => "Top-of-the-table clash: $1 beat $2 $3–$4".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Zirve maçında (.+) ile (.+) (\d+)–(\d+) berabere$/, m => "Top-of-the-table clash: $1 and $2 draw $3–$4".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Sürpriz sonuç: (.+), (.+) karşısında (\d+)–(\d+) kazandı$/, m => "Upset: $1 beat $2 $3–$4".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) karşısında (\d+)–(\d+) farklı kazandı$/, m => "$1 thrash $2 $3–$4".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (son 32 ilk|son 16 ilk|çeyrek final ilk|yarı final ilk|grup) maçında (.+) karşısında (\d+)–(\d+) kazandı$/, m => "$1 beat $3 $4–$5 {T}".replace('{T}', (T[m[2]] || m[2])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (son 32 ilk|son 16 ilk|çeyrek final ilk|yarı final ilk|grup) maçında (.+) karşısında (\d+)–(\d+) yenildi$/, m => "$1 lost $4–$5 to $3 {T}".replace('{T}', (T[m[2]] || m[2])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) ile (.+), (son 32 ilk|son 16 ilk|çeyrek final ilk|yarı final ilk|grup) maçında (\d+)–(\d+) berabere kaldı$/, m => "$1 and $2 drew $4–$5 {T}".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) ile (.+) (\d+)–(\d+) berabere kaldı$/, m => "$1 and $2 drew $3–$4".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) karşısında (\d+)–(\d+) kazandı$/, m => "$1 beat $2 $3–$4".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) karşısında (\d+)–(\d+) yenildi$/, m => "$1 lost $3–$4 to $2".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 784 · Beğeni ─── */
Object.assign(window.I18N.en, {
  "Biraz yavaş, birazdan tekrar dene": "Slow down a little, try again shortly"
});
/* ─── 787 · CSC News federasyon ─── */
Object.assign(window.I18N.en, {
  "Federasyon seçimleri başladı": "Federation elections are under way",
  "ADAY": "CANDIDATES",
  "ÜLKE": "COUNTRIES"
});
/* ─── 800 · Yönetim mesajı konuları ─── */
Object.assign(window.I18N.en, {
  "Uyarı": "Warning",
  "İkaz": "Final warning",
  "Tebrik": "Congratulations",
  "Kampanya": "Offer",
  "Güncelleme": "Update",
  "Bilgilendirme": "Info"
});
/* ─── 803 · Kullanıcı adıyla kayıt / giriş · e-posta ekle · giriş ekranı destek ─── */
Object.assign(window.I18N.en, {
  "Kullanıcı Adı veya E-posta": "Username or E-mail",
  "kullaniciadi": "username",
  "veya": "or",
  "Bu kullanıcı adı alınmış": "This username is taken",
  "{k} daha önce alınmış.": "{k} is already taken.",
  "{k} ile devam edebilir ya da düzenleyebilirsin.": "You can continue with {k} or edit it.",
  "Başka bir kullanıcı adı yaz.": "Choose another username.",
  "{k} ile devam et": "Continue with {k}",
  "Düzenle": "Edit",
  "Kullanıcı adı ve şifre gerekli.": "Username and password are required.",
  "Bu hesap Google ile açılmış. \"Google ile Giriş Yap\"a bas.": "This account was created with Google. Tap \"Sign in with Google\".",
  "Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar dene.": "Too many attempts. Try again in a few minutes.",
  "Kullanıcı adı veya şifre hatalı.": "Wrong username or password.",
  "Bağlantı hatası. Tekrar dene.": "Connection error. Try again.",
  "Kullanıcı adı / e-posta veya şifre hatalı.": "Wrong username / e-mail or password.",
  "E-posta adresin henüz onaylanmadı.": "Your e-mail address hasn't been confirmed yet.",
  "Bu e-posta ile zaten bir hesap var. Giriş Yap sekmesinden gir.": "There is already an account with this e-mail. Log in from the Log in tab.",
  "Ad ve kullanıcı adı gerekli.": "Name and username are required.",
  "E-posta ekle": "Add e-mail",
  "E-postanı değiştir": "Change your e-mail",
  "Şifreni unutursan sıfırlama bağlantısı bu adrese gelir.": "If you forget your password, the reset link will be sent to this address.",
  "Bu e-posta başka bir hesapta kullanılıyor.": "This e-mail is used by another account.",
  "E-posta kaydedildi.": "E-mail saved.",
  "Ekle ›": "Add ›",
  "Hesap oluşturuldu ama oyuncu kaydın hazırlanamadı. Birkaç saniye sonra aynı kullanıcı adıyla GİRİŞ YAP. Sorun sürerse destekle iletişime geç.": "Your account was created but your player profile couldn't be prepared. LOG IN with the same username in a few seconds. If the problem continues, contact support.",
  "Sıfırlama bağlantısı hesabına eklediğin e-postaya gönderilir. E-posta adresini yazıp tekrar bas. E-posta eklemediysen Destek'ten bize yaz.": "The reset link is sent to the e-mail you added to your account. Enter that e-mail address and tap again. If you didn't add an e-mail, write to us via Support.",
  "Bu e-posta bir hesaba ekliyse sıfırlama bağlantısı gönderildi. Gelen kutunu ve spam klasörünü kontrol et.": "If this e-mail is linked to an account, a reset link has been sent. Check your inbox and spam folder.",
  "Hesabına giremiyorsan yaz, ekibimiz ilgilensin.": "Can't get into your account? Write to us and our team will help.",
  "Sorununu yaz": "Describe your problem",
  "Adını ve soyadını yaz.": "Enter your first and last name.",
  "Sorununu biraz daha ayrıntılı yaz.": "Please describe your problem in a bit more detail.",
  "Çok fazla talep gönderildi. Daha sonra tekrar dene.": "Too many requests sent. Try again later.",
  "Gönderilemedi. Bağlantını kontrol edip tekrar dene.": "Couldn't send. Check your connection and try again.",
  "Talebin iletildi": "Request sent",
  "Ekibimiz en kısa sürede ilgilenecek.": "Our team will look into it as soon as possible."
});
window.I18N_PATTERNS.en.push(
  [/^Giriş hatası: (.+)$/, m => "Login error: " + (window.I18N.en[m[1]] || m[1])],
  [/^Kayıt hatası: (.+)$/, m => "Sign-up error: " + (window.I18N.en[m[1]] || m[1])],
  [/^(\S+@\S+) adresine bir onay bağlantısı gönderildi\. Bağlantıya basınca e-postan kaydedilir\.$/, "A confirmation link has been sent to $1. Your e-mail is saved once you tap the link."]
);
/* ─── 809 · Kampanyalar ─── */
Object.assign(window.I18N.en, {
  "indirim": "off",
  "Kampanyada": "On sale",
  "Kampanya sona erdi": "Offer ended"
});
/* ─── 810 · Kayıt akışı ─── */
Object.assign(window.I18N.en, {
  "Hesabını Oluştur": "Create Your Account",
  "Avatarını Seç": "Choose Your Avatar",
  "Mevkini Seç": "Choose Your Position",
  "Futbolcu Kartın": "Your Player Card",
  "Zaten bir hesabım var": "I already have an account",
  "Futbolcu İsmi": "Player Name",
  "Futbolcu ismin": "Your player name",
  "Kullanıcı adı yaz": "Enter a username",
  "En az 3 karakter": "At least 3 characters",
  "Yalnız harf, rakam ve . _ -": "Letters, numbers and . _ - only",
  "Şifre çok uzun": "Password is too long",
  "Futbolcu ismini yaz": "Enter your player name",
  "Yalnız harf kullan": "Use letters only",
  "En fazla 3 kelime": "Up to 3 words",
  "Her kelime en az 2 harf": "At least 2 letters per word",
  "Uyruk seç": "Choose a nationality"
});
/* ─── 812 · Uyruk seçimi ─── */
Object.assign(window.I18N.en, {
  "Önerilen": "Suggested",
  "Sonuç yok": "No results"
});
/* ─── 821 · Milli takım sıralaması ─── */
Object.assign(window.I18N.en, {
  "Başarı Puanı": "Success Points",
  "🌐 Milli Takım Sıralaması — kadronun yetenek ortalaması": "🌐 National Team Ranking — squad average skill",
  "Milli Takımlar": "National Teams",
  "Ülkeler": "Countries"
});
/* ─── 822 · Sıralamalar ─── */
Object.assign(window.I18N.en, {
  "En İyi 50 Oyuncu — yetenek puanına göre": "Top 50 Players — by attribute rating",
  "En İyi 50 Oyuncu — seviye (level) sırasıyla": "Top 50 Players — by level",
  "En İyi 50 Takım — küresel sıralama": "Top 50 Teams — global ranking",
  "Milli Takım Sıralaması — EURO National Cup performansı": "National Team Ranking — EURO National Cup performance",
  "Milli Takım Sıralaması — kadronun yetenek ortalaması": "National Team Ranking — squad average skill",
  "Ülke Puanı — 1. ve 2. kademe + Avrupa kupaları · son 5 sezon": "Country Points — 1st & 2nd tier + European cups · last 5 seasons"
});
/* ─── 824 · Federasyon başkanı ataması (yönetim) ─── */
Object.assign(window.I18N.en, {
  "Federasyon Başkanı Oldun": "You Became Federation President",
  "• Bir sonraki seçime kadar görevdesin.": "• You hold the post until the next election."
});
window.I18N_PATTERNS.en.push(
  [/^(.+?) federasyon başkanlığına atandın\. 🏛️$/, m => 'You were appointed president of the ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' federation. 🏛️']
);
/* ─── 828 · Katılma isteği: ilk karar geçerli (kaptan + yardımcılar) ─── */
Object.assign(window.I18N.en, {
  "Zaten Onaylandı": "Already Approved",
  "Zaten Reddedildi": "Already Declined",
  "Bu isteğe başka bir yönetici karar verdi.": "Another manager has already decided on this request."
});
window.I18N_PATTERNS.en.push(
  [/^(.+?) senden önce karar verdi\.$/, '$1 decided before you.']
);
/* ─── 829 · Transfer › Scout ─── */
Object.assign(window.I18N.en, {
  "Scout": "Scout",
  "Mevkileri seç, scout'unu gönder.": "Pick positions, send your scout.",
  "Ligi seç, scout sana uygun takımı bulsun.": "Pick a league, your scout will find a team for you.",
  "Son rapor": "Last report",
  "Aradığın mevkiler": "Positions you need",
  "Aradığın lig": "League you want",
  "Ülkemde": "My country",
  "Tüm dünya": "Whole world",
  "Ücretsiz bot oyuncular": "Free bot players",
  "Gözüm keskindir, sana bir isim getiririm.": "I have a sharp eye — I'll bring you a name.",
  "Sana uygun bir kulüp bulurum, söz.": "I'll find a club that suits you, I promise.",
  "Aradığın oyuncuyu bulmak için George yanında.": "George is by your side to find the player you need.",
  "Aradığın takımı bulmak için George yanında.": "George is by your side to find the team you need.",
  "Jose bulamıyorsa, o oyuncu yok demektir.": "If Jose can't find him, that player doesn't exist.",
  "Jose bulamıyorsa, o takım yok demektir.": "If Jose can't find it, that team doesn't exist.",
  "Bu oyuncuda bir şey var.": "There's something about this player.",
  "Bu kulüp tam sana göre.": "This club is just right for you.",
  "İşte bulduklarım, seçim senin.": "Here's what I found — your call.",
  "İşte sana uygun kulüpler.": "Here are clubs that suit you.",
  "Üç isim, üç fırsat. Kaçırma.": "Three names, three chances. Don't miss out.",
  "Üç kulüp, üç fırsat. Kaçırma.": "Three clubs, three chances. Don't miss out.",
  "Yakın ligler taranıyor…": "Scanning nearby leagues…",
  "Maç kayıtları inceleniyor…": "Reviewing match records…",
  "Bir isim parladı…": "A name stands out…",
  "Yakın kulüpler taranıyor…": "Scanning nearby clubs…",
  "Kadro ihtiyaçları inceleniyor…": "Checking squad needs…",
  "Bir kulüp öne çıktı…": "A club stands out…",
  "Avrupa sahaları taranıyor…": "Scanning European pitches…",
  "İstatistikler karşılaştırılıyor…": "Comparing stats…",
  "Adaylar daraltılıyor…": "Narrowing down candidates…",
  "Son kontroller…": "Final checks…",
  "Ligler taranıyor…": "Scanning leagues…",
  "Kaptanlarla görüşülüyor…": "Talking to captains…",
  "Dünya taranıyor…": "Scanning the world…",
  "Gizli yetenekler aranıyor…": "Looking for hidden talents…",
  "Form grafikleri okunuyor…": "Reading form charts…",
  "Mevki eşleşmesi yapılıyor…": "Matching positions…",
  "Kulüp formları okunuyor…": "Reading club form…",
  "Araştır": "Search",
  "Taranıyor": "Scanning",
  "Takım bulundu!": "Team found!",
  "Oyuncu bulundu!": "Player found!",
  "Uygun takım çıkmadı": "No suitable team found",
  "Bu sefer kimse çıkmadı": "Nobody turned up this time",
  "Rapor": "Report",
  "Bu liglerde şu an sana uygun kulüp yok.": "No club in these leagues suits you right now.",
  "Bu mevkide şu an uygun kimse yok.": "Nobody suitable in this position right now.",
  "Takım çıkmadı": "No team found",
  "Kimse çıkmadı": "Nobody found",
  "Seçtiğin liglerde mevkine uygun takım bulunamadı.": "No team in your chosen leagues has room for your position.",
  "Seçtiğin mevkilerde uygun gerçek oyuncu bulunamadı.": "No suitable real player found in your chosen positions.",
  "Ücret alınmadı": "No fee charged",
  "Yeni tarama": "New search",
  "sonuç yok": "no results",
  "Bugün aktif": "Active today",
  "Dün aktif": "Active yesterday",
  "Takımında": "In your team",
  "Takıma Kat": "Sign",
  "Takımındasın": "You're in this team",
  "İstek gönderildi": "Request sent",
  "Katılma İsteği Gönder": "Send Join Request",
  "Direkt Katıl": "Join Now",
  "Bot kaptan": "Bot captain",
  "yer var": "open spot",
  "Kadron dolu. Tesisleri yükselt veya bir oyuncu kov.": "Your squad is full. Upgrade facilities or release a player.",
  "Teklifsiz ve sözleşmesiz katılır.": "Joins without an offer or contract.",
  "Takım kasasında yeterli elmas yok.": "Not enough diamonds in the team treasury.",
  "Kasaya bağış": "Donate to treasury",
  "Önce aradığın mevkiyi seç.": "Pick the position you need first.",
  "Önce aradığın ligi seç.": "Pick the league you want first.",
  "Yeterli elmasın yok.": "You don't have enough diamonds.",
  "Bugünkü tarama hakkı doldu (10/10).": "Today's search limit is used up (10/10).",
  "Bu oyuncu scout raporunda yok.": "This player isn't in a scout report.",
  "Sadece kaptan ve yardımcı kaptan yapabilir.": "Only the captain and vice-captains can do this.",
  "Bu mevkide kontenjan dolu.": "This position is full.",
  "Bot yok": "No bots",
  "Seçtiğin mevkilerde serbest bot yok.": "No free bots in your chosen positions.",
  "1 oyuncu": "1 player",
  "1 takım": "1 team"
});
window.I18N_PATTERNS.en.push(
  [/^(\d+) sn$/, '$1 s'],
  [/^(\d+) oyuncu aranıyor$/, m => m[1] === '1' ? 'Looking for 1 player' : 'Looking for ' + m[1] + ' players'],
  [/^(\d+) takım aranıyor$/, m => m[1] === '1' ? 'Looking for 1 team' : 'Looking for ' + m[1] + ' teams'],
  [/^(\d+) oyuncu bulundu!$/, '$1 players found!'],
  [/^(\d+) takım bulundu!$/, '$1 teams found!'],
  [/^(\d+) gün önce$/, m => m[1] === '1' ? '1 day ago' : m[1] + ' days ago'],
  [/^(Nicholas|George|Jose) seni (.+?)['’](?:a|e|ya|ye) transfer etti\.$/, '$1 transferred you to $2.'],
  [/^Scout transferi: (.+?) · (.+)$/, 'Scout transfer: $1 · $2'],
  [/^Scout transferi iadesi: (.+)$/, 'Scout transfer refund: $1']
);
/* ─── 830 · Scout: aranan yapı ve ünvanlar ─── */
Object.assign(window.I18N.en, {
  "Aranan yapı": "Player type",
  "Gelecek Vaat Eden": "Promising",
  "Yetenekli": "Talented",
  "Tecrübeli": "Experienced",
  "Umut Vaat Eden": "Prospect",
  "Potansiyel Yıldız": "Rising Star",
  "Wonderkid": "Wonderkid",
  "Teknisyen": "Technician",
  "Maestro": "Maestro",
  "Fenomen": "Phenom",
  "Kıdemli": "Seasoned",
  "Saha Kurdu": "Old Fox",
  "En fazla 3 mevki seçebilirsin.": "You can pick up to 3 positions."
});
/* ─── 837 · Antrenman: Hemen Bitir ─── */
Object.assign(window.I18N.en, {
  "Elmas düşülemedi, antrenman bitirilmedi.": "Diamonds couldn't be charged; the training wasn't finished."
});
/* ─── 838 · Sezon sonu: şampiyonluk kutlamaları, gol kralları, kupa finali ─── */
Object.assign(window.I18N.en, {
  "ŞAMPİYONLAR": "CHAMPIONS",
  "Taraftarlar kutlamalar için sokaklara döküldü.": "Fans poured into the streets to celebrate.",
  "Kupa töreninde kaptan kupayı havaya kaldırdı.": "The captain lifted the trophy at the ceremony.",
  "Şehirde kutlamalar sabaha kadar sürdü.": "Celebrations in the city went on until morning.",
  "Soyunma odasında şampanyalar patladı.": "Champagne corks popped in the dressing room.",
  "Takım gelecek sezon bir üst ligde mücadele edecek.": "The team will compete one division higher next season.",
  "Süper liglerde şampiyonlar belli oldu": "Champions crowned across the top leagues",
  "Gol kralları": "Top scorers",
  "Süper ligler": "Top leagues",
  "BU AKŞAM": "TONIGHT"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.en, x)) ? window.I18N.en[x] : x;
  const _ru = (n, f) => { n = Math.abs(+n) || 0; const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? f[0] : a >= 2 && a <= 4 && (b < 12 || b > 14) ? f[1] : f[2]; };
  window.I18N_PATTERNS.en = window.I18N_PATTERNS.en || [];
  window.I18N_PATTERNS.en.unshift(
    [/^(.+) sezonu yenilgisiz tamamladı\.$/, m => _ad(m[1]) + " went the whole season unbeaten."],
    [/^(.+) ligi (\d+) puan farkla domine etti\.$/, m => _ad(m[1]) + " dominated the league, finishing " + _ad(m[2]) + " points clear."],
    [/^(.+) sezonu (.+) takımının (\d+) puan önünde bitirdi\.$/, m => _ad(m[1]) + " finished the season " + _ad(m[3]) + " points ahead of " + _ad(m[2]) + "."],
    [/^(.+), nefes kesen yarışı (\d+) puan farkla kazandı\.$/, m => _ad(m[1]) + " won a breathtaking title race by " + _ad(m[2]) + " " + (+m[2] === 1 ? "point" : "points") + "."],
    [/^(.+), (.+) ile eşit puanda averajla şampiyon oldu\.$/, m => _ad(m[1]) + " won the title on goal difference, level on points with " + _ad(m[2]) + "."],
    [/^(.+), (.+) şampiyonu oldu$/, m => _ad(m[1]) + " win the " + _ad(m[2]) + " title"],
    [/^(.+) gol kralı oldu$/, m => _ad(m[1]) + " wins the Golden Boot"],
    [/^(.+), (\d+) golle Avrupa'nın en golcüsü$/, m => _ad(m[1]) + " is Europe’s top scorer with " + _ad(m[2]) + " goals"],
    [/^(Championship|Elite|Convergence|EURO Cup) finali bu akşam$/, m => "The " + _ad(m[1]) + " final is tonight"],
    [/^(Championship|Elite|Convergence|EURO Cup) finali bugün$/, m => "The " + _ad(m[1]) + " final is today"],
    [/^(Championship|Elite|Convergence|EURO Cup) finali yarın$/, m => "The " + _ad(m[1]) + " final is tomorrow"],
    [/^(Championship|Elite|Convergence|EURO Cup) finalinde heyecan sürüyor$/, m => "The " + _ad(m[1]) + " final is under way"]
  );
})();
/* ─── 842 · Hediye gönderme ve canlı maç tepkileri ─── */
Object.assign(window.I18N.en, {
  "Hediye Gönder": "Send Gift",
  "Hediyeler": "Gifts",
  "Elmas Al": "Get Diamonds",
  "Tepki": "Reactions",
  "Henüz hediye yok": "No gifts yet",
  "Yüklenemedi": "Could not load",
  "Hediye gönderilemedi": "Gift could not be sent",
  "Kendine hediye gönderemezsin": "You can’t send a gift to yourself",
  "Bu oyuncuya hediye gönderilemez": "Gifts can’t be sent to this player",
  "Canlı maçta tribüne tepki gönder. Kalp herkese ücretsiz.": "Send reactions to the stands during live matches. The heart is free for everyone.",
  "Sende·tepki": "Owned",
  "Sıradan": "Common",
  "Nadir": "Rare",
  "Epik": "Epic",
  "Efsanevi": "Legendary",
  "Gül": "Rose",
  "Kahve": "Coffee",
  "Armut": "Pear",
  "Bira": "Beer",
  "Tavuk But": "Chicken Leg",
  "Saksafon": "Saxophone",
  "Cep Telefonu": "Mobile Phone",
  "At": "Horse",
  "Araba": "Car",
  "Uçak": "Plane",
  "Kalp": "Heart",
  "Alkış": "Applause",
  "Davul": "Drum",
  "Borazan": "Horn",
  "Kahkaha": "LOL",
  "Nanik": "Tease",
  "Sinir": "Rage",
  "Kusma": "Puke",
  "Kaka": "Poop"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.en, x)) ? window.I18N.en[x] : x;
  window.I18N_PATTERNS.en = window.I18N_PATTERNS.en || [];
  window.I18N_PATTERNS.en.unshift(
    [/^sana (.+) gönderdi$/, m => "sent you: " + _ad(m[1])],
    [/^(.+) gönderdin$/, m => "You sent: " + _ad(m[1])],
    [/^(.+) tepkisi artık sende$/, m => "The " + _ad(m[1]) + " reaction is now yours"]
  );
})();
/* ─── 845 · Takım kitleri, moral, tesis euro, takas ─── */
Object.assign(window.I18N.en, {
  "Moral": "Morale",
  "İyileştir": "Heal",
  "Moral ver": "Boost morale",
  "1 kit = sakatlık süresi −10 saat": "1 kit = injury time −10 h",
  "1 kit = +10 kondisyon": "1 kit = +10 fitness",
  "1 kit = +10 moral": "1 kit = +10 morale",
  "Sakat oyuncuyu süre beklemeden iyileştirir": "Heals an injured player without waiting",
  "Yorgun oyuncuyu dinlendirir": "Rests a tired player",
  "Kaybeden takımın moralini toplar": "Lifts the team’s morale after defeats",
  "İstekli": "Motivated",
  "Durgun": "Flat",
  "Moralsiz": "Demoralised",
  "Sakat oyuncu yok": "No injured players",
  "Tüm oyuncular dinç": "All players are fresh",
  "Tüm oyuncuların morali tam": "Everyone’s morale is full",
  "Kit kalmadı": "No kits left",
  "Kit al": "Buy kits",
  "Maç sürerken kit kullanılamaz": "Kits can’t be used during a match",
  "Oyuncu zaten dolu": "Player is already full",
  "Oyuncu sakat değil": "Player is not injured",
  "Kit kullanılamadı": "Kit could not be used",
  "Kitler takım için alınır · önce bir takıma katıl": "Kits are bought for a team · join a team first",
  "Kondisyon kiti": "Fitness kit",
  "Moral kiti": "Morale kit",
  "Kitleri kaptan ve yardımcılar alır": "Kits are bought by the captain and vice-captains",
  "sakatlık": "injury",
  "kondisyon": "fitness",
  "moral": "morale",
  "Takım kasasında yeterli euro yok": "Not enough euros in the team treasury",
  "Kit alınamadı": "Kits could not be bought",
  "Takım kiti alındı": "Team kits bought",
  "Kitler takıma eklendi.": "The kits were added to the team.",
  "Takım kiti": "Team kit",
  "Kitler takımın · Tesis sayfasından kullanılır.": "Kits belong to the team · used from the Facilities page.",
  "Takas et": "Exchange",
  "Elmas al": "Get more",
  "Takas": "Exchange",
  "Takas yapılamadı": "Exchange failed",
  "Takas edildi": "Exchanged",
  "Kasada yeterli elmas veya euro yok": "Not enough diamonds or euros in the treasury",
  "T.D.": "MGR",
  "Sağlık kiti": "Medical kit"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.en, x)) ? window.I18N.en[x] : x;
  window.I18N_PATTERNS.en = window.I18N_PATTERNS.en || [];
  window.I18N_PATTERNS.en.unshift(
    [/^✅ (.+) Seviye (\d+)! \(-(\S+) 💎 \+ (€\S+) kasadan\) ⚡\+(\d+) bonus enerji takıma eklendi!$/, m => "✅ " + _ad(m[1]) + " Level " + m[2] + "! (-" + m[3] + " 💎 + " + m[4] + " from the treasury) ⚡+" + m[5] + " bonus energy added to the team!"],
    [/^✅ (.+) Seviye (\d+)! \(-(\S+) 💎 \+ (€\S+) kasadan\)$/, m => "✅ " + _ad(m[1]) + " Level " + m[2] + "! (-" + m[3] + " 💎 + " + m[4] + " from the treasury)"]
  );
})();
/* ─── 846 · Sözleşmesiz üyeye kişisel teklif ─── */
Object.assign(window.I18N.en, {
  "Durum: 📄 Sözleşmesiz (takımınla sözleşmen yok)": "Status: 📄 No contract (you have no contract with your team)",
  "Kulüp onayı gerekmiyor — kabul edersen sözleşme imzalanır ve takımından ayrılırsın.": "No club approval needed — if you accept, the contract is signed and you leave your team.",
  "❌ Teklif gönderilemedi": "❌ Could not send the offer",
  "Oyuncularını tutmak için onlara sözleşme yapabilirsin.": "You can give your players contracts to keep them."
});
window.I18N_PATTERNS.en = window.I18N_PATTERNS.en || [];
window.I18N_PATTERNS.en.unshift(
    [/^(.+?) adlı sözleşmesiz oyuncuya kişisel teklif gönderdin\.$/, "You sent a personal offer to $1, a player without a contract."],
    [/^(.+?) Takımdan Ayrıldı$/, "$1 Left the Team"],
    [/^(.+?) sözleşmesi olmadığı için (.+?) takımının transfer teklifini kabul etti ve kadrodan ayrıldı\.$/, "$1 had no contract, accepted the transfer offer from $2 and left the squad."]
);
/* ─── 849 · Düello: PENALTI / FİSKE · Düello Ustası ─── */
Object.assign(window.I18N.en, {
  "Düello Ustası": "Duel Master",
  "DÜELLO USTASI": "DUEL MASTER",
  "Düello Ustası Sıralaması": "Duel Master Standings",
  "Düello Ustası puanı yazılmaz": "No Duel Master points",
  "Tam liste — Düello Ustası": "Full list — Duel Master",
  "Düello Ustası tam listesi": "Duel Master full list",
  "Bitiş Şekli": "Match Format",
  "3 GOL": "3 GOALS",
  "5 DAKİKA": "5 MINUTES",
  "İlk 3 golü atan kazanır": "First to 3 goals wins",
  "Beraberlik olabilir": "Can end in a draw",
  "FİSKE Daveti": "FİSKE Invite",
  "FİSKE Kuralları": "FİSKE Rules",
  "15 sn": "15 s",
  "5 dk": "5 min",
  "Yarısından fazlası kale çizgisini geçen taş kalede kalmaz; penaltı noktasına, orası doluysa en yakın boş yere çıkarılır.": "A puck that crosses the goal line by more than half doesn't stay in the goal; it's moved to the penalty spot, or to the nearest free place if that's taken.",
  "DİZİLİŞİNİ SEÇ": "PICK YOUR FORMATION",
  "HAZIR": "READY",
  "Kilidi bir kez açılır, sonraki maçlarda hep açık kalır.": "You unlock it once and it stays open for all your matches.",
  "Diziliş açıldı": "Formation unlocked",
  "Taş ekranın kenarındaysa taşa dokunup seç, sonra sahanın boş bir yerinden geri çek. Bir parmağını taşta tutup ikinci parmağınla da çekebilirsin.": "If a puck is near the edge of the screen, tap it to select it, then pull back from any empty spot on the pitch. You can also hold the puck with one finger and pull with another.",
  "Maç başlamadan dizilişini seçersin; rakibinin dizilişi maç başlayınca görünür. Klasik herkese açık, ötekilerin kilidi elmasla bir kez açılır ve hep açık kalır.": "You choose your formation before the match; your opponent's formation is revealed when the match starts. Classic is open to everyone; the others are unlocked once with diamonds and stay open.",
  "Katkılar": "Contributions",
  "Bağış yok": "No donations",
  "Her oyuncunun 5 taşı var. Sıra sendeyken taşını parmağınla geri çek ve bırak: ne kadar çekersen o kadar sert gider. Topu rakip kaleye sok.": "Each player has 5 pucks. On your turn, pull a puck back with your finger and let go: the further you pull, the harder it goes. Get the ball into the opponent's goal.",
  "Her atış için süren. Süre dolarsa sıra rakibine geçer; üst üste 3 sırasını kaçıran maçı kaybeder.": "Your time for each shot. If it runs out, the turn passes to your opponent; whoever misses 3 turns in a row loses the match.",
  "Bitiş şeklini davet ederken sen seçersin: ilk 3 golü atan kazanır.": "You choose the format when you invite: first to 3 goals wins.",
  "Ya da süreli maç: süre bitince skor ne ise o; eşitlikte berabere. Gol sevincinde saat durur.": "Or a timed match: when time runs out, the score stands; a tie is a draw. The clock stops during goal celebrations.",
  "Başlama vuruşundan doğrudan gol olmaz. Gol olunca golü yiyen taraf başlar.": "A goal straight from the kick-off doesn't count. After a goal, the side that conceded kicks off.",
  "Maçtan çıkan oyuncu maçı kaybeder.": "A player who leaves the match loses it.",
  "Aynı anda gönderebileceğin FİSKE daveti.": "FİSKE invites you can send at once.",
  "Engellediğin ya da seni engelleyen oyuncuyla oynanmaz.": "You can't play a player you blocked or who blocked you.",
  "Senin ücretin penaltı düellosuyla aynı: (seviye + 4) × 20 €, en az 100 €. Davet eden davet ederken, kabul eden kabul ederken öder.": "Your fee is the same as the penalty duel: (level + 4) × 20 €, at least 100 €. The inviter pays when inviting, the other player when accepting.",
  "Kabulden sonra iki oyuncu da bu sürede maça girmeli; giremeyen olursa maç iptal olur ve iki ücret de iade edilir.": "After accepting, both players must enter the match within this time; if someone doesn't, the match is cancelled and both fees are refunded.",
  "Reddedilen, iptal edilen ya da süresi dolan davetin ücreti iade edilir. Oynanan maçın ücreti oyuna gider; FİSKE'den € kazanılmaz.": "The fee for a declined, cancelled or expired invite is refunded. The fee for a played match goes to the game; FİSKE doesn't pay out €.",
  "Galibiyet, beraberlik ve mağlubiyet puanı. Puanlar penaltı düellosu puanlarıyla birlikte haftalık Düello Ustası yarışına yazılır.": "Points for a win, draw and loss. Points count, together with penalty duel points, toward the weekly Duel Master race.",
  "Galibiyet, beraberlik ve mağlubiyet puanı. Puanlar FİSKE puanlarıyla birlikte haftalık Düello Ustası yarışına yazılır.": "Points for a win, draw and loss. Points count, together with FİSKE points, toward the weekly Duel Master race.",
  "Takım arkadaşınla FİSKE yalnız eğlence içindir: puan yazılmaz ve günlük hakkından düşmez. Taşlar ev ve deplasman formasıyla ayrılır.": "FİSKE with a teammate is just for fun: no points, and it doesn't count toward your daily limit. The pucks use home and away kits.",
  "Bir günde oynayabileceğin en fazla FİSKE maçı (penaltı düellosundan ayrı).": "Maximum FİSKE matches you can play in a day (separate from penalty duels).",
  "Aynı rakiple bir günde oynayabileceğin FİSKE maçı.": "FİSKE matches you can play against the same opponent in a day.",
  "Bugünkü FİSKE hakkın doldu": "You've used all your FİSKE matches for today",
  "Bu oyuncuyla bugün FİSKE oynadın": "You already played FİSKE with this player today",
  "Bitiş şeklini seç": "Choose the match format",
  "Takım arkadaşı · puansız": "Teammate · no points",
  "Maç iptal edildi · ücretin iade edildi": "Match cancelled · fee refunded",
  "GOL SAYILMAZ": "NO GOAL",
  "KAYBETTİN": "YOU LOST",
  "BERABERE": "DRAW",
  "Rakip maçtan çekildi": "Your opponent left the match",
  "Maçtan çekildin": "You left the match",
  "Rakip üst üste 3 sırasını kaçırdı": "Your opponent missed 3 turns in a row",
  "Üst üste 3 sıranı kaçırdın": "You missed 3 turns in a row",
  "Düelloya Dön": "Back to Duel",
  "Maçtan çık": "Leave match",
  "Maç iptal olur, ücretler iade edilir.": "The match is cancelled and the fees are refunded.",
  "Çıkarsan maçı kaybedersin.": "If you leave, you lose the match.",
  "Çık": "Leave",
  "Ses": "Sound",
  "3. Düello: Penaltı ve FİSKE": "3. Duel: Penalty and FİSKE",
  "Penaltı düellosu ve FİSKE iki oyuncu arasında oynanan, beceri temalı mini oyunlardır. Katılım ücreti yalnızca oyun içi sanal para (€) ile ödenir ve oyuna gider; düellodan para ödülü kazanılmaz. Haftalık Düello Ustası sıralamasında yalnızca oyun içi 💎 ödülü verilir. Gerçek para ile oynanmaz ve gerçek para karşılığı yoktur.": "The penalty duel and FİSKE are skill-themed mini games between two players. The entry fee is paid only in virtual in-game currency (€) and goes to the game; no money prize is won from a duel. The weekly Duel Master standings award only in-game 💎. It is not played with real money and has no real-money value.",
  "Çevrim içi bir oyuncuya meydan oku: sırayla şut çek, kalede kal. Kazandıkça haftalık **Düello Ustası** yarışında yüksel.": "Challenge an online player: take turns shooting and keeping goal. Every win lifts you in the weekly **Duel Master** race."
});
/* ─── 851 · Stadyum ve federasyon adlarında ülke adı da çevrilir ("İspanya Stadyumu", "İspanya Futbol Federasyonu") ─── */
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.en, x)) ? window.I18N.en[x] : x;
  const _stad = x => x + ' Stadium', _fed = x => x + ' Football Federation';
  window.I18N_PATTERNS.en.unshift(
    [/^(📍\s*)?(.+) Stadyumu$/u, m => (m[1] || '') + _stad(_ad(m[2]))],
    [/^(.+) Futbol Federasyonu$/, m => _fed(_ad(m[1]))]
  );
})();
/* ─── 853 · Canlı maç › Taktik › Diziliş ─── */
Object.assign(window.I18N.en, {
  "ÇIKTI": "OFF"
});
/* ─── 854 · Transfer pazarı (Satın Al), Sözleşme Öner, sözleşmenin düşmesi ─── */
Object.assign(window.I18N.en, {
  "Sözleşme Öner": "Offer Contract",
  "€ oyuncunun piyasa değeri, 💎 satıcının istediği. Satın aldığın an satıcı kasasına aktarılır.": "€ is the player’s market value, 💎 is the seller’s asking price. It goes to the seller’s treasury the moment you buy.",
  "Satıcı onayı beklenmez. Onayladığın an bedel kasandan ödenir, oyuncu takımına geçer.": "No seller approval needed. The moment you confirm, the fee is paid from your treasury and the player joins your team.",
  "Oyuncu kabul ederse sözleşmeli olur.": "The player is under contract once they accept.",
  "Bonservis (💎)": "Transfer Fee (💎)",
  "Takımların satışa çıkardığı sözleşmeli oyuncular — ilan fiyatıyla hemen satın alınır.": "Contracted players listed for sale by their clubs — buy them instantly at the listed price.",
  "Satın almak için kaptan/yardımcı olmalısın": "You must be captain/assistant to buy",
  "İlanı yalnız kaptan kaldırabilir": "Only the captain can remove the listing",
  "Kaptana teklif yapılamaz.": "You can’t make an offer for a captain.",
  "Botlar satışa çıkarılamaz.": "Bots cannot be listed for sale.",
  "Sözleşmesiz oyuncu satışa çıkarılamaz.": "A player without a contract cannot be listed for sale.",
  "Sistem belirler — oyuncunun piyasa değeri.": "Set by the system — the player’s market value.",
  "Satış listesindeki oyuncuyu alıcı bu fiyatla hemen satın alır.": "A buyer can purchase the listed player instantly at this price.",
  "Fiyat güncellendi — kontrol edip yeniden onayla.": "The price was updated — check it and confirm again.",
  "Transfer tamamlandı. Oyuncu takımına katıldı.": "Transfer complete. The player has joined your team.",
  "Sözleşme teklifi gönderildi": "Contract offer sent",
  "Oyuncunun sözleşmesi zaten var.": "The player already has a contract.",
  "Sözleşme Teklifi": "Contract Offer",
  "Artık sözleşmelisin!": "You’re under contract now!",
  "Sözleşmen sürüyor; bu kişisel teklif geçersiz.": "Your contract is still running; this personal offer is invalid.",
  "Sözleşmen zaten var.": "You already have a contract.",
  "Oyuncunun sözleşmesi var; teklif kulübüne gönderilmeli.": "The player is under contract; the offer must go to their club.",
  "Satışa çıkarılamadı.": "Could not list for sale.",
  "İlan kaldırılamadı.": "Could not remove the listing.",
  "Satın alma tamamlanamadı.": "The purchase could not be completed.",
  "Sözleşme teklifi gönderilemedi.": "Could not send the contract offer.",
  "Kadroda en az 12 oyuncu kalmalı.": "At least 12 players must remain in the squad.",
  "Kasa işlemi yapılamadı, biraz sonra tekrar dene.": "The treasury transaction failed, try again shortly.",
  "Bu oyuncu artık satışta değil.": "This player is no longer for sale.",
  "Bu oyuncu zaten satışta.": "This player is already listed for sale.",
  "Kendi takımının oyuncusunu satın alamazsın.": "You can’t buy a player from your own team.",
  "Bu işlem için yetkin yok.": "You don’t have permission for this.",
  "Kadron dolu.": "Your squad is full.",
  "Satıcı takımın kadrosu 12 oyuncunun altına düşer.": "The selling team’s squad would drop below 12 players.",
  "Elmas fiyatı çok yüksek.": "The diamond price is too high.",
  "Bu oyuncuya gönderdiğin teklif yanıt bekliyor.": "Your offer to this player is awaiting a reply.",
  "Oyuncu artık takımında değil.": "The player is no longer in your team.",
  "Sözleşmen Düştü — Maaş Ödenemedi": "Your Contract Has Lapsed — Wage Not Paid",
  "🔓 2 taksit ödenmediği için sözleşmen düştü. Artık sözleşmesizsin: istediğin zaman takımdan ayrılabilir, başka takımların tekliflerini kabul edebilirsin.": "🔓 Your contract has lapsed because 2 instalments went unpaid. You no longer have a contract: you can leave the team at any time and accept offers from other teams.",
  "🔓 2 taksit borç birikti — istediğin zaman takımdan ayrılabilirsin.": "🔓 2 instalments are owed — you can leave the team at any time.",
  "Borç 2 taksite ulaşırsa sözleşmen düşer.": "If the debt reaches 2 instalments, your contract lapses.",
  "Oyuncu artık sözleşmesiz: istediği zaman ayrılabilir, başka takımların tekliflerini kabul edebilir, satış listesine konulamaz.": "The player no longer has a contract: they can leave at any time, accept offers from other teams and cannot be listed for sale.",
  "Takımda tutmak için ona yeniden sözleşme önerebilirsin.": "To keep them, you can offer them a new contract.",
  "• 2 taksiti ödenmeyen oyuncunun sözleşmesi düşer, oyuncu sözleşmesiz kalır.": "• A player with 2 unpaid instalments loses their contract and becomes uncontracted."
});
window.I18N_PATTERNS.en.unshift(
  [/^Transfer Oldun — (.+)$/, "You’ve Been Transferred — $1"],
  [/^(.+?) seni satış listesinden satın aldı\.$/, "$1 bought you from the transfer list."],
  [/^Oyuncu Satıldı — (.+)$/, "Player Sold — $1"],
  [/^(.+?) satış listesinden (.+?) takımına satıldı\.$/, "$1 was sold from the transfer list to $2."],
  [/^• Bonservis: (.+?) \(kulüp kasasına yattı\)$/, "• Transfer fee: $1 (paid into the club treasury)"],
  [/^• Bonservis: (.+)$/, "• Transfer fee: $1"],
  [/^(.+?) satış listesinden satın alındı ve (.+?) kadrosuna katıldı\.$/, "$1 was bought from the transfer list and joined the $2 squad."],
  [/^• İmza parası: (\d+) 💎$/, "• Signing fee: $1 💎"],
  [/^Sözleşme Teklifi — (.+)$/, "Contract Offer — $1"],
  [/^(.+?) kaptanı (.+?) sana sözleşme teklif etti\. Kabul edersen sözleşmeli oyuncu olursun\.$/, "$2, captain of $1, has offered you a contract. Accept it to become a contracted player."],
  [/^(.+?) Sözleşme İmzaladı$/, "$1 Signed a Contract"],
  [/^(.+?) sözleşme teklifini kabul etti ve artık sözleşmeli oyuncu\.$/, "$1 accepted the contract offer and is now under contract."],
  [/^(.+?) Sözleşmeyi Reddetti$/, "$1 Turned Down the Contract"],
  [/^(.+?) sözleşme teklifini kabul etmedi ve sözleşmesiz olarak devam ediyor\.$/, "$1 did not accept the contract offer and continues without a contract."],
  [/^(.+?) Sözleşmesiz Kaldı$/, "$1 Is Now Without a Contract"],
  [/^2 maaş taksiti ödenemediği için (.+?) ile sözleşme düştü\.$/, "Because 2 wage instalments could not be paid, the contract with $1 has lapsed."]
);

/* ─── 859 · Kadro sözleşme yazısı, sözleşme formu (Sözleşme Öner / Katılma İsteği), € imza parası ─── */
Object.assign(window.I18N.en, {
  "Sözleşme süresince takımda kalırsın.": "You stay with the team for the length of the contract.",
  "İstediğin zaman ayrılabilirsin.": "You can leave at any time.",
  "Bu takım sözleşmesiz oyuncu almıyor.": "This team doesn’t accept players without a contract.",
  "Sezonluk maaş": "Season salary",
  "Sistem belirler": "Set by the system",
  "isteğe bağlı": "optional",
  "Euro": "Euro",
  "Kaptan onaylarsa takım kasasından cüzdanına geçer.": "If the captain approves, it goes from the team treasury to your wallet.",
  "Oyuncu kabul ederse takım kasasından cüzdanına geçer.": "If the player accepts, it goes from the team treasury to their wallet.",
  "Evet, gönder": "Yes, send",
  "Bitiş sezonu": "Final season",
  "Bitiş tarihi": "End date",
  "Tür": "Type",
  "İmza Talebi €": "Signing Request €",
  "Sözleşmesiz katılır; istediği zaman ayrılabilir.": "Joins without a contract; can leave at any time.",
  "✅ Onaylandı — Takıma katıldı": "✅ Approved — joined the team",
  "• Tür: Sözleşmeli": "• Type: Under contract",
  "• Tür: Sözleşmesiz": "• Type: No contract",
  "Kaptan veya yardımcı kaptan onaylarsa takıma katılacaksın. Yanıt geldiğinde bilgilendirileceksin.": "If the captain or assistant captain approves, you will join the team. You will be notified when they reply.",
  "İmza Parası € (oyuncuya)": "Signing Fee € (to the player)",
  "Sözleşmeli Takım": "Contract-only Team",
  "Hata": "Error"
});
window.I18N_PATTERNS.en.unshift(
  [/^Sözleşme süresince \((\d+) sezon\) kaptan seni çıkarmadıkça takımdan ayrılamazsın\.$/, "For the length of the contract ($1 seasons), you can’t leave the team unless the captain releases you."],
  [/^(\d+)\. Sezon$/, "Season $1"],
  [/^• İmza parası: ([\d.]+) €$/, "• Signing fee: $1 €"]
);

/* ─── 860 · Yardımcı kaptan yetkileri, bekleyen sözleşme teklifi (geri çekme) ─── */
Object.assign(window.I18N.en, {
  "Mevcut teklif var": "Offer pending",
  "Teklifi Geri Çek": "Withdraw Offer",
  "Teklif geri çekildi.": "Offer withdrawn.",
  "Teklif artık beklemede değil.": "The offer is no longer pending.",
  "Teklif geri çekilemedi.": "The offer could not be withdrawn.",
  "↩️ Teklif geri çekildi": "↩️ Offer withdrawn",
  "Kulüp bu teklifi geri çekti.": "The club has withdrawn this offer.",
  "🔒 Sadece kaptan ve yardımcı kaptanlar oyuncu kovabilir.": "🔒 Only the captain and assistant captains can remove players.",
  "🔒 Yardımcı kaptan yalnız üyeleri kovabilir.": "🔒 An assistant captain can only remove members.",
  "Yardımcı Yetkileri": "Assistant Powers",
  "Bu talebe karar verme yetkin yok.": "You do not have permission to decide on this request.",
  "Sözleşme süresi": "Contract length",
  "✅ Onaylandı": "✅ Approved"
});
window.I18N_PATTERNS.en.unshift(
  [/^Yardımcı kaptan (.+?) sözleşme yenileme talebini ONAYLADI\.$/, "Assistant captain $1 APPROVED your contract renewal request."],
  [/^Yardımcı kaptan (.+?) sözleşme yenileme talebini REDDETTİ\.$/, "Assistant captain $1 DECLINED your contract renewal request."]
);

/* ─── 861 · Ana sayfa kartı: maç yokken (yeni sezon / lig haftası), takımsız oyuncu sloganları ─── */
Object.assign(window.I18N.en, {
  "Yeni sezon": "New season",
  "Takımın sahibi ol, kuralları sen koy.": "Own the club, make the rules.",
  "Kadroya katıl, hemen sahaya çık.": "Join a squad, hit the pitch right away."
});
window.I18N_PATTERNS.en.unshift(
  [/^Lig (\d+)\. hafta$/, "League · Week $1"]
);

/* ─── 863 · Ekipman alımı seviye sınırı, pazar ilanı en düşük fiyat ─── */
window.I18N_PATTERNS.en.unshift(
  [/^Seviye (\d+) Gerekli$/, "Level $1 Required"],
  [/^Ekipman satın almak için (\d+)\. seviyeye ulaşmalısın\. Şu anki seviyen: (\d+)\.$/, "You need to reach level $1 to buy equipment. Your current level: $2."],
  [/^(❌ )?Ekipman satın almak için (\d+)\. seviyeye ulaşmalısın\.$/, "$1You need to reach level $2 to buy equipment."],
  [/^Satış Fiyatı \(en az (\d+) 💎\)$/, "Sale Price (min. $1 💎)"],
  [/^(❌ )?En düşük fiyat (\d+) 💎\.$/, "$1Minimum price is $2 💎."]
);

/* ─── 864 · Takım değişikliği cezası (24 saat) ─── */
Object.assign(window.I18N.en, {
  "Takım değişikliği cezası": "Team change ban",
  "Takım değişikliği cezası · resmi maçlarda oynayamaz": "Team change ban · cannot play official matches"
});
window.I18N_PATTERNS.en.unshift(
  [/^(.+?) takımından ayrılmak istediğine emin misin\?\s+İstediğin zaman tekrar bir takıma katılabilirsin veya satın alabilirsin\.\s+Ayrıldıktan sonra 24 saat resmi maçlarda oynayamazsın\.$/, "Are you sure you want to leave $1?\n\nYou can join or buy a team again at any time.\n\nAfter leaving, you can’t play official matches for 24 hours."],
  [/^🟪 (.+?) takım değişikliği cezalı — (.+?) sonra oynayabilir$/, "🟪 $1 has a team change ban — can play in $2"]
);

/* ─── 878 · Ayarlar › E-posta ─── */
Object.assign(window.I18N.en, {
  "Ekle": "Add",
  "Bu e-posta adresi geçerli değil. Kontrol edip tekrar yaz.": "This e-mail address isn't valid. Check it and try again.",
  "Bunu mu demek istedin?": "Did you mean this?",
  "Şu an e-posta gönderilemiyor. Daha sonra tekrar dene.": "E-mails can't be sent right now. Try again later.",
  "Bu zaten kayıtlı e-postan.": "This is already your saved e-mail.",
  "Teklifi Gönder": "Send Offer",
  "Sözleşme süresince takımda kalır.": "Stays with the team for the length of the contract.",
  "İstediği zaman ayrılabilir.": "Can leave at any time.",
  "Transfer dönemi kapalı. Sözleşmeli oyuncu yalnız transfer günlerinde alınabilir (16–18 ve 34–40. gün).": "The transfer window is closed. Contracted players can only be signed on transfer days (days 16–18 and 34–40).",
  "Satıcı takım kasasına": "To the selling club's treasury",
  "Onay bağlantısı yeni adresine gönderildi.": "A confirmation link has been sent to your new address.",
  // 894 — oyun tarzı
  "Oyun Tarzı": "Play Style",
  "Sakin": "Composed",
  "Agresif": "Aggressive",
  "Teknik": "Technical",
  "Yüksek Tempo": "High Tempo",
  "Güçlü": "Powerful",
  "Baskı altında karar": "Decisions under pressure",
  "Faul riski": "Foul risk",
  "Sakatlık riski": "Injury risk",
  "Yorulma": "Fatigue",
  "Kilit pas / asist": "Key pass / assist",
  "İlk dokunuş": "First touch",
  "İkili mücadele": "Duels",
  "Topsuz koşu / kontra": "Off-ball runs / counters",
  "Şut fırsatı": "Shooting chances",
  "Maç içi yorulma": "In-match fatigue",
  "Maç sonrası yorgunluk": "Post-match fatigue",
  "Topu koruma": "Shielding the ball",
  "Patlayıcı hız / çalım": "Acceleration / dribbling",
  "Bir sonraki maçtan itibaren geçerli olur": "Takes effect from the next match",
  "Oyun tarzı kaydedildi": "Play style saved",
  // 896 — CSC News yeni sezon
  "YENİ SEZON": "NEW SEASON"
});

/* 900 — açık artırma */
Object.assign(window.I18N.en, {
  "Açık Artırma": "Auction",
  "Açık artırma": "Auction",
  "Süre dolunca en yüksek teklifi veren takımı alır ve kaptan olur.": "When time runs out, the highest bidder gets the team and becomes captain.",
  "Kaptanlar açık artırmaya katılamaz — açık artırmaları izleyebilirsin.": "Captains can't take part in auctions — you can still watch them.",
  "Sözleşmeli oyuncular açık artırmaya katılamaz — açık artırmaları izleyebilirsin.": "Players under contract can't take part in auctions — you can still watch them.",
  "Hesabın engelli.": "Your account is banned.",
  "Şu anda teklif veremezsin.": "You can't bid right now.",
  "Teklif vermek için giriş yapmalısın.": "You need to sign in to bid.",
  "Öndesin": "You lead",
  "Teklifin geçildi": "Outbid",
  "İncele": "View",
  "İzle": "Watch",
  "Teklif ver": "Bid",
  "Henüz teklif yok — ilk teklifi sen ver": "No bids yet — be the first",
  "Teklif": "Bids",
  "Son 5 teklif": "Last 5 bids",
  "Önde": "Leading",
  "Henüz teklif yok. Başlangıç fiyatıyla ilk teklifi verebilirsin.": "No bids yet. You can place the first bid at the starting price.",
  "Teklifin": "Your bid",
  "Teklif ettiğin elmas ayrılır; teklifin geçilirse hemen iade edilir. Son 2 dakikada gelen teklif süreyi 2 dakika uzatır.": "The diamonds you bid are held; if you're outbid they're refunded at once. A bid in the last 2 minutes extends the time by 2 minutes.",
  "Teklif ettiğin elmas ayrılır; teklifin geçilirse hemen iade edilir.": "The diamonds you bid are held; if you're outbid they're refunded at once.",
  "Teklif verilemez": "Can't bid",
  "Kaptanlar açık artırmaya katılamaz.": "Captains can't take part in auctions.",
  "Sözleşmeli oyuncular açık artırmaya katılamaz.": "Players under contract can't take part in auctions.",
  "Bu açık artırma sona erdi.": "This auction has ended.",
  "En yüksek teklif zaten senin.": "You already have the highest bid.",
  "Teklif çok yüksek.": "The bid is too high.",
  "Bağlantı hatası, tekrar dene.": "Connection error, try again.",
  "Teklifin verildi — öndesin!": "Bid placed — you're in the lead!",
  "Bu takım açık artırmada.": "This team is up for auction."
});
window.I18N_PATTERNS.en.unshift(
  [/^Zaten (.+?) açık artırmasında öndesin\.$/, "You're already leading the $1 auction."],
  [/^([\d.]+) teklif$/, "$1 bids"],
  [/^En az ([\d.]+) 💎 teklif verebilirsin\.$/, "Minimum bid: $1 💎."],
  [/^Teklifin Geçildi — (.+)$/, "Outbid — $1"],
  [/^Teklifin Düştü — (.+)$/, "Bid Withdrawn — $1"],
  [/^Yeniden Öndesin — (.+)$/, "Leading Again — $1"],
  [/^Açık Artırmayı Kazandın — (.+)$/, "You Won the Auction — $1"],
  [/^Açık Artırma İptal Edildi — (.+)$/, "Auction Cancelled — $1"],
  [/^Takımdan Çıkarıldın — (.+)$/, "Removed from the Team — $1"],
  [/^(.+?) açık artırmasında teklifin geçildi\.$/, "Your bid in the $1 auction was outbid."],
  [/^• ([\d.]+) 💎 cüzdanına iade edildi\.$/, "• $1 💎 was refunded to your wallet."],
  [/^• En yüksek teklif artık ([\d.]+) 💎\.$/, "• The highest bid is now $1 💎."],
  [/^Kaptan olduğun için (.+?) açık artırmasındaki teklifin düştü\.$/, "You became a captain, so your bid in the $1 auction was withdrawn."],
  [/^Sözleşme imzaladığın için (.+?) açık artırmasındaki teklifin düştü\.$/, "You signed a contract, so your bid in the $1 auction was withdrawn."],
  [/^(.+?) açık artırmasındaki teklifin düştü\.$/, "Your bid in the $1 auction was withdrawn."],
  [/^Öndeki teklif düştü; ([\d.]+) 💎 teklifinle (.+?) açık artırmasında yeniden öndesin\.$/, "The leading bid was withdrawn; with your $1 💎 bid you're leading the $2 auction again."],
  [/^• ([\d.]+) 💎 cüzdanından ayrıldı; teklifin geçilirse iade edilir\.$/, "• $1 💎 was held from your wallet; it's refunded if you're outbid."],
  [/^(.+?) artık senin! Açık artırmayı ([\d.]+) 💎 teklifle kazandın ve takımın kaptanı oldun\.$/, "$1 is yours! You won the auction with a $2 💎 bid and became the team's captain."],
  [/^• Kadro, taktik ve kasa yetkileri artık sende\.$/, "• Squad, tactics and treasury permissions are now yours."],
  [/^(.+?) açık artırmayı kazandı ve yeni kaptan oldu\.$/, "$1 won the auction and became the new captain."],
  [/^(.+?) açık artırması iptal edildi\.$/, "The $1 auction was cancelled."],
  [/^(.+?) takımı yeni kaptana satıldı; kadroda yer açmak için takımdan çıkarıldın\.$/, "$1 was sold to a new captain; you were removed from the team to make room in the squad."],
  [/^• Sözleşmen sona erdi\.$/, "• Your contract has ended."],
  [/^• Serbest oyuncusun, hemen yeni bir takıma katılabilirsin\.$/, "• You're a free agent and can join a new team right away."],
  [/^(.+?) yeni kaptana yer açmak için takımdan çıkarıldı\.$/, "$1 was removed from the team to make room for the new captain."],
  [/^(.+?) açık artırmada (.+?) takımını aldı, takımdan ayrıldı\.$/, "$1 won $2 at auction and left the team."],
  [/^(.+?) açık artırmayı kazandı ve takımın yeni kaptanı oldu\.$/, "$1 won the auction and is the team's new captain."],
  [/^Takımın Açık Artırmada — (.+)$/, "Your Team Is Up for Auction — $1"],
  [/^(\d+) gün üst üste oyuna girmediğin için (.+?) takımın 3 gün boyunca açık artırmaya çıktı\.$/, "You didn't log in for $1 days in a row, so your team $2 is up for auction for 3 days."],
  [/^• Alan olursa yeni kaptan o olur; alan olmazsa kaptanlığın düşer\.$/, "• If someone wins it, they become the new captain; if nobody does, you lose the captaincy."],
  [/^• Her iki durumda da takımda üye olarak kalırsın\.$/, "• Either way, you stay in the team as a member."],
  [/^Kaptan (.+?) (\d+) gün üst üste oyuna girmediği için (.+?) 3 gün boyunca açık artırmada\.$/, "Captain $1 didn't log in for $2 days in a row, so $3 is up for auction for 3 days."],
  [/^• Sözleşmeli olsan da kendi takımın için teklif verebilirsin\.$/, "• Even under contract, you can bid for your own team."],
  [/^• Alan olmazsa kaptanlık kurala göre devredilir\.$/, "• If nobody wins it, the captaincy passes on by the usual rule."],
  [/^(\d+) gün içinde girmezsen (.+?) takımın 3 gün boyunca açık artırmaya çıkar; alan olmazsa kaptanlığın düşer\.$/, "If you don't log in within $1 days, your team $2 goes up for auction for 3 days; if nobody wins it, you lose the captaincy."],
  [/^Takımın Satıldı — (.+)$/, "Your Team Was Sold — $1"],
  [/^Oyuna girmediğin için açık artırmaya çıkan (.+?) takımını (.+?) aldı ve yeni kaptan oldu\.$/, "$1 went up for auction because you weren't logging in; $2 won it and is the new captain."],
  [/^• Takımda üye olarak kalmaya devam ediyorsun\.$/, "• You stay in the team as a member."]
);

/* 901 — kalan maaş */
window.I18N_PATTERNS.en.unshift(
  [/^• Kalan maaşın ([\d.]+) € takım kasasından ödendi\.$/, "• Your remaining salary of $1 € was paid from the team treasury."]
);

/* 903 — enerji paketi */
Object.assign(window.I18N.en, {
  "Enerji Paketi": "Energy Pack",
  "Günlük enerjine eklenir": "Added to your daily energy",
  "Doldu": "Full",
  "Enerjin": "Your energy",
  "Bugünlük hakkın doldu": "Daily limit reached"
});
window.I18N_PATTERNS.en.unshift(
  [/^1 paket$/, "1 pack"],
  [/^(\d+) paket$/, "$1 packs"],
  [/^\+(\d+) Enerji$/, "+$1 Energy"],
  [/^\+(\d+) enerji eklendi$/, "+$1 energy added"],
  [/^Günlük hak ve kalan enerji (.+) sonra yenilenir$/, "Daily limit and leftover energy reset in $1"]
);

/* 909 — koltuk seçimi + mevki ücreti */
Object.assign(window.I18N.en, {
  "Yeni koltuk hangi mevkiye açılsın?": "Which position should the new seat be for?",
  "Açılmış koltukları düzenle": "Edit unlocked seats",
  "Koltukları Düzenle": "Edit Seats",
  "Açılan koltuk": "Unlocked seats",
  "❌ Bu mevkide koltuk sınırına ulaşıldı.": "❌ This position has reached its seat limit.",
  "❌ Bu mevkide oyuncu oturan koltuk kaldırılamaz.": "❌ A seat with a player in it can't be removed.",
  "Geçiş ücreti mevki uzaklığına göre": "The fee depends on the distance between positions:",
  ". Yeteneklerin olduğu gibi korunur.": ". Your attributes stay as they are.",
  "✅ Koltuklar güncellendi": "✅ Seats updated"
});
window.I18N_PATTERNS.en.unshift(
  [/^(\d+) Diamond$/, "$1 Diamonds"],
  [/^Yetersiz Diamond! Mevki değişimi (\d+) 💎\.$/, "Not enough diamonds! A position change costs $1 💎."]
);

/* 910 — takım adı uzantısı */
Object.assign(window.I18N.en, {
  "Takım Adı": "Team Name",
  "Takım adı": "Team name",
  "Şu anki ad:": "Current name:",
  "Kelime": "Word",
  "Kısaltma": "Abbreviation",
  "İlk seçim ücretsiz": "First choice is free",
  "kasadan": "from the treasury",
  "✅ Takım adı güncellendi": "✅ Team name updated",
  "❌ Takım kasasında yeterli Diamond yok.": "❌ Not enough diamonds in the team treasury.",
  "⚠️ Takım adını yalnız kaptan değiştirebilir.": "⚠️ Only the captain can change the team name.",
  "❌ Kaydedilemedi, tekrar dene.": "❌ Couldn't save, try again."
});

/* 911 — Kaptanlık Puanı */
Object.assign(window.I18N.en, {
  "Kaptanlık Puanı": "Captain Points",
  "KAPTANLIK PUANI": "CAPTAIN POINTS",
  "Kaptanlık puanı": "Captain points",
  "Kaptanlık puanın": "Your captain points",
  "Ödeme:": "Payment:",
  "Bu gece sıfırlanır": "Resets tonight",
  "Sezon sonunda sıfırlanır.": "Resets at the end of the season.",
  "Hesaba eklendi": "Added to account",
  "Ödenen elmas ve kaptanlık puanı iade edilmez.": "Diamonds and captain points paid are non-refundable.",
  "Haftalık yarışlar": "Weekly races",
  "Sezon sonu sıfırlama": "Season-end reset",
  "Takım satın alma (sistem)": "Team purchase (system)",
  "Haftalık yarışlardan kaptanlık puanı kazandın.": "You earned captain points from the weekly races.",
  "Her yarışta sıralamadaki yerine göre 100 puana kadar kaptanlık puanı kazanırsın; birinci 100 alır. Üç yarışın puanı toplanır, haftada en fazla 300.": "In each race you earn up to 100 captain points based on your rank; first place gets 100. The three races add up, up to 300 a week.",
  "Puan yarış bitince kendiliğinden hesabına yazılır.": "Points are credited automatically when the race ends.",
  "Sistemin yönettiği takımları alırken 1 puan 1 elmas yerine geçer; yetmeyen kısım elmasla tamamlanır.": "When buying system-run teams, 1 point counts as 1 diamond; any shortfall is paid in diamonds.",
  "Kullanılmayan kaptanlık puanları sezonun 40. günü bitince, yeni sezon başlarken sıfırlanır.": "Unused captain points reset when day 40 of the season ends, as the new season starts."
});
window.I18N_PATTERNS.en.unshift(
  [/^Sezon sonunda sıfırlanır · (\d+) gün$/, "Resets at season end · $1 days"],
  [/^Bakiye ([\d.]+)$/, "Balance $1"],
  [/^Kaptanlık Puanı — \+(\d+)$/, "Captain Points — +$1"],
  [/^Kaptanlık Puanı · (.+)$/, "Captain Points · $1"]
);

/* 912 — kupa müzesi + kaptanlık puanı bilgisi */
Object.assign(window.I18N.en, {
  "KUPA MÜZESİ": "TROPHY MUSEUM",
  "Her yarışta ilk 100 sıraya kaptanlık puanı verilir: birinci 100, ikinci 90, üçüncü 80, dördüncü 70 … yüzüncü 10 puan alır. Üç yarışın puanı toplanır, haftada en fazla 300.": "In each race the top 100 earn captain points: 1st gets 100, 2nd 90, 3rd 80, 4th 70 … 100th 10 points. The three races add up, up to 300 a week."
});

/* 913 — kaptanlar sıralaması */
Object.assign(window.I18N.en, {
  "Kaptanlar": "Captains",
  "KAPTANLAR": "CAPTAINS",
  "Liderler ve kupalar": "Leaders and trophies",
  "Kaptan Puanı": "Captain Score",
  "Kupa Sayısı": "Trophies",
  "kupa": "trophies",
  "En İyi 100 Kaptan — kaptanken kazanılanlar": "Top 100 Captains — earned while captain",
  "Henüz sıralamada kaptan yok": "No captains ranked yet",
  "Kaptan Sıralaması — Kurallar": "Captain Ranking — Rules",
  "Lig Sıralaması — Kurallar": "League Ranking — Rules",
  "Kaptanlık yarışı": "Captaincy race",
  "Championship · EURO": "Championship · EURO",
  "Kaptanken (milli takımda teknik direktörken) kazanılanlar kariyer boyunca birikir; takım değişince silinmez.": "Everything earned as captain (or as national team head coach) adds up over the career and is kept when you change teams.",
  "Avrupa kupalarında ve EURO'da Son 32, Son 16, Çeyrek Final, Yarı Final ve Final'e her çıkış, o kupanın bir galibiyeti kadar puan verir.": "In European cups and the EURO, every advance to the Round of 32, Round of 16, quarter-final, semi-final and final is worth one win in that cup.",
  "Kaptanken kazanılan kaptanlık puanının onda biri eklenir.": "One tenth of the captain points earned while captain is added.",
  "Sıralama 30 dakikada bir güncellenir.": "The ranking updates every 30 minutes."
});

/* 917 — Pro görevler notu (emojisiz) */
Object.assign(window.I18N.en, {
  "Pro görevler oyunun en büyük zaferleri — şampiyonluklar ve milli takım. Tek seferlik, kalıcı.": "Pro missions are the game’s biggest achievements — titles and the national team. One-off and permanent."
});

/* 923 — Ayarlar: emojisiz düğme adı, kısaltılmış destek notu */
Object.assign(window.I18N.en, {
  "Şikayet Bildir": "Report a Problem",
  "Şikayet, istek ve taleplerin admine iletilir.": "Your complaints, requests and suggestions go to the admin."
});

/* 931 — kulüp mevki kontenjanı kalktı: dolu bot kaptanlı takım uyarısı */
Object.assign(window.I18N.en, {
  "Bu takımda yer yok, sadece satın alınabilir.": "There is no room in this team, it can only be bought.",
  "⛔ Bu takımda yer yok, sadece satın alınabilir.": "⛔ There is no room in this team, it can only be bought."
});

/* 932 — Transfer: Takım Arıyorum / Futbolcu Arıyorum ilanları, ana sayfa İlan Ver */
Object.assign(window.I18N.en, {
  "Takım Arıyorum": "Looking for a Team",
  "Futbolcu Arıyorum": "Looking for Players",
  "Takım arayan oyuncular.": "Players looking for a team.",
  "Oyuncu arayan takımlar.": "Teams looking for players.",
  "Oyuncu ara...": "Search players...",
  "Takım ara...": "Search teams...",
  "İlan Ver": "Post a Listing",
  "İlanın": "Your listing",
  "Takımının ilanı": "Your team's listing",
  "Aranan": "Wanted",
  "En az OVR": "Min OVR",
  "Boş koltuk": "Open spots",
  "İlan yok.": "No listings.",
  "Takım Arıyorum İlanı": "Looking for a Team Listing",
  "Futbolcu Arıyorum İlanı": "Looking for Players Listing",
  "Aranan mevki": "Positions wanted",
  "İlanı Yayınla": "Publish Listing",
  "Kaptan takıma katarsa takım kasasından cüzdanına geçer.": "If a captain signs you, it is paid from the team treasury into your wallet.",
  "Öde ve Kat": "Pay & Sign",
  "İlan yayınlandı": "Listing published",
  "İlan kaldırıldı": "Listing removed",
  "Geçersiz değer.": "Invalid value.",
  "Bu ilan artık yok.": "This listing is no longer available.",
  "Şartı karşılamıyorsun.": "You don't meet the requirement.",
  "Takım kasasında yeterli bakiye yok.": "Not enough funds in the team treasury.",
  "İlan ver, takımlar seni bulsun.": "Post a listing, let teams find you.",
  "Oyunun sosyal ağı. Paylaşım yap, oyuncuları takip et.": "The game's social network. Post and follow players."
});

/* 934 — CSC Media: yorumlar, ⋯ menü Profil, paylaşım kutusu */
Object.assign(window.I18N.en, {
  "Aklından ne geçiyor?": "What's on your mind?",
  "Yorumlar": "Comments",
  "Henüz yorum yok.": "No comments yet.",
  "Yorum ekle…": "Add a comment…",
  "Bu gönderiye zaten yorum yaptın.": "You already commented on this post.",
  "Yorum gönderilemedi": "Could not send comment",
  "Yorum silinemedi": "Could not delete comment",
  "Yorumu şikayet et": "Report comment",
  "Yorumu sil": "Delete comment",
  "Bağlantı hatası": "Connection error",
  "Profil": "Profile"
});
window.I18N_PATTERNS.en.push([/^(\d+) yorumun tümünü gör$/, "View all $1 comments"]);

/* 934e — takım kasasına bağış 10. seviyeden itibaren */
Object.assign(window.I18N.en, {
  "Bağış için 10. seviye gerekli.": "Level 10 is required to donate.",
  "10. seviye gerekli": "Level 10 required",
  "Oyuncular cüzdanından kasaya € ve elmas koyar": "Players put € and diamonds into the treasury from their wallet"
});

/* 937 — gelen kutusu: haftalık yarışlar ve maç sonu tek mesaj */
Object.assign(window.I18N.en, {
  "Sonuçlandı": "Finished",
  "Katılmadın": "Did not take part",
  "Elmas ödülü": "Diamond reward",
  "Haftalık Yarışlar": "Weekly Races",
  "Haftalık yarışlar sonuçlandı": "Weekly races are over",
  "Bir sonraki lig maçında oynayamazsın": "You can’t play in the next league match",
  "Bir sonraki milli maçta oynayamazsın": "You can’t play in the next national-team match",
  "İyileşene kadar maçlarda oynayamazsın": "You can’t play until you recover",
  "Haftalık yarışlarda sıran, kaptanlık puanın ve elmas ödülün.": "Your rank, captaincy points and diamond reward in the weekly races."
});

// 939 — Sonuçlar sayfası (emojisiz metinler)
Object.assign(window.I18N.en, { "Ülke Seç": "Choose Country", "Klasman Seç": "Choose Division", "Turnuva Seç": "Choose Tournament", "Oyuncu Reytingleri": "Player Ratings", "Canlı Olaylar": "Live Events", "Henüz önemli olay yok": "No key events yet", "Devre arası — oyuncular dinleniyor.": "Half time — the players are resting.", "Maç başlamayı bekliyor...": "Waiting for kick-off...", "Maç yeni başladı, takımlar tempoyu yakalıyor.": "The match has just started; the teams are finding their rhythm.", "İlk yarı — temkin ve gözlem dönemi.": "First half — a cautious, watchful spell.", "İlk yarı sonu yaklaşıyor, baskılar artıyor.": "The end of the first half is near and the pressure is building.", "İkinci yarı — taktiksel hamleler yapılıyor.": "Second half — tactical moves are being made.", "Son düzlük — her saniye değerli.": "The final stretch — every second counts.", "Önceki gün": "Previous day", "Sonraki gün": "Next day" });

// 940b — düello enerji ödülü (kurallar, antrenman bilgisi)
Object.assign(window.I18N.en, { "Puan, Enerji ve Hak": "Points, Energy and Limits", "Galibiyet, beraberlik ve mağlubiyet enerjisi. Düello bitince enerjine eklenir ve günlük enerji sınırını aşabilir. Hiçbir seçim yapmayan oyuncu enerji almaz.": "Energy for a win, draw and loss. It's added to your energy when the duel ends and can go above your daily energy cap. A player who makes no picks at all gets no energy.", "Galibiyet, beraberlik ve mağlubiyet enerjisi. Maç bitince enerjine eklenir ve günlük enerji sınırını aşabilir. Maçtan çıkan ya da üst üste 3 sırasını kaçıran oyuncu enerji almaz.": "Energy for a win, draw and loss. It's added to your energy when the match ends and can go above your daily energy cap. A player who leaves the match or misses 3 turns in a row gets no energy.", "Takım arkadaşınla düello yalnız eğlence içindir: puan ve enerji verilmez, günlük hakkından düşmez.": "A duel with a teammate is just for fun: no points or energy, and it doesn't count toward your daily duels.", "Takım arkadaşınla FİSKE yalnız eğlence içindir: puan ve enerji verilmez, günlük hakkından düşmez. Taşlar ev ve deplasman formasıyla ayrılır.": "FİSKE with a teammate is just for fun: no points or energy, and it doesn't count toward your daily limit. The pucks use home and away kits.", "Düello oynayarak da enerji kazanırsın: galibiyet 3, beraberlik 2, mağlubiyet 1. Bu enerji günlük tavanın üstüne de eklenir.": "You also earn energy from duels: 3 for a win, 2 for a draw, 1 for a loss. This energy can go above your daily cap." });

/* 943 — Gelişim: Mevki Çalış · Özel Yetenek */
Object.assign(window.I18N.en, {
  "Mevki Çalış": "Position Training",
  "Özel Yetenek": "Special Ability",
  "Mevkilerin": "Your positions",
  "Ana": "Main",
  "2. mevki": "2nd position",
  "3. mevki": "3rd position",
  "Ana mevki": "Main position",
  "Çalışılabilir": "Can be trained",
  "mevkisi açıldı.": "position unlocked.",
  "Dizilişte bu mevkide cezasız oynarsın.": "You can play here in the lineup without a penalty.",
  "2. mevki çalışılıyor": "Training 2nd position",
  "3. mevki çalışılıyor": "Training 3rd position",
  "Hemen Bitir": "Finish now",
  "2. mevki · çalışılabilir": "2nd position · available",
  "3. mevki · çalışılabilir": "3rd position · available",
  "Önce yanındaki mevkiyi aç": "Unlock the neighbouring position first",
  "Özel Yeteneklerin": "Your special abilities",
  "1. yetenek": "1st ability",
  "2. yetenek": "2nd ability",
  "3. yetenek": "3rd ability",
  "1. yetenek · çalışılabilir": "1st ability · available",
  "2. yetenek · çalışılabilir": "2nd ability · available",
  "3. yetenek · çalışılabilir": "3rd ability · available",
  "1. yetenek çalışılıyor": "Training 1st ability",
  "2. yetenek çalışılıyor": "Training 2nd ability",
  "3. yetenek çalışılıyor": "Training 3rd ability",
  "edinildi": "unlocked",
  "Önce mevkisini aç": "Unlock its position first",
  "Nasıl çalışır": "How it works",
  "Ne kazandırır": "What you get",
  "Bilmen gerekenler": "Good to know",
  "Yeterli paran yok! Gerekli: 2.500 €": "Not enough money! Needed: €2,500",
  "Zaten devam eden bir çalışman var.": "You already have a session in progress.",
  "Çalışma başlatılamadı.": "Could not start the session.",
  "Bitirilemedi.": "Could not finish.",
  "Özel Yetenekler": "Special Abilities",
  "Her çalışma 10 dakika sürer ve barı 1 doldurur.": "Each session takes 10 minutes and fills the bar by 1.",
  "2. mevki 100 bar, 3. mevki 200 bar. Bar dolunca mevki senin olur.": "2nd position 100 bars, 3rd position 200 bars. When the bar is full, the position is yours.",
  "Çalışmayı başlatmak 2.500 €.": "Starting a session costs €2,500.",
  "Hemen Bitir ile kalan her dakika 1": "Finish now: 1 per remaining minute",
  "Sadece sahip olduğun bir mevkiye komşu mevki açılabilir.": "You can only unlock a position next to one you already have.",
  "Ana mevkin dahil en fazla 3 mevki.": "Up to 3 positions including your main one.",
  "Edindiğin mevkide dizilişte cezasız oynarsın.": "You play in an unlocked position without a penalty in the lineup.",
  "Edindiğin her yeni mevki piyasa değerini ve maaşını artırır.": "Every new position you unlock raises your market value and salary.",
  "Antrenmanla aynı anda çalışabilirsin, enerji harcamaz.": "You can train it alongside Training; it uses no energy.",
  "Mevki Değiştir yapsan da edindiğin mevkiler kalır.": "Your unlocked positions stay even if you change your position.",
  "Kaleciler mevki çalışamaz.": "Goalkeepers can’t train positions.",
  "1. yetenek 150 bar, 2. yetenek 200 bar, 3. yetenek 250 bar.": "1st ability 150 bars, 2nd 200 bars, 3rd 250 bars.",
  "Sadece sahip olduğun mevkilerin yeteneklerini alabilirsin. Mevki Çalış ile yeni mevki açtıkça yeni yetenekler gelir.": "You can only take abilities of positions you have. New positions from Position Training bring new abilities.",
  "En fazla 3 yetenek.": "Up to 3 abilities.",
  "Yetenek maçta ilgili an geldiğinde devreye girer.": "The ability kicks in during the match when the moment comes.",
  "Edindiğin her yetenek piyasa değerini ve maaşını artırır.": "Every ability you unlock raises your market value and salary.",
  "Penaltı Avcısı": "Penalty Stopper",
  "Penaltı kurtarma +%15": "Penalty saves +15%",
  "Penaltıda kurtarış şansın artar, seri penaltılar dahil.": "Your chance of saving penalties rises, shootouts included.",
  "Refleks Ustası": "Reflex Master",
  "Yakın kurtarış +%10": "Close-range saves +10%",
  "Yakın mesafeden atılan şutlarda kurtarış şansın artar.": "Your chance of saving close-range shots rises.",
  "Bire Bir Ustası": "One-on-One Master",
  "Bire bir kurtarış +%12": "One-on-one saves +12%",
  "Bire bir pozisyonlarda kurtarış şansın artar.": "Your chance of saving one-on-ones rises.",
  "Hava Hakimi": "Aerial Commander",
  "Hava topu +%12": "High balls +12%",
  "Orta ve kornerlerde topu alma şansın artar.": "Your chance of claiming crosses and corners rises.",
  "Libero Kaleci": "Sweeper Keeper",
  "Kontra başlatma +%10": "Counter starts +10%",
  "Uzun degaj ve oyun kurmayla kontra başlatma şansın artar.": "Your long kicks and distribution start more counter-attacks.",
  "Duvar": "The Wall",
  "Şut bloklama +%12": "Shot blocks +12%",
  "Rakip şutlarını bloklama şansın artar.": "Your chance of blocking opponents’ shots rises.",
  "Hava Kulesi": "Air Tower",
  "Kafa topları +%12": "Headers +12%",
  "Savunmada ve kornerde hücumda kafa toplarında daha etkilisin.": "You win more headers in defence and when attacking corners.",
  "Temiz Müdahale": "Clean Tackler",
  "Müdahale +%8 · Faul −%25": "Tackles +8% · Fouls −25%",
  "Müdahalelerin daha başarılı, faul yapma riskin azalır.": "Your tackles succeed more often and you commit fewer fouls.",
  "Markaj Ustası": "Marking Master",
  "Rakip şutu −%8": "Opponent shots −8%",
  "Markaj yaptığın oyuncunun şut fırsatı azalır.": "The player you mark gets fewer shooting chances.",
  "Bindiren Bek": "Overlapping Back",
  "Orta / asist +%10": "Crosses / assists +10%",
  "Kanattan bindirmelerde orta ve asist şansın artar.": "Overlapping runs on the wing bring more crosses and assists.",
  "Kilit Pas": "Key Passer",
  "Gol pası +%10": "Assists +10%",
  "Gol pası verme şansın artar.": "Your chance of setting up goals rises.",
  "Pres Makinesi": "Pressing Machine",
  "Top kapma +%10": "Ball winning +10%",
  "Pres yaparak top kapma şansın artar.": "Your pressing wins the ball back more often.",
  "Uzaktan Füze": "Long-Range Rocket",
  "Uzaktan gol +%15": "Long-range goals +15%",
  "Ceza sahası dışından gol şansın artar.": "Your chance of scoring from outside the box rises.",
  "Dinamo": "Dynamo",
  "Yorulma −%15": "Fatigue −15%",
  "Maç içinde daha az yorulursun.": "You tire less during the match.",
  "Çalım Kralı": "Dribble King",
  "Çalım +%10": "Dribbles +10%",
  "Çalım başarın artar.": "Your dribbles succeed more often.",
  "Frikik Ustası": "Free-Kick Master",
  "Frikik golü +%20": "Free-kick goals +20%",
  "Takımın frikiklerini sen kullanırsın, frikik golü şansın artar.": "You take your team’s free kicks and score from them more often.",
  "Penaltı golü +%12": "Penalty goals +12%",
  "Takımın penaltılarını sen kullanırsın, penaltı golü şansın artar.": "You take your team’s penalties and score them more often.",
  "Gizli Forvet": "Shadow Striker",
  "Şut fırsatı +%10": "Shooting chances +10%",
  "Ceza sahasına arkadan sızarsın, şut fırsatın artar.": "You arrive late in the box and get more shooting chances.",
  "Bitirici": "Finisher",
  "Bire bir gol +%12": "One-on-one goals +12%",
  "Bire bir pozisyonlarda gol şansın artar.": "Your chance of scoring one-on-ones rises.",
  "Kafa Golcüsü": "Header Specialist",
  "Kafa golü +%12": "Header goals +12%",
  "Kafa vuruşlarında gol şansın artar.": "Your chance of scoring with headers rises."
});

/* 944 — Özel Yetenek dolabı · Mevki Çalış kilidi */
Object.assign(window.I18N.en, {
  "En fazla 3 yetenek kullanabilirsin.": "You can use up to 3 abilities.",
  "Kaydedilemedi.": "Could not be saved.",
  "Önce başladığın mevkiyi tamamla.": "Finish the position you started first.",
  "Her yetenek 200 bar. Bar dolunca yetenek senin olur.": "Each ability takes 200 bars. When the bar is full, the ability is yours.",
  "Sahip olduğun mevkilere uyan tüm yetenekleri alabilirsin. Mevki Çalış ile yeni mevki açtıkça yeni yetenekler gelir.": "You can get every ability that fits your positions. New positions from Position Training bring new abilities.",
  "Aynı anda 3 yetenek kullanırsın. Diğerleri dolapta durur, istediğin zaman değiştirebilirsin.": "You use 3 abilities at a time. The rest stay in the wardrobe and you can swap them whenever you like.",
  "Dolaptan yeteneği sürükleyip slota bırak, slottan dolaba sürükleyince çıkar. Dokunarak da taşıyabilirsin.": "Drag an ability from the wardrobe onto a slot; drag it back to the wardrobe to remove it. A tap moves it too.",
  "Sadece Aktif Slotlardaki yetenekler maçta devreye girer.": "Only abilities in your Active Slots kick in during matches.",
  "Diğer oyuncular profilinde kullandığın yetenekleri görür.": "Other players see the abilities you use on your profile.",
  "Edindiğin ilk 3 yetenek piyasa değerini ve maaşını artırır.": "Your first 3 abilities raise your market value and salary.",
  "Başladığın mevki tamamlanmadan başka bir mevkiye çalışamazsın.": "You can’t train another position until the one you started is complete.",
  "4. yetenek · çalışılabilir": "4th ability · available",
  "4. yetenek çalışılıyor": "Training 4th ability",
  "5. yetenek · çalışılabilir": "5th ability · available",
  "5. yetenek çalışılıyor": "Training 5th ability",
  "6. yetenek · çalışılabilir": "6th ability · available",
  "6. yetenek çalışılıyor": "Training 6th ability",
  "7. yetenek · çalışılabilir": "7th ability · available",
  "7. yetenek çalışılıyor": "Training 7th ability",
  "8. yetenek · çalışılabilir": "8th ability · available",
  "8. yetenek çalışılıyor": "Training 8th ability",
  "9. yetenek · çalışılabilir": "9th ability · available",
  "9. yetenek çalışılıyor": "Training 9th ability",
  "10. yetenek · çalışılabilir": "10th ability · available",
  "10. yetenek çalışılıyor": "Training 10th ability",
  "11. yetenek · çalışılabilir": "11th ability · available",
  "11. yetenek çalışılıyor": "Training 11th ability",
  "12. yetenek · çalışılabilir": "12th ability · available",
  "12. yetenek çalışılıyor": "Training 12th ability",
  "13. yetenek · çalışılabilir": "13th ability · available",
  "13. yetenek çalışılıyor": "Training 13th ability",
  "14. yetenek · çalışılabilir": "14th ability · available",
  "14. yetenek çalışılıyor": "Training 14th ability",
  "15. yetenek · çalışılabilir": "15th ability · available",
  "15. yetenek çalışılıyor": "Training 15th ability",
  "16. yetenek · çalışılabilir": "16th ability · available",
  "16. yetenek çalışılıyor": "Training 16th ability",
  "17. yetenek · çalışılabilir": "17th ability · available",
  "17. yetenek çalışılıyor": "Training 17th ability",
  "18. yetenek · çalışılabilir": "18th ability · available",
  "18. yetenek çalışılıyor": "Training 18th ability",
  "19. yetenek · çalışılabilir": "19th ability · available",
  "19. yetenek çalışılıyor": "Training 19th ability",
  "20. yetenek · çalışılabilir": "20th ability · available",
  "20. yetenek çalışılıyor": "Training 20th ability"
});

/* 945 — Mevki Değiştir: ek mevki */
Object.assign(window.I18N.en, {
  "Sadece komşu mevkiye geçebilirsin.": "You can only switch to a neighbouring position.",
  "Bu mevkiye şu an çalışıyorsun.": "You are training this position right now.",
  "Mevkin değiştirildi.": "Your position has been changed."
});

/* 947 — tek çalışma · çalışmayı iptal et */
Object.assign(window.I18N.en, {
  "Çalışmayı iptal et": "Cancel training",
  "İptal ederseniz tüm çalışma kaybolur, geri alınamaz.": "If you cancel, all progress is lost and cannot be undone.",
  "Çalışma iptal edildi.": "Training cancelled.",
  "Çalışma iptal edilemedi.": "Training could not be cancelled.",
  "Önce başladığın mevkiyi bitir ya da iptal et.": "First finish or cancel the position you started.",
  "Önce başladığın yeteneği bitir ya da iptal et.": "First finish or cancel the ability you started.",
  "Kilitli": "Locked"
});

/* 946 · 948 — maç akışı sahası */
Object.assign(window.I18N.en, {
  "Blokladı": "Blocked",
  "Büyük fırsat": "Big chance",
  "Dışarı": "Wide",
  "Faul kazandı": "Won a foul",
  "Frikik Golü": "Free-kick goal",
  "Kafa Golü": "Header goal",
  "Kilit pas": "Key pass",
  "Korner Golü": "Corner goal",
  "Kritik müdahale": "Crucial tackle",
  "Müthiş kurtarış": "Great save",
  "Ofsayt · gol iptal": "Offside · goal disallowed",
  "Oyun dışı": "Sent off",
  "Pas arası": "Interception",
  "Penaltı Golü": "Penalty goal",
  "Penaltı kurtardı!": "Penalty saved!",
  "Senin golün": "Your goal",
  "Top kaptı": "Won the ball",
  "Uzaklaştırdı": "Cleared",
  "Uzaktan Gol": "Long-range goal",
  "İkiliyi kazandı": "Won the duel"
});

/* 955 — Şifremi Unuttum */
Object.assign(window.I18N.en, {
  "Kayıtlı e-posta adresini gir.": "Enter your registered e-mail address."
});

/* 960 — Kayıt olmadan giriş (misafir) */
Object.assign(window.I18N.en, {
  "Kayıt Olmadan Giriş": "Continue without signing up",
  "Kariyerini Başlat": "Start Your Career",
  "Hesap Oluştur": "Create Account",
  "Hesabın var mı?": "Have an account?",
  "Misafir": "Guest"
});

/* 961 — Takım Mesajı */
Object.assign(window.I18N.en, {
  "Takım Mesajı": "Team Message",
  "Mesajını yaz…": "Write your message…",
  "Mesaj gönderildi": "Message sent",
  "Bugün en fazla 5 takım mesajı gönderebilirsin.": "You can send up to 5 team messages per day.",
  "Takım mesajını yalnız kaptan ve yardımcılar gönderebilir.": "Only the captain and vice-captains can send team messages.",
  "Mesaj gönderilemedi. Tekrar dene.": "Message could not be sent. Try again."
});

/* 963 — Sözleşme sistemi kalktı */
Object.assign(window.I18N.en, {
  "Önerdiği şartlar": "The terms they offer",
  "Bu takıma hemen katılabilirsin. İstediğin zaman ayrılabilirsin (sistem maaşını alırsın).": "You can join this team right away. You can leave whenever you want (you get the system salary).",
  "Bu takımın katılım şartlarını (min yetenek/seviye) karşılamıyorsun. Kaptan onayı için katılım isteği gönder.": "You do not meet this team's entry criteria (min skill/level). Send a join request for captain approval.",
  "🔄 Ara Dönem": "🔄 Interim Period",
  "Bu günlerde lig maçları oynanmaz. Kadronu güçlendirmek, sakat veya formdan düşen oyuncularını toparlamak için sezon ortasında iyi bir fırsattır.": "No league matches are played on these days. A good mid-season chance to strengthen your squad and get injured or out-of-form players back on track.",
  "Lig sezonu sona erdi. Bu dönemde milli takımların katıldığı": "The league season is over. In this period the",
  "Oyuncular istediği zaman katılır, ayrılır": "Players join and leave whenever they want",
  "Artık patron sensin! Kadronu kur, takvime göz at.": "You’re the boss now! Build your squad, check the calendar.",
  "Kasa yeterli olduğunda biriken maaşın sonraki maaş gününde ödenir.": "Once the treasury has enough funds, your owed salary is paid on the next payday.",
  "Gelir artırmak için tesisleri yükselt veya bağış topla.": "To raise income, upgrade facilities or collect donations.",
  "Teklifsiz katılır.": "Joins without an offer."
});

/* 965 — Takım sohbeti · rol satırları */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en; if (!P) return;
  P.unshift(
    [/^(.+?), (.+?)'(?:y?[ıiuü]) yardımcı kaptan yaptı\.$/, "$1 made $2 vice-captain."],
    [/^(.+?), (.+?)'(?:y?[ıiuü]) yardımcılıktan aldı\.$/, "$1 removed $2 as vice-captain."],
    [/^(.+?), (.+?)'(?:y?[ıiuü]) kaptan yaptı\.$/, "$1 made $2 captain."]
  );
})();

/* 967 — Kasa bilgisi · gelir ve gider */
Object.assign(window.I18N.en, {
  "eklenir. Oyuncu maaşları, takım kitleri ve tesis geliştirmeleri finanstan ödenir. Bağış yaparak finansa kişisel destek verebilirsin.": "is added. Player wages, team kits and facility upgrades are paid from the finances. You can support the finances personally by donating."
});

/* 968 — Takım kampı · Çalışkan Takım · maç primi · maaş avansı */
Object.assign(window.I18N.en, {
 "Kamp": "Camp",
 "Takım Kampı": "Team Camp",
 "Milli Kamp": "National Camp",
 "Başlatma": "Start window",
 "Kapanmasına": "Closes in",
 "Açılmasına": "Opens in",
 "Bugünkü kamp kaçırıldı": "Today's camp was missed",
 "Yarın": "Tomorrow",
 "Bugünkü maç": "Today's match",
 "Bugünkü milli maç": "Today's national match",
 "Bugün resmi maç yok": "No official match today",
 "Bugün milli maç yok": "No national match today",
 "Kampı Başlat": "Start Camp",
 "Kamp sürüyor": "Camp in progress",
 "Kamp tamamlandı": "Camp finished",
 "Kampa katıldın": "You joined the camp",
 "Bugünkü maçlara": "For today's matches",
 "3 puan": "3 points",
 "2 puan": "2 points",
 "1 puan": "1 point",
 "İlk saat": "First hour",
 "2. saat": "2nd hour",
 "Son saat": "Last hour",
 "kişi": "players",
 "şimdi": "now",
 "Bu Hafta": "This Week",
 "sıra": "place",
 "Ödül": "Reward",
 "Milli Kadro": "National Squad",
 "Kamp bilgisi alınamadı": "Could not load camp info",
 "Kamp başladı": "Camp started",
 "Kampı günde bir kez kaptan veya yardımcılar başlatır. Ücret takım kasasından ödenir.": "The captain or vice-captains start the camp once a day. The fee is paid from the team treasury.",
 "Kamp, takımın ülkesinin saatiyle 05:00'te açılır ve günün ilk maçına en az 4 saat kala başlatılmalıdır. Başlatılmazsa o günün kampı kaçırılır.": "The camp opens at 05:00 in the team's own country time and must start at least 4 hours before the day's first match. If not started, that day's camp is missed.",
 "Kamp 3 saat sürer. Katılan oyuncu o günün maç veya maçlarına yetenek bonusuyla çıkar: ilk saatte +%6, ikinci saatte +%4, son saatte +%2.": "The camp lasts 3 hours. Players who join play that day's match(es) with a skill bonus: +6% in the first hour, +4% in the second, +2% in the last.",
 "Kamp az da olsa yorar: kondisyon biraz düşer. Dayanıklılığı yüksek oyuncu daha az etkilenir.": "The camp is a little tiring: stamina drops slightly. Players with high durability are affected less.",
 "Haftalık yarışta ilk saatte katılan 3, ikinci saatte 2, son saatte 1 puan kazandırır. Puan kamp bitince yazılır.": "In the weekly race, a first-hour joiner earns 3 points, second hour 2, last hour 1. Points are added when the camp ends.",
 "Haftanın ilk 100 takımına euro ödülü takım kasasına yatar. Birinci takım bir hafta boyunca rozeti taşır.": "The week's top 100 teams receive a euro reward in the team treasury. The winner carries the badge for a week.",
 "Milli kampı T.D. başlatır. Kamp ücretsizdir.": "The national coach starts the national camp. The camp is free.",
 "Kamp, ülkenin kendi saatiyle 05:00'te açılır ve günün ilk milli maçına en az 4 saat kala başlatılmalıdır. Başlatılmazsa o günün kampı kaçırılır.": "The camp opens at 05:00 in the country's own time and must start at least 4 hours before the day's first national match. If not started, that day's camp is missed.",
 "Kamp 3 saat sürer. Katılan oyuncu o günün milli maçına yetenek bonusuyla çıkar: ilk saatte +%6, ikinci saatte +%4, son saatte +%2.": "The camp lasts 3 hours. Joiners play that day's national match with a skill bonus: +6% first hour, +4% second, +2% last.",
 "Kampa milli kadrodaki oyuncular katılabilir. T.D. kimlerin katıldığını görür.": "Players in the national squad can join. The coach sees who joined.",
 "Çalışkan Takım": "Hardest-Working Team",
 "ÇALIŞKAN TAKIM": "HARDEST-WORKING TEAM",
 "Birlikte çalış, kazan": "Train together, win",
 "Takımının sırası": "Your team's rank",
 "Geçen haftanın en çalışkanı": "Last week's hardest-working",
 "Bu hafta henüz kamp yapılmadı": "No camps yet this week",
 "kamp": "camps",
 "Avans": "Advance",
 "Prim yok": "No bonus",
 "Kupa": "Cup",
 "Prim Koy": "Set Bonus",
 "Prim iptal edildi": "Bonus cancelled",
 "Kaptan bu maça prim koymadı": "The captain set no bonus for this match",
 "Oyuna girenler": "Players who played",
 "Maç kadrosu": "Matchday squad",
 "Tüm kadro": "Whole squad",
 "en fazla": "up to",
 "Prim bilgisi alınamadı": "Could not load bonus info",
 "Maç Primi": "Match Bonus",
 "Para birimi": "Currency",
 "Kişi başı prim": "Bonus per player",
 "Kimler alır": "Who gets it",
 "İlk 11 + oyuna giren yedekler": "Starting 11 + subs who came on",
 "İlk 11 + yedekler": "Starting 11 + bench",
 "Maç kadrosunda olmayanlar dahil": "Including players not in the squad",
 "En fazla ödeme": "Maximum payout",
 "Kasa bu primi karşılamıyor": "The treasury can't cover this bonus",
 "Kişi başı tavanı aştın": "You exceeded the per-player cap",
 "Vazgeç": "Cancel",
 "Prim kaydedildi": "Bonus saved",
 "Prim kaldırıldı": "Bonus removed",
 "TALEP EDİLEBİLİR": "AVAILABLE",
 "günlük maaş": "days' wages",
 "SONRAKİ MAAŞ": "NEXT SALARY",
 "Günlük maaş": "Daily wage",
 "Biriken gün": "Days accrued",
 "Bu dönem alınan avans": "Advance taken this period",
 "Tümü": "All",
 "Avans İste": "Request Advance",
 "Talebin kaptanda": "Your request is with the captain",
 "onay bekliyor": "awaiting approval",
 "Talebi Geri Çek": "Withdraw Request",
 "Bu dönemin avansını aldın": "You've taken this period's advance",
 "Henüz biriken maaşın yok": "No wages accrued yet",
 "Avanslarım": "My advances",
 "Henüz avans yok": "No advances yet",
 "Bekleyen talepler": "Pending requests",
 "Bekleyen talep yok": "No pending requests",
 "Avans geçmişi": "Advance history",
 "Onaylandı": "Approved",
 "Reddedildi": "Declined",
 "Maaştan kesildi": "Deducted from salary",
 "Düştü": "Expired",
 "maaşından": "salary",
 "Avans bilgisi alınamadı": "Could not load advance info",
 "Avans talebin kaptana gitti": "Your advance request was sent to the captain",
 "Avans onaylandı": "Advance approved",
 "Avans reddedildi": "Advance declined",
 "Maaş günü geçtiği için talep düştü": "The request expired because payday passed",
 "Maç primi": "Match bonus",
 "Maaş avansı": "Salary advance",
 "Sonuç": "Result",
 "Kapsam": "Scope",
 "Prim alan": "Recipients",
 "Onaylayan": "Approved by",
 "Biriken maaş": "Accrued wages",
 "Kesinti": "Deduction",
 "Taksit tutarı": "Installment",
 "Avans kesintisi": "Advance deduction",
 "Sezon maaşı": "Season salary",
 "Maaş borcu ödemesi": "Owed salary payment",
 "Bunu yalnız kaptan yapabilir": "Only the captain can do this",
 "Milli kampı T.D. başlatır": "The national coach starts the national camp",
 "Maç başladı, prim kilitlendi": "The match started, the bonus is locked",
 "Tutar gir": "Enter an amount",
 "Talep edilebilir tutarı aştın": "You exceeded the available amount",
 "Bekleyen bir talebin var": "You already have a pending request",
 "Kaptan avans alamaz": "The captain cannot take an advance",
 "Talep bulunamadı": "Request not found",
 "Milli kadroda değilsin": "You're not in the national squad",
 "Kamp henüz başlatılamaz": "The camp can't start yet",
 "Bugün kamp yok": "No camp today",
 "Kamp zaten sürüyor": "The camp is already running",
 "Kamp zaten başladı": "The camp has already started",
 "Prim kilitlendi": "Bonus locked"
});
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en; if (!P) return;
  P.unshift(
    [/^(.+?) takım kampını başlattı\. İlk saatte katılan maça \+%6 güçle çıkar\.$/, "$1 started the team camp. Those who join in the first hour play with +6%."],
    [/^Takım kampı tamamlandı: (\d+) oyuncu katıldı, (\d+) puan\.$/, "Team camp finished: $1 players joined, $2 points."],
    [/^Çalışkan Takım yarışını birinci bitirdik! (.+?) kasaya yattı, rozet bir hafta bizde\.$/, "We won the Hardest-Working Team race! $1 went to the treasury and the badge is ours for a week."],
    [/^Çalışkan Takım yarışını (\d+)\. sırada bitirdik: (.+?) kasaya yattı\.$/, "We finished #$1 in the Hardest-Working Team race: $2 went to the treasury."],
    [/^(.+?), (.+?) maçının primini kaldırdı\.$/, "$1 removed the bonus for the $2 match."],
    [/^(.+?) maçının primi kasa yetmediği için iptal edildi\.$/, "The bonus for the $1 match was cancelled: not enough money in the treasury."],
    [/^(.+?) maçının primi ödenmedi: primi alacak en az 5 oyuncu yok\.$/, "The bonus for the $1 match was not paid: fewer than 5 eligible players."],
    [/^(.+?) maçı primi ödendi: (\d+) oyuncuya (.+?) \(toplam (.+?)\)\.$/, "$1 match bonus paid: $3 to $2 players (total $4)."],
    [/^Maç Primi — (.+)$/, "Match Bonus — $1"],
    [/^Maaş Avansı — (.+)$/, "Salary Advance — $1"],
    [/^Avans Talebin Reddedildi$/, "Your Advance Request Was Declined"],
    [/^(.+?) ([\d.]+) € avans talebini onaylamadı\.$/, "$1 did not approve your €$2 advance request."],
    [/^(.+?), (.+?) maçına prim koydu: (.+?) · (oyuna girenler|maç kadrosu|tüm kadro)\.$/, function (m) { var w = { 'galibiyete': "win", 'beraberliğe': "draw", 'mağlubiyete': "loss" }, kp = {"oyuna girenler": "players who played", "maç kadrosu": "matchday squad", "tüm kadro": "whole squad"}; return "$1 set a bonus for the $2 match: ".replace('$1', m[1]).replace('$2', m[2]) + m[3].split(', ').map(function (x) { var s = x.indexOf(' '); return (w[x.slice(0, s)] || x.slice(0, s)) + ' ' + x.slice(s + 1); }).join(', ') + ' · ' + (kp[m[4]] || m[4]) + '.'; }]
  );
})();

/* 968b — prim: sıradaki maçlar */
Object.assign(window.I18N.en, { "Yaklaşan resmi maç yok": "No upcoming official match" });

/* 969 — takım hero bar prim baloncuğu */
Object.assign(window.I18N.en, { "Yaklaşan maçlarda prim yok": "No bonuses for upcoming matches" });

/* 970 — kampa katılanlar baloncuğu */
Object.assign(window.I18N.en, { "Kampa Katılanlar": "Camp Participants" });

/* 971 — Katılım Şartları: talepsiz / talepli giriş */
Object.assign(window.I18N.en, { "Giriş şekli": "Entry type", "Talepsiz": "Open", "Talepli": "By request", "Oyuncular direkt katılır": "Players join directly", "Oyuncular katılma talebi gönderir": "Players send a join request", "Minimum şartlar": "Minimum requirements", "Takıma Gir": "Join Team", "🚀 Takıma Gir": "🚀 Join Team", "📨 Katılma Talebi Gönder": "📨 Send Join Request", "Bu takıma katılma talebiyle girilir. Kaptan onaylarsa takıma katılırsın.": "This team accepts players by join request. If the captain approves, you join the team.", "✓ Kaydedildi": "✓ Saved" });

/* 972 — kamp: takıma yeni gelen 24 saat */
Object.assign(window.I18N.en, { "Katılım": "Participation", "Takım değiştirme cezan bitene kadar kampa katılamazsın": "You can't join the camp until your team-change ban ends", "Kendi isteğiyle ayrılan ya da sözleşmesizken takım değiştiren oyuncu 24 saat kampa katılamaz.": "A player who leaves by choice or changes teams without a contract can't join the camp for 24 hours." });

/* 974 — transfer: Takımlar · Futbolcular · transfer durumu · scout */
Object.assign(window.I18N.en, {"Futbolcular": "Players", "Talep ile": "By request", "Şu an hemen girebileceğin takım yok": "No team you can join right now", "Takım bulunamadı": "No team found", "Min OVR": "Min OVR", "Min seviye": "Min level", "Talep Gönderildi": "Request Sent", "Takıma katıldı": "Added to the team", "Transfer Durumun": "Your Transfer Status", "Teklif gelirse?": "If an offer comes?", "Hemen giderim": "I would go right away", "Muhtemelen giderim": "I would probably go", "Bunu düşünürüm": "I would think about it", "Gitme ihtimalim var": "I might leave", "Çok zayıf ihtimal": "Very unlikely", "Takımımda mutluyum": "Happy at my team", "Bu seçimi senden başka kimse göremez.": "Nobody but you can see this choice.", "Kaydedildi": "Saved", "Scout'u kaptan ve yardımcılar kullanır.": "Scout is used by captains and vice-captains.", "İhtimal": "Likelihood"});

/* 975 — kayıtta takım · ilk 11 şansı · Ligini Seç · transfer tebriği */
Object.assign(window.I18N.en, {"Ligini Seç": "Choose Your League", "Kariyerine bu ülkenin liginde başlarsın.": "You start your career in this country’s league.", "Uyruğun": "Your nationality", "İlk 11 şansın": "Your Starting XI chance", "Çok aranıyor": "In demand", "Kalabalık": "Crowded", "Öneri": "Tip", "Yeni transfer": "New signing", "seni transfer etti!": "signed you!", "Güçlen, ilk 11'e gir, kariyerinde yüksel!": "Get stronger, break into the XI, climb your career!", "Kaptansın. Başka bir takıma geçmek için önce takımını devret ya da sat.": "You’re the captain. To move to another team, first hand over or sell your team.", "Teklif Gönderildi": "Offer Sent", "Antrenmanla güçlen, ilk 11'e gir, takımınla birlikte yüksel. Üst ligler, Avrupa kupaları ve milli takım seni bekliyor!": "Train to get stronger, break into the XI and rise with your team. Higher leagues, European cups and the national team are waiting for you!", "Takım sohbetine uğra, yeni takım arkadaşlarına merhaba de!": "Drop by the team chat and say hi to your new teammates!"});
window.I18N_PATTERNS.en.push(
  [/^Hoş geldin (.+)! Scout ekibimiz seni keşfetti ve (.+) kadrosuna kattı\.$/, "Welcome $1! Our scouts discovered you and $2 signed you."]
);

/* 975d — teklif / istek 24 saat · red mesajı */
Object.assign(window.I18N.en, {"Kalan süre": "Time left", "Süresi doldu": "Expired", "Teklifin süresi doldu (24 saat).": "The offer has expired (24 hours)."});
window.I18N_PATTERNS.en.push(
  [/^Teklif Reddedildi — (.+)$/, "Offer Rejected — $1"],
  [/^(.+), (.+) için yaptığın transfer teklifini reddetti\.$/, "$1 rejected the transfer offer you made for $2."]
);

/* 976 — Düello › Hızlı Eşleş (lobi) */
Object.assign(window.I18N.en, {"Hızlı Eşleş": "Quick Match", "Rakip Aranıyor": "Finding Opponent", "Rakip Bulundu": "Opponent Found", "Başlıyor": "Starting"});
window.I18N_PATTERNS.en.push(
  [/^Lobide (\d+) oyuncu$/, "$1 in lobby"],
  [/^Lobide (\d+) oyuncu bekliyor$/, "$1 players waiting in the lobby"],
  [/^Çevrimiçi (\d+)$/, "Online $1"]
);

/* 977 — kayıt adımları */
Object.assign(window.I18N.en, {"Avatar seç": "Choose an avatar"});


/* 978 — Takımdan Ayrıl: kalan maaş */
window.I18N_PATTERNS.en.unshift(
  [/^(.+?) takımından ayrılmak istediğine emin misin\?\s+İstediğin zaman tekrar bir takıma katılabilirsin veya satın alabilirsin\.\s+Ayrıldıktan sonra 24 saat resmi maçlarda oynayamazsın\.\s+Kalan maaşın yanar\.$/, "Are you sure you want to leave $1?\n\nYou can join or buy a team again at any time.\n\nAfter leaving, you can’t play official matches for 24 hours.\n\nYour remaining salary is forfeited."]
);

/* 980 — sadakat */
Object.assign(window.I18N.en, {"Sadakat": "Loyalty", "Sadakat puanı": "Loyalty score", "Kazandırır": "Earns points", "Kaybettirir": "Loses points", "Takımında geçen her gün": "Every day in your team", "Takımınla oynadığın her resmi maç": "Every official match you play for your team", "Sezonu aynı takımda bitirmek": "Finishing the season in the same team", "Takımdan kendi isteğinle ayrılmak": "Leaving your team by choice", "10 gün dolmadan ayrılmak": "Leaving before 10 days", "5'e iner": "Drops to 5", "3 günden uzun oyuna girmemek": "Not playing for more than 3 days", "−1 / gün": "−1 / day", "Maaşa sadakat primi": "Loyalty bonus on wages", "Takımlara yalnız katılma isteğiyle girer": "Can join teams only by request", "En fazla 150 puan": "Up to 150 points", "Sadakat primi": "Loyalty bonus", "⛔ Sadakatin E: takımlara yalnız katılma isteğiyle girebilirsin.": "⛔ Your loyalty is E: you can join teams only by sending a request.", "⛔ Sadakatin E: bu takıma giremezsin. Kaptanlı bir takıma katılma isteği gönder.": "⛔ Your loyalty is E: you can't join this team. Send a join request to a team with a captain.", "Vefalı": "Faithful", "Aynı takımda 1 sezon kal": "Stay 1 season in the same team", "Kulüp Efsanesi": "Club Legend", "Aynı takımda 5 sezon bitir": "Finish 5 seasons in the same team"});
window.I18N_PATTERNS.en.unshift(
  [/^(.+?) takımından ayrılmak istediğine emin misin\?\s+İstediğin zaman tekrar bir takıma katılabilirsin veya satın alabilirsin\.\s+Ayrıldıktan sonra 24 saat resmi maçlarda oynayamazsın\.\s+Kalan maaşın yanar\.\s+Sadakat puanın (\d+) → (\d+) olur\.$/, "Are you sure you want to leave $1?\n\nYou can join or buy a team again at any time.\n\nAfter leaving, you can’t play official matches for 24 hours.\n\nYour remaining salary is forfeited.\n\nYour loyalty score goes from $2 to $3."],
  [/^(A\+|A|B|C|D) için (\d+) puan$/, "$2 points to $1"],
  [/^Aynı takımda (\d+) gün kal$/, "Stay $1 days in the same team"],
  [/^• Sadakat primi \((.+?) · \+%(\d+)\): (.+)$/, "• Loyalty bonus ($1 · +$2%): $3"]
);

/* 980b — sadakat kartı 5. seviye */
Object.assign(window.I18N.en, {"5. seviyede açılır": "Unlocks at level 5", "Sadakat Kartın Açıldı": "Your Loyalty Card Is Unlocked", "5. seviyeye ulaştın, sadakat kartın açıldı. Başlangıç puanın 20 (D).": "You reached level 5 and your loyalty card is unlocked. Your starting score is 20 (D).", "• Takımında geçen her gün +1": "• Every day in your team +1", "• Takımınla oynadığın her resmi maç +1": "• Every official match you play for your team +1", "• Sezonu aynı takımda bitirmek +10": "• Finishing the season in the same team +10", "• Kendi isteğinle ayrılırsan puanın düşer; 10 gün dolmadan ayrılırsan 5'e iner.": "• Leaving by choice lowers your score; leaving before 10 days drops it to 5.", "• B ve üstünde maaşına sadakat primi eklenir.": "• At B and above, a loyalty bonus is added to your wages.", "Kuralların tamamı için profilindeki Sadakat kutusuna dokun.": "Tap the Loyalty box on your profile for all the rules."});

/* 982 — Takım sohbeti · forma numarası satırı */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en; if (!P) return;
  P.unshift(
    [/^(.+?), (.+?)'(?:n?[ıiuü]n) forma numarasını değiştirdi: (\d+)\s→\s(\d+)$/, "$1 changed $2's shirt number: $3 → $4"],
    [/^(.+?) forma numarasını değiştirdi: (\d+)\s→\s(\d+)$/, "$1 changed their shirt number: $2 → $3"]
  );
})();

/* 984 — Antrenman Takımı */
Object.assign(window.I18N.en, {"ANTRENMAN TAKIMI": "TRAINING TEAM", "Takımca çalış, kazan": "Train together, win", "Bu hafta henüz antrenman yapılmadı": "No training done this week yet", "İlk yarış Cuma başlıyor": "The first race starts on Friday", "Geçen haftanın Antrenman Takımı": "Last week's Training Team", "Bu ödül zaten toplandı.": "This reward has already been collected.", "Ödülü yalnız kaptan ya da yardımcı kaptan toplayabilir.": "Only the captain or a vice-captain can collect the reward.", "Takımın ilk 100 içinde değil, bu hafta ödül yok.": "Your team is not in the top 100, no reward this week.", "Ödül alınamadı, tekrar dene.": "Couldn't collect the reward, try again.", "Takımlar yarışır. Takımdaki oyuncuların bu hafta antrenmana harcadığı enerji takımın puanına eklenir.": "Teams compete. The energy the team's players spend on training this week is added to the team's score.", "Takıma sonradan katılan oyuncunun yalnız katıldıktan sonra yaptığı antrenmanlar sayılır; eski takımında yaptıkları eski takımında kalır.": "For a player who joins later, only the training done after joining counts; training done at the old team stays with the old team.", "Haftanın birincisi, bir sonraki hafta boyunca Antrenman Takımı rozetini taşır; rozet her hafta yeni birinciye geçer.": "The week's winner carries the Training Team badge for the whole next week; the badge passes to the new winner every week.", "Rozeti taşıyan takımın oyuncuları antrenmanlardan %5 fazla yetenek puanı kazanır.": "Players of the team carrying the badge earn 5% more skill points from training.", "Ödül, ödül penceresi içinde toplanmazsa iptal olur.": "If the reward isn't collected within the reward window, it is cancelled.", "Ödülü takımın kaptanı ya da yardımcı kaptanı toplar; elmaslar takım kasasına eklenir. Sonuç, kaptan ve yardımcılara gelen kutusuyla bildirilir.": "The team's captain or a vice-captain collects the reward; the diamonds go to the team treasury. The result is sent to the captain and vices by inbox.", "Antrenman Takımı": "Training Team", "Harcanan enerji": "Energy spent", "Katkı veren oyuncu": "Contributing players", "Kasaya": "To treasury", "Kaptan ya da yardımcı toplar": "Collected by captain or vice", "Toplandı": "Collected", "Antrenman Takımı sonuçlandı": "Training Team finished", "Takımında aktif": "Active in your team", "Antrenman Takımı rozeti": "Training Team badge", "Çalışkan Takım rozeti": "Hard-Working Team badge", "Rozeti taşıyan takımın oyuncuları antrenmanlardan %5 fazla XP kazanır.": "Players of the team carrying the badge earn 5% more XP from training."});
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en; if (!P) return;
  P.unshift(
    [/^💎 \+(\d+) elmas takım kasasına eklendi$/, "💎 +$1 diamonds added to the team treasury"],
    [/^(.+?), Antrenman Takımı ödülünü topladı: (\d+) 💎 kasaya eklendi$/, "$1 collected the Training Team reward: $2 💎 added to the treasury"],
    [/^Takımın Antrenman Takımı yarışını (\d+)\. sırada bitirdi\. Ödülü, ödül penceresi kapanmadan kaptan ya da yardımcı kaptan toplamalı; toplanmazsa yanar\.$/, "Your team finished the Training Team race in place $1. The captain or a vice-captain must collect the reward before the reward window closes; otherwise it is lost."],
    [/^Takımın Antrenman Takımı yarışını (\d+)\. sırada bitirdi\.$/, "Your team finished the Training Team race in place $1."]
  );
})();

/* 985 — Reddedilen teklif / talep beklemesi */
Object.assign(window.I18N.en, {"Teklif Gönderilemez": "Offer Not Allowed", "Bu oyuncu teklifinizi zaten reddetti. 48 saat boyunca tekrar teklif gönderilemez.": "This player has already rejected your offer. No new offer can be sent for 48 hours.", "Talep Gönderilemez": "Request Not Allowed", "Bu takım talebini reddetti. 24 saat boyunca tekrar talep gönderemezsin.": "This team rejected your request. You can't send a new request for 24 hours.", "48 saat boyunca bu oyuncuya yeni teklif gönderilemez.": "No new offer can be sent to this player for 48 hours.", "Bu takıma 24 saat boyunca yeni istek gönderemezsin; başka takımlara başvurabilirsin.": "You can't send this team a new request for 24 hours; you can apply to other teams."});

/* 986 — Takım › Kamp › Antrenman Performansı */
Object.assign(window.I18N.en, {"Antrenman Performansı": "Training Performance", "antrenman": "trainings", "Tümünü gör": "See all", "Daha az göster": "Show less", "Liste, takımdaki oyuncuların bu hafta antrenmanlara harcadığı enerjiyi gösterir.": "The list shows the energy each player on the team has spent on training this week.", "Harcanan her enerji, Antrenman Takımı yarışında takımın puanına eklenir. Takımlar toplam enerjiye göre sıralanır.": "Every point of energy spent is added to the team's score in the Training Team race. Teams are ranked by total energy.", "Oyuncunun yalnız takıma katıldıktan sonra yaptığı antrenmanlar sayılır; eski takımında yaptıkları orada kalır.": "Only training done after a player joins the team counts; training done at the old team stays there.", "Haftanın ilk 100 takımı elmas ödülü kazanır. Ödülü kaptan veya yardımcılar toplar, elmaslar takım kasasına eklenir. Süresinde toplanmayan ödül iptal olur.": "The week's top 100 teams win a diamond reward. The captain or a vice-captain collects it and the diamonds go to the team treasury. A reward not collected in time is cancelled.", "Birinci takım bir hafta boyunca Antrenman Takımı rozetini taşır; oyuncuları antrenmanlardan %5 fazla yetenek puanı kazanır.": "The winning team carries the Training Team badge for a week; its players earn 5% more skill points from training."});

/* 988 — Kaptanlar sekmesi ilk 50 */
Object.assign(window.I18N.en, {"En İyi 50 Kaptan — kaptanken kazanılanlar": "Top 50 Captains — earned while captain"});

/* 990 — Takım › Alt Yapı */
Object.assign(window.I18N.en, {"Alt Yapı": "Academy", "yeni": "new", "Yeni katılım yok": "No new arrivals", "Alt yapıda oyuncu yok": "No players in the academy", "Alt yapıya katılış": "Joined academy", "Son giriş": "Last login", "Son 14 gün antrenman": "Training (last 14 days)", "A Takıma Çıkar": "Promote to First Team", "Alt Yapıdan Gönder": "Release from Academy", "Oyuna yeni katılan oyuncular gerçek kaptanlı takımlarda önce alt yapıya katılır.": "In teams with a real captain, newly joined players start in the academy.", "Alt yapı oyuncusu takımın tüm haklarından yararlanır: tesisler, takım sohbeti, kamp ve haftalık yarışlar.": "Academy players enjoy all team rights: facilities, team chat, camp and weekly races.", "Kaptan ve yardımcılar oyuncuyu A takıma çıkarabilir ya da alt yapıdan gönderebilir.": "The captain and vice-captains can promote a player to the first team or release them from the academy.", "Alt yapı oyuncusu maaş almaz; A takıma çıkınca maaşı başlar. İstediği zaman cezasız ayrılabilir.": "Academy players get no wage; it starts when they are promoted. They can leave at any time without penalty.", "Katıldıktan sonra 2 gün hiç girmeyen alt yapı oyuncusu, yeni gelen oyuncuya yerini bırakır.": "An academy player who doesn't log in for 2 days after joining gives their place to a new arrival.", "Yabancı oyuncu kontenjanı dolu": "Foreign player quota is full", "Bu mevkide yer yok": "No space in this position", "A takıma çıkarıldı": "Promoted to the first team", "Alt yapıdan gönderildi": "Released from the academy", "Bu oyuncu alt yapıdan gönderilsin mi?": "Release this player from the academy?", "Alt yapıya katıldın": "You joined the academy", "alt yapısına yerleştin!": "took you into its academy!", "Kendini burada geliştirebilir veya başka takımlar arayabilirsin.": "You can develop here or look for other teams.", "A takımda": "First team"});
window.I18N_PATTERNS.en.unshift(
  [/^(.+?) alt yapıya katıldı\. Merhaba de!$/, "$1 joined the academy. Say hello!"],
  [/^(.+?) A takıma çıktı\.$/, "$1 was promoted to the first team."],
  [/^(.+?) alt yapıdan gönderildi\.$/, "$1 was released from the academy."],
  [/^(.+?) alt yapıdan ayrıldı, yerini yeni gelen oyuncuya bıraktı\.$/, "$1 left the academy and gave their place to a new arrival."],
  [/^(.+?) alt yapıdan ayrıldı\.$/, "$1 left the academy."]
);

/* 990b — otomatik gelen kutusu mesajları · alt yapıdan ayrılma onayı */
Object.assign(window.I18N.en, {"Kendini burada geliştirebilir veya başka takımlar arayabilirsin. Kaptan ve yardımcıları seni A takıma çıkarabilir; maaşın A takımda başlar.": "You can develop here or look for other teams. The captain and vice-captains can promote you to the first team; your wage starts in the first team.", "• Maaşın A takımda başlar.": "• Your wage starts in the first team.", "Ceza yok; hemen yeni bir takıma katılabilirsin.": "No penalty; you can join a new team right away."});
window.I18N_PATTERNS.en.unshift(
  [/^Alt Yapıya Katıldın — (.+)$/, "You Joined the Academy — $1"],
  [/^Hoş geldin (.+?)! Scout ekibimiz seni keşfetti ve (.+) alt yapısına yerleştirdi\.$/, "Welcome $1! Our scouts discovered you and placed you in the $2 academy."],
  [/^A Takıma Çıktın — (.+)$/, "Promoted to the First Team — $1"],
  [/^Tebrikler! (.+?) seni (.+) A takımına çıkardı\.$/, "Congratulations! $1 promoted you to the $2 first team."],
  [/^Alt Yapıdan Ayrıldın — (.+)$/, "You Left the Academy — $1"],
  [/^(.+) yönetimi seni alt yapıdan gönderdi\.$/, "The $1 management released you from the academy."],
  [/^2 gündür oyuna girmediğin için (.+) alt yapısındaki yerini yeni gelen bir oyuncuya bıraktın\.$/, "Because you haven't played for 2 days, you gave up your place in the $1 academy to a new arrival."],
  [/^(.+?) alt yapısından ayrılmak istediğine emin misin\?\s+Ceza yok; hemen yeni bir takıma katılabilirsin\.$/, "Are you sure you want to leave the $1 academy?\n\nNo penalty; you can join a new team right away."]
);

/* 997 — Pasif kaptan açık artırması 24 saat */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en; if (!P) return;
  P.unshift(
    [/^(\d+) gün üst üste oyuna girmediğin için (.+?) takımın 24 saat boyunca açık artırmaya çıktı\.$/, "You didn't log in for $1 days in a row, so your team $2 is up for auction for 24 hours."],
    [/^Kaptan (.+?) (\d+) gün üst üste oyuna girmediği için (.+?) 24 saat boyunca açık artırmada\.$/, "Captain $1 didn't log in for $2 days in a row, so $3 is up for auction for 24 hours."],
    [/^(\d+) gün içinde girmezsen (.+?) takımın 24 saat boyunca açık artırmaya çıkar; alan olmazsa kaptanlığın düşer\.$/, "If you don't log in within $1 days, your team $2 goes up for auction for 24 hours; if nobody wins it, you lose the captaincy."]
  );
})();

/* 999 — Takım sohbeti bağış satırı · Kariyer › Takım Geçmişi */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en; if (!P) return;
  var N = function (x) { return Number(String(x).replace(/\./g, '')) || 0; };
  var S = function (x) { return N(x).toLocaleString('en-US'); };
  var D = function (x) { var n = N(x); return S(x) + ' ' + (n === 1 ? 'diamond' : 'diamonds'); };
  P.unshift(
    [/^(.+?) takıma ([\d.]+) € ve ([\d.]+) elmas bağışladı\.$/, function (m) { return m[1] + " donated " + S(m[2]) + " € and " + D(m[3]) + " to the team."; }],
    [/^(.+?) takıma ([\d.]+) elmas bağışladı\.$/, function (m) { return m[1] + " donated " + D(m[2]) + " to the team."; }],
    [/^(.+?) takıma ([\d.]+) € bağışladı\.$/, function (m) { return m[1] + " donated " + S(m[2]) + " € to the team."; }]
  );
  if (window.I18N && window.I18N.en) Object.assign(window.I18N.en, {"Takım Geçmişi": "Team History", "Henüz takım kaydı yok": "No team history yet"});
})();

/* 1000 — Rezerv Takım */
(function () {
  if (window.I18N && window.I18N.en) Object.assign(window.I18N.en, {"Rezerv": "Reserves", "Boş koltuk": "Empty seat", "Kontenjanı Artır": "Increase Quota", "Rezerv Kontenjanı": "Reserve Quota", "koltuk": "seats", "Takım kasası": "Team treasury", "Rezerve Çıkar": "Move to Reserves", "Rezervden Gönder": "Release from Reserves", "Rezerve katılış": "Joined reserves", "Rezerve Gönder": "Send to Reserves", "Rezerv dolu": "Reserves full", "A takımdan": "From first team", "Alt yapıdan": "From academy", "Rezerve çıkarıldı": "Moved to reserves", "Rezerv takıma gönderildi": "Sent to reserves", "Rezervden gönderildi": "Released from reserves", "Kontenjan artırıldı": "Quota increased", "Kasada yeterli elmas ya da euro yok": "Not enough diamonds or euros in the treasury", "Bu oyuncu rezerv takıma gönderilsin mi?": "Send this player to the reserves?", "Bu oyuncu rezervden gönderilsin mi?": "Release this player from the reserves?", "Rezerv takım: kaptan ve yardımcılar alt yapıdan ya da A takımdan oyuncu alabilir. Rezerv oyuncusu maça çıkmaz, maaş almaz; istediği zaman cezasız ayrılabilir.": "Reserves: the captain and vice-captains can bring players up from the academy or down from the first team. Reserve players don't play matches or get a wage, and can leave any time without penalty.", "Rezerv kontenjanı 1 ile başlar; takım kasasından 5'e kadar artırılır.": "The reserve quota starts at 1 and can be raised to 5 with the team treasury.", "• Rezervde maça çıkmazsın; maaşın A takıma dönünce başlar.": "• You don't play matches in the reserves; your wage starts again when you return to the first team."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en; if (!P) return;
  P.unshift(
    [/^(.+?) alt yapıdan rezerv takıma çıktı\.$/, "$1 moved up from the academy to the reserves."],
    [/^(.+?) rezerv takıma alındı\.$/, "$1 was moved to the reserves."],
    [/^(.+?) rezerv takımdan gönderildi\.$/, "$1 was released from the reserves."],
    [/^Rezerv takım kontenjanı (\d+) oldu\.$/, "Reserve quota is now $1."],
    [/^Rezerv Takıma Çıktın — (.+)$/, "Moved Up to the Reserves — $1"],
    [/^Rezerv Takıma Alındın — (.+)$/, "Moved to the Reserves — $1"],
    [/^Rezerv Takımdan Ayrıldın — (.+)$/, "You Left the Reserves — $1"],
    [/^Tebrikler! (.+?) seni (.+) rezerv takımına çıkardı\.$/, "Congratulations! $1 moved you up to the $2 reserves."],
    [/^(.+?) seni (.+) rezerv takımına aldı\.$/, "$1 moved you to the $2 reserves."],
    [/^• Hak ettiğin maaş ödendi: ([\d.]+) €$/, "• Your earned wage was paid: $1 €"],
    [/^(.+) yönetimi seni rezerv takımdan gönderdi\.$/, "The $1 management released you from the reserves."],
    [/^(.+?) rezerv takımından ayrılmak istediğine emin misin\?\s+Ceza yok; hemen yeni bir takıma katılabilirsin\.$/, "Are you sure you want to leave the $1 reserves?\n\nNo penalty; you can join a new team right away."]
  );
})();

/* 1001 — Alt Yapı kontenjanı · rezerv maaş */
(function () {
  if (window.I18N && window.I18N.en) Object.assign(window.I18N.en, {"Alt Yapı Kontenjanı": "Academy Quota", "Yeni kayıtlar boş koltuklara yerleşir": "New sign-ups fill the empty seats", "Dolu · 2 gün girmeyenin yeri yeni gelene verilir": "Full · 2 days inactive loses the seat", "Rezerv takım: kaptan ve yardımcılar alt yapıdan ya da A takımdan oyuncu alabilir. Rezerv oyuncusu maça çıkmaz ama maaş alır; istediği zaman cezasız ayrılabilir.": "Reserves: the captain and vice-captains can bring players up from the academy or down from the first team. Reserve players don't play matches but do get a wage, and can leave any time without penalty.", "• Rezervde maaşın başlar; maçlara A takıma çıkınca oynarsın.": "• Your wage starts in the reserves; you play matches once you move up to the first team.", "• Rezervde maça çıkmazsın; maaşın devam eder.": "• You don't play matches in the reserves; your wage continues."});
})();

/* 1005 — rezerv bilgi satırı */
(function () {
  if (window.I18N && window.I18N.en) Object.assign(window.I18N.en, {"Rezervdekiler maça çıkmaz, maaş alır": "Reserves don't play but get a wage"});
})();

/* 1006 — tesis sıralaması */
(function () {
  if (window.I18N && window.I18N.en) Object.assign(window.I18N.en, {"tesis": "facilities"});
})();

/* 1011 — National Cup */
(function () {
  var S = window.I18N && window.I18N.en, P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (S) Object.assign(S, {"Ülkenin kupası": "The nation's cup", "National Cup 6. sezonda başlıyor · Kura": "National Cup starts in Season 6 · Draw", "Kura sezonun ilk günü çekilir": "The draw takes place on the first day of the season", "1. Tur": "Round 1", "2. Tur": "Round 2", "Bay": "Bye", "Tur atladı": "Through", "Ulusal kupa": "National cup", "• Kupa takım vitrinine eklendi.": "• The trophy has been added to the team showcase."});
  if (P) P.unshift(
    [/^(.+?) National Cup Şampiyonu!$/, function (m) { return 'National Cup Champions: ' + m[1] + '!'; }],
    [/^(.+?) (\d+)\. sezon National Cup şampiyonu oldu\.$/, function (m) { return m[1] + ' won the Season ' + m[2] + ' National Cup.'; }],
    [/^National Cup · (.+)$/, function (m) { return 'National Cup · ' + ((S && S[m[1]]) || m[1]); }]
  );
})();

/* 1016 — Avrupa kontenjanı */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Ülke Puanı — Avrupa kupaları · son 5 sezon": "Country Points — European cups · last 5 seasons", "Kupa Şampiyonu · CON Doğrudan": "Cup Winner · CON Direct", "Avrupa Kontenjanı": "European Quota", "Ülke puanına yalnız Avrupa kupası maçları (Championship, Elite, Convergence) sayılır; lig maçları sayılmaz.": "Only European cup matches (Championship, Elite, Convergence) count towards country points; league matches do not count.", "Galibiyet 2, beraberlik 1 puan; play-off maçlarında yarısı. Gruba kalma: Championship +4, Elite +2, Convergence +1. Her eleme turuna çıkış +1.": "Win 2 points, draw 1; half in play-off matches. Reaching the group stage: Championship +4, Elite +2, Convergence +1. Each knockout round reached +1.", "Ülkenin sezon puanı, kulüplerinin topladığı puanın o sezon Avrupa'da oynayan kulüp sayısına bölünmesiyle bulunur.": "A country's season points are the points earned by its clubs divided by the number of its clubs that played in Europe that season.", "Sezon sonundaki sıralama, ülkenin gelecek sezon Avrupa kupalarına kaç takım göndereceğini belirler. Lig tablosundaki renkler de buna göredir.": "The ranking at the end of the season decides how many teams the country sends to the European cups next season. The colours in the league table follow it too.", "Her çubuk bir takımdır: koyu renk gruba doğrudan, açık renk play-off'tan katılır. Mavi Championship, yeşil Elite, turuncu Convergence.": "Each bar is one team: dark colour enters the group stage directly, light colour enters through the play-off. Blue Championship, green Elite, orange Convergence.", "Ulusal Kupa şampiyonu ligden Avrupa'ya giremezse Convergence'a doğrudan katılır; bu durumda ligden giren son takım dışarıda kalır.": "If the National Cup winner does not qualify for Europe through the league, it enters Convergence directly; in that case the last team qualifying through the league misses out.", "Yalnızca son 5 sezonun puanı sayılır; her yeni sezonda en eski sezon düşer. Sezonların puanını görmek için satıra dokun.": "Only the last 5 seasons count; the oldest season drops out each new season. Tap a row to see the points per season."});
})();

/* 1017 — çubuk renkleri */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Her çubuk bir takımdır: koyu renk gruba doğrudan, açık renk play-off'tan katılır. Mavi Championship, turuncu Elite, yeşil Convergence.": "Each bar is one team: dark colour enters the group stage directly, light colour enters through the play-off. Blue Championship, orange Elite, green Convergence."});
})();

/* 1018 — CSC Media sınırı · teklif uyarıları */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"CSC Media'da 3 saatte bir paylaşım yapabilirsin.": "You can post on CSC Media once every 3 hours.", "CSC Media'da paylaşım ve yorum yapman engellendi.": "You have been blocked from posting and commenting on CSC Media.", "Bu oyuncu teklifinizi zaten reddetti. 24 saat boyunca tekrar teklif gönderilemez.": "This player has already rejected your offer. No new offer can be sent for 24 hours.", "Takımınızın bu oyuncuya bekleyen bir teklifi var. Oyuncu yanıt verene kadar yeni teklif gönderilemez.": "Your team already has a pending offer to this player. No new offer can be sent until the player responds."});
})();

/* 1020 — CSC Media engel etiketi */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Engelli": "Banned"});
})();

/* 1024 — Sıralama Özeti › Ligler alt yazısı */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Ülke puanı": "Country points"});
})();

/* 1025 — Süper Lig lejantı › Ulusal Kupa galibi */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en; if (P) P.unshift([/^Kupa galibi ilk (\d+) dışındaysa: (\d+)\. CON Play-off'a iner, (\d+)\. hakkını kaybeder\.$/, function (m) { return 'If the cup winner is outside the top ' + m[1] + ': ' + m[2] + 'th drops to CON Play-off, ' + m[3] + 'th loses its spot.'; }]);
  if (window.I18N && window.I18N.en) Object.assign(window.I18N.en, {"Ulusal Kupa Galibi · CON Doğrudan": "National Cup Winner · CON Direct"});
})();

/* 1026 — misafir tanıtım afişleri · Futbolcu Oluştur */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Seni bir takım bekliyor": "A team is waiting for you", "Kayıt ol, mevkini seç; seni hemen gerçek oyuncuların olduğu bir takıma yerleştirelim.": "Sign up, pick your position and we'll put you straight into a team of real players.", "Güç antrenmandan gelir": "Strength comes from training", "Her gün antrenman yap, OVR'in yükselsin. İlk 11'e giden yol buradan geçer.": "Train every day and watch your OVR rise. The road to the starting XI starts here.", "Takımınla omuz omuza": "Side by side with your team", "Arkadaşlarınla aynı formayı giy. İstersen kendi takımını al, kuralları sen koy.": "Wear the same shirt as your teammates. Or buy your own team and make the rules.", "Kupalar seni bekliyor": "Trophies are waiting", "Ligde zirveye oyna; Avrupa kupalarında ve National Cup'ta kupa kaldır.": "Fight for the top of the league and lift trophies in the European cups and the National Cup.", "Manşette sen ol": "Make the headlines", "Golün, transferin, kupan… CSC News her gün yazıyor. Sıradaki manşet senin olsun.": "Your goals, your transfers, your trophies… CSC News writes every day. Make the next headline yours.", "Saha dışı da senin": "Your stage off the pitch", "CSC Media'da paylaş, takipçi topla. Maçtan sonra son sözü sen söyle.": "Post on CSC Media and gain followers. After the match, have the last word.", "Futbolcu Oluştur": "Create Player"});
})();

/* 1029 — ana sayfa kartı afişleri (takımsız · maç yok) */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Takıma katıl": "Join a team", "Kadroya katıl, hemen sahaya çık. Kapısı açık takımlar seni bekliyor.": "Join a squad and get on the pitch right away. Open teams are waiting for you.", "Takımın sahibi ol": "Own a team", "Takımını satın al, kaptan sen ol, kuralları sen koy.": "Buy your team, be the captain and make the rules.", "Maç yok, gelişme var": "No match, time to improve", "Antrenman yap, OVR'ini yükselt; sıradaki maçta ilk 11'de sen ol.": "Train, raise your OVR and make the starting XI in the next match.", "Gündemi kaçırma": "Don't miss the news", "Ligde, kupada, transferde neler oluyor? Hepsi CSC News'te.": "What's happening in the league, the cups and the transfer market? It's all on CSC News.", "Taraftarına seslen": "Rally your fans", "CSC Media'da paylaş, maç öncesi takımına destek topla.": "Post on CSC Media and rally support for your team before the match.", "Kupa yolunu izle": "Follow the road to the cup", "Turnuva tablolarına göz at, rakiplerini önceden tanı.": "Check the tournament tables and get to know your rivals in advance."});
})();


/* 1035 — Görev Hattı */
(function () {
  var S = window.I18N && window.I18N.en, P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (S) Object.assign(S, {"GİRİŞ ÖDÜLÜ": "LOGIN BONUS", "GÖREV HATTI": "QUEST LINE", "HER GÜN": "EVERY DAY", "ÖDÜL YOLU": "REWARD PATH", "KAMP": "CAMP", "DÜELLO": "DUEL", "Takım kampına katıl": "Join the team camp", "Takım maçını izle": "Watch the team match", "200 → 450 enerji": "200 → 450 energy", "1 → 10 düello": "1 → 10 duels", "Her gün gir, günün görevlerini bitir.": "Log in every day and finish the day's tasks.", "Bir gün kaçarsa hat baştan başlar.": "Miss a day and the line starts over.", "Hat yalnız takımdayken ilerler.": "The line only advances while you are in a team.", "Ödülleri 10. gün bitmeden topla.": "Collect your rewards before day 10 ends.", "HATTI BAŞLAT": "START THE LINE", "10 GÜN · 10 ÖDÜL": "10 DAYS · 10 REWARDS", "KAZANILAN": "EARNED", "Kampa katıl": "Join the camp", "Takım kampı": "Team camp", "Maçı izle": "Watch the match", "Takımının maçı · 1 dk": "Your team's match · 1 min", "Antrenman yap": "Train", "Düello oyna": "Play duels", "GÜN ÖDÜLÜ": "DAY REWARD", "TOPLA": "COLLECT", "10. GÜN · BÜYÜK ÖDÜL": "DAY 10 · GRAND PRIZE", "25 + Sürpriz Çanta": "25 + Surprise Bag", "HAT TAMAMLANAMADI": "LINE NOT COMPLETED", "Takımdan ayrıldığın için hat durdu.": "The line stopped because you left your team.", "SONLANDIR": "END", "BÜYÜK ÖDÜL": "GRAND PRIZE", "Sürpriz Çanta": "Surprise Bag", "BÜYÜK ÖDÜLÜ AL": "CLAIM GRAND PRIZE", "SÜRPRİZ ÇANTA": "SURPRISE BAG", "Enerji eşyası": "Energy item", "TEPKİ": "REACTION", "HAT DURDU": "LINE STOPPED", "HAT DURAKLADI": "LINE PAUSED", "Takıma katılınca hat kaldığı yerden devam eder.": "Join a team and the line continues where it left off.", "Enerji barına eklendi": "Added to your energy bar", "Süresi uzatıldı": "Duration extended", "Tepkilerine eklendi": "Added to your reactions", "Dolabına eklendi": "Added to your wardrobe", "TAMAM": "OK", "BAŞLA": "START", "Önce bir takıma katıl.": "Join a team first.", "Zaten bir hattın var.": "You already have a line.", "Bu görev henüz tamamlanmadı.": "This task is not complete yet.", "Çanta açılıyor, biraz bekle.": "The bag is opening, please wait.", "Büyük ödül için 10 günü tamamla.": "Complete all 10 days for the grand prize.", "Bir sorun oldu, tekrar dene.": "Something went wrong, try again.", "Hattı Sonlandır": "End the Line", "Hat kapanır, her şey başa döner. Toplanmayan ödüller yanar.": "The line closes and everything resets. Uncollected rewards are lost.", "Sonlandır": "End"});
  if (P) P.unshift(
    [/^(\d+)\. GÜN$/, 'DAY $1'],
    [/^(\d+)\. GÜN ·$/, 'DAY $1 ·'],
    [/^(\d+)sa (\d+)dk$/, '$1h $2m'],
    [/^(\d+) enerji$/, '$1 energy'],
    [/^(\d+) düello$/, function (m) { return m[1] + (m[1] === '1' ? ' duel' : ' duels'); }],
    [/^(\d+)\. günün görevleri bitmedi\.$/, "Day $1 tasks weren't completed."],
    [/^\+(\d+) elmas olarak eklendi$/, 'Added as +$1 diamonds'],
    [/^%(\d+),(\d+)$/, '$1.$2%']
  );
})();


/* 1037 — Görev Hattı bilgi */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Her görev euro kazandırır, ödüller gün gün artar.": "Every task pays euros, and rewards grow day by day.", "Günün görevleri bitince gün ödülünü topla.": "When the day's tasks are done, collect the day reward.", "10 günü bitirince büyük ödülü al: 25 elmas + Sürpriz Çanta.": "Finish all 10 days to claim the grand prize: 25 diamonds + Surprise Bag.", "O gün kamp ya da maç yoksa o görev aranmaz.": "If there is no camp or match that day, that task isn't required.", "Takımsız kalırsan hat durur, takıma katılınca ertesi gün devam eder.": "Without a team the line pauses; join a team and it continues the next day.", "Takımdan kendin ayrılırsan hat bozulur; transfer döneminde bozulmaz.": "Leaving your team yourself breaks the line, except during the transfer window."});
})();


/* 1045 — Duran Top */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Duran Top": "Set Pieces", "Frikik": "Free kick", "Sağ Korner": "Right corner", "Sol Korner": "Left corner", "1. Atıcı": "1st taker", "2. Atıcı": "2nd taker", "Otomatik oyuncu değişikliği": "Automatic substitutions", "Yorgunluk ve sakatlık riski artar · dinlenme uzar": "Fatigue and injury risk rise · rest takes longer"});
})();


/* 1050 — Görev Hattı pasif / milli */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Bugün maç yok": "No match today", "Kulüp ya da milli maç · 1 dk": "Club or national match · 1 min"});
})();


/* 1051 — Kullanım Koşulları onayı / Şikayet Et */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Kullanım Koşulları (EULA)": "Terms of Use (EULA)", "SIFIR TOLERANS": "ZERO TOLERANCE", "Uygunsuz içeriğe ve taciz eden kullanıcılara hiçbir şekilde izin verilmez. Şikayet edilen içerik 24 saat içinde incelenir; kurala aykırı içerik kaldırılır ve paylaşan kullanıcının hesabı kapatılır.": "There is no tolerance for objectionable content or abusive users. Reported content is reviewed within 24 hours; content that breaks the rules is removed and the account of the user who posted it is closed.", "Kabul Ediyorum": "I Agree", "Devam etmek için Kullanım Koşulları'nı kabul etmelisin.": "To continue, you must accept the Terms of Use.", "Şikayet Et": "Report", "Engelleme yönetime de bildirilir.": "Blocking is also reported to the developer."});
})();


/* 1052 — yeni formasyon kartları */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Merkezde 3 orta saha pas ve pres gücü verir": "Three central midfielders give passing and pressing power", "Ön libero yok, savunma önü açık kalabilir": "No holding midfielder, the space in front of the defence can open up", "Çift ön libero savunma önünü kapatır, kanatlardan kontra": "Two holding midfielders shield the defence, counters down the wings", "Orta saha ile forvet arası kopuk kalabilir": "Midfield and attack can get disconnected", "Çift ön libero arkayı korur, 10 numara 2 forveti besler": "Two holding midfielders protect the back, the number 10 feeds two strikers", "Kanat oyuncusu yok, genişlik beklerden gelir": "No wingers, width comes only from the full-backs", "Ön hatta 4 hücumcu, rakip savunmayı genişe yayar": "Four attackers up front stretch the opposing defence wide", "Orta saha 2 kişi, merkezde sayıca az": "Only two midfielders, outnumbered in the centre", "Arkada 5 kişi, 10 numara ve 2 forvetle kontra": "Five at the back, counters with a number 10 and two strikers", "Orta saha ince, kanatlar yalnız beklere kalır": "Thin midfield, the flanks are left to the wing-backs alone", "Arkada 5 kişi, önde 3 forvetle hızlı kontra": "Five at the back, fast counters with three forwards", "Orta saha 2 kişi, topa sahip olmak zor": "Only two midfielders, hard to keep the ball"});
})();


/* 1054 — sözleşme 2.0 */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Sezon Sonu Transferi": "Off-season Window", "Transfer dönemi kapalı": "Transfer window closed", "Bu işlem için kaptan ya da yardımcı kaptan olmalısın.": "You must be the captain or vice-captain to do this.", "Bot kaptanlı takım sözleşme yapamaz.": "A team with a bot captain cannot sign contracts.", "Oyuncunun sözleşmesi sürüyor. Kulübüne transfer ya da kiralık teklifi yap.": "The player is under contract. Make a transfer or loan offer to his club.", "Oyuncunun sözleşmesi yok. Ona doğrudan teklif sun.": "The player has no contract. Make him an offer directly.", "Oyuncu şu an kiralık.": "The player is currently on loan.", "Oyuncu teklifini reddetti. 24 saat yeni teklif gönderilemez.": "The player rejected your offer. No new offer can be sent for 24 hours.", "Bu oyuncuya bekleyen teklifin var.": "You already have a pending offer for this player.", "Rezerv dolu.": "The reserves are full.", "Yabancı oyuncu kontenjanı dolu (12/12).": "The foreign player quota is full (12/12).", "Alıcı takımın kasasında yeterli bakiye yok.": "The buying team does not have enough funds.", "Kiralık koltukları dolu (5/5).": "Loan seats are full (5/5).", "Sözleşmesi bu dönem bitiyor; kiralanamaz.": "His contract ends this window; he cannot be loaned.", "Oyuncu zaten listede.": "The player is already listed.", "Sözleşmesiz oyuncu listeye konamaz.": "A player without a contract cannot be listed.", "İlan artık geçerli değil.": "This listing is no longer valid.", "Fiyat değişti, tekrar dene.": "The price changed, try again.", "Bu senin ilanın.": "This is your listing.", "Kiradan dönen oyuncuyu Alt Yapı › Kiralık sekmesinden A takıma çıkar.": "Promote a player returning from loan to the first team from Academy › Loans.", "Oyuncu zaten rezervde.": "The player is already in the reserves.", "Sadakat E: takımlara yalnız katılma isteğiyle girilir.": "Loyalty E: you can only join teams with a join request.", "Bu takıma katılmak için kaptan onayı gerekiyor.": "Joining this team requires the captain’s approval.", "Takımın katılım şartlarını karşılamıyorsun.": "You do not meet the team’s joining requirements.", "Zaten bir takımdasın.": "You are already in a team.", "Kiralıktasın; dönüşe kadar ayrılamazsın.": "You are on loan; you cannot leave until you return.", "Bekleyen teklif yok.": "No pending offer.", "Bu teklife karar verildi.": "A decision has already been made on this offer.", "Serbest oyuncuya da teklif sunulur.": "Free agents also receive an offer.", "Uygulamayı güncelle: teklifler yeni sistemle gönderilir.": "Update the app: offers are sent with the new system.", "Satıcı takımda karar verecek yönetici yok.": "The selling team has no manager to decide.", "Bu oyuncu zaten senin takımında.": "This player is already in your team.", "Sözleşmen yok, Takımdan Ayrıl ile ayrılabilirsin.": "You have no contract; you can leave with Leave Team.", "Hesabın şu an engelli.": "Your account is currently banned.", "İşlem yapılamadı.": "The action could not be completed.", "A Takım": "First Team", "A takım": "First team", "Sözleşme imzalarsan": "If you sign", "Sözleşme bitene kadar takımdan kendi isteğinle ayrılamazsın.": "You cannot leave the team of your own accord until the contract ends.", "Takımın seni transfer günlerinde satabilir ya da kiralayabilir; onayın sorulmaz.": "Your team can sell or loan you on transfer days; you will not be asked.", "Ayrılmak istersen transfer günlerinde sözleşme bedelini ödeyip ayrılırsın; sadakat puanın düşer.": "If you want to leave, you pay the contract fee on transfer days and go; your loyalty points drop.", "2 maaş ödenmezse ya da kaptan ve yardımcılar 7 gün oyuna girmezse sözleşmen düşer, cezasız ayrılabilirsin.": "If 2 wages go unpaid, or the captain and vice-captains are inactive for 7 days, your contract ends and you can leave without penalty.", "Rezervdeyken resmi maça çıkmazsın. İstediğin zaman ayrılabilirsin, ayrılırsan sadakat puanın düşer.": "In the reserves you do not play official matches. You can leave any time; if you do, your loyalty points drop.", "Kadro dolu · önce A takımda yer aç": "Squad full · make room in the first team first", "Rezerv dolu · önce rezervde yer aç": "Reserves full · make room in the reserves first", "Kiralık": "Loan", "kasadan kasaya": "treasury to treasury", "Kiralama bedeli": "Loan fee", "Kiralama süresi": "Loan length", "sözleşmesi": "contract", "Dönüş:": "Returns:", "Dönüş": "Returns", "Maaşı sen ödersin": "You pay his wage", "Kiralama süresince": "During the loan", "kaptanı ya da yardımcısı onaylarsa oyuncu hemen gelir.": "— if the captain or a vice-captain approves, the player arrives immediately.", "kaptanı ya da yardımcısı onaylarsa transfer hemen tamamlanır.": "— if the captain or a vice-captain approves, the transfer completes immediately.", "Mevcut sözleşme": "Current contract", "Yeni süre": "New length", "Yeni bitiş:": "New end:", "Oyuncu sözleşmeyi imzalarsa A takıma çıkar.": "If the player signs, he moves up to the first team.", "Sözleşme Yenile": "Renew Contract", "Teklif gönderildi": "Offer sent", "Teklif için kaptan ya da yardımcı kaptan olmalısın.": "You must be the captain or vice-captain to make an offer.", "Botlara teklif yapılamaz.": "You cannot make offers to bots.", "Gönderen": "Sent by", "Teklif Bekliyor": "Offer Pending", "Teklif geri çekildi": "Offer withdrawn", "Onayladığın an bedel kasandan ödenir, oyuncu takımına geçer.": "Once you confirm, the fee is paid from your treasury and the player joins your team.", "Kirala": "Loan In", "Oyuncu kiralandı": "Player loaned in", "Oyuncu satın alındı": "Player bought", "Listeden Kaldır": "Remove from List", "Oyuncu listeden kaldırılsın mı?": "Remove the player from the list?", "Listeden kaldırıldı": "Removed from the list", "kasana girer": "goes to your treasury", "Maaşı": "Wage", "Kiralayan öder": "Paid by the borrower", "Kiralık koltuk": "Loan seats", "Kiralığa Çıkar": "List for Loan", "Listeye Koy": "Add to List", "Listeye konuldu": "Added to the list", "Sözleşme ve Transfer": "Contract & Transfer", "Sözleşme Teklif Et": "Offer Contract", "Kiralık Listesinde": "For Loan", "Tüm Futbolcular": "All Players", "Kiralık listesinde oyuncu yok": "No players on the loan list", "Satış listesinde oyuncu yok": "No players on the sale list", "Geçersiz": "Invalid", "Kiralık teklifi": "Loan offer", "Transfer teklifi": "Transfer offer", "Rezerv · sözleşmesiz": "Reserves · no contract", "Sözleşme yenileme": "Contract renewal", "Yeni sözleşmesi": "His new contract", "Kabul edersen oyuncu hemen kiralanır, bedel kasana girer.": "If you accept, the player is loaned out at once and the fee goes to your treasury.", "Kabul edersen oyuncu hemen satılır, bonservis kasana girer.": "If you accept, the player is sold at once and the fee goes to your treasury.", "Yer": "Place", "✓ İmzala": "✓ Sign", "Sahibi": "Owner", "dönüş": "returns", "Sözleşmen düştü": "Your contract has ended", "Sözleşme düştü": "Contract ended", "Kaptan ve yardımcılar 7 gün oyuna girmedi": "Captain and vice-captains inactive for 7 days", "Takımın kaptanı bot": "The team captain is a bot", "2 maaş ödenmedi": "2 wages unpaid", "artık sadakat cezası almadan ayrılabilirsin": "you can now leave without a loyalty penalty", "sadakat cezası almadan ayrılabilir": "can leave without a loyalty penalty", "Sözleşme bitiyor": "Contract ending", "yenilenmezse cezasız ayrılabilir": "if not renewed, he can leave without penalty", "Kiralıktasın": "You are on loan", "Sözleşme bedeli": "Contract fee", "Bakiyen": "Your balance", "Sözleşmelisin": "You are under contract", "Bedeli ödersen hemen ayrılırsın.": "Pay the fee and you leave immediately.", "Bedeli Öde, Ayrıl": "Pay Fee & Leave", "Rezerve Katıl": "Join the Reserves", "Bu takıma rezerv olarak (sözleşmesiz) katılırsın. Rezervdeyken resmi maça çıkmazsın; kaptan sana A takım için sözleşme teklif edebilir. Ayrılırsan sadakat puanın düşer.": "You join this team’s reserves (no contract). In the reserves you do not play official matches; the captain can offer you a first-team contract. If you leave, your loyalty points drop.", "Rezerv dolu, bu takıma şu an giremezsin.": "The reserves are full; you cannot join this team right now.", "Rezerv takıma katıldın": "You joined the reserves", "Kiralık listesinde": "On the loan list", "Kiralık ilanı aktif": "Loan listing active", "✅ Rezerv takıma katıldın": "✅ You joined the reserves", "✅ Oyuncu kiralandı": "✅ Player loaned out", "✅ Oyuncu satıldı": "✅ Player sold", "Rezerv Dolu": "Reserves Full", "Rezervde yer yok (5/5)": "No room in the reserves (5/5)", "Oyuncu artık başka bir takımda": "The player is now in another team", "Yer aç": "Make room", "Giden": "Out", "Dönen": "Returned", "Kiradan döndü": "Back from loan", "Kiralık Kontenjanı": "Loan Quota", "Koltuk, oyuncu dönüp A takıma geçince boşalır": "A seat frees up when the player returns and joins the first team", "Kiralık gittiği takım": "Loaned to", "A takımda yer aç": "Make room in the first team", "Takımdan Gönder": "Release from Team", "Takımdan gönderildi": "Released from the team", "Bu oyuncu takımdan gönderilsin mi?": "Release this player from the team?", "Rezerv takım (sözleşmesiz): kaptan ve yardımcılar alt yapıdan ya da A takımdan oyuncu alabilir. Rezerv oyuncusu maça çıkmaz ama maaş alır; ayrılırsa sadakat puanı düşer.": "Reserves (no contract): the captain and vice-captains can bring players from the academy or the first team. Reserve players do not play matches but get paid; if they leave, their loyalty points drop.", "Rezerv kontenjanı 5. A takıma çıkan oyuncu sözleşme imzalar.": "The reserve quota is 5. A player moving up to the first team signs a contract.", "Kiralık: kiralık giden ve kiradan dönen oyuncular 5 koltuğu paylaşır. Dönen oyuncu A takımda yer yoksa burada bekler; 24 saat içinde yer açılmazsa ayrılabilir.": "Loans: players out on loan and those returning share 5 seats. A returning player waits here if the first team is full; if no room opens within 24 hours, he can leave."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.push([/^(\d+)\. sezon ara transfer$/, "season $1 mid-season window"], [/^(\d+)\. gün açılır$/, "opens on day $1"]);
})();


/* 1062 — imza ödemesi */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Kasana geçer": "Goes to your treasury", "Oyuncuya imza ödemesi": "Signing payment to the player", "Max 2.000 elmas": "Max 2,000 diamonds", "Satılırsan bonservisten imza ödemesi alırsın; euro ve elmas cüzdanına geçer.": "If you are sold, you get a signing payment from the transfer fee; the euros and diamonds go to your wallet.", "En fazla 2.000 elmas yazabilirsin.": "You can enter at most 2,000 diamonds.", "Kabul edersen oyuncu hemen satılır.": "If you accept, the player is sold immediately.", "İmza ödemesi": "Signing payment"});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.unshift(
    [/^İmza Ödemesi — (.+)$/, "Signing Payment — $1"],
    [/^(.+?) → (.+?) transferinden imza ödemen cüzdanına geçti\.$/, "Your signing payment from the $1 → $2 transfer has been added to your wallet."],
    [/^• Euro: (.+)$/, "• Euros: $1"],
    [/^• Elmas: (.+)$/, "• Diamonds: $1"],
    [/^• Oyuncuya imza ödemesi: (.+)$/, "• Signing payment to the player: $1"],
    [/^• Kasana geçen: (.+)$/, "• Added to your treasury: $1"]);
})();


/* 1064 — yenileme imza ödemesi */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Takım kasasında imza ödemesi için yeterli euro yok.": "The team treasury does not have enough euros for the signing payment."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.unshift(
    [/^• İmza ödemesi: (.+)$/, "• Signing payment: $1"],
    [/^(.+?) ile sözleşmeni yeniledin; imza ödemen cüzdanına geçti\.$/, "You renewed your contract with $1; your signing payment has been added to your wallet."]);
})();


/* 1069 — sözleşme yenileme talebi */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Yanıt Bekleniyor": "Awaiting Reply", "Yanıt bekleniyor": "Awaiting reply"});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.unshift(
    [/^(.+?) Sözleşme Yenilemeyi Reddetti$/, "$1 Turned Down the Contract Renewal"],
    [/^(.+?), (.+?) ile sözleşme yenileme talebini kabul etmedi\.$/, "$1 did not accept the contract renewal request from $2."],
    [/^• Mevcut sözleşme bitişi: (\d+)\. sezon sonu · (.+)$/, "• Current contract ends: end of season $1 · $2"],
    [/^• Mevcut sözleşme bitişi: (\d+)\. sezon ara transfer · (.+)$/, "• Current contract ends: season $1 mid-season window · $2"],
    [/^• Talebi gönderen: (.+)$/, "• Requested by: $1"]);
})();


/* 1070 — alt yapı / rezerv teklif reddi */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.unshift(
    [/^(.+?) A Takım Teklifini Reddetti$/, "$1 Turned Down the First-Team Offer"],
    [/^(.+?) Rezerv Teklifini Reddetti$/, "$1 Turned Down the Reserve Offer"],
    [/^(.+?), (.+?) A takımı sözleşme teklifini kabul etmedi\.$/, "$1 did not accept the $2 first-team contract offer."],
    [/^(.+?), (.+?) rezerv takımı teklifini kabul etmedi\.$/, "$1 did not accept the $2 reserve team offer."],
    [/^(.+?), (.+?) sözleşme teklifini kabul etmedi\.$/, "$1 did not accept the $2 contract offer."],
    [/^• Alt yapıda kalmaya devam ediyor$/, "• Stays in the academy"],
    [/^• Rezervde kalmaya devam ediyor$/, "• Stays in the reserves"],
    [/^• Sözleşmesiz devam ediyor$/, "• Continues without a contract"],
    [/^• Teklifi gönderen: (.+)$/, "• Offer sent by: $1"]);
})();


/* 1076 — National Cup haberleri */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Son 32 eşleşmeleri belli oldu": "Round of 32 ties are set", "2. tur eşleşmeleri belli oldu": "Round 2 ties are set", "Ulusal kupalarda şampiyonlar belli oldu": "National Cup champions crowned"});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.unshift(
    [/^(.+) 2\. turda$/, "$1 into round 2"],
    [/^(.+) son 32'de$/, "$1 into the round of 32"],
    [/^Sürpriz! (.+), (.+) engelini geçti$/, "Upset! $1 knock out $2"],
    [/^(.+), National Cup'a veda etti$/, "$1 knocked out of the National Cup"],
    [/^National Cup finali bu akşam$/, "The National Cup final is tonight"],
    [/^National Cup finali bugün$/, "The National Cup final is today"],
    [/^National Cup finali yarın$/, "The National Cup final is tomorrow"],
    [/^National Cup finalinde heyecan sürüyor$/, "The National Cup final is under way"]);
})();


/* 1087 — ana sayfa: yarış sonuçlandı kutusu */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Yeni yarışa": "New race in", "Sonuçlara Bak": "View Results", "Toplanmayan ödüller kaybolur": "Uncollected rewards are lost"});
})();


/* 1088 — kupa vitrini başlığı */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"KUPA VİTRİNİ": "TROPHY CABINET"});
})();


/* 1093 — kadro çanı: ilan Düzenle · Kaldır */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"İlanı Düzenle": "Edit Listing", "Güncelle": "Update", "İlan güncellendi": "Listing updated", "Oyuncu listede değil": "Player is not listed"});
})();

/* 1098 — verimlilik etiketi */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Verimlilik": "Efficiency", "VERİM": "EFF", "enerji": "energy", "Günlük enerjinin antrenmana harcanan payı. Her gece yenilenir.": "Share of daily energy spent on training. Updated every night."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.unshift([/^Son (\d+) gün$/, "Last $1 days"]);
})();

/* 1105 — sözleşmesi son dönemde biten oyuncu */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Sözleşmesi bu transfer döneminde bitiyor; listeye konulamaz.": "His contract ends in this transfer window; he can't be listed."});
})();

/* 1106 — tazminat */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Kalan süre": "Remaining", "sezon": "season", "Tazminat": "Compensation", "Ödenecek kulüp": "Club to be paid", "Tazminatı ödersen hemen ayrılırsın.": "Pay the compensation and you leave right away.", "Tazminatı Öde, Ayrıl": "Pay & Leave", "Tazminat ile ayrılma": "Leaving by paying compensation", "Sözleşme bitene kadar takımdan ancak tazminat ödeyerek ayrılabilirsin.": "Until the contract ends you can only leave the team by paying compensation.", "Ayrılmak istersen istediğin zaman tazminatı ödeyip ayrılırsın; sadakat puanın düşer.": "If you want to leave, you can pay the compensation at any time and leave; your loyalty points drop.", "Sözleşmeli oyuncu takımdan istediği zaman tazminat ödeyerek ayrılabilir.": "A contracted player can leave the team at any time by paying compensation.", "Tazminat, takımın seni alırken ödediği bonservisin kalan sözleşmene düşen payıdır.": "The compensation is the share of the transfer fee your team paid for you that falls on the rest of your contract.", "Kalan süre yarım sezonlarla sayılır; başlamış yarım sezon tam sayılır.": "The remaining time is counted in half seasons; a started half season counts in full.", "Bonservis ödenmeden geldiysen piyasa değerin ve sözleşme süren esas alınır.": "If you joined without a transfer fee, your market value and contract length are used.", "Tazminat cüzdanından ödenir ve takımın kasasına gider; kiralıktaysan esas kulübünün kasasına gider.": "The compensation is paid from your wallet and goes to the team's treasury; if you are on loan, it goes to your parent club's treasury.", "Sözleşmen bittiğinde tazminat ödemeden ayrılabilir ya da sözleşmeni yenileyebilirsin.": "When your contract ends you can leave without compensation or renew your contract.", "Satışta bonservis kalan süreye göre hesaplanır: 3 sezonda piyasa değeri kadardır, her yarım sezon fark için altıda biri eklenir ya da düşülür.": "In a sale, the transfer fee depends on the remaining time: for 3 seasons it equals the market value; each half season of difference adds or removes one sixth."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.unshift([/^(.+) tazminat ödeyerek takımdan ayrıldı\.$/, "$1 left the team by paying compensation."]);
})();

/* 1107 — pasif oyuncu Takıma Kat */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Takıma Kat": "Add to team", "Sözleşmesiz katılır, yalnız maaşı ödenir.": "Joins without a contract; only the wage is paid.", "Takımdan ayrılış": "Leaves the team", "Oyuncu dönerse cezasız ve tazminatsız ayrılabilir ya da sözleşme imzalayabilir.": "If the player returns, they can leave without penalty or compensation, or sign a contract.", "Oyuncu artık serbest değil.": "The player is no longer a free agent.", "Oyuncu yeniden oyuna girdi; ona teklif sun.": "The player is back in the game; make them an offer.", "Oyuncunun hesabı engelli.": "The player's account is banned.", "Şu an yapılamıyor, biraz sonra tekrar dene.": "This can't be done right now, try again a bit later.", "İstersen cezasız ve tazminatsız ayrılabilir ya da sözleşme imzalayıp takımda kalabilirsin.": "If you like, you can leave without penalty or compensation, or sign a contract and stay with the team."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.unshift(
    [/^(.+?) seni (.+) takımına sözleşmesiz olarak kattı\.$/, "$1 added you to $2 without a contract."],
    [/^• Takımdan ayrılış: (\d+)\. sezon (sonu|ara transfer)(.*)$/, function (m) { return "• Leaves the team: " + (m[2] === 'sonu' ? "end of season $1" : "season $1 mid-season window").replace('$1', m[1]) + m[3]; }],
    [/^İstersen cezasız ve tazminatsız ayrılabilir ya da sözleşme imzalayıp takımda kalabilirsin\.$/, "If you like, you can leave without penalty or compensation, or sign a contract and stay with the team."],
    [/^Takımdan Ayrıldın — (.+)$/, "You Left the Team — $1"],
    [/^Sözleşmesiz katıldığın (.+) takımından transfer döneminin başlamasıyla ayrıldın\.$/, "You left $1, which you had joined without a contract, as the transfer window opened."],
    [/^(.+) sözleşmesiz olduğu için transfer döneminin başlamasıyla takımdan ayrıldı\.$/, "$1 left the team as the transfer window opened, having no contract."],
    [/^✅ (.+) takıma katıldı \(#(\d+)\)\.$/, "✅ $1 joined the team (#$2)."]);
})();

/* 1108 — transfer süreleri · sabit tazminat · biten sözleşme */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Tazminat, takıma girerken ödenen bonservisin kalan sözleşmene düşen payının yarısıdır; tutar sonradan değişmez.": "The compensation is half of your share of the transfer fee paid when you joined, for the rest of your contract; the amount does not change later.", "Bonservis ödenmeden geldiysen imza anındaki sistem bonservisi esas alınır.": "If you joined without a transfer fee, the system transfer fee at signing is used.", "Transferde sözleşme 2 ile 3½ sezon arasıdır; bonservis 3 sezonda piyasa değeri kadardır, her yarım sezon fark için altıda biri eklenir ya da düşülür.": "Transfer contracts run from 2 to 3½ seasons; the transfer fee equals the market value for 3 seasons, and each half season of difference adds or removes one sixth."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.unshift(
    [/^Sözleşmen Bitti — (.+)$/, "Your Contract Has Ended — $1"],
    [/^Sözleşmen sona erdi\. Transfer dönemi sonuna kadar takımda sözleşmesiz kalırsın; bu sürede cezasız ayrılabilir ya da sözleşmeni yenileyebilirsin\. Yenilenmezse dönem sonunda serbest kalırsın\.$/, "Your contract has ended. You stay in the team without a contract until the transfer window closes; meanwhile you can leave without penalty or renew your contract. If it isn't renewed, you become a free agent when the window closes."],
    [/^• Sözleşmeni tamamladığın için \+10 sadakat puanı$/, "• +10 loyalty points for completing your contract"],
    [/^(.+) Sözleşmesi Bitti$/, "$1's Contract Has Ended"],
    [/^(.+) ile sözleşme bitti\. Transfer dönemi sonuna kadar yenilemezsen oyuncu serbest kalır\.$/, "The contract with $1 has ended. If you don't renew it before the transfer window closes, the player becomes a free agent."],
    [/^Sözleşmen yenilenmediği için transfer dönemi sonunda (.+) takımından ayrıldın\.$/, "Your contract wasn't renewed, so you left $1 at the end of the transfer window."],
    [/^(.+) sözleşmesi yenilenmediği için transfer dönemi sonunda takımdan ayrıldı\.$/, "$1 left the team at the end of the transfer window because the contract wasn't renewed."]);
})();


/* 1113 — satılan takım 48 saat */
(function () { var S = window.I18N && window.I18N.en; if (S) S["Satın alınan takım 48 saat satışa çıkarılamaz."] = "A team that was just bought cannot be put up for sale for 48 hours."; })();


/* 1115 — Luna */
(function () { var S = window.I18N && window.I18N.en; if (!S) return;
  S["Aklımda olacak"] = "I'll keep it in mind";
  S["Antrenmana git"] = "Go to training";
  S["Artık hazırsın! Burada gerçek insanlarla takım arkadaşı olacak, gerçek rakiplerle yarışacak, dostluklar kuracak ve unutulmaz zaferler yaşayacaksın. İçimde güzel bir his var. Sanki şu anda geleceğin yıldızlarından biriyle konuşuyorum. Haydi şampiyon, sahne artık senin! Kendi hikâyeni yazmaya hazır mısın?"] = "You're ready now! Here you'll be teammates with real people, compete against real rivals, make friends and live unforgettable victories. I have a good feeling about this. It's like I'm talking to one of the stars of the future. Come on, champ, the stage is yours! Ready to write your own story?";
  S["Bakalım dünyanın en iyileri kimlermiş? Burada en başarılı futbolcuları ve takımları görebilirsin. Belki bir gün bu listenin zirvesinde senin adın yazar!"] = "Let's see who the best in the world are! Here you can see the most successful players and teams. Maybe one day your name will be at the top of this list!";
  S["Başlangıç ödülü"] = "Starter reward";
  S["Belki de sen sadece futbolcu olmakla yetinmezsin! Bir kulüp sahibi olduğunda ülkenin futbol federasyonuna üye olabilir, seçimlerde adaylığını koyabilir ve hatta millî takımını yönetebilirsin."] = "Maybe being a footballer won't be enough for you! Once you own a club, you can join your country's football federation, run in elections and even manage your national team.";
  S["Ben demiştim! Artık A takımdasın. Sahaya çıkma zamanı geldi, kaptanın sana güveniyor!"] = "Told you so! You're in the first team now. Time to take the field, your captain is counting on you!";
  S["Ben sana inanıyorum, şimdi sıra sende!"] = "I believe in you, now it's your turn!";
  S["Bu da benden! Seviye atlayana kadar Hemen Bitir ücretsiz."] = "This one's on me too! Quick finish is free until you level up.";
  S["Bugünlük enerjin bitti şampiyon! Yarın enerjin dolu dolu gelecek. Beklemek istemezsen enerji paketlerine göz atabilirsin."] = "You're out of energy for today, champ! It'll be fully restored tomorrow. If you don't want to wait, take a look at the energy packs.";
  S["CSC Media’ya git"] = "Go to CSC Media";
  S["Daha fazlasını istiyorum"] = "I want more";
  S["Devam et"] = "Continue";
  S["Devam etmek için dokun"] = "Tap to continue";
  S["Enerji paketleri"] = "Energy packs";
  S["Enerjin yenilendi, şampiyon! Bu enerjiyi kullanmak için 24 saatin var; harcamadığın enerji ertesi gün kaybolur. Antrenmana ne dersin?"] = "Your energy is refilled, champ! You have 24 hours to use it; any energy you don't spend is gone the next day. How about some training?";
  S["Federasyonu keşfet"] = "Explore the federation";
  S["Fena değilsin! Ama seni bu kadar kolay bırakacağımı düşünmedin, değil mi? Birkaç antrenman daha yapalım."] = "Not bad at all! But you didn't think I'd let you off that easily, did you? Let's do a few more sessions.";
  S["Fişe bak"] = "See receipt";
  S["Futbol dünyasında neler oluyor? Maç sonuçları, önemli gelişmeler ve futbol gündemi burada. Rakiplerinden haberdar olmakta fayda var!"] = "What's happening in the football world? Match results, big stories and the football agenda are all here. It pays to keep an eye on your rivals!";
  S["Futbol dünyasını keşfet"] = "Explore the football world";
  S["Futbol tek başına oynanmaz, şampiyon! Burada takım arkadaşlarını, kaptanını, tesislerini ve kulübünle ilgili tüm bilgileri bulabilirsin."] = "Football isn't played alone, champ! Here you'll find your teammates, your captain, your facilities and everything about your club.";
  S["Geliştirmek istediğin bir yeteneği seç ve ilk antrenmanına başla. Unutma, büyük yıldızlar da bir zamanlar senin olduğun yerdeydi."] = "Pick a skill you want to improve and start your first training. Remember, every great star once stood where you are now.";
  S["Geç"] = "Skip";
  S["Hadi bakalım!"] = "Let's go!";
  S["Harika!"] = "Awesome!";
  S["Hayallerini gerçekleştirdin, şampiyon! Millî takıma seçildin. Ülkenin formasını gururla giy!"] = "You made your dream come true, champ! You've been called up to the national team. Wear your country's shirt with pride!";
  S["Haydi başlayalım!"] = "Let's get started!";
  S["Hazırım!"] = "I'm ready!";
  S["Her gün geleceğim"] = "I'll come every day";
  S["Her gün uğra, ödülünü kap! Etkinlik bölümünde giriş ödüllerini, haftalık yarışları ve görev hattını bulabilirsin."] = "Drop by every day and grab your reward! In Events you'll find login rewards, weekly races and the quest line.";
  S["Her takımın bir zirve hayali vardır. Liglerde mücadele et, takımının yükselmesine yardımcı ol ve şampiyonluk kupasını kaldırmanın keyfini çıkar!"] = "Every team dreams of the top. Fight in the leagues, help your team climb and enjoy lifting the championship trophy!";
  S["Heyy, bir kulüp seninle ilgileniyor! Teklifi gelen kutunda bulabilirsin. İmzalamadan önce sözleşmenin süresine ve şartlarına iyi bak."] = "Hey, a club is interested in you! You'll find the offer in your inbox. Before signing, check the contract's length and terms carefully.";
  S["Kampa katıl"] = "Join the camp";
  S["Kaptanın seni beğenirse rezerv takıma yükselebilirsin. Burada maaş kazanmaya başlarsın ancak henüz resmî maçlarda forma giyemezsin."] = "If your captain likes you, you can move up to the reserve team. There you start earning a salary, but you can't play in official matches yet.";
  S["Kendimi görmek istiyorum"] = "I want to see myself";
  S["Kupaları keşfet"] = "Explore the cups";
  S["Lig başlıyor, şampiyon! Yeni sezonda her maç önemli. Takımının yanında ol, antrenmanı aksatma!"] = "The league is kicking off, champ! Every match counts this season. Stand by your team and don't skip training!";
  S["Lig şampiyonluğu sana yetmezse daha büyük hedeflerimiz var! Ulusal ve uluslararası kupalarda en güçlü takımlarla karşılaşabilir, adını futbol tarihine yazdırabilirsin."] = "If the league title isn't enough, we have bigger goals! In national and international cups you can face the strongest teams and write your name into football history.";
  S["Ligime bak"] = "View my league";
  S["Ligleri keşfet"] = "Explore the leagues";
  S["Maaşın yattı! İlk maaşın, bunu sonuna kadar hak ettin. Ama paranı ekonomik kullan; antrenmanlar biraz masraflı olabilir."] = "Your salary is in! Your first salary — you've totally earned it. But spend wisely; training can get a bit pricey.";
  S["Maç günü heyecanı bambaşka! Sıradaki maçını buradan takip edebilir, maç başlayınca canlı izleyebilirsin. İlk 11'e girmek için antrenmanı aksatma!"] = "Match day hits different! Follow your next match here and watch it live when it kicks off. Keep training to earn a spot in the starting eleven!";
  S["Maçları kaçırmam!"] = "I won't miss a match!";
  S["Merhaba diyeceğim"] = "I'll say hello";
  S["Merhaba! Ben Luna. Futbol kariyerinin ilk adımlarında sana yardımcı olmak için buradayım. Birlikte harika işler başaracağımıza eminim!"] = "Hi! I'm Luna. I'm here to help you through the first steps of your football career. I'm sure we'll do great things together!";
  S["Millî takıma bak"] = "View national team";
  S["Millî takıma git"] = "Go to national team";
  S["Millî takımlar turnuvası başlıyor! Ülkeler kupa için sahaya çıkıyor. Ülkeni desteklemeyi unutma, şampiyon!"] = "The national teams tournament is starting! Countries take the field for the cup. Don't forget to cheer for your country, champ!";
  S["Millî takımları keşfet"] = "Explore national teams";
  S["Profesyonel olacağım!"] = "I'll go pro!";
  S["SEVİYE"] = "LEVEL";
  S["SEVİYE ATLADIN!"] = "LEVEL UP!";
  S["Sana küçük ama önemli bir tavsiye! Sözleşme imzalamadan önce iyi düşün. Sözleşmen devam ederken tek taraflı ayrılmak istersen tazminat ödemen gerekir. Kariyerinle ilgili kararlarını aceleye getirme."] = "A small but important tip! Think carefully before signing a contract. If you want to leave on your own while it's still running, you'll have to pay compensation. Don't rush your career decisions.";
  S["Sana özel küçük bir sürprizim var! Bu paket yalnızca kariyerinin ilk günlerine özel."] = "I've got a little surprise just for you! This pack is only available in the first days of your career.";
  S["Sonra"] = "Later";
  S["Sıradaki adım"] = "Next step";
  S["Takım arkadaşların seni bekliyor! Sohbete bir merhaba yaz ve kendini tanıt. İyi bir takım arkadaşı her zaman kaptanın gözündedir."] = "Your teammates are waiting for you! Say hello in the chat and introduce yourself. A good teammate always catches the captain's eye.";
  S["Takım kampı başladı, şampiyon! Erken katılan daha çok kazanır; ilk saatte katılırsan bonusun en yüksek olur. Takım arkadaşların seni bekliyor!"] = "Team camp has started, champ! The earlier you join, the more you gain; join in the first hour for the biggest bonus. Your teammates are waiting!";
  S["Takımımı tanıyalım"] = "Let's meet my team";
  S["Takımın bu sezon bir kupaya katıldı! En güçlü takımlarla karşılaşacaksın. Kendini göstermenin tam zamanı!"] = "Your team is in a cup this season! You'll face the strongest teams. Time to show what you've got!";
  S["Tanıştığımıza memnun oldum!"] = "Nice to meet you!";
  S["Teklife bak"] = "View offer";
  S["Teşekkürler Luna!"] = "Thanks, Luna!";
  S["Transfer dönemi başladı! Kulüpler oyuncu arıyor, kendini göstermenin tam zamanı. Gelen teklifleri kaçırma!"] = "The transfer window is open! Clubs are looking for players – it's the perfect time to show what you've got. Don't miss your offers!";
  S["Transfere göz at"] = "Check transfers";
  S["Turnuvaya bak"] = "View tournament";
  S["Yarın görüşürüz"] = "See you tomorrow";
  S["Yetenek önemlidir ama çalışmak seni yıldız yapar. Hadi bakalım, bana neler yapabileceğini göster!"] = "Talent matters, but hard work makes you a star. Come on, show me what you can do!";
  S["{takim} takımına hoş geldin! Burası senin hikâyenin başladığı yer. İster bu kulübün efsanesi ol, ister dünyanın en iyi takımlarına transfer ol. Hatta bir gün ülkene millî takım formasıyla zaferler yaşatabilirsin. Geleceğin tamamen senin ellerinde!"] = "Welcome to {takim}! This is where your story begins. Become a legend of this club or move to the best teams in the world. One day you might even bring glory to your country in the national team shirt. Your future is entirely in your hands!";
  S["ÜCRETSİZ"] = "FREE";
  S["Ülkenin formasını giymek bambaşka bir gurur! Her sezonun sonunda millî takım seçmeleri için hazır ol. Kendini geliştir ve ülkene zafer kazandıran yıldızlardan biri ol."] = "Wearing your country's shirt is a whole different kind of pride! Be ready for national team selections at the end of every season. Keep improving and become one of the stars who bring victory to your country.";
  S["İlk antrenmanın için küçük bir kıyak benden! Hızlı bitir butonunu kullanarak antrenmanını hemen tamamlayabilirsin."] = "A little favour from me for your first training! Use the quick finish button to complete your training right away.";
  S["İşte asıl hedefimiz! A takıma yükseldiğinde sözleşme imzalayarak profesyonel bir futbolcu olabilir, maçlarda forma giyebilir ve takımının başarısına ortak olabilirsin."] = "This is our real goal! Once you reach the first team, you can sign a contract, turn professional, play in matches and share in your team's success.";
  S["İşte benim yıldızım! İlk seviyeni atladın bile. Bu hızla devam edersen kaptanların peşinden koşacağı bir futbolcu olacaksın."] = "That's my star! You've already reached your first level. Keep up this pace and captains will be chasing after you.";
  S["İşte sen! Bu sayfada yeteneklerini, istatistiklerini, ekipmanlarını ve kariyerindeki başarılarını görebilirsin. Buradaki her gelişim, seni rakiplerinden bir adım öne taşıyacak."] = "There you are! Here you can see your skills, stats, equipment and career achievements. Every bit of progress here puts you one step ahead of your rivals.";
  S["Şu anda altyapıdasın. Henüz maaş almıyorsun ama kulübünün tesislerinden faydalanabilirsin. Düzenli antrenman yap ve kaptanının dikkatini çek!"] = "You're in the academy right now. You don't get a salary yet, but you can use your club's facilities. Train regularly and catch your captain's eye!";
  S["Şöhret olmak için sadece sahada değil, saha dışında da kendini göster! Burada paylaşım yapabilir, diğer futbolcularla etkileşime geçebilir ve futbol dünyasında adından söz ettirebilirsin."] = "To be famous, you have to shine off the pitch too! Here you can post, interact with other players and get the football world talking about you.";
})();


/* 1117 — Hesap geçişi */
(function () { var S = window.I18N && window.I18N.en; if (!S) return;
  S["Hesaplar"] = "Accounts";
  S["Hesap ekle"] = "Add account";
  S["Yeni hesap"] = "New account";
  S["Mevcut hesap"] = "Existing account";
  S["Yeni hesap için bir hesabı çıkar"] = "Remove an account to add a new one";
  S["1 bildirim"] = "1 notification";
  S["{n} bildirim"] = "{n} notifications";
  S["Çıkar"] = "Remove";
  S["{ad} çıkarılsın mı?"] = "Remove {ad}?";
  S["Hesap silinmez. Bu cihaza 7 gün boyunca tekrar eklenemez."] = "The account won't be deleted. It can't be added to this device again for 7 days.";
  S["Bu cihazda daha fazla oturum açılamaz."] = "You can't sign in to any more accounts on this device.";
  S["Bu hesap bu cihaza 7 gün boyunca tekrar eklenemez."] = "This account can't be added to this device again for 7 days.";
  S["Oturumun sona erdi. Tekrar giriş yap."] = "Your session has expired. Please sign in again.";
})();


/* 1122 — Görev Hattı tamamlama ödülü */
(function () { var S = window.I18N && window.I18N.en; if (!S) return;
  S["TAMAMLAMA ÖDÜLÜ"] = "COMPLETION REWARD";
  S["10. GÜN · TAMAMLAMA ÖDÜLÜ"] = "DAY 10 · COMPLETION REWARD";
  S["ÖDÜLÜ AL"] = "CLAIM REWARD";
  S["Tamamlama ödülü için 10 günü tamamla."] = "Complete all 10 days for the completion reward.";
  S["10 günü bitirince tamamlama ödülünü al: 10 elmas + Sürpriz Çanta."] = "Finish all 10 days to claim the completion reward: 10 diamonds + Surprise Bag.";
  S["10 günü bitirince tamamlama ödülünü al: 25 elmas + Sürpriz Çanta."] = "Finish all 10 days to claim the completion reward: 25 diamonds + Surprise Bag.";
})();


/* 1134 — Kullandığı ayak · Gelişim › İkinci Ayak */
(function () { var S = window.I18N && window.I18N.en; if (!S) return;
  S["İkinci Ayak"] = "Second Foot";
  S["Ayakların"] = "Your feet";
  S["Sağ Ayak"] = "Right Foot";
  S["Sol Ayak"] = "Left Foot";
  S["İki Ayak"] = "Two-footed";
  S["Sağ"] = "Right";
  S["Sol"] = "Left";
  S["İki"] = "Both";
  S["Ana ayak"] = "Main foot";
  S["İkinci ayak"] = "Second foot";
  S["Çalışılıyor"] = "In training";
  S["İkinci ayak · çalışılabilir"] = "Second foot · available";
  S["İkinci ayak edinildi."] = "Second foot unlocked.";
  S["Artık iki ayağını da kullanırsın."] = "You now use both feet.";
  S["İkinci ayak 300 bar. Bar dolunca iki ayağını da kullanırsın."] = "The second foot takes 300 bars. When the bar is full, you use both feet.";
  S["İki ayaklı olursun."] = "You become two-footed.";
  S["Diğer oyuncular profilinde ve kartında iki ayaklı olduğunu görür."] = "Other players see on your profile and card that you're two-footed.";
  S["Piyasa değerini ve maaşını artırır."] = "Raises your market value and salary.";
  S["Antrenman, mevki ve yetenek çalışmasıyla aynı anda çalışabilirsin, enerji harcamaz."] = "You can train it alongside Training, Position Training and Special Ability; it uses no energy.";
  S["Ana ayağın değişmez."] = "Your main foot doesn't change.";
})();

/* 1143 — Kaptan Ol (Luna takım önerisi) */
(function () { var S = window.I18N && window.I18N.en; if (!S) return;
  S["Şampiyon, artık oyunu çok iyi biliyorsun. Sıra kendi takımında! Kadroyu sen kur, taktiği sen ver."] = "Champ, you know the game really well now. It's time for your own team! You build the squad, you set the tactics.";
  S["Kaptan Ol"] = "Become Captain";
  S["KAPTAN OL"] = "BECOME CAPTAIN";
  S["Kadro & taktik"] = "Squad & tactics";
  S["gerçek oyuncu"] = "real players";
  S["Tüm takımlar ›"] = "All teams ›";
  S["Senin için en uygun takımları seçtim. Almak istediğin diğer tüm takımları listeden inceleyebilirsin."] = "I picked the best teams for you. You can browse all the other teams you'd like to buy in the list.";
  S["KENDİ TAKIMIN OLSUN, ŞAMPİYON!"] = "GET YOUR OWN TEAM, CHAMP!";
  S["SATIN AL"] = "BUY";
  S["Ayrılırsın"] = "You leave";
  S["Uygun takım şu an yok."] = "No suitable team right now.";
})();

/* ── 1163 — Kariyer açılışı (kayıttaki ilk yerleşme hikâyesi) ── */
(function () { var S = window.I18N && window.I18N.en; if (!S) return;
  S["Yeni Transfer"] = "New Signing";
  S["Scout ekibimiz seni keşfetti ve"] = "Our scouts discovered you and";
  S["alt yapısına aldı."] = "signed you to the academy.";
  S["seni kadrosuna kattı. Şimdi sıra sende!"] = "signed you. Now it's your turn!";
  S["Yeteneklerini|geliştir"] = "Improve|your skills";
  S["ŞUT"] = "SHOOTING";
  S["HIZ"] = "PACE";
  S["PAS"] = "PASSING";
  S["DRİBLİNG"] = "DRIBBLING";
  S["Antrenmanları aksatma."] = "Never skip training.";
  S["Her antrenman seni daha güçlü yapar."] = "Every session makes you stronger.";
  S["Enerjin her gün yenilenir, kullan!"] = "Your energy refills every day — use it!";
  S["Kulüplerin|dikkatini çek"] = "Get noticed|by clubs";
  S["TEKLİF"] = "OFFER";
  S["Güçlendikçe teklifler yağar."] = "The stronger you get, the more offers pour in.";
  S["Büyük kulüplerde forma giy."] = "Wear the shirt of big clubs.";
  S["Piyasa değeri"] = "Market value";
  S["Zirve için|savaş"] = "Fight for|the top";
  S["Ligler, kupalar ve milli takım."] = "Leagues, cups and the national team.";
  S["Aday kadroya gir, ülkeni temsil et!"] = "Make the provisional squad and represent your country!";
  S["Milli takım aday kadrosu"] = "National team provisional squad";
  S["Kariyerine Başla"] = "Start Your Career";
})();

/* ── 1164 — Maaş borcu (Finans › Maaşlar, kasaya giren paradan otomatik ödeme) ── */
(function () { var S = window.I18N && window.I18N.en; if (!S) return;
  S["Maaş Borcu"] = "Wage Debt";
  S["KALAN BORÇ"] = "REMAINING DEBT";
  S["ÖDENEN"] = "PAID";
  S["taksit gecikti"] = "overdue";
  S["ödendi"] = "paid";
  S["Önceki sözleşme"] = "Previous contract";
  S["Ayrılabilir"] = "Free to leave";
  S["Maaş borcu"] = "Wage debt";
  S["Ödenmeyen maaş borç olarak birikir; kasaya giren ilk paradan otomatik ödenir, kasa yetmezse eldeki para borçlulara paylaştırılır."] = "Unpaid wages build up as debt and are paid automatically from the first money that enters the treasury; if it can't cover everything, the available money is shared among the players owed.";
  S["Biriken maaşın kasaya giren ilk paradan otomatik ödenir."] = "Your owed wages are paid automatically from the first money that enters the treasury.";
  S["Maaş Borcu Ödemesi"] = "Wage Debt Payment";
  S["Maaş Borcun Ödendi"] = "Your Wage Debt Is Paid";
  S["Birikmiş maaş borcunun tamamı ödendi."] = "Your owed wages have been paid in full.";
  S["Kasaya giren paradan maaş borcuna ödeme yapıldı."] = "Part of your owed wages was paid from money entering the treasury.";
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en; if (!P) return;
  P.unshift([/^Maaş Borcu Ödemesi: (.+?) \(Sezon (\d+) Gün (\d+)\)$/, "Wage Debt Payment: $1 (Season $2 Day $3)"],
            [/^Maaş Borcu Ödemesi · (\d+) oyuncu \(Sezon (\d+) Gün (\d+)\)$/, "Wage Debt Payment · $1 players (Season $2 Day $3)"]);
})();

/* 1168 — Ödül Sistemi: takım elması */
Object.assign(window.I18N.en, {"Çeyrek final": "Quarter-final", "Yarı final": "Semi-final", "Şampiyon toplamı": "Champion's total", "Lig Sezon Sonu Sıralama Ödülü": "League End-of-Season Ranking Prize", "Elmas ödülleri, son 7 günde oyuna girmiş gerçek kaptanı olan takımların kasasına yatar.": "Diamond prizes go to the treasury of teams whose real captain has logged in within the last 7 days."});
window.I18N_PATTERNS.en.push([/^• Elmas ödülü: (.+)$/, "• Diamond prize: $1"]);
// 1180 — kiralık oyuncuyu geri gönder
Object.assign(window.I18N.en, {"Geri Gönder": "Send Back", "Oyuncuyu Geri Gönder": "Send Player Back", "Kiralık erken biter, oyuncu asıl takımına döner.": "The loan ends early and the player returns to his parent club.", "Yerine yeni bir oyuncu gelecek.": "A new player will take their place."});
// 1186 — maç önizleme (2 dk bekleme) yeni tasarım
Object.assign(window.I18N.en, {"Karşılaştırma": "Comparison", "Otomatik başlayacak": "Starts automatically"});

/* 1187 — kart cezası turnuvaya özel: kadro rozeti ve oyuncu ayrıntısı */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en; if (!P) return;
  var KA = {"Lig": "League", "Ulusal Kupa": "National Cup"}, NE = {"Kırmızı kart cezası": "Red card ban", "4 sarı kart cezası": "4 yellow cards ban"};
  P.unshift([/^(🟨|🟥) (Lig|Championship|Elite|Convergence|Ulusal Kupa) · (\d+) maç$/, function (m) { return m[1] + ' ' + (KA[m[2]] || m[2]) + ' · ' + m[3] + (m[3] === '1' ? ' match' : ' matches'); }],
            [/^(Kırmızı kart cezası|4 sarı kart cezası) · (Lig|Championship|Elite|Convergence|Ulusal Kupa)$/, function (m) { return NE[m[1]] + ' · ' + (KA[m[2]] || m[2]); }]);
})();


/* ─── Dalga 1203 · Avrupa katılım mesajı (kaptan / yardımcı, kura günü) ───
   Sunucu metni Türkçe yazar; her satır burada oyuncunun diline çevrilir. */
(function () {
  var L = 'en';
  window.I18N = window.I18N || {};
  window.I18N_PATTERNS = window.I18N_PATTERNS || {};
  var S = window.I18N[L] = window.I18N[L] || {};
  var P = window.I18N_PATTERNS[L] = window.I18N_PATTERNS[L] || [];
  function ic(t) {
    if (S[t] != null) return S[t];
    try { if (typeof window.T === 'function') { var r = window.T(t); if (r != null) return r; } } catch (e) {}
    return t;
  }
  var AY = {"Ocak": "January", "Şubat": "February", "Mart": "March", "Nisan": "April", "Mayıs": "May", "Haziran": "June", "Temmuz": "July", "Ağustos": "August", "Eylül": "September", "Ekim": "October", "Kasım": "November", "Aralık": "December"};
  var POE = {"Play-off": "Play-off", "Play-off 2": "Play-off 2"};
  function tr(m) { return ic(m); }
  function tarih(gg, aa) { var g = gg, a = AY[aa] || aa; return g + ' ' + a; }
  var TRN = '(Championship League|Elite League|Convergence League)';
  var GA = '(\\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)';
  Object.assign(S, {
    "• Giriş: Doğrudan grup aşaması": "• Entry: Direct to the group stage",
    "Kadronu Avrupa'ya hazırla. Başarılar!": "Get your squad ready for Europe. Good luck!",
    "• Kaybedersen: Avrupa macerası burada biter.": "• If you lose: your European journey ends here.",
    "Başarılar!": "Good luck!"
  });
  P.unshift(
    [new RegExp('^' + TRN + "'e Katılmaya Hak Kazandınız!(.*)$"),
      function (m) { var T = tr(m[1]), x = m[2]; return 'You Qualified for the ' + T + '!' + x; }],
    [new RegExp('^' + TRN + " Play-off'una Katılmaya Hak Kazandınız!(.*)$"),
      function (m) { var T = tr(m[1]), x = m[2]; return 'You Qualified for the ' + T + ' Play-off!' + x; }],
    [new RegExp('^(.+?), (\\d+)\\. sezon ' + TRN + "'e doğrudan grup aşamasından katılmaya hak kazandı\\.$"),
      function (m) { var k = m[1], n = m[2], T = tr(m[3]); return k + ' qualified directly for the Season ' + n + ' ' + T + ' group stage.'; }],
    [new RegExp('^(.+?), (\\d+)\\. sezon ' + TRN + "'e Play-off turundan katılmaya hak kazandı\\.$"),
      function (m) { var k = m[1], n = m[2], T = tr(m[3]); return k + ' qualified for the Season ' + n + ' ' + T + ' via the Play-off round.'; }],
    [new RegExp('^• Grup kurası: (Play-off 2|Play-off) maçlarından \\(' + GA + '\\) sonra tamamlanacak, rakiplerin o zaman belli olacak\\.$'),
      function (m) { var PO = POE[m[1]] || m[1], D = tarih(m[2], m[3]); return '• Group draw: completed after the ' + PO + ' matches (' + D + '); your opponents will be known then.'; }],
    [new RegExp('^• İlk grup maçı: ' + GA + ' \\((\\d+)\\. sezon (\\d+)\\. gün\\)$'),
      function (m) { var D = tarih(m[1], m[2]), n = m[3], g = m[4]; return '• First group match: ' + D + ' (Season ' + n + ', Day ' + g + ')'; }],
    [/^• Play-off rakibi: (.+?)(?: \((.+?)\))?$/,
      function (m) { var r = m[1], u = m[2] || ''; return '• Play-off opponent: ' + r + (u ? ' (' + ic(u) + ')' : ''); }],
    [new RegExp('^• Maç: ' + GA + ' · tek maç$'),
      function (m) { var D = tarih(m[1], m[2]); return '• Match: ' + D + ' · single match'; }],
    [new RegExp('^• Kazanırsan: ' + TRN + ' grup aşamasına yükselirsin\\.$'),
      function (m) { var T = tr(m[1]); return '• If you win: you advance to the ' + T + ' group stage.'; }],
    [new RegExp("^• Kazanırsan: Play-off 2'ye \\(" + GA + '\\) yükselirsin\\. Orada ' + TRN + " Play-off'undan gelen bir takımla oynarsın, kazanan gruba kalır\\.$"),
      function (m) { var D = tarih(m[1], m[2]), T = tr(m[3]); return '• If you win: you advance to Play-off 2 (' + D + '). There you face a team coming from the ' + T + ' Play-off; the winner reaches the group stage.'; }],
    [new RegExp('^• Kaybedersen: ' + TRN + " Play-off 2'de ikinci bir şansın olur\\.$"),
      function (m) { var T = tr(m[1]); return '• If you lose: you get a second chance in the ' + T + ' Play-off 2.'; }]
  );
})();

/* ─── Dalga 1210 · düello ücreti yüzde 25 indirildi: (seviye + 4) × 15 €, en az 75 € ─── */
(function () {
  window.I18N = window.I18N || {};
  var S = window.I18N["en"] = window.I18N["en"] || {};
  Object.assign(S, {
  "Senin düello ücretin: (seviye + 4) × 15 €, en az 75 €. Davet eden davet ederken, kabul eden kabul ederken öder.": "Your duel fee: (level + 4) × 15 €, at least 75 €. The inviter pays when inviting, the other player when accepting.",
  "Senin ücretin penaltı düellosuyla aynı: (seviye + 4) × 15 €, en az 75 €. Davet eden davet ederken, kabul eden kabul ederken öder.": "Your fee is the same as the penalty duel: (level + 4) × 15 €, at least 75 €. The inviter pays when inviting, the other player when accepting."
});
})();

/* ─── Dalga 1214 · Turnuva Enleri, bireysel ödül rozetleri, turnuva ödülü mesajı ─── */
(function () {
  window.I18N = window.I18N || {};
  var S = window.I18N["en"] = window.I18N["en"] || {};
  var Y = {
 "Enler": "Best",
 "Turnuvanın Oyuncusu": "Player of the Tournament",
 "Turnuvanın 11'i": "Tournament Best XI",
 "Gol Kralı": "Top Scorer",
 "Altın Eldiven": "Golden Glove",
 "Finalist": "Finalist",
 "Yarı Finalist": "Semi-finalist",
 "Turnuvayı en yüksek İcraat Puanı ile bitiren oyuncuya verilir.": "Awarded to the player who finishes the tournament with the highest Performance Score.",
 "Turnuvada en çok gol atan oyuncuya verilir.": "Awarded to the player who scores the most goals in the tournament.",
 "Turnuvada kendi mevkisinde en yüksek İcraat Puanını alan 11 oyuncuya verilir.": "Awarded to the 11 players with the highest Performance Score in their position.",
 "Turnuvanın en başarılı kalecisine verilir.": "Awarded to the best goalkeeper of the tournament.",
 "Finale çıkan takımın gerçek oyuncularına verilir.": "Awarded to the real players of the teams that reach the final.",
 "Yarı finale çıkan takımın gerçek oyuncularına verilir.": "Awarded to the real players of the teams that reach the semi-finals.",
 "Play-off": "Play-off",
 "Play-off 2": "Play-off 2",
 "Grup": "Group",
 "Son 32": "Last 32",
 "Son 16": "Last 16",
 "Çeyrek": "Quarter",
 "Yarı F.": "Semi",
 "Final": "Final",
 "Sezon": "Season",
 "Henüz maç oynanmadı.": "No matches played yet.",
 "İcraat Puanı": "Performance Score",
 "Maç": "Matches",
 "Dakika": "Minutes",
 "Gol": "Goals",
 "Asist": "Assists",
 "Reyting": "Rating",
 "Maçın Adamı": "Man of the Match",
 "Tur": "Round",
 "Rakip": "Opponent",
 "Skor": "Score",
 "Rey.": "Rtg.",
 "asist": "assist",
 "gol": "goals",
 "maç": "matches",
 "dk": "min",
 "dk'da 1 gol": "min per goal",
 "Kur.": "Sav.",
 "Gol yemeden": "Clean sheets",
 "Kurtarış": "Saves",
 "Yenilen gol": "Goals conceded",
 "Ort. reyting": "Avg. rating",
 "Turnuva Ödülleri": "Tournament Awards",
 "İcraat Puanı; reyting, gol, asist, maçın adamı, gol yemeden biten maç, kurtarış, geçilen tur ve şampiyonluktan hesaplanır.": "Performance Score is calculated from rating, goals, assists, man of the match, clean sheets, saves, rounds reached and the title.",
 "Ödüller final bitince gelen kutuna gelir, Topla ile cüzdanına geçer.": "Awards arrive in your inbox when the final ends; Collect moves them to your wallet.",
 "reyting": "rating",
 "maç gol yemedi": "clean sheets",
 "kurtarış": "saves",
 "finale çıktı": "reached the final",
 "yarı finale çıktı": "reached the semi-finals",
 "Tebrikler! Turnuvadaki performansınla aşağıdaki ödülleri kazandın.": "Congratulations! Your performance in the tournament earned you the awards below.",
 "Turnuva ödüllerin": "Your tournament awards",
 "Toplam": "Total",
 "Toplandı": "Collected",
 "Topla": "Collect",
 "Bağlantı yok, tekrar dene.": "No connection, try again.",
 "Bu ödülü zaten topladın.": "You have already collected this reward.",
 "Ödül bulunamadı.": "Reward not found.",
 "Ödeme yapılamadı, tekrar dene.": "Payment failed, try again.",
 "TURNUVA ÖDÜLÜ": "TOURNAMENT AWARD",
 "Elmas": "Diamonds",
 "Euro": "Euro",
 "HESABA GEÇTİ": "CREDITED",
 "Bireysel Ödüller": "Individual Awards",
 "ödül": "awards",
 "ÖDÜL VİTRİNİ": "AWARD SHOWCASE",
 "Turnuva sonuçlandıktan sonra sonuçlar burada açıklanacak.": "Results will be announced here once the tournament is over.",
 "Önceki Sezon": "Previous Season",
 "Bu Sezon": "This Season",
 "Sezonun Oyuncusu": "Player of the Season",
 "Sezonun 11'i": "Team of the Season",
 "Ligi en yüksek İcraat Puanı ile bitiren oyuncuya verilir.": "Awarded to the player who finishes the league with the highest Performance Score.",
 "Ligde en çok gol atan oyuncuya verilir.": "Awarded to the player who scores the most goals in the league.",
 "Ligde kendi mevkisinde en yüksek İcraat Puanını alan 11 oyuncuya verilir.": "Awarded to the 11 players with the highest Performance Score in their position in the league.",
 "Ligin en başarılı kalecisine verilir.": "Awarded to the best goalkeeper of the league.",
 "Lig Ödülleri": "League Awards",
 "İcraat Puanı; reyting, gol, asist, maçın adamı, gol yemeden biten maç, kurtarış ve lig sıralamasından hesaplanır.": "Performance Score is calculated from rating, goals, assists, man of the match, clean sheets, saves and the league standings.",
 "Ödüller son lig maçı bitince gelen kutuna gelir, Topla ile cüzdanına geçer.": "Awards arrive in your inbox when the last league match ends; Collect moves them to your wallet.",
 "Tebrikler! Ligdeki performansınla aşağıdaki ödülleri kazandın.": "Congratulations! Your performance in the league earned you the awards below.",
 "Lig ödüllerin": "Your league awards",
 "LİG ÖDÜLÜ": "LEAGUE AWARD",
 "Lig tamamlandıktan sonra sonuçlar burada açıklanacak.": "Results will be announced here once the league is over.",
 "Hafta": "Week",
 "Son 64": "Last 64",
 "Son 128": "Last 128"
};
  Object.keys(Y).forEach(function (k) { if (!Object.prototype.hasOwnProperty.call(S, k)) S[k] = Y[k]; });
  window.I18N_PATTERNS = window.I18N_PATTERNS || {};
  window.I18N_PATTERNS["en"] = window.I18N_PATTERNS["en"] || [];
  window.I18N_PATTERNS["en"].push([/^(.+) Sezon (\d+) · Turnuva Ödüllerin$/, "$1 Season $2 · Your Tournament Awards"]);
  window.ENL_DIL_FIN = "Finalist";   // turnuva ödülü: finale çıkan (şampiyon dahil)
  window.ENL_DIL_LIG = ["", "Super League", "1st League", "2nd League", "3rd League", "4th League", "5th League"];   // 1215 — Enler: lig adları
  window.I18N_PATTERNS["en"].push([/^(.+) Sezon (\d+) · Lig Ödüllerin$/, function (m) { var i = ["", "Süper Lig", "1. Lig", "2. Lig", "3. Lig", "4. Lig", "5. Lig"].indexOf(m[1]); return (i > 0 ? window.ENL_DIL_LIG[i] : m[1]) + ' Season ' + m[2] + ' · Your League Awards'; }]);

})();

/* 1225 — Bireysel talimat (Diziliş kartı) · yalnız sözlükte olmayanlar eklenir */
(function () {
  var S = window.I18N && window.I18N.en;
  if (!S) return;
  var Y = {"Görev": "Duty", "Pas": "Passing", "Şut": "Shooting", "Top sürme": "Dribbling", "Orta": "Crossing", "Koşu": "Runs", "Savunma": "Defending", "Müdahale": "Tackling", "Takip": "Mark", "Sıfırla": "Reset", "Hücuma destek ver": "Support the attack", "Hücuma katıl": "Join the attack", "Savunmaya destek ver": "Support the defence", "Geride kal": "Stay back", "Serbest dolaş": "Roam freely", "Mevkini koru": "Hold position", "Kısa oyna": "Play short", "Ara pas dene": "Try through balls", "Uzun pas dene": "Try long passes", "Ters kanada oyna": "Switch play", "Dikine oyna": "Play vertical", "Riskli pas dene": "Try risky passes", "Garanti oyna": "Play safe", "Tek pas oyna": "One-touch passing", "Oyun kurmak için yaklaş": "Drop deep to build up", "Daha sık şut çek": "Shoot more often", "Uzaktan şut dene": "Try long shots", "İçeri girerek vur": "Work it into the box", "Plase tercih et": "Prefer placed shots", "Sert vur": "Shoot with power", "Gelişine vur": "Hit it first time", "Önce pas ara": "Look for a pass first", "Daha fazla sür": "Dribble more", "Daha az sür": "Dribble less", "Bire bir geç": "Take on your man", "İçe kat et": "Cut inside", "Çizgiden git": "Stay wide", "Topu koru": "Shield the ball", "Boş alana hızlan": "Run into space", "Daha sık orta aç": "Cross more often", "Erken orta aç": "Cross early", "Çizgiye in": "Get to the byline", "Yerden geriye çıkar": "Low cut-back", "Ön direği hedefle": "Aim for the near post", "Arka direği hedefle": "Aim for the far post", "Santrforu ara": "Find the striker", "Savunma arkasına koş": "Run in behind", "Top almaya yaklaş": "Come short", "Ceza sahasına gir": "Get into the box", "Yayda bekle": "Wait at the edge of the box", "Uzak direğe koş": "Attack the far post", "Bindiren beke alan aç": "Make room for the overlap", "İç koridora koş": "Run the half-space", "Daha fazla pres": "Press more", "Daha az pres": "Press less", "Rakibi takip et": "Man-mark", "Pas yolunu kapat": "Cut passing lanes", "Kademeye gir": "Provide cover", "Çizgiye yönlendir": "Show to the touchline", "Zayıf ayağa yönlendir": "Force onto weak foot", "Ayakta kal": "Stay on feet", "Agresif müdahale": "Tackle harder"};
  Object.keys(Y).forEach(function (k) { if (!Object.prototype.hasOwnProperty.call(S, k)) S[k] = Y[k]; });
})();
/* 1226 — kaleci talimatları (dağıtım · yön · kale) */
(function () {
  var S = window.I18N && window.I18N.en;
  if (!S) return;
  var Y = {"Dağıtım": "Distribution", "Yön": "Direction", "Kale": "Goal", "Uzun oyna": "Play long", "Elle başlat": "Throw it out", "Hızlı başlat": "Distribute quickly", "Sola oyna": "Play left", "Ortaya oyna": "Play central", "Sağa oyna": "Play right", "Çizgide kal": "Stay on line", "Kalesinden çık": "Come off line"};
  Object.keys(Y).forEach(function (k) { if (!Object.prototype.hasOwnProperty.call(S, k)) S[k] = Y[k]; });
})();
// 1228 — milli analiz: mevki başına en iyi 10
Object.assign(window.I18N.en, { "Her mevkiden en iyi 10": "Top 10 in each position" });

/* ─── Dalga 1233 · Avrupa maç saati güncellendi (lig / National Cup saatleri sabit; yalnız Avrupa maçı) ───
   Sunucu metni Türkçe yazar; her satır ve karttaki başlık burada oyuncunun diline çevrilir. */
(function () {
  var L = 'en';
  window.I18N = window.I18N || {};
  window.I18N_PATTERNS = window.I18N_PATTERNS || {};
  var S = window.I18N[L] = window.I18N[L] || {};
  var P = window.I18N_PATTERNS[L] = window.I18N_PATTERNS[L] || [];
  function tr(t) {
    if (S[t] != null) return S[t];
    try { if (typeof window.T === 'function') { var r = window.T(t); if (r != null) return r; } } catch (e) {}
    return t;
  }
  var TRN = '(Championship League|Elite League|Convergence League)';
  Object.assign(S, {
      "Avrupa Maçınızın Saati Güncellendi": "Your European Match Time Has Been Updated",
      "Avrupa Maçlarınızın Saati Güncellendi": "Your European Match Times Have Been Updated",
      "Aynı gün oynanacak lig veya National Cup maçınız ile Avrupa maçınız arasında en az 2 saat bulunması ve maçların sağlıklı biçimde oynanabilmesi amacıyla Avrupa maç saatiniz yeniden düzenlenmiştir.": "To ensure at least 2 hours between your league or National Cup match and your European match on the same day, and so that all matches can be played properly, your European match time has been rescheduled.",
      "Lig ve National Cup maçlarınızın saatlerinde herhangi bir değişiklik yapılmamıştır.": "No changes have been made to the times of your league and National Cup matches.",
      "Güncel maç saatleri aşağıda, cihazınızın saatine göre gösterilmektedir.": "The updated match times are shown below in your device's local time.",
      "Anlayışınız için teşekkür eder, başarılar dileriz.": "Thank you for your understanding, and we wish you every success.",
      "🕒 Yeni Maç Saati": "🕒 New Match Time",
      "🕒 Yeni Maç Saatleri": "🕒 New Match Times"
  });
  P.unshift(
    [new RegExp('^(.+?) kulübünün ' + TRN + ' maç saati güncellenmiştir\\.$'),
      function (m) { var k = m[1], T = tr(m[2]); return 'The kick-off time of ' + k + "'s " + T + ' match has been updated.'; }],
    [new RegExp('^(.+?) kulübünün (\\d+) ' + TRN + ' maçının saati güncellenmiştir\\.$'),
      function (m) { var k = m[1], n = m[2], T = tr(m[3]); return 'The kick-off times of ' + n + ' of ' + k + "'s " + T + ' matches have been updated.'; }]
  );
})();

/* 1242 — Forma sponsoru */
(function () {
  var S = window.I18N && window.I18N.en, P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (S) Object.assign(S, {"Sponsor": "Sponsor", "Sponsor Al ›": "Get Sponsor ›", "Forma Sponsoru": "Shirt Sponsor", "bitiş": "ends", "Maaş Desteği": "Wage Support", "Maç Ödülleri": "Match Prizes", "Oyuncu Primi": "Player Bonus", "Antrenman Süresi": "Training Time", "Sağlık Kiti": "Medical Kit", "Kondisyon Kiti": "Fitness Kit", "Moral Kiti": "Morale Kit", "Günlük Elmas": "Daily Diamonds", "Diğer Sponsorlar": "Other Sponsors", "Yenile": "Renew", "Maaş desteği": "Wage support", "Kitler": "Kits", "Takım sponsoru": "Team sponsor", "Forma göğsü": "Shirt front", "Sponsorumuz": "Our sponsor", "Kasa elması": "Treasury diamonds", "40 gün boyunca iptal ve iade yok · son 24 saatte yenilenebilir": "No cancellation or refund for 40 days · renewable in the last 24 hours", "kalan süre silinir": "remaining time is lost", "Fiyat güncellendi": "Price updated", "Kasada yeterli elmas yok": "Not enough diamonds in the treasury", "Takımın sponsoru var": "The team already has a sponsor", "Yalnız kaptan ve yardımcılar alabilir": "Only the captain and vice-captains can buy", "Sponsor alınamadı": "Sponsor could not be signed", "Sponsor anlaşması imzalandı": "Sponsorship deal signed", "Bilet katkısı": "Ticket contribution", "Oyuncu primi": "Player bonus", "Toplam katkı": "Total contribution", "Sponsor karşılar": "Covered by sponsor", "her maaş gününde": "on every payday", "Beraberlik primi katkısı": "Draw bonus contribution", "Galibiyet primi katkısı": "Win bonus contribution", "Sponsor anlaşması": "Sponsorship deal", "Sponsor desteği": "Sponsor support", "Sponsor ödemesi": "Sponsor payment", "Bu taksit bordro": "Payroll this instalment"});
  if (P) P.unshift(
    [/^Sponsor Maaş Desteği — (.+)$/, "Sponsor Wage Support — $1"],
    [/^(.+?), (.+?) kasasına maaş desteği yatırdı\.$/, "$1 paid wage support into the $2 treasury."],
    [/^• Bu taksit bordro: (.+)$/, "• Payroll this instalment: $1"],
    [/^• Maaş desteği %(\d+): (.+)$/, "• Wage support $1%: $2"],
    [/^• Sponsor primi \((.+?) · %(\d+)\): (.+)$/, "• Sponsor bonus ($1 · $2%): $3"],
    [/^Sponsor primi: (.+)$/, "Sponsor bonus: $1"],
    [/^Sponsor: (.+?) · 40 gün$/, "Sponsor: $1 · 40 days"]
  );
})();

/* 1242b — Sponsor ayrıntı baloncuğu */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Maaş günlerinde bordronun bu oranı kasaya yatar · 40 günde 4 maaş günü": "On paydays this share of the payroll goes into the treasury · 4 paydays in 40 days", "/ maaş günü": "/ payday", "İç saha maçlarında bilet gelirine ek, kasaya yatar": "Extra on top of ticket income in home matches, paid into the treasury", "/ iç saha maçı": "/ home match", "Galibiyet ve beraberlik primine ek; iç sahada ve deplasmanda": "Extra on top of win and draw bonuses; home and away", "Lig maçı:": "League match:", "galibiyet": "win", "beraberlik": "draw", "Maaş günlerinde aktif oyunculara maaşlarının bu oranında prim, cüzdanlarına yatar": "On paydays active players get a bonus of this share of their wage, paid into their wallets", "Senin primin": "Your bonus", "Takımdaki herkesin antrenmanı kısalır": "Training is shorter for everyone in the team", "sn": "s", "Antrenmandan kazanılan yetenek puanı artar": "Skill points earned from training increase", "Antrenmandan kazanılan XP artar": "XP earned from training increases", "Kendi enerji ürününe ektir": "Added on top of your own energy item", "İmzada takım deposuna eklenir: sağlık, kondisyon, moral": "Added to the team storage on signing: medical, fitness, morale", "40 gün boyunca her gün kasaya yatar": "Paid into the treasury every day for 40 days"});
})();

/* 1257 — Hızlı Bitir: sunucu fiyatı farklı */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"Fiyat güncellendi, tekrar dokun.": "Price updated, tap again."});
})();

/* 1258 — Ayarlar › İsim / Uyruk değiştirme */
(function () {
  var S = window.I18N && window.I18N.en;
  if (S) Object.assign(S, {"İsim Değiştir": "Change Name", "Uyruk Değiştir": "Change Nationality", "İsim Değişikliği": "Name Change", "Uyruk Değişikliği": "Nationality Change", "Şu anki isim": "Current name", "Yeni isim": "New name", "Şu anki uyruk": "Current nationality", "Yeni uyruk": "New nationality", "Yalnız harf": "Letters only", "1–3 kelime": "1–3 words", "Her kelime en az 2 harf": "At least 2 letters per word", "Baş harf büyük, gerisi küçük": "First letter capital, rest lowercase", "Değiştirdikten sonra 40 gün tekrar değiştiremezsin.": "After a change, you can't change it again for 40 days.", "40 gün boyunca ismini tekrar değiştiremezsin.": "You can't change your name again for 40 days.", "Yeni ismin oyunun her yerinde görünür.": "Your new name appears everywhere in the game.", "Takım sohbetine bildirim düşer.": "Your team chat will be notified.", "40 gün boyunca uyruğunu tekrar değiştiremezsin.": "You can't change your nationality again for 40 days.", "Yabancı kaptanlı kulüpler federasyonda oy kullanamaz ve aday olamaz.": "Clubs with a foreign captain cannot vote or run for office in the federation.", "Uyruğun şu an değiştirilemez": "Your nationality can't be changed right now", "Federasyon başkanıyken uyruk değiştiremezsin.": "You can't change your nationality while you are federation president.", "Federasyon başkan yardımcısıyken uyruk değiştiremezsin.": "You can't change your nationality while you are federation vice president.", "Son değişiklik": "Last change", "Açılır": "Unlocks", "Son milli maç": "Last international", "Tekrar dene": "Try again", "Oturum bulunamadı, yeniden giriş yap.": "Session not found, please sign in again.", "Profil bulunamadı.": "Profile not found.", "Yeni ismini yaz.": "Enter your new name.", "İsim yalnız harflerden oluşabilir.": "The name can only contain letters.", "İsim en fazla 3 kelime olabilir.": "The name can have at most 3 words.", "Her kelimenin baş harfi büyük, gerisi küçük olmalı.": "Each word must start with a capital letter, the rest lowercase.", "Her kelime en az 2 harf olmalı.": "Each word must have at least 2 letters.", "İsim en fazla 24 karakter olabilir.": "The name can be at most 24 characters.", "Bu isim kullanılamaz.": "This name can't be used.", "Bu isim başka bir oyuncuda kullanılıyor.": "This name is already used by another player.", "Geçersiz uyruk.": "Invalid nationality.", "Bu zaten şu anki uyruğun.": "This is already your nationality.", "Yeni isim şu anki isminle aynı.": "The new name is the same as your current name.", "İsmin değiştirildi.": "Your name has been changed.", "Uyruğun değiştirildi.": "Your nationality has been changed."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.unshift(
    [/^İsmini (\d+) gün sonra değiştirebilirsin$/, function (m) { return 'You can change your name in ' + m[1] + (m[1] === '1' ? ' day' : ' days'); }],
    [/^Uyruğunu (\d+) gün sonra değiştirebilirsin$/, function (m) { return 'You can change your nationality in ' + m[1] + (m[1] === '1' ? ' day' : ' days'); }],
    [/^(.+) milli takımında oynadığın için son milli maçından sonra 120 gün beklemelisin\.$/, "Because you played for the $1 national team, you must wait 120 days after your last international match."],
    [/^(.+) milli takımında oynarsan, son milli maçından sonra 120 gün uyruk değiştiremezsin\.$/, "If you play for the $1 national team, you can't change your nationality for 120 days after your last international match."],
    [/^(.+) milli kadrosundan çıkarılırsın\.$/, "You will be removed from the $1 national squad."],
    [/^(.+) takımında yabancı oyuncu sayılırsın\.$/, "You will count as a foreign player at $1."],
    [/^(.+) takımında yerli oyuncu sayılırsın\.$/, "You will count as a domestic player at $1."],
    [/^(.+) takımında yabancı oyuncu sınırı dolu \((\d+)\/(\d+)\)\.$/, "$1 has reached its foreign player limit ($2/$3)."],
    [/^(.+?) adını (.+) olarak değiştirdi\.$/, "$1 changed their name to $2."]
  );
})();
/* 1308 — yeni transfer ve sözleşme sistemi */
(function () {
  var S = window.I18N && window.I18N.en; if (!S) return;
  Object.assign(S, {"Teklif oyuncuya gider. Kabul ederse transfer hemen tamamlanır.":"The offer goes to the player. If he accepts, the transfer is completed at once.","Teklifler oyuncuya gider. 7 günden uzun süredir oyuna girmiyorsa alıcı onu hemen takımına katar.":"Offers go to the player. If he has been inactive for more than 7 days, the buyer adds him to the team at once.","Süreyi kiralayan takım seçer.":"The borrowing club chooses the length.","Bedel kasandan ödenir, oyuncu hemen takımına geçer.":"The fee is paid from your treasury and the player joins your team at once.","Transfer günlerinde başka kulüplerin teklifi sana gelir. Kabul edersen kaptanın onayı gerekmez.":"On transfer days, offers from other clubs come to you. If you accept, the captain’s approval is not needed.","Takımın seni yarım ya da 1 sezonluğuna kiralayabilir; onayın sorulmaz.":"Your team can loan you out for half a season or 1 season; your consent is not asked.","Satış listesindeyken 7 günden uzun süre oyuna girmezsen onayın sorulmadan satılabilirsin.":"If you are listed for sale and stay inactive for more than 7 days, you can be sold without your consent.","Kendi isteğinle ayrılırsan kalan sürenin tazminatını ödersin; sadakat puanın düşer.":"If you leave by choice, you pay compensation for the remaining time and your loyalty score drops.","Tazminat, imza günündeki bonservisinin kalan sözleşmene düşen payıdır: euro ve elmas.":"The compensation is the share of your transfer fee on signing day that falls on the remaining contract: euros and diamonds.","Sözleşme 5 sezondur; her yarım sezonda tazminat onda bir azalır. Başlamış yarım sezon tam sayılır.":"The contract lasts 5 seasons; the compensation drops by one tenth every half season. A started half season counts in full.","Transfer günlerinde başka bir kulübün teklifini kabul edersen tazminat ödemezsin; bedeli yeni kulübün öder.":"If you accept another club’s offer on transfer days, you pay no compensation; your new club pays the fee.","Sözleşmen bittiğinde tazminat ödemeden ayrılabilir ya da 5 sezon daha yenileyebilirsin.":"When your contract ends, you can leave without compensation or renew for another 5 seasons.","Cüzdanında yeterli euro ve elmas yok.":"You don’t have enough euros and diamonds in your wallet.","Cüzdanında yeterli bakiye yok.":"Your wallet balance is too low.","Mevcut bitiş":"Current end","Yeni sözleşme":"New contract","yenilenmezse serbest kalır":"becomes a free agent if not renewed","Son giriş":"Last login","Gönderildi":"Sent","Fiyat güncellendi, tekrar dokun.":"Price updated, tap again.","Oyuncu takımına katıldı":"The player joined your team","Oyuncu bu dönem transfer oldu; aynı dönemde yeniden transfer olamaz.":"The player has already transferred in this window and can’t transfer again.","Bir takımdan aynı dönemde en fazla 3 oyuncu alınabilir.":"You can sign at most 3 players from the same team in one window.","Bekleyen tekliflerinle birlikte kasandaki bakiye yetmiyor.":"Together with your pending offers, the treasury balance is too low.","Bu takımla transfer ve kiralık yapılamaz.":"Transfers and loans with this team are not possible.","Oyuncu şu an teklif almıyor.":"The player is not taking offers right now.","Oyuncu oyuna girdi; ona teklif sun.":"The player is active again; make him an offer.","Sözleşme yalnız son yarım sezonda yenilenir.":"A contract can only be renewed in its last half season.","Alıcı takımda bu mevki dolu.":"This position is full in the buying team.","Oyuncunun sözleşmesi sürüyor. Transfer ya da kiralık teklifi yap.":"The player is under contract. Make a transfer or loan offer.","Sözleşmen sürüyor; bu teklif geçersiz.":"You are under contract; this offer is not valid.","Bu teklife karar verildi.":"This offer has already been decided.","Teklifi yapan takımın kasasında yeterli bakiye yok.":"The offering team’s treasury balance is too low.","Teklifi yapan takımın kadrosu dolu.":"The offering team’s squad is full.","Kararı oyuncu verir.":"The player decides.","Satış listesinde":"Listed for sale","Sözleşmesi bitiyor":"Contract ending","Kirada":"On loan","Alt yapıda":"In the academy","Kasandaki bakiyeye uygun oyuncu bulunamadı.":"No player fits your treasury balance."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (P) P.unshift(
    [new RegExp("^(.+?), (.+?) A takımı için 5 sezonluk sözleşme teklif etti\\.$"), "$1 offered you a 5-season contract for the $2 first team."],
    [new RegExp("^(.+?) seni kadrosuna katmak istiyor\\.$"), "$1 wants to sign you."],
    [new RegExp("^Kabul edersen (.+?) takımındaki kiralığın biter\\.$"), "If you accept, your loan at $1 ends."],
    [new RegExp("^(.+?) takımına transfer oldun\\.$"), "You transferred to $1."],
    [new RegExp("^(.+?), (.+?) için transfer teklifi yaptı\\.$"), "$1 made a transfer offer for $2."],
    [new RegExp("^(.+?), (.+?) için kiralık teklifi yaptı\\.$"), "$1 made a loan offer for $2."],
    [new RegExp("^(.+?), (.+?) için yaptığın kiralık teklifini reddetti\\.$"), "$1 rejected your loan offer for $2."],
    [new RegExp("^(.+?) transfer teklifini reddetti\\.$"), "$1 rejected the transfer offer."],
    [new RegExp("^(.+?) seni (.+?) takımına kiraladı\\.$"), "$1 loaned you out to $2."],
    [new RegExp("^(.+?), (.+?) takımına kiralandı\\.$"), "$1 was loaned out to $2."],
    [new RegExp("^(.+?), (.+?) takımına transfer oldu\\.$"), "$1 transferred to $2."],
    [new RegExp("^(.+?) teklifi kabul etti ve kadroya katıldı\\.$"), "$1 accepted the offer and joined the squad."],
    [new RegExp("^(.+?) kiralık olarak kadroya katıldı\\.$"), "$1 joined the squad on loan."],
    [new RegExp("^(.+?) teklifi kabul etti\\.$"), "$1 accepted the offer."],
    [new RegExp("^(.+?) kiralık olarak takıma katıldı\\. Merhaba de!$"), "$1 joined the team on loan. Say hello!"],
    [new RegExp("^(.+?) kiralandı, yeni takımı: (.+)$"), "$1 was loaned out to $2."],
    [new RegExp("^(.+?) tazminat ödeyip takımdan ayrıldı\\.$"), "$1 paid the compensation and left the team."],
    [new RegExp("^(.+?) tazminat ödeyip (.+?) takımından \\(kiralık\\) ayrıldı\\.$"), "$1 paid the compensation and left $2 (loan)."],
    [new RegExp("^Kiralandı — (.+)$"), "Loaned Out — $1"],
    [new RegExp("^Kiralandın — (.+)$"), "You Are on Loan — $1"],
    [new RegExp("^Kiralık Bitti — (.+)$"), "Loan Ended — $1"],
    [new RegExp("^Kiralık Teklifi — (.+)$"), "Loan Offer — $1"],
    [new RegExp("^Transfer Teklifi — (.+)$"), "Transfer Offer — $1"],
    [new RegExp("^Transfer Oldu — (.+)$"), "Transferred — $1"],
    [new RegExp("^Transfer Oldun — (.+)$"), "Transfer Completed — $1"],
    [new RegExp("^Teklif Kabul Edildi — (.+)$"), "Offer Accepted — $1"],
    [new RegExp("^Sözleşme Yenileme — (.+)$"), "Contract Renewal — $1"],
    [new RegExp("^(.+) Tazminat Ödedi$"), "$1 Paid Compensation"],
    [new RegExp("^• Kasana iade: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Refunded to your treasury: $1"],
    [new RegExp("^• Kiralama bedeli: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Loan fee: $1"],
    [new RegExp("^• Kiralayan takıma iade: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Refunded to the borrowing team: $1"],
    [new RegExp("^• Tazminat: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Compensation: $1"],
    [new RegExp("^• Sezonluk maaş: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Season salary: $1"],
    [new RegExp("^• Oyuncuya ödenen maaş alacağı: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Unpaid wages paid to the player: $1"],
    [new RegExp("^• Ödenen maaş alacağın: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Your unpaid wages, now paid: $1"],
    [new RegExp("^• Euro: ([\\d.]+ €)$"), "• Euros: $1"],
    [new RegExp("^• Maaşını (.+?) öder$"), "• $1 pays your wage"],
    [new RegExp("^• Bitiş: (\\d+)\\. sezon (sonu|ara transfer) · (.+)$"), function (m) { return "• End: " + (m[2] === 'sonu' ? "end of season " + m[1] + "" : "season " + m[1] + " mid-season window") + ' · ' + m[3]; }],
    [new RegExp("^• Dönüş: (\\d+)\\. sezon (sonu|ara transfer) · (.+)$"), function (m) { return "• Returns: " + (m[2] === 'sonu' ? "end of season " + m[1] + "" : "season " + m[1] + " mid-season window") + ' · ' + m[3]; }]
  );
})();
/* ─── 1317 · TRİNKLAN + düello elması ─── */
Object.assign(window.I18N.en, {
  "TRİNKLAN Daveti": "TRİNKLAN Invite",
  "TRİNKLAN Kuralları": "TRİNKLAN Rules",
  "Bugünkü TRİNKLAN hakkın doldu": "You've used all your TRİNKLAN games for today",
  "Bu oyuncuyla bugün TRİNKLAN oynadın": "You already played TRİNKLAN with this player today",
  "Oyun hazırlanıyor": "Preparing the game",
  "Oyun yüklenemedi": "The game could not be loaded",
  "Oyun tamamlanamadı": "The game was not completed",
  "Tekrar Dene": "Try Again",
  "Oyundan çık": "Leave the game",
  "Çıkarsan düelloyu kaybedersin.": "If you leave, you lose the duel.",
  "Rakibin hâlâ oynuyor. Sonucu Son Düellolar bölümünde görürsün.": "Your opponent is still playing. You'll see the result under Recent Duels.",
  "İki oyuncu aynı parkuru aynı anda koşar. Herkes kendini görür, rakibinin puanı ekranın üstünde akar. En çok puanı toplayan kazanır.": "Both players run the same course at the same time. You see only yourself, while your opponent's points update at the top of the screen. The player with the most points wins.",
  "Sağa ya da sola kaydır: şerit değiştir. Yukarı kaydır: zıpla. Aşağı kaydır: yerden kay. Pas, aşırtma ve şut düğmeleri gerektiğinde ekranda belirir.": "Swipe left or right to change lanes, up to jump, down to slide. The pass, chip and shoot buttons appear when you need them.",
  "Yoldaki puanların değeri. Hepsi toplanamaz: şeridini seç.": "The value of the points on the course. You can't collect them all: choose your lane.",
  "Duvar pası, çember, kafa topu, çalım ve mini kaleye atılan gol ek puan getirir.": "Wall passes, hoops, headers, dribbles and mini goals give extra points.",
  "Engele takılırsan sendeler ya da düşersin: hem puan hem zaman kaybedersin.": "If you hit an obstacle you stumble or fall, losing both points and time.",
  "Şut alanına ilk gelen oyuncunun ek puanı.": "Bonus points for the first player to reach the shooting area.",
  "Kaledeki hedeflerin puanı. Hedefini seç, işaret yeşildeyken vur. Direkten dönen top puanın bir kısmını getirir.": "Points for the targets in the goal. Pick your target and shoot while the marker is in the green. A shot off the post earns part of the points.",
  "Oyun en çok 3,5 dakika sürer. Süre dolarsa elindeki puanla biter.": "A game lasts up to 3.5 minutes. If time runs out, it ends with the points you have.",
  "Her oyunda zor görevlerden birinin içinde 1 elmas saklıdır. Görevi başarırsan senin olur, kaçırırsan orada olduğunu görürsün.": "In every game, 1 diamond is hidden in one of the hard tasks. Complete the task and it's yours; miss it and you'll see where it was.",
  "Oyundan çıkan oyuncu düelloyu kaybeder; enerji ve elmas alamaz.": "A player who leaves loses the duel and gets no energy or diamond.",
  "Maçtan çıkan oyuncu maçı kaybeder; enerji ve elmas alamaz.": "A player who leaves loses the match and gets no energy or diamond.",
  "Aynı anda gönderebileceğin TRİNKLAN daveti.": "TRİNKLAN invites you can send at once.",
  "75 sn": "75 s",
  "Kabulden sonra iki oyuncu da bu sürede oyuna girmeli; giremeyen olursa oyun iptal olur ve iki ücret de iade edilir.": "After accepting, both players must enter the game within this time; otherwise it is cancelled and both fees are refunded.",
  "Galibiyet, beraberlik ve mağlubiyet puanı. Üç oyunun puanları birlikte haftalık Düello Ustası yarışına yazılır.": "Points for a win, draw and loss. Points from all three games count together in the weekly Duel Master race.",
  "Galibiyet, beraberlik ve mağlubiyet enerjisi. Düello bitince enerjine eklenir ve günlük enerji sınırını aşabilir.": "Energy for a win, draw and loss. It is added when the duel ends and can exceed your daily energy limit.",
  "Takım arkadaşınla düello yalnız eğlence içindir: puan, enerji ve elmas verilmez, günlük hakkından düşmez.": "Duels with a teammate are just for fun: no points, energy or diamonds, and they don't use your daily limit.",
  "Bir günde oynayabileceğin en fazla TRİNKLAN oyunu.": "Maximum TRİNKLAN games you can play in a day.",
  "Aynı rakiple bir günde oynayabileceğin TRİNKLAN oyunu.": "TRİNKLAN games you can play against the same opponent in a day.",
  "Bir günde oynayabileceğin en fazla penaltı düellosu.": "Maximum penalty duels you can play in a day.",
  "Bir günde oynayabileceğin en fazla FİSKE maçı.": "Maximum FİSKE matches you can play in a day.",
  "Her oyuncunun 5 penaltısından birinde, kalenin bir köşesinde 1 elmas saklıdır. O köşeye gol atarsan senin olur; kaçırırsan nerede olduğunu görürsün.": "In one of each player's 5 penalties, 1 diamond is hidden in part of the goal. Score there and it's yours; miss it and you'll see where it was.",
  "Maçta her oyuncunun bir sırasında sahada küçük bir elmas belirir. O atışta topun elmasa değerse senin olur, değmezse kaybolur.": "Once per match, a small diamond appears on the pitch during your turn. If the ball touches it with that shot, it's yours; if not, it disappears.",
  "Bu yarışmada her hafta Penaltı, FİSKE ve TRİNKLAN düellolarından en çok puan toplayan oyuncular yarışır. Galibiyet 3, beraberlik 2, mağlubiyet 1 puan getirir.": "Each week, the players who earn the most points from Penalty, FİSKE and TRİNKLAN duels compete in this race. A win gives 3 points, a draw 2 and a loss 1.",
  "Her oyunda günde en fazla 8 düello oynayabilir, aynı rakiple her oyunda günde bir kez karşılaşabilirsin. Takım arkadaşınla oynadığın düello puan getirmez.": "You can play up to 8 duels a day in each game and face the same opponent once a day per game. Duels with a teammate give no points.",
  "3. Düello: Penaltı, FİSKE ve TRİNKLAN": "3. Duel: Penalty, FİSKE and TRİNKLAN",
  "Penaltı düellosu, FİSKE ve TRİNKLAN iki oyuncu arasında oynanan, beceri temalı mini oyunlardır. Katılım ücreti yalnızca oyun içi sanal para (€) ile ödenir ve oyuna gider; düellodan para ödülü kazanılmaz. Düelloda bir görevi başaran oyuncu 1 💎 alabilir; haftalık Düello Ustası sıralamasında da yalnızca oyun içi 💎 ödülü verilir. Gerçek para ile oynanmaz ve gerçek para karşılığı yoktur.": "The penalty duel, FİSKE and TRİNKLAN are skill-based mini games between two players. The entry fee is paid only with in-game virtual currency (€) and goes to the game; no money prize is won from duels. A player who completes a task in a duel may receive 1 💎; the weekly Duel Master ranking also gives only in-game 💎. They are not played with real money and have no real-money value.",
  "Düello elması": "Duel diamond",
  "TRİNKLAN iadesi": "TRİNKLAN refund"
});
/* 1325 — transfer olan oyuncu 7 gün eski takımına dönemez */
(function () {
  var S = window.I18N && window.I18N.en, P = window.I18N_PATTERNS && window.I18N_PATTERNS.en; if (!S) return;
  Object.assign(S, { "Satılan ya da takımdan çıkarılan oyuncu 7 gün boyunca eski takımına dönemez.": "A player who was sold or removed can’t return to his former team for 7 days.", "Takıma Alınamaz": "Can’t be signed" });
  if (P) P.unshift(
    [/^((?:⛔|❌) )?Satılan ya da takımdan çıkarılan oyuncu 7 gün boyunca eski takımına dönemez\.$/, "$1A player who was sold or removed can’t return to his former team for 7 days."],
    [/^((?:⛔|❌) )?Satılan ya da takımdan çıkarılan oyuncu 7 gün boyunca eski takımına dönemez\. Kalan: (\d+) gün (\d+) saat\.$/, "$1A player who was sold or removed can’t return to his former team for 7 days. Remaining: $2 d $3 h."],
    [/^((?:⛔|❌) )?Satılan ya da takımdan çıkarılan oyuncu 7 gün boyunca eski takımına dönemez\. Kalan: (\d+) gün\.$/, "$1A player who was sold or removed can’t return to his former team for 7 days. Remaining: $2 d."],
    [/^((?:⛔|❌) )?Satılan ya da takımdan çıkarılan oyuncu 7 gün boyunca eski takımına dönemez\. Kalan: (\d+) saat\.$/, "$1A player who was sold or removed can’t return to his former team for 7 days. Remaining: $2 h."]
  );
})();

/* 1330 — Sezon Takvimi: "Championship · Grup 5. Maç" gibi kupa · tur satırları */
(function () {
  var S = window.I18N && window.I18N.en, P = window.I18N_PATTERNS && window.I18N_PATTERNS.en;
  if (!S || !P) return;
  Object.assign(S, {"CHM Finali": "CHM Final", "CHM Finali 🏆": "CHM Final 🏆", "ELI Finali": "ELI Final", "ELI Finali 🏆": "ELI Final 🏆", "CON Finali": "CON Final", "CON Finali 🏆": "CON Final 🏆", "EURO Son 16": "EURO Round of 16", "takvim.ara": "BREAK"});
  P.unshift([/^(Championship|Elite Ligi|Elite League|Convergence|EURO National Cup|EURO Cup|National Cup|Federasyon) · ((?:Play-off(?: 2)?|Grup \d\. Maç|Son (?:32|16) - \d\. Maç|(?:Çeyrek|Yarı) Final - \d|(?:CHM|ELI|CON) Finali|Final|Kura Çekimi|Seçim Günü|Seçim Sonuçları))( ?(?:🎯|🏆|🎲|🗳️|🏛️))?$/, function (m) {
    return (m[1] === 'Elite Ligi' ? 'Elite League' : S[m[1]] || m[1]) + ' · ' + (S[m[2]] || S[m[2] + (m[3] || '')] || m[2]) + (S[m[2]] ? (m[3] || '') : '');
  }]);
})();
