/* ═══════════════════════════════════════════════════════════════════
   CITY SOCCER CLUB — ALMANCA SÖZLÜK  (de)

   Anahtar = oyunda geçen Türkçe metnin BİREBİR kendisi.
   Burada olmayan her şey (oyuncu adı, takım adı, sohbet) olduğu gibi kalır.

   Bu dosya index.html tarafından, YALNIZCA dil Almanca ise indirilir.

   Güncelleme yaparken: index.html içindeki _i18nSozlukSurum değerini de
   artır, yoksa tarayıcı eski kopyayı kullanmaya devam eder.
   ═══════════════════════════════════════════════════════════════════ */
window.I18N = window.I18N || {};
window.I18N.de = window.I18N.de || {};
window.I18N_PATTERNS = window.I18N_PATTERNS || {};
window.I18N_PATTERNS.de = window.I18N_PATTERNS.de || [];

/* Desen içindeki alt metni çevirmek için: önce sözlük, sonra tam T(). */
window._i18nIcCevirDe = function (t) {
  if (window.I18N && window.I18N.de && window.I18N.de[t] != null) return window.I18N.de[t];
  try { if (typeof window.T === 'function') { var r = window.T(t); if (r != null) return r; } } catch (e) {}
  return t;
};
var _icD = window._i18nIcCevirDe;

/* Almanca sıra sayısı: 1 → "1.", lig adları için */
var _DE_LIG = ['', '2. Liga', '3. Liga', '4. Liga', '5. Liga', '6. Liga', '7. Liga', '8. Liga'];

/* ── Çekirdek desenler (index.html'den taşınan 50 desen) ───────────── */
window.I18N_PATTERNS.de.push(
  [/^Gün (\d+)$/,                         'Tag $1'],
  [/^Gün (\d+) \/ (\d+)$/,                'Tag $1 / $2'],
  [/^Sezon (\d+)$/,                       'Saison $1'],
  [/^Sezon (\d+)'de başlar$/,             'Beginnt in Saison $1'],
  [/^Hafta (\d+)$/,                       'Woche $1'],
  [/^(\d+)\. Hafta$/,                     'Woche $1'],
  [/^(\d+)\. Lig$/,                       m => _DE_LIG[Number(m[1])] || (m[1] + '. Liga')],
  [/^(\d+)\. Lig (\d+)\. Hafta$/,         m => (_DE_LIG[Number(m[1])] || (m[1] + '. Liga')) + ' · Woche ' + m[2]],
  [/^Seri: (\d+)\/7 gün$/,                'Serie: $1/7 Tage'],
  [/^Gün (\d+) Hediyen Hazır$/,           'Geschenk für Tag $1 bereit'],
  [/^(\d+) gün$/,                         '$1 Tage'],
  [/^(\d+) maç$/,                         '$1 Spiele'],
  [/^(\d+) gol$/,                         '$1 Tore'],
  [/^(\d+) asist$/,                       '$1 Vorlagen'],
  [/^Cezalı \((\d+) maç\)$/,              'Gesperrt ($1 Spiele)'],
  [/^Sakat — (\d+)s iyileşme$/,           'Verletzt — $1 Std. Heilung'],
  [/^Kademe (\d+)$/,                      'Stufe $1'],
  [/^Grup (\d+)\. Maç$/,                  'Gruppenspieltag $1'],
  [/^Son (\d+) - (\d+)\. Maç$/,           'Runde der letzten $1 – Spiel $2'],
  [/^(\d+)\. maç$/,                       'Spiel $1'],
  [/^(\d+) takım · (\d+) maç$/,           '$1 Teams · $2 Spiele'],
  [/^(.+?) \+(\d+)%$/,                    m => _icD(m[1]) + ' +' + m[2] + '%'],
  [/^(.+?) cezası$/,                      m => _icD(m[1]) + '-Sperre']
);

window.I18N_PATTERNS.de.push(
  [/^Cezalı \(\$\{_susp\} maç\)$/,        'Gesperrt (${_susp} Spiele)'],
  [/^Yarın ·$/,                           'Morgen ·'],
  [/^(\d+) kişi$/,                        '$1 Personen'],
  [/^(\d+)\. sıra$/,                      'Platz $1'],
  [/^(\d+)\. Maç$/,                       'Spieltag $1'],
  [/^(\d+) maça çık$/,                    'Bestreite $1 Spiele'],
  [/^(\d+) kez maçın adamı ol$/,          'Werde $1-mal Spieler des Spiels'],
  [/^(\d+) kez takıma katıl$/,            'Tritt $1-mal einem Team bei'],
  [/^%(\d+) hazır$/,                      '$1 % bereit'],
  [/^\+%(\d+) hücum, \+%(\d+) savunma$/,  '+$1 % Angriff, +$2 % Abwehr'],
  [/^(\d+) takım · (\d+) maç$/,           '$1 Teams · $2 Spiele'],
  [/^(\d+)\/(\d+) gün$/,                  '$1/$2 Tage']
);

window.I18N_PATTERNS.de.push(
  [/^(.+?) · Hafta (\d+)$/,   m => _icD(m[1]) + ' · Woche ' + m[2]],
  [/^· Gün (\d+)$/,           '· Tag $1'],
  [/^Gün (\d+) ·$/,           'Tag $1 ·'],
  [/^Sezon (\d+) görev süresi$/, 'Aufgabenzeitraum Saison $1'],
  [/^(\d+)\.,\s*(\d+)\.,\s*(\d+)\. ve (\d+)\. günleri$/, 'Tage $1, $2, $3 und $4'],
  [/^Son (\d+) Maç$/,         'Letzte $1 Spiele'],
  [/^Son (\d+) maç$/,         'letzte $1 Spiele'],
  [/^(\d+) farklı rol$/,      '$1 verschiedene Rollen'],
  [/^(\d+) kişi · Başkan tarafından atandı$/, '$1 Personen · vom Präsidenten ernannt']
);

window.I18N_PATTERNS.de.push(
  [/^(Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi|Pazar), (\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (\d{4})$/,
    m => _icD(m[1]) + ', ' + m[2] + '. ' + _icD(m[3]) + ' ' + m[4]],
  [/^(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (\d{4})$/,
    m => m[1] + '. ' + _icD(m[2]) + ' ' + m[3]],
  [/^⚽ Maç tamamlandı · (.+)$/, '⚽ Spiel beendet · $1'],
  [/^Sv\. (\d+)$/,               'Lv. $1'],
  [/^Sezon (\d+) sona erdi$/,    'Saison $1 ist beendet'],
  [/^(\d+)\. denemede yüklendi$/, 'beim $1. Versuch geladen']
);

/* ── 1. dalga ─────────────────────────────────────────── */
Object.assign(window.I18N.de, {
// ── Gezinme / genel eylemler ──
'Kapat':'Schließen','Geri':'Zurück','Geri dön':'Zurückgehen','Ana sayfaya dön':'Zurück zur Startseite',
'Ana menü':'Hauptmenü','Ana Menü':'Hauptmenü','🏠 Ana Menüye Dön':'🏠 Zurück zum Hauptmenü',
'İptal':'Abbrechen','Vazgeç':'Abbrechen','Tamam':'OK','Evet':'Ja','Hayır':'Nein',
'Sil':'Löschen','SİL':'LÖSCHEN','Kaydet':'Speichern','Kaydet ✓':'Speichern ✓','Gönder':'Senden',
'Seç':'Auswählen','Seçin...':'Auswählen...','Seçim':'Auswahl','Kaldır':'Entfernen',
'Devam Et →':'Weiter →','Başlat':'Starten','Çıkış':'Abmelden','Çıkış Yap':'Abmelden',
'Giriş Yap':'Anmelden','Kayıt Ol':'Registrieren','Menü':'Menü','Ayarlar':'Einstellungen',
'Paylaş':'Teilen','Beğen':'Gefällt mir','Beğenme':'Gefällt mir nicht','Yanıtla...':'Antworten...',
'Tümü':'Alle','Tümü ›':'Alle ›','Listeye Geri Dön':'Zurück zur Liste','Evet, Geri Al':'Ja, rückgängig',
'Değiştir ✓':'Ändern ✓','Geliştir ✓':'Ausbauen ✓','Satın Al':'Kaufen','Satın Al ✓':'Kaufen ✓','💎 Satın Al':'💎 Kaufen',
'Yükleniyor…':'Wird geladen…','Yükleniyor...':'Wird geladen...','⏳ Yükleniyor…':'⏳ Wird geladen…','⏳ Yükleniyor...':'⏳ Wird geladen...',
'Aranıyor…':'Suche läuft…','Bağlantı yok':'Keine Verbindung','Sunucu hatası:':'Serverfehler:',
'Veri okunamadı':'Daten konnten nicht gelesen werden','Veri yüklenemedi.':'Die Daten konnten nicht geladen werden.',
'Boş':'Leer','Yeni':'Neu','Detay':'Details','Toplam':'Gesamt','Süre':'Dauer','Saat':'Uhrzeit',
'Sıra':'Platz','Sıralama':'Tabelle','Sıralama modları':'Ranglisten-Modi','Sıralama yükleniyor…':'Rangliste wird geladen…',

// ── Üst gezinme / bölümler ──
'ETKİNLİK':'EVENTS','SONUÇLAR':'ERGEBNISSE','LİGLER':'LIGEN','ARŞİV':'ARCHIV','SAHNESİ':'BÜHNE',
'HIZLI ERİŞİM':'SCHNELLZUGRIFF','Eğlence':'Unterhaltung','Mağaza':'Shop','Cüzdan':'Geldbörse',
'Etkinlik Akışı':'Aktivitäten','Avrupa Sahnesi':'Europabühne','AVRUPA SAHNESİ':'EUROPÄISCHE BÜHNE',
'Takımım':'Mein Team','Oyuncum':'Mein Spieler','Kariyer':'Karriere','Gelen Kutusu':'Posteingang','Bildirim':'Benachrichtigung',

// ── Maç ──
'Maç':'Spiel','MAÇ':'SPIEL','Maçlar':'Spiele','Maç Bitti':'Spiel beendet','MAÇ BİTTİ':'ABPFIFF','BİTTİ':'BEENDET',
'Maçı İzle':'Spiel ansehen','Maça Git':'Zum Spiel','▶️ Maça Git':'▶️ Zum Spiel',
'Maçı tam ekranda izle':'Spiel im Vollbild ansehen','Maç henüz başlamadı…':'Das Spiel hat noch nicht begonnen…',
'Maçta gol atılmadı':'Keine Tore gefallen','Maç eşitlikle bitti':'Das Spiel endete unentschieden',
'Henüz maç oynanmadı':'Noch keine Spiele gespielt','Bekleyen maç yok':'Keine ausstehenden Spiele',
'Maçın Adamı':'Spieler des Spiels','Sahanın Adamı':'Spieler des Spiels',
'MAÇ İÇİ DEĞİŞİKLİKLER':'AUSWECHSLUNGEN IM SPIEL',
'Maç Kadrosundan Çıkar':'Aus dem Spieltagskader entfernen','Maç kadrosundan çıkar':'Aus dem Spieltagskader entfernen',
'Canlı izleyici sayısı':'Live-Zuschauer','⏳ DEVAM EDİYOR':'⏳ LÄUFT',
'Henüz önemli olay yok...':'Noch keine wichtigen Ereignisse...',
'PENALTI KAÇTI!':'ELFMETER VERSCHOSSEN!','Penaltı Kurtarma':'Gehaltene Elfmeter','Penaltılar':'Elfmeter',
'UZATMA':'VERLÄNGERUNG','PENALTILAR':'ELFMETERSCHIESSEN','turu geçti':'ist weiter',
'Maç tamamlandı':'Spiel beendet','Devam ediyor':'Läuft','Goller':'Tore',

// ── Lig / turnuva ──
'Lig':'Liga','Ligi':'Liga','Lig Maçı':'Ligaspiel','⚽ Lig':'⚽ Liga',
'Süper Lig':'Superliga','Türkiye Süper Ligi':'Türkische Superliga',
'1. Lig':'2. Liga','2. Lig':'3. Liga','3. Lig':'4. Liga','4. Lig':'5. Liga','5. Lig':'6. Liga','6. Lig':'7. Liga',
'Turnuva':'Turnier','🏆 Turnuva':'🏆 Turnier','Kupa':'Pokal','Tüm kupalar':'Alle Trophäen',
'Henüz kupa kazanılmadı':'Noch keine Trophäen gewonnen','ŞAMPİYON':'MEISTER','Şampiyon':'Meister',
'Grup Aşaması':'Gruppenphase','Gruplar hazırlanıyor':'Gruppen werden vorbereitet',
'Eşleşmeler hazırlanıyor':'Paarungen werden vorbereitet','Bracket hazırlanıyor':'Turnierbaum wird vorbereitet',
'Çeyrek Final':'Viertelfinale','Yarı Final':'Halbfinale','Final':'Finale',
'Çeyrek Final - 1':'Viertelfinale - 1','Çeyrek Final - 2':'Viertelfinale - 2',
'Yarı Final - 1':'Halbfinale - 1','Yarı Final - 2':'Halbfinale - 2',
'Son 16':'Achtelfinale','Son 32':'Sechzehntelfinale',
'Son 16 - 1. Maç':'Achtelfinale - Hinspiel','Son 16 - 2. Maç':'Achtelfinale - Rückspiel',
'Son 32 - 1. Maç':'Sechzehntelfinale - Hinspiel','Son 32 - 2. Maç':'Sechzehntelfinale - Rückspiel',
'Grup 1. Maç':'Gruppenspieltag 1','Grup 2. Maç':'Gruppenspieltag 2','Grup 3. Maç':'Gruppenspieltag 3',
'Grup 4. Maç':'Gruppenspieltag 4','Grup 5. Maç':'Gruppenspieltag 5',

'Fikstür':'Spielplan','Fikstür ›':'Spielplan ›','Puan':'Punkte','Takım Puanı':'Teampunkte','Klasman':'Tabelle',
'1-4 ⬆️ Üst Lige Yükselme':'1-4 ⬆️ Aufstieg','13-16 ⬇️ Alt Lige Düşme':'13-16 ⬇️ Abstieg',
'13-16 ⬇️ Küme Düşme':'13-16 ⬇️ Abstieg','5-6. Sıra: Elenir':'Platz 5-6: Ausgeschieden',
'Lig geçmişi':'Liga-Historie','Avrupa geçmişi':'Europa-Historie','Avrupa kupası':'Europapokal',
'Sezon Liderleri':'Saison-Bestenliste','Haftanın Yıldızı':'Spieler der Woche','HAFTALIK YARIŞ':'WOCHENRENNEN'
});

/* ── 2. dalga · takım, kadro, mevki, yetenek, transfer ─────────── */
Object.assign(window.I18N.de, {
'Antrenman Yıldızı':'Trainingsstar',
'Takım':'Team','Takımlar':'Teams','takım':'Team','Takıma Katıl':'Team beitreten','Takım Bul ›':'Team finden ›',
'Takımdan Ayrıl':'Team verlassen','Takımı Sat':'Team verkaufen','Takımı Satışa Çıkar':'Team zum Verkauf anbieten',
'Takım Satın Al?':'Team kaufen?','Takım bulunamadı.':'Team nicht gefunden.','Takımsız':'Ohne Team',
'Takım menüsü':'Teammenü','Takım Gücü':'Teamstärke','Ort. Güç':'Ø Stärke',
'Takım Kasası':'Teamkasse','Takım Kasası\'nı aç':'Teamkasse öffnen','Kasa':'Kasse','Kasa Yetersiz':'Nicht genug Guthaben',
'Bütçe':'Budget','Bağış':'Spende','Takım Devralma Sermayesi':'Übernahmekapital',
'Senin takımın':'Dein Team','⚠️ Bu başkasının takımı.':'⚠️ Das ist das Team einer anderen Person.',
'Takıma mesaj yaz...':'Nachricht an das Team...',
'Tesis':'Anlagen','Tesis Gelişimi':'Anlagenausbau','Tesis gelişim bilgisi':'Infos zum Anlagenausbau',
'Kadro':'Kader','Kadro Dolu':'Kader voll','Kadro Dışı':'Nicht im Kader',
'Kadrodan Çıkar':'Aus dem Kader entfernen','Kadrodan çıkar':'Aus dem Kader entfernen','Kadro yükleniyor…':'Kader wird geladen…',
'İlk 11':'Startelf','Yedek':'Ersatzspieler','Yedekler':'Ersatzbank',
'Diziliş':'Aufstellung','Dizilişi kaydet':'Aufstellung speichern','📋 Formasyon Seç':'📋 Formation wählen',
'Oyuncu':'Spieler','Oyuncular':'Spieler','Oyuncu bulunamadı.':'Keine Spieler gefunden.',
'Oyuncu işlemleri':'Spieleraktionen','Oyuncu veya mevki ara...':'Spieler oder Position suchen...','Kullanıcı ara':'Nutzer suchen',

// ── Mevkiler ──
'Kaleci':'Torwart','Defans':'Abwehr','Orta Saha':'Mittelfeld','Forvet':'Stürmer',
'Sağ Bek':'Rechtsverteidiger','Sol Bek':'Linksverteidiger','Stoper':'Innenverteidiger',
'Sağ Kanat':'Rechtsaußen','Sol Kanat':'Linksaußen','Sağ Forvet':'Rechter Stürmer','Sol Forvet':'Linker Stürmer',
'Forvet Arkası':'Offensiver Mittelfeldspieler','Ön Libero':'Defensiver Mittelfeldspieler',

// ── Roller ──
'Kaptan':'Kapitän','👑 Kaptan':'👑 Kapitän','⭐ Yrd. Kaptan':'⭐ Vize-Kapitän','Kaptanı':'Kapitän von',
'Kaptan Yap':'Zum Kapitän machen','Kaptan Yetkileri':'Kapitänsrechte',
'Kaptan kovulamaz.':'Der Kapitän kann nicht entfernt werden.','Kendini kovamazsın.':'Du kannst dich nicht selbst entfernen.',
'Senin Rolün':'Deine Rolle','Üye':'Mitglied','Başkan':'Präsident','Koç':'Trainer',
'Kullanıcı':'Nutzer','Kullanıcı Adı':'Benutzername',

// ── Sakatlık / kart ──
'Sakat':'Verletzt','Sakatlık iyileşme süresi':'Genesungsdauer','Cezalı':'Gesperrt',
'Sarı Kart':'Gelbe Karte','Sarı kart':'Gelbe Karte','Sarı':'Gelb',
'Kırmızı Kart':'Rote Karte','Kırmızı kart':'Rote Karte','Kırmızı':'Rot',
'Kırmızı kart — atıldı':'Rote Karte — Platzverweis','4 sarı':'4 Gelbe','Sezon sarı kart sayacı':'Gelbe Karten in der Saison',

// ── Sözleşme ──
'Piyasa Değeri':'Marktwert','Sözleşmeli':'Unter Vertrag','Sözleşmesiz':'Ohne Vertrag','Sözleşme Süresi':'Vertragslaufzeit',
'📋 Sözleşme Yönetimi':'📋 Vertragsverwaltung','Sezon Maaşı':'Saisongehalt','Mevcut Maaş':'Aktuelles Gehalt',

// ── Milli takım ──
'Milli Takım':'Nationalmannschaft','A Milli Takım':'A-Nationalmannschaft','Milli takım menüsü':'Nationalmannschaftsmenü',
'Milli Takımdan Çıkart':'Aus der Nationalmannschaft entfernen','✕ Milli Takımdan Çıkart':'✕ Aus der Nationalmannschaft entfernen',
'Milli takımdan çıkar':'Aus der Nationalmannschaft entfernen','Milli Takım Oyuncusu':'Nationalspieler',
'Çevrimiçi':'Online','Doğrulanmış':'Verifiziert','Satışta':'Zu verkaufen','Ücretsiz':'Kostenlos',

// ── Yetenekler ──
'Kaleci Gücü':'Torwartstärke','Bire Bir Kurtarış':'Eins-gegen-eins','Müdahale':'Zweikampf','Top Çalma':'Ballgewinne',
'Kısa Pas':'Kurzpass','Oyun Görüşü':'Übersicht','Tempo Yönetimi':'Tempokontrolle','Soğukkanlılık':'Nervenstärke',
'Dayanıklılık':'Ausdauer','Patlayıcı Hız':'Antritt','Geri Koşu Hızı':'Rückwärtstempo','Topsuz Koşu':'Laufwege ohne Ball',
'Fiziksel Mücadele':'Körperliche Duelle','Denge Kontrolü':'Balance','İlk Dokunuş':'Ballannahme',
'Hücum Kafa Vuruşu':'Kopfball Offensive','Savunma Kafa Vuruşu':'Kopfball Defensive','Gol Pozisyonu Alma':'Stellungsspiel',
'Baskı Altında Bitirme':'Abschluss unter Druck',
'Şut':'Schuss','İsabetli Şut':'Schüsse aufs Tor','İsabet':'Treffer','Pas İsabeti':'Passquote',
'Gol':'Tor','Asist':'Vorlage','Reyting':'Note','Hücum':'Angriff',

// ── Strateji ──
'🏃 Hücum Yönü':'🏃 Angriffsseite','🛡️ Defans Hattı':'🛡️ Abwehrkette','🎯 Şut Tercihi':'🎯 Schussverhalten',
'Agresif Baskı':'Aggressives Pressing','Geç Kalan Baskı':'Verzögertes Pressing','Yüksek Hat':'Hohe Abwehrkette',
'Çok Derin':'Sehr tief','Hızlı & Direk':'Schnell & direkt','Yavaş Yapılandırma':'Langsamer Spielaufbau',
'Yavaş':'Langsam','Çok Hızlı':'Sehr schnell','Çok Sık':'Sehr oft','Sık':'Oft','Çok Az':'Sehr selten',
'Çok Yüksek':'Sehr hoch','Yüksek':'Hoch',

// ── Transfer / para ──
'Transfer':'Transfer','Transfer Dönemi':'Transferfenster','⛔ Transfer dönemi kapalı':'⛔ Transferfenster geschlossen',
'🔄 Ara Transfer Dönemi':'🔄 Wintertransferfenster','Satışa Çıkar':'Zum Verkauf anbieten','Toplam Maliyet':'Gesamtkosten',
'Alıcı':'Käufer','Satıcı':'Verkäufer','SENİN İLANIN':'DEIN ANGEBOT','Geçerli bir fiyat gir!':'Gib einen gültigen Preis ein!',
'Hesap hareketlerini gör':'Kontobewegungen ansehen','Henüz işlem yok.':'Noch keine Transaktionen.',
'Kişisel Cüzdanım — Euro':'Meine Geldbörse — Euro','Kişisel Cüzdanım — Elmas':'Meine Geldbörse — Diamanten',
'Altın':'Gold','Ödül Sistemi':'Belohnungssystem','Bu ödül zaten alınmış':'Diese Belohnung wurde bereits abgeholt',
'✓ Alındı':'✓ Abgeholt','Dolabın Boş':'Dein Spind ist leer','Tişört':'Trikot',
'Antrenman':'Training','Enerji':'Energie','Günlük Enerji':'Tägliche Energie'
});

/* ── 3. dalga · tarih, ülkeler, kayıt ekranı ───────────────────── */
Object.assign(window.I18N.de, {
'Harcanan Enerji':'Verbrauchte Energie','Gelişim':'Fortschritt','Seviye':'Level','Yıldız':'Stern',
'Bugün':'Heute','BUGÜN':'HEUTE','Bugün ·':'Heute ·','Dün':'Gestern','Dün ·':'Gestern ·','Yarın':'Morgen',
'Gün':'Tag','Hafta':'Woche','Sezon':'Saison','Sezon 1':'Saison 1',

'Pazartesi':'Montag','Salı':'Dienstag','Çarşamba':'Mittwoch','Perşembe':'Donnerstag',
'Cuma':'Freitag','Cumartesi':'Samstag','Pazar':'Sonntag',
'Pzt':'Mo','Sal':'Di','Çar':'Mi','Per':'Do','Cum':'Fr','Cmt':'Sa','Paz':'So',

'Ocak':'Januar','Şubat':'Februar','Mart':'März','Nisan':'April','Mayıs':'Mai','Haziran':'Juni',
'Temmuz':'Juli','Ağustos':'August','Eylül':'September','Ekim':'Oktober','Kasım':'November','Aralık':'Dezember',
'Oca':'Jan','Şub':'Feb','Mar':'Mär','Nis':'Apr','May':'Mai','Haz':'Jun','Tem':'Jul','Ağu':'Aug',
'Eyl':'Sep','Eki':'Okt','Kas':'Nov','Ara':'Dez',
'OCA':'JAN','ŞUB':'FEB','MAR':'MÄR','NİS':'APR','MAY':'MAI','HAZ':'JUN','TEM':'JUL','AĞU':'AUG',
'EYL':'SEP','EKİ':'OKT','KAS':'NOV','ARA':'DEZ',

'Bitişe kalan:':'Verbleibende Zeit:','Senin sıran':'Du bist dran','Henüz belirlenmedi':'Noch nicht festgelegt',
'Henüz belli değil':'Noch nicht bekannt','Henüz gönderi yok.':'Noch keine Beiträge.','Eşleşen sonuç yok':'Kein passendes Ergebnis',
'Sezon Henüz Başlamadı':'Die Saison hat noch nicht begonnen','Sezon henüz başlamadı':'Die Saison hat noch nicht begonnen',
'Sezon verisi bulunamadı.':'Keine Saisondaten gefunden.','Sezon 1 başlangıcına':'Bis zum Start von Saison 1',
'Seri başlamadı':'Serie nicht gestartet',
'İstek Gönderildi':'Anfrage gesendet','Katılım Şartları':'Aufnahmekriterien',
'0 = şart yok · max 99':'0 = keine Anforderung · max. 99','1 💎 (katılım)':'1 💎 (Teilnahme)',
'Sadece Başkan:':'Nur Präsident:','Seçim Günü 🗳️':'Wahltag 🗳️',
'Mağlubiyet':'Niederlage','Galibiyet':'Sieg','Beraberlik':'Unentschieden',
'Gönderiyi sil':'Beitrag löschen','Konuşmayı Sil':'Unterhaltung löschen','Anketi kaldır':'Umfrage entfernen',
'Yeni Mesaj':'Neue Nachricht','Mesajını yaz...':'Schreib deine Nachricht...',
'@kullanıcı adı veya isim':'@Benutzername oder Name','Şehir veya takım ara...':'Stadt oder Team suchen...',
'Futbolcu Arıyorum':'Suche einen Verein','Avatar seçin.':'Wähle einen Avatar.','Hoşgeldin':'Willkommen',
'Ayrıl':'Verlassen','Ülke':'Land','Şehir':'Stadt','Hesabımı Sil':'Mein Konto löschen','Gizlilik Politikası':'Datenschutzerklärung',
'⚽ Önce klasman seç':'⚽ Wähle zuerst eine Liga','6 takım · 15 maç':'6 Teams · 15 Spiele',
'Bu yarışmada her hafta':'In diesem Wettbewerb jede Woche',
'Gün 10 (1/4)':'Tag 10 (1/4)','Gün 20 (2/4)':'Tag 20 (2/4)','Gün 30 (3/4)':'Tag 30 (3/4)','Gün 40 (4/4)':'Tag 40 (4/4)',
'Çalışkan':'Fleißig','Sadık Oyuncu':'Treuer Spieler','Takım Oyuncusu':'Teamplayer','Seviye Avcısı':'Level-Jäger','Sohbetçi':'Plaudertasche',

// ── Ülkeler ──
'Türkiye':'Türkei','Almanya':'Deutschland','İngiltere':'England','Fransa':'Frankreich','İspanya':'Spanien',
'İtalya':'Italien','Portekiz':'Portugal','Hollanda':'Niederlande','Belçika':'Belgien','Norveç':'Norwegen',
'İsveç':'Schweden','Danimarka':'Dänemark','Hırvatistan':'Kroatien','Sırbistan':'Serbien','Yunanistan':'Griechenland',
'Avusturya':'Österreich','İsviçre':'Schweiz','Polonya':'Polen','Ukrayna':'Ukraine','Rusya':'Russland',
'İskoçya':'Schottland','İrlanda':'Irland','Çekya':'Tschechien','Macaristan':'Ungarn','Romanya':'Rumänien',
'Bulgaristan':'Bulgarien','Türkçe':'Türkisch','İngilizce':'Englisch','Team Manager':'Team Manager',

// ── Giriş / kayıt ──
'Apple ile Giriş Yap':'Mit Apple anmelden','Google ile Giriş Yap':'Mit Google anmelden',
'Apple ile Kayıt Ol':'Mit Apple registrieren','Google ile Kayıt Ol':'Mit Google registrieren',
'veya e-posta ile':'oder mit E-Mail','E-posta Adresi':'E-Mail-Adresse','Şifre':'Passwort','Şifre Tekrar':'Passwort bestätigen',
'Şifremi Unuttum?':'Passwort vergessen?','Hesabın yok mu?':'Noch kein Konto?','Zaten hesabın var mı?':'Schon ein Konto?',
'Ad Soyad':'Vor- und Nachname','Uyruk':'Nationalität','Yaş Aralığı':'Altersgruppe','45 ve üzeri':'45 und älter',
'Avatarını':'Deinen Avatar','Mevkini':'Deine Position','Alt mevkini seç:':'Wähle deine Unterposition:',
'Kayıt Ol 🎉':'Registrieren 🎉','Devam ederek':'Mit dem Fortfahren akzeptierst du die',
'Kullanım Şartları':'Nutzungsbedingungen','\'nı ve':' und die ','\'nı kabul etmiş olursunuz.':'.',
'Profilinde görünecek avatarı seç. Daha sonra Oyuncu sayfandan değiştirebilirsin.':
  'Wähle den Avatar, der in deinem Profil erscheint. Du kannst ihn später auf deiner Spielerseite ändern.',
'Tercih ettiğin pozisyon yeteneklerini etkiler. Antrenmanlarla tüm mevkileri geliştirebilirsin.':
  'Deine bevorzugte Position beeinflusst deine Fähigkeiten. Durch Training kannst du alle Positionen verbessern.',
'Kaleci (GK)':'Torwart (GK)','Defans (DEF)':'Abwehr (DEF)','Orta Saha (MID)':'Mittelfeld (MID)','Forvet (FWD)':'Sturm (FWD)'
});

/* ── 4. dalga · maç ekranı, kadro işlemleri, transfer, ödüller ──── */
Object.assign(window.I18N.de, {
'Reflexler, Top Tutma, Çıkış':'Reflexe, Ballsicherheit, Strafraumbeherrschung',
'Müdahale, Hava Topu, Konumlanma':'Zweikampf, Kopfballduelle, Stellungsspiel',
'Pas, Vizyon, Dayanıklılık':'Passspiel, Übersicht, Ausdauer',
'Şut, Hız, Çeviklik, Bitiricilik':'Schuss, Tempo, Wendigkeit, Abschluss',
'Oturumu kapatmak istediğine emin misin?':'Möchtest du dich wirklich abmelden?',
'🌍 Dil / Language':'🌍 Sprache / Language',
'ℹ️ Şu an sadece':'ℹ️ Derzeit wird nur',
'tam destekleniyor. Diğer diller için çeviri yakında.':'vollständig unterstützt. Weitere Sprachen folgen in Kürze.',
'ornek@mail.com':'beispiel@mail.com','Şifrenizi girin':'Gib dein Passwort ein','En az 8 karakter':'Mindestens 8 Zeichen',
'Şifrenizi tekrar girin':'Gib dein Passwort erneut ein','@kullaniciadi':'@benutzername',
'İsim ara…':'Name suchen…','İsim veya @kullanıcı adı...':'Name oder @Benutzername...',

'Ev Sahibi':'Heim','Deplasman':'Auswärts','⚽ MAÇ':'⚽ SPIEL','BAŞLIYOR':'ANPFIFF',
'UZATMA BAŞLIYOR':'VERLÄNGERUNG BEGINNT','VAR İPTALİ!':'VOM VAR ABERKANNT!',
'Uzatmada karara bağlandı':'In der Verlängerung entschieden','⏱️ BİTTİ':'⏱️ BEENDET','⏱️ ZAMAN ÇİZELGESİ':'⏱️ ZEITLEISTE',
'⏳ Başlamadı':'⏳ Nicht begonnen','⏳ Henüz oynanmadı':'⏳ Noch nicht gespielt','henüz oynanmadı':'noch nicht gespielt',
'Maç tamamlandı — olay kaydı yok':'Spiel beendet — kein Ereignisprotokoll',
'Maç tamamlandı — özel olay kaydı yok':'Spiel beendet — keine wichtigen Ereignisse protokolliert',
'Bu maçta taktik kontrolü yok!':'In diesem Spiel hast du keine taktische Kontrolle!',
'❌ Değişiklik hakkın bitti':'❌ Keine Wechsel mehr übrig','İzleyici':'Zuschauer','🏁 Maç Sonu':'🏁 Abpfiff',
'⚽ Gol':'⚽ Tor','⚽ Lig Maçı':'⚽ Ligaspiel','İLK 11 ORT.':'Ø STARTELF','yaklaşan maç':'kommendes Spiel',
'tek maç':'ein Spiel','çift maçlı':'Hin- und Rückspiel','· 2. maç':'· Rückspiel','maç ·':'Spiele ·',
'🔥 Yüksek Moral':'🔥 Hohe Moral','😞 Düşük Moral':'😞 Niedrige Moral',

'Yardımcı':'Vize-Kapitän','Yardımcı Ata':'Vize-Kapitän ernennen','yardımcı kaptan':'Vize-Kapitän',
'👑 Kaptan Yap':'👑 Zum Kapitän machen','👥 Üye':'👥 Mitglied','Çıkar':'Entfernen',
'+ Maç Kadrosu':'+ Spieltagskader','+ Maç Kadrosuna Al':'+ In den Spieltagskader',
'Yedek dolu':'Bank ist voll','Yedek dolu! Önce birini kadrodan çıkar':'Bank ist voll! Entferne zuerst jemanden aus dem Kader',
'Yedek dolu! Önce birini maç kadrosundan çıkar':'Bank ist voll! Entferne zuerst jemanden aus dem Spieltagskader',
'Yedeğe alındı:':'Auf die Bank gesetzt:','kadro dışı':'nicht im Kader',
'Yedek oyuncuları gör':'Ersatzspieler ansehen','İlk 11 oyuncuları gör':'Startelf ansehen',
'Kadro dışı oyuncuları gör':'Spieler außerhalb des Kaders ansehen',
'Kadro dolu (18/18) — önce bir oyuncuyu çıkar':'Kader voll (18/18) — entferne zuerst einen Spieler',
'Minimum 12 oyuncu olmalı — daha fazla çıkaramazsın':'Mindestens 12 Spieler erforderlich — du kannst nicht mehr entfernen',
'Sadece başkan/yardımcı maç kadrosu değiştirebilir':'Nur Kapitän oder Vize-Kapitän können den Spieltagskader ändern',
'Sadece kaptan veya yardımcı kadro değiştirebilir':'Nur Kapitän oder Vize-Kapitän können den Kader ändern',
'✅ Diziliş kaydedildi!':'✅ Aufstellung gespeichert!','💾 Kaydet':'💾 Speichern',
'Forma numarasını düzenle (kaptan)':'Trikotnummer bearbeiten (Kapitän)','Forma numarasını düzenle (T.D.)':'Trikotnummer bearbeiten (Trainer)',
'Yeni Numara (1-99)':'Neue Nummer (1-99)','Bir sayı gir (1-99 arası).':'Gib eine Zahl ein (1-99).',
'⛔ Numara 1-99 arasında olmalı.':'⛔ Die Nummer muss zwischen 1 und 99 liegen.',
'Mevcut numarayla aynı — değişiklik yapılmayacak.':'Identisch mit der aktuellen Nummer — keine Änderung.',
'Bu oyuncu milli takım kadrosundan çıkarılacak':'Dieser Spieler wird aus dem Nationalkader entfernt',
'Takımda gerçek oyuncu varken bot kaptan yapılamaz.':'Solange ein echter Spieler im Team ist, kann kein Bot Kapitän werden.',
'Zaten bir takımdasın. Önce takımdan ayrıl.':'Du bist bereits in einem Team. Verlasse es zuerst.',
'Şu anda ayrılamazsın.':'Du kannst das Team jetzt nicht verlassen.',

'Şut Gücü':'Schusskraft','Uzaktan Vuruş':'Distanzschüsse','Çalım Yeteneği':'Dribbling','Yön Değiştirme':'Wendigkeit',
'Zıplama Erişimi':'Sprunghöhe','Uzaktan Şut Kurtarma':'Distanzschussparaden','Yakın Mesafe Kurtarma':'Nahdistanzparaden',
'♟️ Taktikçi':'♟️ Taktiker','Yönetimi':'Verwaltung',
'Transfer dönemi kapalı.':'Das Transferfenster ist geschlossen.','Sezon Arası Transfer Dönemi':'Transferfenster zwischen den Saisons',
'Transfer listesinde':'Auf der Transferliste','satıcı':'Verkäufer','satıcı kulüp':'abgebender Verein',
'Oyuncu artık serbest değil.':'Dieser Spieler ist nicht mehr vereinslos.','Oyuncu havuzda bulunamadı':'Spieler nicht im Pool gefunden',
'İlanı Geri Al?':'Angebot zurückziehen?','İlanı Kaldır':'Angebot entfernen','✓ Satışa Çıkar':'✓ Zum Verkauf anbieten',
'Ürün Satıldı':'Artikel verkauft','İlk İmza Maaşı':'Einstiegsgehalt',
'Taksit (4× gün 10/20/30/40)':'Rate (4× an den Tagen 10/20/30/40)',
'Sistem tarafından belirlenen sezon maaşı':'Vom System festgelegtes Saisongehalt',
'Piyasa değeri — oyun tarafından belirlenir':'Marktwert — vom Spiel bestimmt',
'🔒 Sözleşmen aktif':'🔒 Dein Vertrag läuft','(maaşsız)':'(ohne Gehalt)',
'💎 Takım Satın Al':'💎 Team kaufen','💸 Takımı Satışa Çıkar':'💸 Team zum Verkauf anbieten',
'takım satın al':'Team kaufen','takıma katıl':'Team beitreten','katıl':'beitreten',
'❌ Bakiye düşülemedi (cüzdan hatası).':'❌ Guthaben konnte nicht abgebucht werden (Geldbörsenfehler).',
'❌ Dolap dolu! Önce bir item çıkar.':'❌ Spind voll! Entferne zuerst einen Gegenstand.',

'Turnuva Henüz Başlamadı':'Das Turnier hat noch nicht begonnen','Tüm Turnuvalar':'Alle Turniere',
'Turnuva sayfasına git':'Zur Turnierseite','Tüm Zamanlar':'Allzeit','Şampiyonu':'Meister',
'TÜM PUAN DURUMU ▾':'GESAMTE TABELLE ▾','🌐 Tüm Ligler':'🌐 Alle Ligen',
'En alt lig — küme düşme yok':'Unterste Liga — kein Abstieg',
'Turnuva istatistikleri sezon ilerledikçe burada görünecek':'Die Turnierstatistiken erscheinen hier im Lauf der Saison',
'İstatistikler':'Statistiken','ye düşer':'steigt ab in','· Sezon':'· Saison',
'Ödülü Al':'Belohnung abholen','Ödülü Topla':'Belohnung einsammeln','Ödül yok':'Keine Belohnung',
'Ödül bilgisi':'Belohnungsinfo','Ödül alınamadı:':'Belohnung konnte nicht abgeholt werden:',
'✅ Ödül alındı ·':'✅ Belohnung abgeholt ·','✓ Toplandı':'✓ Eingesammelt','✓ Tamamlandı':'✓ Abgeschlossen',
'🎁 Ödül Toplama:':'🎁 Belohnungsabholung:','🏁 Yarış Başlangıcı:':'🏁 Rennstart:','🏆 Yarış Bitişi:':'🏆 Rennende:',
'🔄 Yeni Yarış:':'🔄 Neues Rennen:','Yarış bilgisi':'Rennen-Info',
'Antrenman Yıldızı tam listesi':'Trainingsstar — vollständige Liste','Haftanın Yıldızı tam listesi':'Spieler der Woche — vollständige Liste',
'Tam liste — Antrenman Yıldızı':'Vollständige Liste — Trainingsstar','Tam liste — Haftanın Yıldızı':'Vollständige Liste — Spieler der Woche',
'🏆 En İyi 50 Oyuncu — yetenek puanına göre':'🏆 Top 50 Spieler — nach Fähigkeitswert',
'Antrenman & enerji kuralları':'Trainings- und Energieregeln','Antrenman ve enerji bilgileri':'Infos zu Training und Energie',




'Aklından ne geçiyor? (en fazla 280 karakter)':'Woran denkst du gerade? (max. 280 Zeichen)',
'Henüz kimseyi takip etmiyorsun.':'Du folgst noch niemandem.','Kendine mesaj gönderemezsin.':'Du kannst dir selbst keine Nachricht senden.',
'Milli takıma mesaj yaz...':'Nachricht an die Nationalmannschaft...',
'Örn: Antrenman saati 18:00\'a alınsın mı?':'z. B.: Soll das Training auf 18:00 Uhr verlegt werden?',
'da paylaşıldı':'geteilt auf','📤 Paylaşıldı':'📤 Geteilt','💬 Özel':'💬 Privat',
'Mevcut oyuncular · Çevrimiçi oyuncular':'Aktuelle Spieler · Spieler online',
'🔍 Takım Ara':'🔍 Team suchen','🔍 İtem ara...':'🔍 Gegenstand suchen...',
'Eşleşen takım bulunamadı.':'Kein passendes Team gefunden.','🆓 Takımsız':'🆓 Vereinslos',
'⚠️ Bağlantı yok.':'⚠️ Keine Verbindung.','⚠️ Önemli:':'⚠️ Wichtig:',
'Supabase bağlantısı yok. Sayfayı yenile.':'Keine Serververbindung. Bitte lade die Seite neu.',
'❌ Sunucuya ulaşılamadı.':'❌ Der Server ist nicht erreichbar.','❌ Kaydetme başarısız oldu.':'❌ Speichern fehlgeschlagen.',
'Yüklenemedi — sekmeye tekrar dokun':'Konnte nicht geladen werden — tippe die Registerkarte erneut an',
'İşlemi onaylıyor musun?':'Bestätigst du diese Aktion?','İptal et':'Abbrechen','— Belli değil —':'— Unbekannt —',
'↩️ Listeye Geri Dön':'↩️ Zurück zur Liste','💡 İPUÇLARI':'💡 TIPPS','📌 NASIL ÇALIŞIR':'📌 SO FUNKTIONIERT ES'
});

/* ── 5. dalga · başlıklar, taktik, takım sayfası, finans ─────────── */
Object.assign(window.I18N.de, {
'💎 ÖDÜLLER':'💎 BELOHNUNGEN','💰 KAZANILAN ÖDÜLLER':'💰 VERDIENTE BELOHNUNGEN','Toplam Kasaya:':'Gesamt an die Kasse:',
'📜 Önceki Seçim Sonuçları':'📜 Frühere Wahlergebnisse',

'gönderildi':'gesendet','yükleniyor':'wird geladen','tamamlandı':'abgeschlossen','gün':'Tage','güvenli':'sicher',
'süper':'super','baş':'Kopf','sırt':'Rücken','aşil':'Achillessehne','Çorap':'Stutzen','Şort':'Hose','Şu an':'Aktuell',
'🏆 Önce ülke seç':'🏆 Wähle zuerst ein Land','🏳️ — Sıra':'🏳️ — Platz','İsrail':'Israel',
'Yaklaşan maç yok':'Kein kommendes Spiel',
'Fikstürü Aç':'Spielplan öffnen','Bir takıma katıl':'Tritt einem Team bei','Bugün lig maçı yok':'Heute keine Ligaspiele',
'Şikayet Gönder':'Beschwerde senden','İstek Gönder':'Anfrage senden','Talep Gönder':'Anliegen senden',
'Gönderiliyor…':'Wird gesendet…','Buraya yaz…':'Schreib hier…',
'Cevap geldiğinde gelen kutuna bildirim düşer.':'Sobald wir antworten, erhältst du eine Nachricht im Posteingang.',
'En az 10 karakter yaz.':'Schreibe mindestens 10 Zeichen.','Oturum bulunamadı.':'Sitzung nicht gefunden.',

'Özet':'Übersicht','İstatistik':'Statistik','⭐ Oyuncu Reytingleri':'⭐ Spielernoten','⚽ Goller':'⚽ Tore',
'🏆 Maçın Adamı':'🏆 Spieler des Spiels','Maçın adamı verisi yok':'Keine Daten zum Spieler des Spiels',
'Topla Oynama':'Ballbesitz','Korner':'Ecken','Faul':'Fouls','Yaklaşan maç bulunmuyor.':'Keine kommenden Spiele.',
'YÜKLENİYOR':'WIRD GELADEN','Canlı':'Live','Arşiv':'Archiv',
'ÖZETİ':'ÜBERSICHT','ÖZETİM':'MEINE ÜBERSICHT','AKIŞI':'FEED','ERİŞİM':'ZUGRIFF','LİG':'LIGA',
'EĞLENCE':'UNTERHALTUNG','MAĞAZA':'SHOP','GÖREVLER':'AUFGABEN','BAŞARILAR':'ERFOLGE',
'PRO GÖREVLER':'PRO-AUFGABEN','SERİ GÖREVLER':'SERIEN-AUFGABEN','MİLLİ TAKIM':'NATIONALMANNSCHAFT',
'MİLLİ TAKIMLAR':'NATIONALMANNSCHAFTEN','MAÇ SONA ERDİ':'ABPFIFF',
'SEZON 1 SONA ERDİ':'SAISON 1 IST BEENDET','PENALTI ATIŞLARI':'ELFMETERSCHIESSEN',
'YARIŞ BİLGİSİ':'RENNEN-INFO',
'SONRAKİ ÖDEME':'NÄCHSTE ZAHLUNG','SATIŞ LİSTESİ':'VERKAUFSLISTE','SERBEST LİSTESİ':'LISTE DER VEREINSLOSEN',

'Şans':'Glück',

'Hücum Yönü':'Angriffsseite','Defans Hattı':'Abwehrkette','Şut Tercihi':'Schussverhalten',
'Diziliş + Taktik':'Aufstellung + Taktik','Diziliş ve maç taktiği':'Aufstellung und Spieltaktik',
'Önerilen Formasyon':'Empfohlene Formation','Takım dizilişinden':'aus der Teamaufstellung',
'Geç Pres':'Spätes Pressing','Yapılandırma':'Spielaufbau','sabırlı':'geduldig','sabırlı kuruluş':'geduldiger Aufbau',
'kısa pas':'Kurzpassspiel','ofsayt baskısı':'Abseitsfalle','yüksek risk':'hohes Risiko','sağ taraf':'rechte Seite',
'her fırsatta':'bei jeder Gelegenheit','çok seçici':'sehr selektiv','direkt geçiş':'direktes Spiel',
'Tehlikeli Bölge':'Gefahrenzone','Uzmanlık':'Spezialität','Uzmanlık Alanı':'Fachgebiet',
'🔄 Diziliş':'🔄 Aufstellung','🔄 Oyuncu Değişikliği':'🔄 Auswechslung','🔄 Mevki Değiştir':'🔄 Position ändern',
'Mevki Değiştir':'Position ändern','📊 Maç İstatistikleri':'📊 Spielstatistiken',
'📋 Canlı Olaylar':'📋 Live-Ereignisse','📜 Son Maçlar':'📜 Letzte Spiele',
'Son 5 Maç':'Letzte 5 Spiele','Son 5 maç':'letzte 5 Spiele',
'Özel Olay':'Besonderes Ereignis','Karşılaşma':'Begegnung','İzleyici Modu':'Zuschauermodus',
'⚽ Maç devam ediyor...':'⚽ Das Spiel läuft...','2. yarı otomatik başlayacak':'Die zweite Halbzeit startet automatisch',
'Maç saatinde otomatik başlayacak':'Startet automatisch zum Anpfiff',
'🔥 Anlık Strateji Değişikliği':'🔥 Strategie live ändern','📝 Detaylı Strateji Paneli':'📝 Detailliertes Strategiepanel',

'Takım Ara':'Team suchen','Kullanıcı Ara':'Nutzer suchen','Takım Satın Al':'Team kaufen','Takıma Katıl?':'Team beitreten?',
'Katıl ✓':'Beitreten ✓','Katılma İsteği':'Beitrittsanfrage','Katılmak İstiyorum':'Ich möchte beitreten',
'İsteği Gönder':'Anfrage senden','💡 İstek Gönder':'💡 Anfrage senden','Kaptana Talep Gönder ✉':'Anfrage an den Kapitän senden ✉',
'📋 Talep İlet':'📋 Anfrage einreichen','Teklifi Gönder ✓':'Angebot senden ✓',
'Henüz Bir Takımın Yok':'Du hast noch kein Team','Takım Değeri':'Teamwert','Takım Formaları':'Teamtrikots',
'Takım Manifestosu':'Teammanifest','Takım Vitrini':'Team-Vitrine','🛡️ Takım Geçmişi':'🛡️ Teamhistorie',
'💬 Takım Sohbeti':'💬 Team-Chat','Senin Takımın · SEN':'Dein Team · DU','↩ Kendi Takımım':'↩ Mein eigenes Team',
'Takımsız oyuncular':'Vereinslose Spieler','Mevcut takımlara üye olarak katıl':'Tritt bestehenden Teams als Mitglied bei',
'Lideri olmayan takımları satın al, kaptan ol':'Kaufe Teams ohne Anführer und werde Kapitän',
'Bu Takıma Sadece Satın Alarak Girebilirsin':'Diesem Team kannst du nur durch einen Kauf beitreten',
'Bu takıma sahip olmanın tek yolu':'Der einzige Weg, dieses Team zu besitzen, ist',
'gerçek bir kaptanı yok':'hat keinen echten Kapitän','Şehir Nüfusu':'Einwohnerzahl',
'🌍 Hangi ülkeden takım almak istersin?':'🌍 Aus welchem Land möchtest du ein Team kaufen?',
'🌍 Hangi ülkeden takım arıyorsun?':'🌍 In welchem Land suchst du ein Team?',
'Bir takıma katıl ya da takım kur — maçların burada görünür':'Tritt einem Team bei oder gründe eines — deine Spiele erscheinen hier',
'Günün maçlarını ve Avrupa sahnesini görmek için bir takıma katıl.':'Tritt einem Team bei, um die Spiele des Tages und die Europabühne zu sehen.',
'İki forma seti tanımla — motor çakışmayanı seçer':'Lege zwei Trikotsätze fest — das Spiel wählt den nicht kollidierenden aus',

'Finans Yönetimi':'Finanzverwaltung','Mevcut Bütçe':'Aktuelles Budget','💎 Bütçen':'💎 Dein Budget',
'Maaşlar':'Gehälter','Oyuncu Maaşları':'Spielergehälter','Maaş Ödeme Planı':'Gehaltszahlungsplan',
'Güncel Maaş':'Aktuelles Gehalt','Sezonluk Maaş':'Saisongehalt','Sezonluk Maaş (€)':'Saisongehalt (€)',
'Sezon Maaşı (€)':'Saisongehalt (€)','Sezon Toplamı (€)':'Saisongesamt (€)',
'Sezon Maaşı (€) — sistem belirler, değiştirilemez':'Saisongehalt (€) — vom System festgelegt, nicht änderbar',
'Maaş ve bonservis':'Gehalt und Ablöse','Bonservis (Satıcı Takım Kasasına)':'Ablöse (an die Kasse des abgebenden Teams)',
'Geçiş Ücreti':'Ablösesumme','Satıcı kasasına':'An die Kasse des Verkäufers','Satıcı:':'Verkäufer:',
'Kasaya Bağış Yap':'An die Kasse spenden','Bağışla →':'Spenden →','Bağış Sayısı':'Spenden',
'Euro Bağışla':'Euro spenden','Elmas Bağışla':'Diamanten spenden'
});

/* ── 6. dalga · cüzdan, item, antrenman, federasyon, sıralamalar ── */
Object.assign(window.I18N.de, {
'Son İşlemler':'Letzte Transaktionen','Kazanılan €':'Verdiente €','Kazanılan 💎':'Verdiente 💎',
'Günlük elmas':'Tägliche Diamanten',
'Sınır':'Limit','Cüzdanında:':'In deiner Geldbörse:','cüzdana':'auf die Geldbörse',
'Satın aldıktan sonra bütçen:':'Dein Budget nach dem Kauf:','💎 Bu Fiyata Satın Al':'💎 Zu diesem Preis kaufen',
'💎 satın almak':'mit Diamanten kaufen',
'Puanın':'Deine Punkte','Sıralaman':'Dein Platz','ücretsiz':'kostenlos',

'Oyuncuyu Satışa Çıkar':'Spieler zum Verkauf anbieten','Satışa Çıkar ✓':'Zum Verkauf anbieten ✓',
'Satış Fiyatı':'Verkaufspreis','Satış Fiyatı (Diamond 💎)':'Verkaufspreis (Diamanten 💎)',
'Önerilen fiyat:':'Empfohlener Preis:','Minimum (satıcı fiyatı):':'Minimum (Verkäuferpreis):',
'İmza Parası (💎)':'Handgeld (💎)','İmza Talebi (💎)':'Handgeldforderung (💎)',
'İmza Parası 💎 (Oyuncu Cüzdanına)':'Handgeld 💎 (in die Geldbörse des Spielers)','imza elmasını':'Handgeld-Diamanten',
'Sözleşme Yenileme':'Vertragsverlängerung','Sözleşme Süresi (1-5 sezon)':'Vertragslaufzeit (1-5 Saisons)',
'Süre Seç':'Dauer wählen','Süre seç ve çalışmaya başla':'Wähle eine Dauer und beginne zu trainieren',
'Yeni Değer (€)':'Neuer Wert (€)','💶 Piyasa Değeri Belirle':'💶 Marktwert festlegen','💰 Piyasa Değeri Gelişimi':'💰 Marktwertentwicklung',
'Sadece takım kaptanı bu değeri güncelleyebilir':'Nur der Teamkapitän kann diesen Wert aktualisieren',
'Item Adı':'Gegenstandsname','İtem Adı':'Gegenstandsname','📤 İtem Sat':'📤 Gegenstand verkaufen',
'🎒 İtemler':'🎒 Gegenstände','🏪 Mağaza İtemler':'🏪 Shop-Gegenstände','🛒 Pazar Yeri Satın Alma':'🛒 Marktplatzkauf',
'🛒 Mağazadan kişisel ekipman al':'🛒 Persönliche Ausrüstung im Shop kaufen',
'Bu itemi pazar yerinde satışa çıkar.':'Biete diesen Gegenstand auf dem Marktplatz an.',
'Dolapdaki itemini satışa çıkar':'Biete einen Gegenstand aus deinem Spind an',
'Yetenek %\'si artıran itemler':'Gegenstände, die Fähigkeiten prozentual steigern','⚡ Yetenek Bonusları':'⚡ Fähigkeitsboni',

'Antrenman Başlat':'Training starten','Antrenman Kuralları':'Trainingsregeln',
'Antrenman Tamamlandı':'Training abgeschlossen','Antrenman Tamamlandı!':'Training abgeschlossen!',
'Çalışmanın karşılığı kazanıldı':'Du hast die Belohnung für deine Arbeit erhalten',
'Beceri Puanı':'Fähigkeitspunkte','Beceri Puanı:':'Fähigkeitspunkte:','Genel Gelişim':'Gesamtfortschritt',
'Aynı anda çalıştırılabilecek antrenman sayısı':'Anzahl gleichzeitig laufender Trainings',
'Kullanılmayan enerji':'Nicht genutzte Energie','bir sonraki güne aktarılmaz':'wird nicht auf den nächsten Tag übertragen',
'Tesisini yükselttikçe günlük enerji tavanın artar.':'Mit jedem Ausbau deiner Anlage steigt dein tägliches Energielimit.',
'Ülkelere Göre Yenilenme Saati':'Zurücksetzzeit nach Land','Her gün':'Jeden Tag','her gün otomatik':'jeden Tag automatisch',
'Yetenekler 4 mevki grubuna ayrılır:':'Die Fähigkeiten sind in 4 Positionsgruppen unterteilt:',

'Milli Takım T.D.':'Nationaltrainer','Milli Takım Forma Numarası':'Trikotnummer in der Nationalmannschaft',
'Forma Numarası':'Trikotnummer','⚙️ Milli Takım Stratejisi':'⚙️ Strategie der Nationalmannschaft',
'Milli takıma 18 kişilik kadro seçimi':'Auswahl eines 18-Mann-Nationalkaders',
'Ziyaretçi görünümü — bu milli takımda değişiklik yapamazsın.':'Besucheransicht — du kannst an dieser Nationalmannschaft nichts ändern.',
'Türkiye Futbol Federasyonu':'Türkischer Fußballverband','Federasyon yapısında':'In der Verbandsstruktur',
'Yönetim':'Vorstand','Yönetim Kurulu Yetkileri':'Befugnisse des Vorstands','Yardımcılar':'Vizepräsidenten',
'Yardımcıları atama / değiştirme':'Vizepräsidenten ernennen / austauschen','Üyeler':'Mitglieder','üye':'Mitglied',
'Oylamayı Başlat':'Abstimmung starten','Yeni Oylama Başlat':'Neue Abstimmung starten','Yeni Kaptan Adayı':'Neuer Kapitänskandidat',
'Başkan: —':'Präsident: —','Şampiyon: —':'Meister: —','4 farklı rol':'4 verschiedene Rollen',
'3 kişi · Başkan tarafından atandı':'3 Personen · vom Präsidenten ernannt',
'Felsefe, hedefler ve değerler':'Philosophie, Ziele und Werte','Kupa koleksiyonu ve tarihçesi':'Trophäensammlung und Historie',
'Her tesis takımına ne katar?':'Was bringt jede Anlage deinem Team?',

'Genel Sıralama':'Gesamtrangliste','EURO Sıralama':'EURO-Rangliste',
'Sıralamalar — LİGLER':'Ranglisten — LIGEN','Sıralamalar — MİLLİ TAKIMLAR':'Ranglisten — NATIONALMANNSCHAFTEN',
'Sıralamalar — OYUNCULAR':'Ranglisten — SPIELER','Sıralamalar — TAKIMLAR':'Ranglisten — TEAMS',
'LİGLER sıralaması':'LIGEN-Rangliste','MİLLİ TAKIMLAR sıralaması':'NATIONALMANNSCHAFTEN-Rangliste',
'OYUNCULAR sıralaması':'SPIELER-Rangliste','TAKIMLAR sıralaması':'TEAMS-Rangliste',
'🌐 Milli Takımlar':'🌐 Nationalmannschaften','🌍 Ülkeler':'🌍 Länder',
'🏆 En İyi 50 Takım — küresel sıralama':'🏆 Top 50 Teams — weltweite Rangliste',
'🌍 Ülke Puanı — kulüplerin Takım Puanı toplamı · son 5 sezon':'🌍 Länderpunkte — Summe der Teampunkte aller Vereine · letzte 5 Saisons',
'🌐 Milli Takım Sıralaması — EURO National Cup performansı':'🌐 Nationalmannschafts-Rangliste — Leistung im EURO National Cup',
'🏟️ Yarışmalara Göre':'🏟️ Nach Wettbewerb','🎯 Kariyer Özeti':'🎯 Karriereübersicht',
'Lig Şampiyonluğu ›':'Meistertitel ›','Son Şampiyonluk ›':'Letzter Titel ›','Avrupa Kupası ›':'Europapokal ›',
'🏆 Başarılar':'🏆 Erfolge','🏆 Sıralamaları takip et':'🏆 Verfolge die Ranglisten',
'🌍 Lig ve turnuvaları izle':'🌍 Sieh dir Ligen und Turniere an',

'⚡ Kendi yeteneklerini geliştir (Antrenman)':'⚡ Entwickle deine eigenen Fähigkeiten (Training)',
'💡 Takımsız oyuncu olarak neler yapabilirsin?':'💡 Was kannst du als vereinsloser Spieler tun?',

'Profili Düzenle':'Profil bearbeiten','T.D. Profilini Düzenle':'Trainerprofil bearbeiten','Teknik Direktör Profili':'Trainerprofil',
'Avatar Değiştir':'Avatar ändern','🎭 Avatar Değiştir':'🎭 Avatar ändern',
'Profilinde görünecek avatarı seç ·':'Wähle den Avatar für dein Profil ·',
'Müzik':'Musik','Maç Sesi':'Spielton','Titreşim':'Vibration','Takipçilerim':'Meine Follower',
'🗑️ Hesabını Sil':'🗑️ Konto löschen','📄 Kullanım Koşulları':'📄 Nutzungsbedingungen','🚨 Şikayet Bildir':'🚨 Problem melden',
'geri alınamaz':'kann nicht rückgängig gemacht werden','Bu işlem':'Diese Aktion',
'Oyuncu kartın ve tüm yeteneklerin silinir':'Deine Spielerkarte und alle Fähigkeiten werden gelöscht',

'Gelen kutun, paylaşımların ve başarımların silinir':'Dein Posteingang, deine Beiträge und Erfolge werden gelöscht',
'Takımdaysan takımdan çıkarılırsın; kaptansan yetkin devredilir':'Du wirst aus deinem Team entfernt; als Kapitän wird deine Rolle übertragen',
'Aynı e-posta ile yeniden kayıt olabilirsin ama ilerlemen geri gelmez':'Du kannst dich mit derselben E-Mail neu registrieren, dein Fortschritt kehrt aber nicht zurück',
'Onaylamak için':'Zum Bestätigen','. Silindiğinde:':'. Beim Löschen:',
'Anketi Kaldır':'Umfrage entfernen','Gönderiyi sil?':'Beitrag löschen?',
'Bu anketi silmek istediğine emin misin? Tüm oylar silinecek.':'Möchtest du diese Umfrage wirklich löschen? Alle Stimmen gehen verloren.',
'Seçenekler (virgülle ayır)':'Optionen (durch Komma getrennt)','⭐ Özel':'⭐ Besonders',
'Oyuncu listesi yükleniyor...':'Spielerliste wird geladen...','Son güncelleme:':'Zuletzt aktualisiert:',

'🎁 Günlük Giriş Ödülleri':'🎁 Tägliche Login-Belohnungen',
'basılı tut':'gedrückt halten',

'Gümüş':'Silber',
'Yabancı':'Ausländer','altında':'unter','süre':'Dauer',
'İptal edilen maç hem takviminden hem sunucudan kaldırılır.':'Ein abgesagtes Spiel wird aus deinem Kalender und vom Server entfernt.',
'🇦🇪 Birleşik Arap Emirlikleri':'🇦🇪 Vereinigte Arabische Emirate','🇧🇩 Bangladeş':'🇧🇩 Bangladesch',
'🇨🇮 Fildişi Sahili':'🇨🇮 Elfenbeinküste','🇨🇱 Şili':'🇨🇱 Chile','🇨🇳 Çin':'🇨🇳 China',
'🇨🇺 Küba':'🇨🇺 Kuba','🇨🇾 Kıbrıs':'🇨🇾 Zypern','🇪🇬 Mısır':'🇪🇬 Ägypten'
});

/* ── 7. dalga · ülkeler (bayraklı), cümle parçaları, bilgi kutuları ── */
Object.assign(window.I18N.de, {
'🇬🇧 Birleşik Krallık':'🇬🇧 Vereinigtes Königreich','🇬🇪 Gürcistan':'🇬🇪 Georgien','🇮🇷 İran':'🇮🇷 Iran',
'🇮🇸 İzlanda':'🇮🇸 Island','🇯🇴 Ürdün':'🇯🇴 Jordanien','🇰🇬 Kırgızistan':'🇰🇬 Kirgisistan',
'🇰🇭 Kamboçya':'🇰🇭 Kambodscha','🇰🇷 Güney Kore':'🇰🇷 Südkorea','🇱🇧 Lübnan':'🇱🇧 Libanon',
'🇱🇮 Lihtenştayn':'🇱🇮 Liechtenstein','🇱🇺 Lüksemburg':'🇱🇺 Luxemburg','🇲🇪 Karadağ':'🇲🇪 Montenegro',
'🇲🇭 Marshall Adaları':'🇲🇭 Marshallinseln','🇲🇳 Moğolistan':'🇲🇳 Mongolei','🇸🇧 Solomon Adaları':'🇸🇧 Salomonen',
'🇸🇸 Güney Sudan':'🇸🇸 Südsudan','🇹🇩 Çad':'🇹🇩 Tschad','🇹🇱 Doğu Timor':'🇹🇱 Osttimor',
'🇹🇲 Türkmenistan':'🇹🇲 Turkmenistan','🇺🇸 Amerika Birleşik Devletleri':'🇺🇸 Vereinigte Staaten',
'🇺🇿 Özbekistan':'🇺🇿 Usbekistan','🇿🇦 Güney Afrika':'🇿🇦 Südafrika',
'Amerika Birleşik Devletleri':'Vereinigte Staaten','Birleşik Krallık':'Vereinigtes Königreich',

'değiştirebilir.':'kann es ändern.','düzenleyebilir.':'kann es bearbeiten.','güncellenir':'wird aktualisiert',
'vardır.':'vorhanden.','kazanır.':'gewinnt.',
'harcar. Enerjin yetmiyorsa antrenman yapamazsın.':'verbraucht. Reicht deine Energie nicht, kannst du nicht trainieren.',
'Bu sezon çıkan':'Diese Saison abgegeben','Bu takıma':'diesem Team','Bu takımın':'dieses Teams',
'olarak görüntülüyorsun.':'an.','Sonraki değişim:':'Nächste Änderung:','Diğer tüm kaptanlar':'Alle anderen Kapitäne',
'Sezonun sona ermesine 3 gün kaldı':'Noch 3 Tage bis zum Saisonende',
'Sezonun 40 günü boyunca neler yaşanacak':'Was in den 40 Tagen der Saison passiert',
'Maliyet kasadan düşülür · her değişimde +100 artar':'Die Kosten werden der Kasse entnommen · steigen mit jeder Änderung um +100',
'Düşük puan: -%2 takım performansı · Yüksek puan: +%4':'Niedrige Wertung: -2 % Teamleistung · Hohe Wertung: +4 %',
'sistem tarafından dinamik':'dynamisch vom System','sistemce belirlenir, değiştirilemez':'wird vom System festgelegt und ist nicht änderbar',

'. Bot oyuncularının maaşı yoktur.':'. Bot-Spieler erhalten kein Gehalt.',
'. Kaptanı bot olan takımlara katılma isteği gönderilemez.':'. An Teams mit einem Bot als Kapitän kann keine Beitrittsanfrage gesendet werden.',
'. Sayfayı normal kaydırabilirsin.':'. Du kannst die Seite normal scrollen.',
'✓ Diziliş ve taktik belirle':'✓ Aufstellung und Taktik festlegen',
'✓ Adaylık başvurusu':'✓ Kandidatur einreichen',
'✓ Yardımcılık adaylığı':'✓ Kandidatur als Vizepräsident','✓ 3 yardımcı atama yetkisi':'✓ Recht, 3 Vizepräsidenten zu ernennen',
'✓ Federasyon yönetimini görüntüle':'✓ Verbandsführung ansehen','✓ Milli takım kadrosunu seç':'✓ Nationalkader auswählen',
'✓ Milli takım kadrosuna oyuncu öner':'✓ Spieler für den Nationalkader vorschlagen',
'✓ Milli takım performansını izle':'✓ Leistung der Nationalmannschaft verfolgen',
'✓ Sezon sonu başkan seçiminde 1 oy':'✓ 1 Stimme bei der Präsidentenwahl am Saisonende',
'✗ Oy hakkı yok':'✗ Kein Stimmrecht','✗ Doğrudan kadro müdahalesi yok':'✗ Kein direkter Zugriff auf den Kader',
'✗ Diziliş ve taktik (sadece Başkan)':'✗ Aufstellung und Taktik (nur Präsident)',
'✗ Yardımcı atama (sadece Başkan)':'✗ Vizepräsidenten ernennen (nur Präsident)',
'🔒 Diziliş ve stratejiyi sadece':'🔒 Aufstellung und Strategie können nur',
'⚡ Maç içinde formasyon değişikliği kalan dakikalara etki eder.':'⚡ Ein Formationswechsel im Spiel wirkt sich auf die verbleibenden Minuten aus.',
'⚠️ Aynı grupta alt mevki değişimi':'⚠️ Wechsel der Unterposition innerhalb derselben Gruppe',
'↺ Otomatik Hesaba Döndür':'↺ Auf automatische Berechnung zurücksetzen','🏃 Hücum:':'🏃 Angriff:',
'• Sonuç':'• Das Ergebnis',


'— her gün sıfırdan dolar, üst üste birikmez.':'— füllt sich jeden Tag neu von null, sammelt sich nicht an.',
'Sonuçlar':'Ergebnisse','Sonuç':'Ergebnis','Maç devam ediyor...':'Das Spiel läuft...',
'Maç, turnuva ve lig sıralama ödülleri':'Belohnungen für Spiele, Turniere und Ligaplatzierungen',
'Maç, lig ve turnuva ödülleri otomatik olarak':'Belohnungen für Spiele, Ligen und Turniere werden automatisch',
'ödenir. Ödeme günleri: sezonun':'ausgezahlt. Zahltage: die',
'Antrenman, seçtiğin yeteneğe':'Training bringt der von dir gewählten Fähigkeit',
'kazandırır; yetenek seviyen yükseldikçe oyuncu gücün (OVR) artar.':'ein; mit steigendem Fähigkeitslevel wächst deine Gesamtstärke (OVR).',
'. İstediğin gruptan çalışabilirsin.':'. Du kannst in jeder beliebigen Gruppe trainieren.',
'. Farklı gruba (Kaleci / Defans / Orta Saha / Forvet) geçişte':'. Beim Wechsel in eine andere Gruppe (Torwart / Abwehr / Mittelfeld / Sturm)',
've o grubun yeni yetenekleri 10\'dan başlar.':'und die neuen Fähigkeiten dieser Gruppe beginnen bei 10.',
'eşittir (Sv.1 → 1 eş zamanlı).':'entspricht (Lv.1 → 1 gleichzeitig).',



'güncel sezon maaşı ÷ 4':'aktuelles Saisongehalt ÷ 4','ve talep ettiğin':'und das von dir geforderte',
'(final galibi) ayrıca':'(der Finalsieger) außerdem',
'de buluşur. Final hariç tüm turlar çift maçlıdır.':'aufeinander. Außer dem Finale werden alle Runden über zwei Spiele ausgetragen.',
'. Lig sonunda hak kazanan takımlar turnuvalara katılır.':'. Die am Ende der Liga qualifizierten Teams nehmen an den Turnieren teil.',
'olarak katılacaksın. İstediğin zaman ayrılabilirsin.':'bei. Du kannst jederzeit wieder gehen.',
'. Diğer üyeler oylarını veriyor.':'. Die übrigen Mitglieder geben ihre Stimmen ab.',
'. Sonraki seçimde tekrar başvurabilirsin.':'. Bei der nächsten Wahl kannst du dich erneut bewerben.',
'Karşı takım kaptanı kabul ederse maç planlanır.':'Wenn der gegnerische Kapitän zustimmt, wird das Spiel angesetzt.',
'(Sahadan çıkarmak için diziliş ekranında yedeğe sürükleyin.)':'(Zum Auswechseln ziehe den Spieler auf dem Aufstellungsbildschirm auf die Bank.)',
'. Tüm takımlar, oyuncular ve maçlar kurgusaldır.':'. Alle Teams, Spieler und Spiele sind fiktiv.',


', oyuncunun yeteneklerinin ortalamasıdır ve':'ist der Durchschnitt der Fähigkeiten des Spielers und',
'\'ında biter':'endet am','\'da başlar,':'beginnt am,',
'1 kişi':'1 Person','%100 hazır':'100 % bereit','Sv. 12':'Lv. 12','Yarın ·':'Morgen ·',
'⚽ Maç tamamlandı · 90\'':'⚽ Spiel beendet · 90\'',
'Bu sezon giren':'Diese Saison verpflichtet','Sezon başlamak üzere':'Die Saison beginnt gleich',
'Gücünüzü artırmak için ekipman kullanın. Maçlarda yetenek bonusu sağlayan itemleri mağazadan satın alıp slotlara kuşanın.':
  'Nutze Ausrüstung, um deine Stärke zu steigern. Kaufe im Shop Gegenstände mit Fähigkeitsboni und lege sie in deine Slots.',
'🌍 Milli Takım Oyuncusu':'🌍 Nationalspieler','📅 Bu Sezon':'📅 Diese Saison',
'10., 20., 30. ve 40. günleri':'Tage 10, 20, 30 und 40',
'Bir takıma katıl veya kendi takımını kur. Takımsız oyuncu olarak antrenman, lig ve turnuva izleme erişimin var.':
  'Tritt einem Team bei oder gründe dein eigenes. Als vereinsloser Spieler hast du weiterhin Zugang zum Training und kannst Ligen und Turniere verfolgen.',
'Bu sezon: +0':'Diese Saison: +0','Bu sezon: +0 €':'Diese Saison: +0 €',
'Elmas':'Diamant','Elmas ile Kaydet':'Mit Diamanten speichern','Evet, Hayır':'Ja, Nein','Gün 1 / 40':'Tag 1 / 40',
'Kişisel cüzdanından kasaya euro veya elmas bağışla. Bağışlar geri alınamaz.':
  'Spende Euro oder Diamanten aus deiner persönlichen Geldbörse an die Kasse. Spenden können nicht rückgängig gemacht werden.',
'Kupa Koleksiyonu':'Trophäensammlung','Seviye 1 → 2':'Level 1 → 2',
'Sezon Geliri & Giderleri · Sezon':'Saisoneinnahmen & -ausgaben · Saison',
'Takımın felsefesini, hedeflerini ve değerlerini buraya yaz... (max 2000 karakter)':
  'Schreib hier die Philosophie, Ziele und Werte deines Teams... (max. 2000 Zeichen)',
'Toplam Kupa ›':'Trophäen gesamt ›',
'belirlenir: oyuncunun güncel yetenek seviyesine göre hesaplanır, oyuncu geliştikçe maaşı artar. Her maaş gününde':
  'festgelegt: Es richtet sich nach dem aktuellen Fähigkeitslevel des Spielers und steigt mit seiner Entwicklung. An jedem Zahltag wird',
'değiştirebilir. Sen sadece görüntülüyorsun.':'kann das ändern. Du siehst es nur an.',
'eklenir. Transferler ve oyuncu maaşları finanstan ödenir. Bağış yaparak finansa kişisel destek verebilirsin.':
  'hinzugefügt. Transfers und Spielergehälter werden aus den Finanzen bezahlt. Mit einer Spende kannst du die Finanzen persönlich unterstützen.',
'‹ Geri':'‹ Zurück','ANTRENMAN':'TRAINING','Antrenman & Enerji':'Training & Energie',
'Antrenman Merkezi seviyesine':'auf das Level des Trainingszentrums',
'Antrenman süresi uzadıkça kazanım artar, ama daha çok enerji ve süre ister.':
  'Je länger die Einheit, desto größer der Ertrag — sie kostet aber mehr Energie und Zeit.',
'Düzenli antrenman, takımdaki yerini ve transfer değerini yükseltmenin en hızlı yoludur.':
  'Regelmäßiges Training ist der schnellste Weg, deinen Platz im Kader und deinen Marktwert zu steigern.',
'Enerji sunucu saatiyle (UTC 00:00) yenilenir. Bu, her ülkede aşağıdaki yerel saate denk gelir:':
  'Die Energie wird nach Serverzeit (UTC 00:00) aufgefüllt. Das entspricht in jedem Land der folgenden Ortszeit:',
'Her antrenman':'Jede Trainingseinheit kostet','puan ve XP':'Punkte und XP',
'TRANSFER':'TRANSFERS','Teklif sunabilmek için':'Um ein Angebot abzugeben,',
'📋 Bonservis teklifini kendin girebilirsin. Satıcının belirlediği fiyatın':
  '📋 Du kannst die Ablöse selbst eingeben. Vom Preis, den der Verkäufer festgelegt hat,',
'\'de sıfırlanır.':'zurückgesetzt.',




'💎 Elmas':'💎 Diamant','Gün 0 / 40':'Tag 0 / 40','Transfer/Ara':'Transfer/Pause',
'📅 Tümü':'📅 Alle','🔄 Transfer':'🔄 Transfer','🗓️ Sezon Takvimi':'🗓️ Saisonkalender',
'+%3 hücum, +%3 savunma':'+3 % Angriff, +3 % Abwehr','3 kişi':'3 Personen',
'Bu ülkede takım sahibi olan tüm kaptanlar otomatik olarak federasyon üyesidir. Sezon sonu seçimde her üyenin':
  'Jeder Kapitän, der in diesem Land ein Team besitzt, ist automatisch Verbandsmitglied. Bei der Wahl am Saisonende hat jedes Mitglied',
'SEZON 1':'SAISON 1','Sezon 1 görev süresi':'Amtszeit Saison 1',
'vardır. Her rolün milli takım üzerinde farklı yetkileri vardır.':
  '. Jede Rolle hat unterschiedliche Befugnisse über die Nationalmannschaft.',
'ANTRENMAN YILDIZI':'TRAININGSSTAR',
'🏆 Pro görevler oyunun en büyük zaferleri — şampiyonluklar ve milli takım. Tek seferlik, kalıcı.':
  '🏆 Pro-Aufgaben sind die größten Erfolge des Spiels — Titel und Nationalmannschaft. Einmalig und dauerhaft.',
'Veri yok':'Keine Daten',
'Bu işlem geri alınamaz. Gönderi ve tüm beğeni bilgileri kalıcı olarak silinecek.':
  'Das kann nicht rückgängig gemacht werden. Der Beitrag und alle Likes werden dauerhaft gelöscht.'
});

/* ── 8. dalga · menüler, canlı maç olayları, stadyum ─────────────── */
Object.assign(window.I18N.de, {
'🏆 Takım Puanı':'🏆 Teampunkte','💶 Piyasa Değeri':'💶 Marktwert','📈 Seviye':'📈 Level',
'🛡️ Takım Gücü':'🛡️ Teamstärke','🛡️ Takımlar':'🛡️ Teams','· Sonra:':'· Danach:',
'🏟️ Satıştaki takımları gör ve satın al. Listings kullanıcı ve botların ilanlarından oluşur.':
  '🏟️ Sieh dir Teams an, die zum Verkauf stehen, und kaufe sie. Die Angebote stammen von Nutzern und Bots.',
'🏟️ Takımlar':'🏟️ Teams',
'💡 Diamond ile oyuncu transfer eder, tesis yükseltir, item ve takım satın alabilirsin. Büyük paketler kademeli bonus kazandırır.':
  '💡 Mit Diamanten verpflichtest du Spieler, baust Anlagen aus und kaufst Gegenstände oder Teams. Größere Pakete bringen steigende Boni.',
'2 sezon':'2 Saisons','Aynısını tekrar yaz':'Gib dasselbe erneut ein',
'Beceri puanı maç motoruna ±%5 etki eder. Uzmanlık alanı belirli istatistiklere bonus verir.':
  'Fähigkeitspunkte beeinflussen die Spiel-Engine um ±5 %. Ein Fachgebiet gibt Boni auf bestimmte Werte.',
'Bonservis ve maaş sistemce belirlenmiştir. Maaş sezonun 10., 20., 30. ve 40. günlerinde 4 taksit halinde takım kasasından oyuncu cüzdanına ödenir.':
  'Ablöse und Gehalt legt das System fest. Das Gehalt wird an den Tagen 10, 20, 30 und 40 der Saison in 4 Raten aus der Teamkasse in die Geldbörse des Spielers gezahlt.',
'Bu oyuncu zaten kadronda':'Dieser Spieler ist bereits in deinem Kader','Daha Sonra':'Später',
'Hesabın için yeni bir şifre yaz.':'Wähle ein neues Passwort für dein Konto.',
'Hesabını silmek kalıcıdır. Takımın, oyuncun, cüzdanın ve tüm ilerlemen geri alınamaz şekilde kaldırılır.':
  'Das Löschen deines Kontos ist endgültig. Dein Team, dein Spieler, deine Geldbörse und dein gesamter Fortschritt werden unwiderruflich entfernt.',

'Opsiyonel. Onay verildiği an oyuncunun elmas cüzdanına aktarılır. Kasa elması (€ değil) kullanılır.':
  'Optional. Wird im Moment der Zusage in die Diamanten-Geldbörse des Spielers übertragen. Es werden Kassendiamanten verwendet (keine €).',
'Oyuncu Transfer › Boştaki Oyuncular kısmına eklenecek. Yerine yeni bir oyuncu gelecek.':
  'Der Spieler wird unter Transfers › Vereinslose Spieler eingetragen. An seine Stelle rückt ein neuer Spieler.',
'Oyuncu seviyesine göre hesaplandı (40 günlük antrenman maliyeti × 1,045).':
  'Berechnet aus dem Level des Spielers (Trainingskosten für 40 Tage × 1,045).',
'Oyuncunun mevcut piyasa değeri. Onay verildiği an satıcı kasasına aktarılır.':
  'Der aktuelle Marktwert des Spielers. Wird im Moment der Zusage an die Kasse des Verkäufers überwiesen.',
'PUAN':'PUNKTE','Serbest oyuncu · bonservis yok':'Vereinsloser Spieler · keine Ablöse','Sürüm':'Version',
'Turnuva Şampiyonları':'Turniersieger','Yeni Sezona Devam ▶':'Weiter zur neuen Saison ▶',
'Yeni Şifre':'Neues Passwort','Yeni Şifre (tekrar)':'Neues Passwort (Wiederholung)','Yeni Şifre Belirle':'Neues Passwort festlegen',
'seçebilirsin. Kaptan onaylarsa sözleşme imzalanır; maaş sezonun 10/20/30/40. günlerinde 4 taksit halinde ödenir.':
  'wählen. Stimmt der Kapitän zu, wird der Vertrag unterschrieben; das Gehalt wird an den Tagen 10/20/30/40 der Saison in 4 Raten gezahlt.',
'İki ödeme tipi de talep edilebilir. En az birini 0\'dan büyük belirle.':
  'Du kannst beide Zahlungsarten fordern. Setze mindestens eine über 0.',
'İmza Parası 💎 — talep ettiğin elmas (kabul edilirse kasadan cüzdanına)':
  'Handgeld 💎 — die von dir geforderten Diamanten (bei Zusage von der Kasse in deine Geldbörse)',
'Şifreyi Güncelle':'Passwort aktualisieren',
'Şikayet, istek ve taleplerin admine iletilir. Genelde 24 saat içinde yanıtlanır.':
  'Deine Beschwerden, Anfragen und Wünsche gehen an den Administrator. Die Antwort erfolgt meist innerhalb von 24 Stunden.',
'🔒 Gizlilik Politikası':'🔒 Datenschutzerklärung','🗑️ Hesabımı Sil':'🗑️ Mein Konto löschen',

'Ana Sayfa':'Startseite','Ligim':'Meine Liga','Turnuvam':'Mein Turnier','Turnuvalar':'Turniere','TURNUVALAR':'TURNIERE',
'Federasyon':'Verband','Federasyon ·':'Verband ·','Federasyonu':'Verband','FEDERASYON':'VERBAND',
'Takvim':'Kalender','📅 Takvim':'📅 Kalender','Mağaza ·':'Shop ·','Sohbet':'Chat','Mesajlar':'Nachrichten',
'Mesaj':'Nachricht','Mesaj Gönder':'Nachricht senden','Bildirimler':'Benachrichtigungen','AYARLAR':'EINSTELLUNGEN',
'Profilim':'Mein Profil','Profili Gör':'Profil ansehen','OYUNCUM':'MEIN SPIELER','TAKIMIM':'MEIN TEAM',
'Ligler':'Ligen','SIRALAMA':'RANGLISTE','SIRALAMALAR':'RANGLISTEN','SIRA':'PLATZ','SEZON':'SAISON',
'AVRUPA':'EUROPA','🇪🇺 Avrupa':'🇪🇺 Europa','🌍 Dünya':'🌍 Welt','Ulusal':'National','HIZLI':'SCHNELL',
'Etkinlik':'Events','Vitrin':'Vitrine','🏪 Pazar Yeri':'🏪 Marktplatz','🗄️ Dolap':'🗄️ Spind',
'Uygulama':'App','Yasal':'Rechtliches','Destek':'Support','Dil':'Sprache','Hesap':'Konto','Oyun':'Spiel',
'Ortam':'Umgebung','Versiyon':'Version','Para Birimi':'Währung','Buton Sesi':'Tastenton',

'CANLI':'LIVE','🔴 CANLI':'🔴 LIVE','CANLI YAYIN':'LIVE-ÜBERTRAGUNG','DEVRE ARASI':'HALBZEIT','SONA ERDİ':'ABPFIFF',
'GOL!':'TOR!','Gol!':'Tor!','Gol ·':'Tore ·','⚽ gol':'⚽ Tor',
'OFSAYT!':'ABSEITS!','OFSAYT İPTALİ!':'ABSEITS — TOR ABERKANNT!','PENALTI GOLÜ!':'ELFMETERTOR!','Penaltı!':'Elfmeter!',
'KIRMIZI KART!':'ROTE KARTE!','SAKATLIK!':'VERLETZUNG!','KAÇTI!':'VERSCHOSSEN!',
'🟥 kırmızı kart':'🟥 Rote Karte','Kırmızı kart ·':'Rote Karte ·','Sarı kart ·':'Gelbe Karte ·','sarı kart':'Gelbe Karte',
'Sakatlık ·':'Verletzung ·','🚑 sakat':'🚑 verletzt','sakatlandı':'hat sich verletzt',
'Faul:':'Fouls:','faul yaptı':'beging ein Foul','Taç —':'Einwurf —','taç atışı ·':'Einwurf ·',
'köşe vuruşu ·':'Eckstoß ·','korner kazandı':'holte eine Ecke heraus','Kale vuruşu —':'Abstoß —',
'kurtardı':'hielt den Ball','vurdu —':'schoss —',
'şutunu çevirdi':'lenkte den Schuss ab','şans yakaladı':'hatte eine Chance','ofsayta düştü':'stand im Abseits',
'oyuna girdi (':'kam ins Spiel (','🔺 oyuna girdi':'🔺 eingewechselt','🔻 çıktı':'🔻 ausgewechselt',
'oyun dışı':'nicht auf dem Platz','oyuncu sahada':'Spieler auf dem Platz','oyuncu yorgun':'Spieler ist müde',
'cezası bitti':'Sperre ist abgelaufen','dakika ·':'Minute ·','dk sonra':'Min. später',

'SEN':'DU','Bu Sensin':'Das bist du','EV':'HEIM','Ev sahibi':'Heimteam','🔵 Ev Sahibi':'🔵 Heim','🔴 Deplasman':'🔴 Auswärts',
'Rakip':'Gegner','Rakip Filtresi':'Gegnerfilter','Seçilen Rakip':'Ausgewählter Gegner','⚔️ Sıradaki':'⚔️ Als Nächstes',
'İlk Maç':'Erstes Spiel','1. maç':'1. Spiel','Bugün Maç Yok':'Heute kein Spiel',
'maç oynanıyor':'Spiel läuft',
'maç sonuçları':'Spielergebnisse','maçı var':'hat ein Spiel','maçı yok':'hat kein Spiel',
'ile maç var!':'hast du ein Spiel!','— maçı izliyor':'— sieht das Spiel',
'İZLEYİCİ MODU':'ZUSCHAUERMODUS','İzleyiciler':'Zuschauer','Beklenen Hava:':'Wettervorhersage:',
'📍 Stadyum':'📍 Stadion','Stadyum':'Stadion','Stadyumu':'Stadion','seyirci · €':'Zuschauer · €',
'Bilet':'Ticket','Bilet Geliri (':'Ticketeinnahmen (',
'bilet geliri':'Ticketeinnahmen','kapasite)':'Kapazität)',
'TAKIM OVR':'TEAM-OVR','Takım:':'Team:','Takım Gücü:':'Teamstärke:','Takım Puanı:':'Teampunkte:',
'Takımını Gör':'Team ansehen','Takımdan Kov':'Aus dem Team entfernen'
});

/* ── 9. dalga · kadro, taktik, gelişim, transfer detayları ───────── */
Object.assign(window.I18N.de, {
'Oyuncuyu Kov':'Spieler freistellen','TAKIM ARIYORUM':'SUCHE EIN TEAM','Takım Arıyorum':'Suche ein Team',
'Kadro Durumu':'Kaderstatus','Kadroda':'Im Kader','Kadrolar':'Kader','Kadron':'Dein Kader',
'Zaten Kadronda':'Bereits in deinem Kader','Bu oyuncu':'Dieser Spieler','+ Kadroya Al':'+ In den Kader',
'🤝 Takıma Al':'🤝 Verpflichten','🪑 Yedekler':'🪑 Ersatzbank','Yedekler:':'Ersatzbank:','Yedek doluluk:':'Bank besetzt:',
'Boşta':'Frei','Mevki':'Position','Mevcut mevkin:':'Deine aktuelle Position:','Pozisyon:':'Position:',
'✅ Mevki':'✅ Position','✅ Alt mevki':'✅ Nebenposition','Orta Alan':'Mittelfeld','Orta S.':'MF',
'Formasyon':'Formation','Formasyonu':'Formation','📋 Formasyon':'📋 Formation','📋 Formasyon:':'📋 Formation:',
'Taktik':'Taktik','⚙️ Strateji':'⚙️ Strategie','Oyun Stili':'Spielstil','🎯 Oyun Stili':'🎯 Spielstil','🎯 Stil:':'🎯 Stil:',
'Dengeli':'Ausgeglichen','Defansif Blok':'Defensivblock','derin blok':'tiefer Block','agresif hat':'aggressive Kette',
'Normal Hat':'Normale Kette','Uzun Top':'Langer Ball','Uzun Toplar':'Lange Bälle','Gegen-pres':'Gegenpressing',
'hücum':'Angriff','🛡️ Defans:':'🛡️ Abwehr:','⚡ Tempo:':'⚡ Tempo:',
'Forma':'Trikot','Forma A':'Trikot A','Forma B':'Trikot B','→ forma #':'→ Trikot #',
'Önce Slot':'Zuerst Slot','Ekipman':'Ausrüstung','Item Sat':'Gegenstand verkaufen','Maks. 10 item':'Max. 10 Gegenstände',
'Bu item için':'Für diesen Gegenstand',
'Yetenek':'Fähigkeit','Yetenek:':'Fähigkeit:','Yetenekler':'Fähigkeiten','Yetenek Puanı':'Fähigkeitspunkte',
'⚡ Yetenek':'⚡ Fähigkeit','· Min Yetenek':'· Min. Fähigkeit',
'Seviye:':'Level:','Seviye Atladın':'Levelaufstieg','· Seviye':'· Level','Oyuncu Sv.':'Spieler Lv.','→ Sv.':'→ Lv.','· Sv.':'· Lv.',
'Tecrübe (XP)':'Erfahrung (XP)','XP kazanarak':'durch XP','OVR ve gelişim':'OVR und Fortschritt','🏗️ Gelişim':'🏗️ Fortschritt',
'Oyuncu Analizi':'Spieleranalyse','Analiz':'Analyse','Analiz Listesi':'Analyseliste',
'⭐ Reyting':'⭐ Note',', Reyting':', Note','⭐ En güçlü:':'⭐ Stärkste:',
'Antr. Merkezi':'Trainingszentrum','Antrenman:':'Training:','Tesis:':'Anlage:','Tesisler ›':'Anlagen ›','· Tesisleri':'· Anlagen',
'GELİŞTİR':'AUSBAUEN','Yükselme:':'Aufstieg:','iyileşme':'Genesung','bonus enerji!':'Bonusenergie!','enerji.':'Energie.',
'450 enerji':'450 Energie','Kalan':'Verbleibend','Kalan Gün':'Verbleibende Tage','gün kaldı':'Tage übrig',
'gün sonra':'Tage später','sa sonra':'Std. später','sn sonra':'Sek. später','saniye sonra':'Sekunden später',
'5 saniyede':'in 5 Sekunden','3 dk':'3 Min.','6 dk':'6 Min.','9 dk':'9 Min.','1 saat':'1 Stunde','5 gün':'5 Tage',
'/7 gün':'/7 Tage','Günde':'Pro Tag','günlük)':'täglich)','Haftalık':'Wöchentlich','Hafta boyunca':'Während der Woche',
'Her':'Jede','yıl':'Jahr','arası':'zwischen','Boş gün':'Spielfreier Tag',
'Bonservis':'Ablöse','Bonservis:':'Ablöse:','Bonservis (€)':'Ablöse (€)','bonservis ·':'Ablöse ·','• Bonservis:':'• Ablöse:',
'Bedelsiz':'Ablösefrei','Ara Transfer':'Wintertransfer','Transferleri':'Transfers',
'Teklif Sun':'Angebot abgeben','💬 Teklif Sun':'💬 Angebot abgeben','Teklif Yapan':'Bieter',
'📨 Teklifler':'📨 Angebote','📨 Gelen Teklif':'📨 Eingegangenes Angebot','📨 Teklif —':'📨 Angebot —',
'Resmi Teklif —':'Offizielles Angebot —',
'Piyasa':'Markt','Piyasa Değeri:':'Marktwert:','Piyasa Değerin':'Dein Marktwert',
'Minimum fiyat':'Mindestpreis','Minimum fiyat:':'Mindestpreis:','Satıcı Takım':'Abgebendes Team','· Satıcı:':'· Verkäufer:',
'Satışta:':'Zu verkaufen:','oyuncu satışta':'Spieler zu verkaufen','satışa çıktı:':'zum Verkauf gestellt:',
'zaten satışta.':'steht bereits zum Verkauf.','satın alındı (':'gekauft (','satılmaz':'nicht zu verkaufen',
'PAZAR BOŞ':'MARKT LEER','💰 Pazar Açık':'💰 Markt geöffnet','Stok Tükendi':'Ausverkauft',
'+ Sat':'+ Verkaufen','Listele ✓':'Anbieten ✓','Listede ara...':'In der Liste suchen...','Ara...':'Suchen...',
'Bul':'Finden','Hepsi':'Alle','Tümü (':'Alle (','Sadece':'Nur','Yalnızca':'Nur','Yalnızca sen:':'Nur du:',
'Herkese açık:':'Öffentlich:','Gizli:':'Verborgen:','Gizlilik:':'Privatsphäre:','Erişim:':'Zugriff:','Silme:':'Löschung:',
'Sözleşme':'Vertrag','Sözleşmen':'Dein Vertrag','⚠️ Sözleşmen':'⚠️ Dein Vertrag','ile sözleşmen':'dein Vertrag mit',
'Kontrat:':'Vertrag:','Kontrat Bitişi':'Vertragsende','Maaş':'Gehalt','Haftalık Maaş':'Wochengehalt',
'Sezon maaşı:':'Saisongehalt:',': maaşın':': dein Gehalt','↳ Her taksit:':'↳ Jede Rate:',
'Tam Taksit':'Volle Rate','İlk Ödeme':'Erste Zahlung','İmza Elması:':'Handgeld-Diamanten:','İmza Talebi 💎':'Handgeldforderung 💎',
'• İmza Parası:':'• Handgeld:','· İmza:':'· Handgeld:','imza talebi':'Handgeldforderung'
});

Object.assign(window.I18N.de, {
'Finans':'Finanzen','finansa (€)':'in die Finanzen (€)','Kasada':'In der Kasse','kasasına':'in die Kasse von',
'kasasına)':'in ihre Kasse)','💎 kasadan)':'💎 aus der Kasse)','💎, kasada:':'💎, in der Kasse:',
'Bakiyen:':'Dein Guthaben:','Toplam Gelir':'Gesamteinnahmen','Toplam Gelir:':'Gesamteinnahmen:',
'Toplam Gider':'Gesamtausgaben','Toplam Gider:':'Gesamtausgaben:','Toplam:':'Gesamt:','(Toplam':'(Gesamt','· Toplam':'· Gesamt',
'Topla':'Einsammeln','Tutar gir...':'Betrag eingeben...','Ücret':'Gebühr','💰 Euro':'💰 Euro',
'ELMAS':'DIAMANTEN','💎 Elmas Al':'💎 Diamanten kaufen','💎 daha gerek':'💎 mehr nötig','💎 eksik':'💎 fehlen',
'💎 ile Aç':'💎 Freischalten mit','💎 var.':'💎 vorhanden.','💎 · Mevcut:':'💎 · Aktuell:','€ · Mevcut:':'€ · Aktuell:',
'Mevcut:':'Aktuell:','€, gereken':'€, erforderlich','· Gereken:':'· Erforderlich:',
'iade edildi.':'wurde erstattet.',
'Yeni değer:':'Neuer Wert:','Eski:':'Alt:',

'Aday Ol':'Kandidieren','aday ol':'kandidieren','Adaylık:':'Kandidatur:','✗ Aday olamaz':'✗ Kann nicht kandidieren',
'Oylama Aktif':'Abstimmung läuft','Oylama:':'Abstimmung:','Oylar:':'Stimmen:','Toplam oy:':'Stimmen gesamt:',
'• Aldığın oy:':'• Erhaltene Stimmen:','⚠️ Verilen oy':'⚠️ Eine abgegebene Stimme','1 oyu':'1 Stimme',
'Her üyenin':'Jedes Mitglied hat','Mevcut Üye':'Aktuelles Mitglied','üye değilsin':'du bist kein Mitglied',
'artık üye.':'ist jetzt Mitglied.','Yeni başkan:':'Neuer Präsident:','Yeni kaptan':'Neuer Kapitän','· Kaptan:':'· Kapitän:',
'Yetkiler':'Berechtigungen','Yetkiyi Al':'Berechtigung entziehen','⛔ Yetkiyi Al':'⛔ Berechtigung entziehen',
'✓ Yetkili':'✓ Berechtigt','Kademe':'Stufe','Başlatan:':'Gestartet von:','Yazan:':'Geschrieben von:',
'Kimden:':'Von:','Kime':'An','Kime:':'An:','Soru':'Frage',

'Havuz':'Pool',
'Grup':'Gruppe','Grup aşaması:':'Gruppenphase:','📊 Gruplar':'📊 Gruppen','🏅 Eleme':'🏅 K.-o.-Runde',
'Son 16 ·':'Achtelfinale ·','Son 16:':'Achtelfinale:','Son 4:':'Halbfinale:',
'Çeyrek Final ·':'Viertelfinale ·','Yarı Final ·':'Halbfinale ·','TUR ATLAYAN':'WEITERGEKOMMEN',
'İlk 2 geçer':'Die besten 2 kommen weiter','İlk 2:':'Top 2:','İlk 4 takım':'Die besten 4 Teams','İlk':'Erste',
'Küme düşme:':'Abstieg:','Kura çekimi':'Die Auslosung','otomatik kura':'automatische Auslosung',
'ŞAMPİYONU!':'MEISTER!','Şampiyon:':'Meister:','şampiyonu':'Meister',
'KUPALAR':'POKALE','Kupalar':'Trophäen','Henüz Kupa Yok':'Noch keine Trophäen','Ödüller':'Belohnungen',
'Görev ödülü:':'Aufgabenbelohnung:','✅ Ödül alındı:':'✅ Belohnung abgeholt:',
'CHM Doğrudan':'CHM direkt','CON Doğrudan':'CON direkt','ELI Doğrudan':'ELI direkt',
'Elite Ligi ·':'Elite League ·','Konferans Ligi':'Conference League','🥇 Diğer':'🥇 Sonstige',
'Ülke Puanı':'Länderkoeffizient','· 4 Ülke':'· 4 Länder','nüfus':'Einwohner','şehir ·':'Stadt ·',
'uyruklu ·':'Staatsangehörigkeit ·','· yabancı':'· Ausländer','kulüp':'Verein','kulübüne':'zum Verein',
'takım ·':'Team ·','lig ·':'Liga ·','Lig Verisi Yok':'Keine Ligadaten',







'KURALLAR':'REGELN','Kurallar':'Regeln',
'doğru':'richtig',
'🏆 ÖDÜLÜ AL ·':'🏆 BELOHNUNG ABHOLEN ·','🏆 ÖDÜLÜ AL:':'🏆 BELOHNUNG ABHOLEN:','ÖDÜLÜ AL ·':'BELOHNUNG ABHOLEN ·',
'kazananı':'Gewinner von','kazandı':'gewann',
'kazanıldı':'gewonnen','Kazanma':'Gewinn','Seri:':'Serie:',
'Hediyen Hazır':'Dein Geschenk ist bereit','hediyesi:':'Geschenk:','⏳ HAZIR':'⏳ BEREIT',
'Gol kralı:':'Torschützenkönig:','⚽ Gol Krallığı':'⚽ Torjägerliste','Asist kralı:':'Vorlagenkönig:',
'Asist:':'Vorlagen:','🎯 Asist':'🎯 Vorlagen','↳ Asist:':'↳ Vorlage:','asist +':'Vorlage +','gol +':'Tor +',
'gol kaydı':'traf','Toplam gol:':'Tore gesamt:','G/Maç':'T/Spiel','/maç':'/Spiel','/sezon':'/Saison',
'maç · ortalama':'Spiele · Durchschnitt'
});

/* ── 11. dalga · sosyal, onay akışları, sezon, tesisler ──────────── */
Object.assign(window.I18N.de, {
'ortalaması':'Durchschnitt','min. 2 maç':'min. 2 Spiele','Son 5':'Letzte 5','son 5 sezonun':'der letzten 5 Saisons',
'Top 50 içinde':'In den Top 50','En iyi':'Beste','En az':'Mindestens','en az':'mindestens','En fazla':'Höchstens',
'yarışını':'Rennen','topladığı':'gesammelt','toplamıdır.':'ist die Summe.','puan alır.':'erhält Punkte.','puan ·':'Punkte ·',
'· galibiyet':'· Sieg','· beraberlik':'· Unentschieden','· mağlubiyet':'· Niederlage','· uzatma)':'· Verlängerung)',
'· tek maç':'· ein Spiel','tek maç ·':'ein Spiel ·','· Eş Zamanlı:':'· Gleichzeitig:',
'Eş zamanlı':'Gleichzeitig','eş zamanlı':'gleichzeitig','Eşitlik:':'Gleichstand:','oynandı':'gespielt',
'Oyundaki':'Im Spiel','⚽ Oyuncular':'⚽ Spieler','Sıra,':'Platz,','─ değişim yok':'─ keine Änderung',

'Gönderi':'Beitrag','Takip':'Folgen','Takip Ediyorum':'Ich folge','Takipçi':'Follower','TAKİPÇİLERİM ·':'MEINE FOLLOWER ·',
'Davet':'Einladung','Davet Gönder':'Einladung senden','Selam!':'Hallo!',
'Bu sezon':'Diese Saison','Bu sezon: +':'Diese Saison: +',
'Onay':'Bestätigung','Onayla':'Bestätigen','✓ Onayla':'✓ Bestätigen','Onay Ver':'Zustimmen','Onaylarsan':'Wenn du zustimmst',
'Kabul Et ✓':'Annehmen ✓','Reddet':'Ablehnen','Reddederse':'Bei Ablehnung','Emin misin?':'Bist du sicher?',
'Emin misiniz?':'Sind Sie sicher?','olsun mu?':'soll es so sein?','Atla':'Überspringen','Çekil':'Zurückziehen',
'Çalış':'Trainieren','Temizle':'Leeren','Tamam ✓':'OK ✓','✓ Güncelle':'✓ Aktualisieren','✓ Kaydedildi ·':'✓ Gespeichert ·',
'✓ Sahipsin':'✓ Im Besitz','Harika! ✓':'Großartig! ✓','Tebrikler!':'Glückwunsch!','🎉 Tebrikler!':'🎉 Glückwunsch!',
'Tebrikler,':'Glückwunsch,','Maalesef':'Leider','Oldun!':'Du bist es jetzt!',
'Aktif':'Aktiv','(Aktif)':'(Aktiv)','Bitiş':'Ende','Bitiş:':'Ende:','Yeni Bitiş':'Neues Ende','Başlıyor':'Beginnt',
'Sonu':'Ende','Sonuç:':'Ergebnis:','Sonuçlandı —':'Abgeschlossen —','Bilgi':'Info','Hedef':'Ziel',
'Hak:':'Anspruch:','Tarih':'Datum',
'🔒 Kapalı':'🔒 Geschlossen','🔒 Kilitli':'🔒 Gesperrt','🔒 Bu takıma':'🔒 Diesem Team','(Gerekçe:':'(Grund:',
'Düzeltme:':'Korrektur:','📊 Genel':'📊 Übersicht','📊 Senin oyun:':'📊 Deine Stimme:','📋 Katılım Türü':'📋 Teilnahmeart',
'⏸️ Lig Tatili':'⏸️ Ligapause','Sezon Arası':'Saisonpause','Sezon Gün':'Saisontag','Sezon Günü':'Saisontag',
'Sezona':'zur Saison','Sezonun':'der Saison','sezon kaldı':'Saisons übrig','Sezon Sonu (':'Saisonende (',
'Sonu (Gün 40)':'Ende (Tag 40)','🎫 Sezon':'🎫 Saison','🔄 Skor her':'🔄 Der Spielstand alle',
'Giriş serin':'Deine Login-Serie','E-posta':'E-Mail',
'Aç?':'Öffnen?','açma':'Freischalten','artar.':'steigt.','belirlenir.':'wird festgelegt.','olmalı.':'erforderlich.',
'boşluk olmalı.':'Abstand erforderlich.','değiştirilemez':'nicht änderbar','iptal edilemez':'nicht stornierbar',
'çekilebilirsin':'kannst du zurückziehen','çekilemezsin':'kannst du nicht zurückziehen','önemli.':'zählt.',
'kaldı.':'übrig.','yok.':'keine.','için':'für','yaz:':'schreibe:','çıktı)':'abgegangen)','çıktı,':'abgegangen,',
'mevcut)':'verfügbar)','gösterilir':'wird angezeigt','iyi oynamak':'gut zu spielen','sol taraf':'linke Seite',
'⚠️ Bu numara':'⚠️ Diese Nummer','• Sistem':'• System','Verilerin':'Deine Daten','Oyun verileri:':'Spieldaten:',
'← Geri Dön':'← Zurück','Bronz':'Bronze','Sınırını Geçti':'Limit überschritten',

'Arnavutluk':'Albanien','Azerbaycan':'Aserbaidschan','Finlandiya':'Finnland','Kazakistan':'Kasachstan',
'Slovakya':'Slowakei','🌍 Ülke seç…':'🌍 Land wählen…',
'\'a Yükseldin!':' — Aufgestiegen!','\'a transfer':' Transfer','\'da biter':' endet','\'de başlayacak':' beginnt',
'\'den başlıyor':' beginnt bei','\'e yükseldi':' stieg auf','\'i açmalısın!':' muss freigeschaltet werden!',
'e yükselir.':' steigt.','başlayacak':'wird beginnen','başlayacak.':'wird beginnen.',

'Antrenman Merkezi Sv.':'Trainingszentrum Lv.','Antrenman Tamam!':'Training abgeschlossen!',
'⚡ Antrenmana Git':'⚡ Zum Training','⏱ Aktif Antrenmanlar':'⏱ Laufende Einheiten',
'antrenman. Tesisi yükselt!':'Training. Bau die Anlage aus!','bonus enerji takıma eklendi!':'Bonusenergie zum Team hinzugefügt!',
'bonus enerji/gün':'Bonusenergie/Tag','toplam harcanan enerji':'insgesamt verbrauchte Energie',
'en çok antrenman enerjisi harcayan':'mit der meisten verbrauchten Trainingsenergie',
'Enerjin tamamen doldu (':'Deine Energie ist voll (','yalnızca antrenmanla':'nur durch Training',
'gün — şimdi antrenmanla seviyeni yükselt':'Tage — steigere jetzt dein Level durch Training',
'⚡ Aktif Slotlar':'⚡ Aktive Slots','Sv.1 · 0/1 Aktif':'Lv.1 · 0/1 aktiv',
'Bu slotu açmak için':'Um diesen Slot freizuschalten','Kapasite: 5.000 → 10.000':'Kapazität: 5.000 → 10.000',
'oyuncu kapasitesi':'Zuschauerkapazität','⏳ Tesisler yükleniyor...':'⏳ Anlagen werden geladen...',
'Finans Merkezi Bonus (+%':'Bonus des Finanzzentrums (+','Sakatlık süresi −%':'Verletzungsdauer −',

'KENDİ KALESİNE!':'EIGENTOR!','Gol VAR ile geri alındı':'Tor vom VAR aberkannt','sarı kart gördü':'sah Gelb',
'serbest vuruş ·':'Freistoß ·','vurdu, top auta gitti':'schoss, der Ball ging daneben'
});

/* ── 12. dalga · maç olayları, kadro işlemleri, transfer/sözleşme ── */
Object.assign(window.I18N.de, {
'\'in şutu direkten döndü!':'s Schuss klatschte an den Pfosten!','yerde kaldı — oyun durdu':'bleibt liegen — das Spiel ist unterbrochen',
'Oyuncu Bitkin — Rotasyon Öner':'Spieler erschöpft — Rotation vorschlagen',
'bitkin (stamina &lt; 30)':'erschöpft (Ausdauer < 30)','bitkin (stamina < 30)':'erschöpft (Ausdauer < 30)',
'Tekrar 11\'de yer alabilir.':'Kann wieder in die Startelf rücken.','2 × 15 dakika oynanacak':'Es werden 2 × 15 Minuten gespielt',
'Tek maç eleme. Berabere kalırsa penaltı.':'K.-o.-Spiel. Bei Unentschieden folgt das Elfmeterschießen.',
'kişi maçı izliyor':'Personen sehen das Spiel','HENÜZ KİMSE İZLEMİYOR':'NOCH SIEHT NIEMAND ZU',
'Bu gün maç yok.':'An diesem Tag kein Spiel.',


'⚽ Maç tamamlandı ·':'⚽ Spiel beendet ·',
'Senin maçınla çakışıyor:':'Kollidiert mit deinem Spiel:','Rakip takımın maçıyla çakışıyor:':'Kollidiert mit einem Spiel des Gegners:',
'Rakip seç · tarih ve saat belirle':'Gegner wählen · Datum und Uhrzeit festlegen',

'bilet geliri olmaz':'gibt es keine Ticketeinnahmen',
'Türkiye Süper Ligi · Hafta 34':'Türkische Superliga · Woche 34','/maç (Süper Lig)':'/Spiel (Superliga)',
'Süper Lig · Sezon':'Superliga · Saison',
'🎽 Maç Kadrosuna Al':'🎽 In den Spieltagskader','🪑 Maç Kadrosundan Çıkart':'🪑 Aus dem Spieltagskader',
'maç kadrosuna alındı':'in den Spieltagskader aufgenommen','maç kadrosundan çıkarıldı':'aus dem Spieltagskader entfernt',
'yedek kadroya alındı':'auf die Bank gesetzt','kadrodan çıkarıldı':'aus dem Kader entfernt',
'oyuncusunu maç kadrosundan çıkarıp':'aus dem Spieltagskader und','oyuncusunu yedek kadrodan çıkarıp':'von der Bank und',
'⚠️ Kadro dolu (':'⚠️ Kader ist voll (','⚠️ Kadroda en az':'⚠️ Mindestens','⚠️ Mevcut takımın (':'⚠️ Dein aktuelles Team (',
'oyuncu — önce kadroda yer aç':'Spieler — mach zuerst Platz im Kader',
'kişisi takımdan çıkartıldı (kadro:':'Spieler aus dem Team entfernt (Kader:','kişisini kovacaksınız.':'Spieler werden freigestellt.',
'Takımda başka gerçek oyuncu yok.':'Es ist kein weiterer echter Spieler im Team.',
'BU GRUPTA OYUNCU YOK':'KEINE SPIELER IN DIESER GRUPPE','Bu uyruktan oyuncu bulunamadı.':'Kein Spieler dieser Nationalität gefunden.',
'Henüz oyuncu verisi yok':'Noch keine Spielerdaten','oyuncunun OVR\'sine göre.':'nach dem OVR des Spielers.',
'oyuncunun level\'ine göre.':'nach dem Level des Spielers.','kadronun OVR ortalaması.':'ist der OVR-Durchschnitt des Kaders.',
'kadronun toplam değeri.':'ist der Gesamtwert des Kaders.',
'seçildi → yedeklerden seç veya sürükle.':'ausgewählt → wähle von der Bank oder ziehe ihn hinein.',
'Kaleci · Defans · Orta Saha · Forvet':'Torwart · Abwehr · Mittelfeld · Sturm','Formasyon değişti:':'Formation geändert:',
'⚙️ Aktif Strateji':'⚙️ Aktive Strategie','⚙️ Oyun Stratejisi':'⚙️ Spielstrategie','🎯 Aktif Strateji':'🎯 Aktive Strategie',
'✅ Stratejiyi Uygula':'✅ Strategie übernehmen','⚡ Minimum Yetenek':'⚡ Mindestfähigkeit','📈 Minimum Seviye':'📈 Mindestlevel',
', Min Seviye':', Min. Level',
'✅ Forma renkleri güncellendi (-':'✅ Trikotfarben aktualisiert (-','🔒 Forma renklerini sadece':'🔒 Trikotfarben können nur',
'Avatar Değişimi':'Avatarwechsel','Avatar değişimi için':'Für einen Avatarwechsel',

'Bonservis (Diamond)':'Ablöse (Diamanten)','Bonservis (EUR)':'Ablöse (EUR)','Bonservis Teklifin (€)':'Dein Ablöseangebot (€)',
'Bonservis — takım kasasına':'Ablöse — an die Teamkasse','Boşta · Bonservis yok':'Vereinslos · keine Ablöse',
'— bonservis yok.':'— keine Ablöse.','sözleşmesiz oyuncu':'Spieler ohne Vertrag',
'Kontratlı oyuncu. Bonservis kasandan':'Spieler mit Vertrag. Die Ablöse kommt aus deiner Kasse',
'Fiyat (Diamond)':'Preis (Diamanten)','Pazar Yeri Transferi:':'Marktplatz-Transfer:','Takım Satın Alma:':'Teamkauf:',
'pazar yerinden geri alınacak.':'wird vom Marktplatz zurückgezogen.','satıştan geri alındı.':'wurde vom Verkauf zurückgezogen.',
'piyasa değeri güncellendi:':'Marktwert aktualisiert:','güncel piyasa değeri':'aktueller Marktwert',
'· İlanı Düzenle':'· Angebot bearbeiten','✅ İlanın güncellendi:':'✅ Dein Angebot wurde aktualisiert:',
'✅ Takımın satışa çıkarıldı:':'✅ Dein Team steht zum Verkauf:','🚪 Takım satıldı,':'🚪 Team verkauft,',
'takımı senin oldu!':'gehört jetzt dir!','takımını satın aldın! Artık kaptansın.':'du hast das Team gekauft! Du bist jetzt Kapitän.',
'takımı şu an dolu':'ist derzeit voll',
'Kişisel Teklif —':'Persönliches Angebot —','Resmi Transfer Teklifi —':'Offizielles Transferangebot —',
'Teklif Gönderildi —':'Angebot gesendet —','Transfer Bildirimi —':'Transfermitteilung —','Transfer Tamamlandı —':'Transfer abgeschlossen —',
'✅ Transfer kabul edildi!':'✅ Transfer angenommen!','❌ İstek reddedildi.':'❌ Anfrage abgelehnt.',
'oyuncusuna teklif:':'Angebot für','aktif teklif var, hepsi iptal olacak.':'aktive Angebote — alle werden storniert.',
'Teklif için kaptan/yardımcı olmalısın':'Für ein Angebot musst du Kapitän oder Vize sein',
'teklif sunabilir. Şu anki rolün:':'können Angebote abgeben. Deine aktuelle Rolle:','teklif veremezsin.':'kannst du nicht bieten.',
'Bu oyuncu için işlem yok.':'Keine Aktion für diesen Spieler.',
'📨 Gelen Teklifler · en yükseği yeşil':'📨 Eingegangene Angebote · das höchste in Grün',
'Katılma İsteği —':'Beitrittsanfrage —','Katılma İsteğin Reddedildi —':'Deine Beitrittsanfrage wurde abgelehnt —',
'kaptanına katılma isteği gönderildi':'Beitrittsanfrage an den Kapitän gesendet von',
'takımına katılma isteği gönderildi!':'Beitrittsanfrage gesendet an',
'takımına zaten bekleyen bir isteğin var.':'du hast bereits eine offene Anfrage an dieses Team.',
'takımına katıldın!':'du bist beigetreten:','takıma katıldı (#':'ist dem Team beigetreten (#','takıma katıldı!':'ist dem Team beigetreten!',
'FUTBOLCU ARIYORUM':'SUCHE SPIELER',

'📋 Mevcut Sözleşme':'📋 Aktueller Vertrag','📋 Sözleşme Yenileme':'📋 Vertragsverlängerung','📋 Yenileme Talebi':'📋 Verlängerungsanfrage',
'Sözleşme Yenileme Talebi —':'Anfrage zur Vertragsverlängerung —','Sözleşme Yenileme Teklifi —':'Angebot zur Vertragsverlängerung —',
'Sözleşmen Sona Erdi —':'Dein Vertrag ist ausgelaufen —','Sözleşmen Yenilendi —':'Dein Vertrag wurde verlängert —',
'Yenileme Onaylandı —':'Verlängerung genehmigt —','Yenileme Reddedildi —':'Verlängerung abgelehnt —',
'Yenileme Talebi Gönderildi —':'Verlängerungsanfrage gesendet —','✅ Sözleşmen yenilendi!':'✅ Dein Vertrag wurde verlängert!',
'✅ Yenileme onaylandı:':'✅ Verlängerung genehmigt:','❌ Yenileme reddedildi:':'❌ Verlängerung abgelehnt:',
'⚠️ Yenileme reddedildi — Maaşın düştü':'⚠️ Verlängerung abgelehnt — dein Gehalt ist gesunken',
'kaptanı yenileme talebini REDDETTİ.':'der Kapitän hat die Verlängerungsanfrage ABGELEHNT.',
'Önerdiği sözleşme şartları':'Die angebotenen Vertragsbedingungen',
'✨ Sistem Tarafından Hesaplanan Yeni Maaş':'✨ Vom System berechnetes neues Gehalt',
'Talep Edilen Maaş':'Gefordertes Gehalt','Yeni Sezon Maaşı':'Neues Saisongehalt','İlk Maaş (sözleşme imzasında)':'Erstes Gehalt (bei Vertragsunterschrift)',
'• Sezonluk Maaş:':'• Saisongehalt:','• Yenilemezsen serbest oyuncu olursun.':'• Ohne Verlängerung wirst du vereinslos.',
'• Bu hatırlatma tekrar gönderilmez.':'• Diese Erinnerung wird nicht erneut gesendet.',
'(4 taksit, gün 10/20/30/40)':'(4 Raten, Tage 10/20/30/40)','× 4 (gün 10/20/30/40)':'× 4 (Tage 10/20/30/40)',
'ilk imza maaşına düşer (4×':'sinkt auf das Einstiegsgehalt (4×','kasadan ödendi.':'wurde aus der Kasse gezahlt.',
'→ sözleşme imzalandı.':'→ Vertrag unterschrieben.','(oyuncu elmas cüzdanına)':'(in die Diamanten-Geldbörse des Spielers)',
'Gün Sonra Bitiyor':'Tage bis zum Ablauf',

'KİŞİSEL CÜZDANIM':'MEINE PERSÖNLICHE GELDBÖRSE','Hesap Hareketleri':'Kontobewegungen',
'Cüzdanında yeterli':'Nicht genug in deiner Geldbörse','❌ Cüzdanında yeterli':'❌ Nicht genug in deiner Geldbörse',
'Yeterli paran yok! Gerekli:':'Du hast nicht genug Geld! Erforderlich:','Yetersiz Diamond! Gerekli:':'Nicht genug Diamanten! Erforderlich:',
'❌ Yetersiz Diamond! Gerekli:':'❌ Nicht genug Diamanten! Erforderlich:','❌ Yetersiz Bakiye! Kasa:':'❌ Zu wenig Guthaben! Kasse:',
'❌ Kasada yeterli elmas yok! Mevcut:':'❌ Nicht genug Diamanten in der Kasse! Aktuell:',
'❌ Bonservis için kasa yetersiz! Gereken:':'❌ Die Kasse reicht für die Ablöse nicht! Erforderlich:',
'Takım kasasında yetersiz elmas. Gerekli:':'Nicht genug Diamanten in der Teamkasse. Erforderlich:',
'💎 Yetersiz elmas!':'💎 Nicht genug Diamanten!','💎 daha gerekli.':'💎 mehr erforderlich.',
'💎 gerekli ama sende sadece':'💎 erforderlich, du hast aber nur','💎 harcanacak. (Mevcut:':'💎 werden ausgegeben. (Aktuell:',
'💎 var. Diamond paketi satın alabilirsin.':'💎 vorhanden. Du kannst ein Diamantenpaket kaufen.',
'💎 ödülün hesabına eklendi':'💎 Belohnung deinem Konto gutgeschrieben',
'elmas kazandın!':'Diamanten gewonnen!',
'€ kasaya bağışlandı!':'€ an die Kasse gespendet!','💎 kasaya bağışlandı!':'💎 an die Kasse gespendet!',
'Diamond gerekiyor':'Diamanten erforderlich','Başlangıç Kasası:':'Startkapital:',
'Küme düşme · Başlangıç Kasası:':'Abstieg · Startkapital:','Önceki sezondan devir':'Übertrag aus der Vorsaison',
'💰 Yaz Transferi':'💰 Sommertransfer',
'Ara Transfer Dönemi':'Wintertransferfenster','sezon ortasındaki son fırsattır.':'ist die letzte Chance mitten in der Saison.',
'Futbol Federasyonu':'Fußballverband'
});

Object.assign(window.I18N.de, {
'Federasyon Başkanı:':'Verbandspräsident:','Federasyon Başkanı Seçildin!':'Du wurdest zum Verbandspräsidenten gewählt!',
'Yeni Federasyon Başkanı':'Neuer Verbandspräsident','🏛️ Yeni başkan:':'🏛️ Neuer Präsident:',
'🏛️ Başkanlar Galerisi':'🏛️ Galerie der Präsidenten','Federasyon başkanlığı için':'Für das Amt des Verbandspräsidenten',
'Görev sürene başla! 🏛️':'Deine Amtszeit beginnt! 🏛️','Bir Sonraki Seçim':'Nächste Wahl','Seçim Sonuçları':'Wahlergebnisse',
'📋 Seçim Kuralları':'📋 Wahlregeln','Sonraki seçime adaysın.':'Du kandidierst bei der nächsten Wahl.',
'Bu seçimde aday olarak yer alıyorsun.':'Du trittst bei dieser Wahl als Kandidat an.',
'Henüz aday yok — ilk aday sen ol!':'Noch keine Kandidaten — sei der Erste!',
'Henüz tamamlanmış bir seçim yok.':'Es wurde noch keine Wahl abgeschlossen.',
'yeni adaylık başvurusu kapalı':'neue Kandidaturen sind geschlossen',
'Oylama başladı. Bu sezon için':'Die Abstimmung läuft. Für diese Saison',
'Oylama başladığı için artık':'Da die Abstimmung begonnen hat,','adayına oy vermek üzeresin.':'du bist dabei, für diesen Kandidaten zu stimmen.',
'üye oy kullandı':'Mitglieder haben abgestimmt','toplam oy ve yüzde':'Gesamtstimmen und Prozentwerte',
'Kimin kime oy verdiği görünmez; yalnızca':'Wer für wen gestimmt hat, ist nicht sichtbar; nur',
'vardır — adaylar da oy kullanabilir':'— auch Kandidaten dürfen abstimmen',
'Sonuçlar Açıklandı':'Ergebnisse veröffentlicht','Sonuçlar açıklanıyor…':'Ergebnisse werden veröffentlicht…',
'başkanlık seçimi · 3. günün':'Präsidentenwahl · am 3. Tag um','Yeni sezon başkanlık seçimi ·':'Präsidentenwahl der neuen Saison ·',
'Gün 1 (00:00) — Gün 3 (19:00)':'Tag 1 (00:00) — Tag 3 (19:00)',
'yardımcı kaptan oldu.':'wurde Vize-Kapitän.','yeni kaptan oldu.':'wurde neuer Kapitän.',
'artık kaptan. Sen üye oldun.':'ist jetzt Kapitän. Du bist Mitglied.','yardımcı kaptanlar':'Vize-Kapitäne',
'/3 yardımcı)':'/3 Vertreter)','⭐ Yardımcı Kaptan Yap':'⭐ Zum Vize-Kapitän machen',
'Manifestoyu sadece':'Das Manifest kann nur','Bildirim Gönderildi —':'Benachrichtigung gesendet —',

'⭐ Milli Takım Kadrosu (':'⭐ Nationalkader (','🎽 Milli Takıma Al':'🎽 In die Nationalmannschaft berufen',
'Milli Takıma Davet':'Berufung in die Nationalmannschaft','Milli Takım Vitrini':'Vitrine der Nationalmannschaft',
'Milli Takım kadrosuna eklenecek':'wird in den Nationalkader aufgenommen','Milli Takım · A Sınıfı':'Nationalmannschaft · Klasse A',
'💬 Milli Takım Sohbeti':'💬 Chat der Nationalmannschaft',
'Milli takım puanı yalnızca':'Die Punkte der Nationalmannschaft stammen nur aus',
'milli takımların katıldığı':'an denen Nationalmannschaften teilnehmen',
'milli takımıyla kazanılan kupalar':'mit der Nationalmannschaft gewonnene Trophäen',
'davetini kabul etti!':'hat die Einladung angenommen!','daveti reddetti.':'hat die Einladung abgelehnt.',
'Davet için teşekkürler.':'Danke für die Einladung.','kadromuz hazır.':'unser Kader steht.',

'Avrupa Eşleşmeleri Hazır Değil':'Die europäischen Paarungen stehen noch nicht fest',
'Avrupa Sahnesi Bekleniyor':'Die Europabühne steht noch aus','Fikstür Henüz Hazır Değil':'Der Spielplan ist noch nicht fertig',
'— Henüz Hazır Değil':'— Noch nicht bereit','Turnuvalar Henüz Başlamadı':'Die Turniere haben noch nicht begonnen',
'Yetersiz takım sayısı.':'Zu wenige Teams.','Bu turnuvada finansal ödül':'In diesem Turnier wird eine Geldprämie',
'Turnuva katılımcıları her zaman':'Die Turnierteilnehmer sind stets','Bu yüzden ilk turnuvalar':'Deshalb beginnen die ersten Turniere',
'turnuvası başlar.':'Turnier beginnt.','🌟 Turnuva Sezon Liderleri':'🌟 Turnier-Bestenliste der Saison',
'Eleme turu bonusu':'Bonus für die K.-o.-Runde','16 Play-Off 2 Maçı':'Achtelfinal-Play-off über 2 Spiele',
'32 Play-Off Maçı':'Sechzehntelfinal-Play-off','ile Play-Off eşleşmeleri çekilir':'werden die Play-off-Paarungen ausgelost',
'· Bu turnuva PO1 kazananları +':'· Dieses Turnier: PO1-Sieger +','Çeyrek / Yarı / Final:':'Viertel- / Halb- / Finale:',
'Final:':'Finale:','Final Sıralaman:':'Deine Endplatzierung:','tek maç · final':'ein Spiel · Finale',
'🏆 Championship PO':'🏆 Championship PO','🟢 Convergence PO':'🟢 Convergence PO',
'Convergence\'e gider':'geht in die Convergence','sıralar Championship\'e,':'Plätze in die Championship,',
'EURO National Cup performansı':'Leistung im EURO National Cup',
'Bir ülkenin puanı, o ülkenin':'Der Koeffizient eines Landes ergibt sich aus',
'tüm kademelerdeki':'in allen Stufen','tüm kulüplerinin':'aller seiner Vereine','maçlarından gelir.':'Spielen.',
'kupa katsayısı (aşağıda).':'Trophäenkoeffizient (siehe unten).',
'Son 4 takım bir alt klasmana iner.':'Die letzten 4 Teams steigen eine Stufe ab.',
'— Avrupa kupalarına katılım hakkı.':'— Qualifikation für die Europapokale.',
'⬆️ Bir üst lige çıktın! Tebrikler.':'⬆️ Du bist aufgestiegen! Glückwunsch.',
'🏆 LİG ŞAMPİYONU OLDUN!':'🏆 DU BIST LIGAMEISTER!','Şampiyon · Sezon':'Meister · Saison',
'Şampiyon ülke vitrinde gösterilir.':'Das Meisterland wird in der Vitrine angezeigt.',
'Yeni kupa kazanıldı:':'Neue Trophäe gewonnen:','kupası kazanıldı':'Trophäe gewonnen','· Kupa Koleksiyonu':'· Trophäensammlung',
'Hak Kazananları':'Qualifizierte','· Hak Kazananlar Aktif':'· Qualifizierte aktiv',
'Bu ülke için lig verisi bulunamadı.':'Für dieses Land wurden keine Ligadaten gefunden.',
'Son 5 sezon penceresi':'Zeitraum der letzten 5 Saisons',












'yok. Tümü\'ne dönüp listeye bak.':'keine. Geh zurück zu Alle und sieh in der Liste nach.',
'Başarım Açıldı — Ödüllerini Al':'Erfolg freigeschaltet — hol dir deine Belohnungen',
'başarımı tamamladın.':'Erfolg abgeschlossen.','Ödülünü almak için aşağıdaki butona bas':'Drücke die Taste unten, um deine Belohnung abzuholen',
'katılımı kazandın!':'du hast die Teilnahme gewonnen!',
'HAFTANIN YILDIZI':'SPIELER DER WOCHE','Haftalık yarış henüz başlamadı':'Das Wochenrennen hat noch nicht begonnen',
'en yüksek ortalama maç reytingi':'höchste durchschnittliche Spielnote',
'Tebrikler! Maçtaki performansınla':'Glückwunsch! Mit deiner Leistung im Spiel',
'⭐ En Yüksek Rating':'⭐ Beste Note','⭐ En Yüksek Reyting (Top 5)':'⭐ Beste Note (Top 5)',
'⚽ Gol Kralı (Top 5)':'⚽ Torschützenkönig (Top 5)','🎯 Asist Kralı (Top 5)':'🎯 Vorlagenkönig (Top 5)',
'🎯 Asist Krallığı':'🎯 Vorlagenliste','⚽ Kadrolar & Reytingler':'⚽ Kader & Noten','📊 İstatistikler':'📊 Statistiken',
'İstatistikler hesaplanıyor…':'Statistiken werden berechnet…','Sezonda atılan toplam':'Insgesamt in der Saison erzielt',
'SEZONLUK TOPLAM':'SAISONGESAMT','Bu Sezonun Özeti':'Zusammenfassung dieser Saison',

'Henüz kariyer geçmişi yok':'Noch keine Karrierehistorie','Henüz değişiklik yok':'Noch keine Änderungen',
'🎬 Kariyer başlangıcı':'🎬 Karrierestart','🎬 Kariyer başlangıcı:':'🎬 Karrierestart:',
'yetenek 10\'dan başlıyor':'Fähigkeit beginnt bei 10','yetenek korundu ·':'Fähigkeit erhalten ·',
'🌟 Seviye Atlıyorsun!':'🌟 Du steigst ein Level auf!',

'Çevrimiçi Oyuncular':'Spieler online','ŞU ANDA KIMSE ÇEVRIMIÇI DEĞİL':'DERZEIT IST NIEMAND ONLINE',
'Eşleşen kullanıcı yok.':'Kein passender Nutzer.','Kullanıcı bulunamadı: @':'Nutzer nicht gefunden: @',
'Profili Görüntüle':'Profil ansehen','profilini görüntülüyorsun':'du siehst dir das Profil an von',
'ile konuşmaya başla.':'beginne eine Unterhaltung mit','Henüz mesaj yok.':'Noch keine Nachrichten.',
'okunmamış mesaj':'ungelesene Nachrichten','Tüm mesajların (':'Alle deine Nachrichten (','🔍 Mesajlarda ara...':'🔍 In Nachrichten suchen...',
'TAKİP ETTİKLERİM ·':'ICH FOLGE ·','İlk paylaşımı sen yap!':'Sei der Erste, der etwas postet!',
'ülkesinden henüz gönderi yok.':'aus diesem Land gibt es noch keine Beiträge.',


'Bir sonraki Cuma 07:00':'Nächster Freitag 07:00','Cuma 07:00 — 17:00 (10 saat)':'Freitag 07:00 — 17:00 (10 Stunden)',

'SEZON HENÜZ BAŞLAMADI':'DIE SAISON HAT NOCH NICHT BEGONNEN','Sezon 1 Devam Ediyor':'Saison 1 läuft',
'Sezon 1 başlamak üzere —':'Saison 1 beginnt gleich —','Sezon 1 başlangıcı: 1 Haziran 2026':'Saisonstart 1: 1. Juni 2026',
'Sezon 1 sonunda':'am Ende von Saison 1','Sezon Sonu Dönemi':'Zeitraum Saisonende',
'Sezon başlangıcına':'bis zum Saisonstart','Sezonun başlamasına':'bis die Saison beginnt'
});

/* ── 14. dalga · uzun bilgi metinleri, ipuçları, kural açıklamaları ── */
Object.assign(window.I18N.de, {
'Sezonun sona ermesine':'bis zum Saisonende','🔄 Kadro Yenileme':'🔄 Kadererneuerung','📋 Yeni Sezon Hazırlığı':'📋 Vorbereitung der neuen Saison',
'eski sezon kaydı silindi (~':'alte Saisondatensätze gelöscht (~','otomatik başlayacak':'startet automatisch',
'otomatik hesaba döndü:':'automatisch zurückgesetzt auf:','henüz başlamamış':'noch nicht begonnen',
'🔴 Devam ediyor ·':'🔴 Läuft ·','Devam etmek istiyor musun?':'Möchtest du fortfahren?','Devam etmek için dokun':'Zum Fortfahren tippen',
'yapmak istiyor musun?':'möchtest du fortfahren?','olarak değiştirelim mi?':'ändern?','olarak değiştirildi.':'geändert.',
'olarak güncellendi.':'aktualisiert.','adet) silinecek. Bu işlem geri alınamaz.':'Stück) werden gelöscht. Das kann nicht rückgängig gemacht werden.',
'En az 6 karakter':'Mindestens 6 Zeichen','butonunu kullan.':'Taste verwenden.','Oyuncu İşlemleri':'Spieleraktionen',
'Onaylarsan kasadan yalnızca':'Wenn du zustimmst, wird aus der Kasse nur',
'Onaysız katılım için minimum':'Mindestwert für den Beitritt ohne Zustimmung',': Eş zamanlı en fazla':': Gleichzeitig höchstens',
'Takım Puanı nasıl hesaplanır?':'Wie werden Teampunkte berechnet?','📋 Nasıl çalışır?':'📋 Wie funktioniert das?',
'alınır. Daha çok maç oynamak değil,':'gewertet. Nicht mehr Spiele zu bestreiten,','verir; XP yalnızca':'gibt; XP nur',
'ekler — en fazla':'fügt hinzu — höchstens','Tamamlanan':'Abgeschlossen',

'1. Hangi verileri topluyoruz?':'1. Welche Daten erheben wir?','2. Neden topluyoruz?':'2. Warum erheben wir sie?',
'3. Nerede saklanıyor?':'3. Wo werden sie gespeichert?','4. Kimler görebilir?':'4. Wer kann sie sehen?',
'5. Ne kadar süre saklanıyor?':'5. Wie lange werden sie aufbewahrt?','8. Hesap kapatma':'8. Kontoschließung',
'1. Oyunun niteliği':'1. Art des Spiels','2. Oyun içi para birimi':'2. Spielinterne Währung',
'4. Kullanıcı davranışı':'4. Nutzerverhalten','5. İçerik':'5. Inhalte',
'6. Hizmetin sürekliliği':'6. Verfügbarkeit des Dienstes','6. Çocuklar':'6. Kinder','7. Haklarına':'7. Deine Rechte',
'7. Sorumluluk':'7. Haftung','8. İletişim':'8. Kontakt',
'Hesap bilgileri:':'Kontodaten:','Etkileşim verileri:':'Interaktionsdaten:','Teknik veriler:':'Technische Daten:',
'son giriş zamanı, oturum bilgisi.':'letzte Anmeldung, Sitzungsdaten.','Kötüye kullanım ve hile tespiti':'Missbrauchs- und Cheat-Erkennung',
've üçüncü taraflara':'und an Dritte','reklam amacıyla kullanılmaz':'wird nicht zu Werbezwecken verwendet',
'City Soccer Club ücretsiz bir':'City Soccer Club ist eine kostenlose',
'futbol menajerlik simülasyonudur':'Fußball-Manager-Simulation',
'gerçek para karşılığı yoktur':'hat keinen Gegenwert in echtem Geld',
'Son güncelleme: bu sürümle birlikte.':'Zuletzt aktualisiert: mit dieser Version.',

'Az ama kaliteli maç oyna — bir kötü maç ortalamayı düşürür.':'Spiele weniger, aber bessere Partien — ein schlechtes Spiel drückt den Schnitt.',
'Her gün antrenman yap — küçük seansların toplamı büyük yapar.':'Trainiere jeden Tag — viele kleine Einheiten summieren sich.',
'Form yüksekken oyna; düşük formda reyting alma riski yüksek.':'Spiele bei guter Form; in schlechter Form drohen niedrige Noten.',
'Hava koşullarına dikkat — yağmurda performans düşer.':'Achte auf das Wetter — bei Regen sinkt die Leistung.',
'Sakat oyuncuları sahaya sürme, reytingleri çok düşük gelir.':'Setze keine verletzten Spieler ein, ihre Noten fallen sehr schlecht aus.',
'Enerji bittiğinde dolmasını bekle, planlı kullan.':'Ist die Energie leer, warte auf die Auffüllung — teile sie dir ein.',
'Gün başında giriş hediyesinden enerji almayı unutma.':'Vergiss nicht, dir zu Tagesbeginn Energie aus dem Login-Geschenk zu holen.',
'Yüksek seviyeli antrenmanlar daha çok enerji harcar — verimli puan demek.':'Höhere Trainingsstufen kosten mehr Energie — dafür gibt es effizientere Punkte.',
'Kadronu kontrol et, akıllı kadro öner butonuyla en iyi 11\'i hızlıca diz!':'Prüfe deinen Kader — mit der Taste für die smarte Aufstellung steht die beste Elf im Nu!',
'Sahadaki oyuncuya dokun → yedeklerden birini seç. Sürüklemek için karta':'Tippe einen Spieler auf dem Feld an → wähle jemanden von der Bank. Zum Ziehen auf der Karte',
'seçildi → sahadan değişecek oyuncuyu seç.':'ausgewählt → wähle den Spieler, der herausgeht.',
'Hazırlıklarını yap. Strateji ve kadro ayarlarını gözden geçir.':'Bereite dich vor. Überprüfe Strategie und Kadereinstellungen.',
'Bir sonraki sezon hazırlıkları için kadronu yeniden şekillendirme zamanı.':'Zeit, deinen Kader für die nächste Saison umzubauen.',
'kadronu güçlendirmek, sakat veya formdan düşen oyuncularını değiştirmek için':'um deinen Kader zu verstärken und verletzte oder formschwache Spieler zu ersetzen',
'• Bitkin oyuncular maçta düşük performans gösterir ve sakatlanma riski artar.':'• Erschöpfte Spieler leisten weniger und verletzen sich leichter.',
'• Kullanılmayan enerji birikmez, gün sonunda sıfırlanır.':'• Nicht genutzte Energie sammelt sich nicht an; sie wird am Tagesende zurückgesetzt.',
'• Antrenmana devam ederek daha da yükselebilirsin.':'• Mit weiterem Training kannst du noch höher steigen.',
'yenilenir; oyuna girsen de girmesen de sunucu yeniler.':'aufgefüllt; der Server füllt sie auf, ob du dich anmeldest oder nicht.',
'yükseltir — OVR\'ye veya yeteneklere dokunmaz.':'erhöht es — OVR und Fähigkeiten bleiben unberührt.',
'Piyasa değeri oyun tarafından yeteneklerine göre hesaplanır.':'Der Marktwert wird vom Spiel anhand deiner Fähigkeiten berechnet.',
'güncel piyasa değeri · geçmiş grafiği yalnızca kendi profilinde':'aktueller Marktwert · das Verlaufsdiagramm erscheint nur in deinem eigenen Profil',
'ile sıralanırsın. Sürekli aktif olmak, günlük antrenman yapmak öne çıkmanı sağlar.':'wirst du eingestuft. Wer dauerhaft aktiv ist und täglich trainiert, fällt auf.',
'Bir hafta boyunca oynadığın tüm maçların reytinglerinin':'Von den Noten aller Spiele, die du in einer Woche bestreitest,',
'alan oyuncular yarışır. Maç motoru her maçta oyuncularının performansını 17 farklı kategoride değerlendirir ve bir maç sonu reytingi üretir.':
  'treten die Spieler an. Die Spiel-Engine bewertet die Leistung in 17 Kategorien und erzeugt daraus eine Note nach dem Spiel.',
'oyuncular yarışır. Antrenman seansı yaptığında harcadığın enerji bu yarışın puanına eklenir.':
  'treten die Spieler an. Die bei Trainingseinheiten verbrauchte Energie zählt für dieses Rennen.',
'Ödülünü ödül penceresi içinde toplamazsan iptal olur. Yeni yarış başladıktan sonra eski ödüller kaybolur.':
  'Holst du deine Belohnung nicht im Belohnungsfenster ab, verfällt sie. Mit dem Start eines neuen Rennens gehen alte Belohnungen verloren.',
'✅ Bu serideki tüm hediyelerini topladın. Yarın da gir, seri devam etsin!':'✅ Du hast alle Geschenke dieser Serie abgeholt. Melde dich morgen wieder an, damit die Serie weiterläuft!',
'🚪 Her gün giriş yap, serini büyüt! İlk gün hediyesi seni bekliyor.':'🚪 Melde dich täglich an und baue deine Serie aus! Das Geschenk für Tag 1 wartet auf dich.',
'toplanmamış hediyen var! Toplamadan gün kaçırırsan yanar.':'nicht abgeholte Geschenke! Verpasst du einen Tag, ohne sie abzuholen, verfallen sie.',
'Bir takıma katılıp maç oynadığında buraya yansıyacak.':'Sobald du einem Team beitrittst und Spiele bestreitest, erscheint es hier.',
'Takım Puanı her resmi maç sonucunun kademe çarpanıyla hesaplanır (Takımlar sekmesindeki bilgi kutusuyla aynı çarpanlar).':
  'Die Teampunkte werden aus jedem Pflichtspielergebnis mit dem Stufenmultiplikator berechnet (dieselben Multiplikatoren wie im Infofeld der Team-Registerkarte).',
'maç sonucu, oynanan kademenin çarpanıyla puana çevrilip toplanır. Milli maçlar sayılmaz.':
  'Spielergebnisse werden mit dem Multiplikator der jeweiligen Stufe in Punkte umgerechnet und addiert. Länderspiele zählen nicht.',
'takımlar arasında gerçek küresel sıradır.':'ist die echte weltweite Platzierung unter den Teams.',
'katkısı sayılır; 6. sezon başlayınca en eski sezon düşer. Her sezonun katkısı satırdaki kartlarda ayrı görünür.':
  'zählt; mit dem Start von Saison 6 fällt die älteste Saison weg. Der Beitrag jeder Saison steht separat auf den Karten der Zeile.',
'her ülkenin Süper Lig\'inde 1-6. sıralar belirlenir':'in der Superliga jedes Landes werden die Plätze 1–6 vergeben',
'bir önceki sezonun final puan tablosundan':'aus der Abschlusstabelle der Vorsaison',
'sonu sıralamasından · Play-Off\'a gidecek takımlar':'Endplatzierung · Teams, die in die Play-offs gehen',
'En iyi 50 oyuncu listelenir; kendi oyuncun listede yoksa en altta gerçek sıranla görünür.':
  'Die 50 besten Spieler werden aufgelistet; ist dein Spieler nicht dabei, erscheint er unten mit seinem echten Platz.',
'kralı listesi sezonun ilerleyen günlerinde görünecek.':'Bestenliste erscheint im weiteren Verlauf der Saison.',
'Henüz veri yok — turnuva ilerledikçe doldurulacak':'Noch keine Daten — sie füllen sich im Turnierverlauf',
'📅 Turnuva istatistikleri sezon ilerledikçe burada görünecek':'📅 Die Turnierstatistiken erscheinen hier im Lauf der Saison',
'📅 Sezon henüz başlamadı veya yeterince ilerlemedi —':'📅 Die Saison hat noch nicht begonnen oder ist noch nicht weit genug —',
'Sözleşmesiz: oyuncu istediği zaman ayrılır. Sözleşmeli: süre (1-5 sezon) bitene dek ayrılamaz. İkisinde de oyuncu sistem maaşını alır.':
  'Ohne Vertrag kann der Spieler jederzeit gehen. Mit Vertrag kann er bis zum Ende der Laufzeit (1–5 Saisons) nicht gehen. In beiden Fällen erhält er das Systemgehalt.',
'oyuncu. Bonservis yok, sadece maaş + opsiyonel imza elması.':'Spieler. Keine Ablöse — nur das Gehalt plus optionales Handgeld in Diamanten.',
'düşer. Maaş, ödeme günlerinde yatar; ilk ödeme katıldığı günden itibaren orantılıdır.':
  'abgezogen. Das Gehalt wird an den Zahltagen überwiesen; die erste Zahlung wird ab dem Beitrittstag anteilig berechnet.',
'kasasına aktarılır. Maaş 4 taksit halinde (gün 10/20/30/40) sezonun her çeyreğinde ödenir.':
  'in die Kasse überwiesen. Das Gehalt wird in 4 Raten (Tage 10/20/30/40) je einmal pro Saisonviertel gezahlt.',
'Sistem belirledi · kulüp kasasına yatar, cüzdana değil':'Vom System festgelegt · geht in die Vereinskasse, nicht in die Geldbörse',
'ilk maaşa düşer + ayrılma serbestliği kazanır':'sinkt auf das Anfangsgehalt + erhält die Freiheit zu gehen',
') + takımdan ayrılma serbestliği kazanırsın.':') + du erhältst die Freiheit, das Team zu verlassen.',
') düşer + takımdan ayrılma serbestliği kazanırsın.':') gesenkt + du erhältst die Freiheit, das Team zu verlassen.',
'Bu durumlardan biri gerçekleşene kadar takımda kalman gerekir.':'Bis einer dieser Fälle eintritt, musst du im Team bleiben.',
'🔓 Sözleşmen sona erdi — İstediğin an ayrılabilirsin':'🔓 Dein Vertrag ist ausgelaufen — du kannst jederzeit gehen',
'• Sözleşme: 1 sezon (sezon sonu yenileme talebi ile uzar)':'• Vertrag: 1 Saison (verlängert sich durch eine Verlängerungsanfrage am Saisonende)',
'📨 Talep göndereceksin. Kaptan onaylarsa yeni maaş aktif olur.':'📨 Du sendest eine Anfrage. Stimmt der Kapitän zu, gilt das neue Gehalt.',
'Farklı şartlarla yeni bir istek gönderebilir veya başka takımlara başvurabilirsin.':
  'Du kannst eine neue Anfrage zu anderen Bedingungen senden oder dich bei anderen Teams bewerben.',
'⚠️ Yenileme reddedildi — Maaşın eski seviyeye düştü':'⚠️ Verlängerung abgelehnt — dein Gehalt ist auf das alte Niveau gefallen',
'Bu oyuncu başka bir takımla sözleşmeli — sözleşmeli transfer sadece transfer günlerinde yapılabilir (ara: 16-18. gün, sezon arası: 34-40. gün). Sonraki dönem:':
  'Dieser Spieler steht bei einem anderen Team unter Vertrag — Transfers unter Vertrag sind nur an Transfertagen möglich (Winter: Tage 16–18, Saisonpause: Tage 34–40). Nächstes Fenster:',
'işlemi sadece transfer dönemlerinde yapılabilir':'ist nur während der Transferfenster möglich',
'Lig sezonu sona erdi. Bu dönemde sezon sonu transfer pazarı açılır ve':'Die Ligasaison ist beendet. In dieser Zeit öffnet der Transfermarkt der Saisonpause und',
'Maçlar transfer dönemi sonrası tekrar başlayacak.':'Die Spiele beginnen nach dem Transferfenster wieder.',
'❌ Teklif satıcı fiyatının altında olamaz (min':'❌ Das Angebot darf nicht unter dem Preis des Verkäufers liegen (min.',
'❌ İmza elması için kasa yetersiz! Gereken:':'❌ Die Kasse reicht für das Handgeld nicht! Erforderlich:',
'İmza elması için kasada yeterli elmas yok (mevcut:':'Für das Handgeld sind nicht genug Diamanten in der Kasse (aktuell:',
'⚠️ Takım kasasında yetersiz elmas. Gerekli:':'⚠️ Nicht genug Diamanten in der Teamkasse. Erforderlich:',
') varken yeni takım satın alırsan, eski takımın senden ayrılır.':') — kaufst du ein neues Team, trennt sich dein altes Team von dir.',
'💡 Bu takımın kaptanı kadrosunu büyütmediği için yeni istek kabul edilemez. Başka bir takım dene veya bekle.':
  '💡 Der Kapitän dieses Teams hat den Kader nicht erweitert, daher können keine neuen Anfragen angenommen werden. Versuch ein anderes Team oder warte.',
'takımına katıldın (sözleşmesiz — istediğin zaman ayrılabilirsin).':'du bist beigetreten (ohne Vertrag — du kannst jederzeit gehen).',
'takımına zaten istek gönderdin (beklemede).':'du hast diesem Team bereits eine Anfrage gesendet (ausstehend).',
'İstediğin zaman tekrar bir takıma katılabilirsin veya satın alabilirsin.':'Du kannst jederzeit wieder einem Team beitreten oder eines kaufen.',
'Daha sonra kadro listesinden tekrar alabilirsin.':'Du kannst ihn später aus der Kaderliste erneut aufnehmen.',
'oyuncusunu maç kadrosu yedeğine almak istiyor musun?':'möchtest du diesen Spieler auf die Bank des Spieltagskaders setzen?',
'oyuncusunu yedek kadroya almak istiyor musun?':'möchtest du diesen Spieler auf die Ersatzbank setzen?',
'oyuncu olmalı. Önce yeni oyuncu transfer et.':'Spieler sind erforderlich. Verpflichte zuerst einen neuen Spieler.',
'Bu takımda yabancı oyuncu kontenjanı dolu (':'Das Ausländerkontingent dieses Teams ist voll (',
'(bot) kaptan olacak ve sen normal üye olacaksın. Bu sayede takımdan ayrılabilirsin. Onaylıyor musun?':
  '(Bot) wird Kapitän und du wirst einfaches Mitglied — so kannst du das Team verlassen. Bestätigst du das?',
'kişisini KAPTAN yapacaksın. Yetki ona geçecek, sen normal üye olacaksın. Onaylıyor musun?':
  'wird zum KAPITÄN. Die Befugnisse gehen an ihn über, du wirst einfaches Mitglied. Bestätigst du das?',
'Dizilişi görebilirsin ama değişiklik yapamazsın — sadece o takımın kaptanı veya yardımcısı müdahale edebilir.':
  'Du kannst die Aufstellung sehen, aber nicht ändern — nur der Kapitän oder sein Vertreter dieses Teams darf eingreifen.',
'Yetkisiz görüntüleme — değişiklik yapamazsın':'Nur Ansicht — du kannst nichts ändern',
'· Bu maçta yetkin yok, yalnızca izliyorsun':'· In diesem Spiel hast du keine Befugnisse, du siehst nur zu',
'olarak görüntülüyorsun. Teklif sunabilmek için':'an. Um ein Angebot abzugeben,',
'⚡ Değişiklikler maçın kalan kısmına anlık etki eder. Geçmiş olaylar değişmez.':
  '⚡ Änderungen wirken sofort auf den Rest des Spiels. Bereits geschehene Ereignisse ändern sich nicht.',
'🔒 Teklifleri yalnızca kaptan ve yardımcı görebilir':'🔒 Nur Kapitän und Vertreter können die Angebote sehen',
'Henüz satışta item yok. Dolabındaki bir itemi satışa çıkarmak için aşağıdaki':
  'Noch keine Gegenstände im Angebot. Um einen Gegenstand aus deinem Spind anzubieten, nutze unten die',
'özelliğine sahip bu itemi pazar yerinde satışa çıkar. Önerilen fiyat aralığı: 100-800 💎.':
  'biete diesen Gegenstand auf dem Marktplatz an. Empfohlene Preisspanne: 100–800 💎.',
'zaten dolabında. Aynı itemden ikinci kez satın alamazsın.':'ist bereits in deinem Spind. Denselben Gegenstand kannst du kein zweites Mal kaufen.',
'pazar yerinden geri alınacak ve dolabında tekrar kullanılabilir olacak.':'wird vom Marktplatz zurückgezogen und ist in deinem Spind wieder nutzbar.',
'transfer pazarından geri alınacak ve takımında kalmaya devam edecek.':'wird vom Transfermarkt zurückgezogen und bleibt in deinem Team.',
'ile olan tüm konuşma silinecek. Bu işlem geri alınamaz.':'die gesamte Unterhaltung wird gelöscht. Das kann nicht rückgängig gemacht werden.',
'Seçimler her sezonun 1–3. günleri arasında yapılır; sonuçlar 3. gün 19:00\'da açıklanır.':
  'Die Wahlen finden an den Tagen 1–3 jeder Saison statt; die Ergebnisse werden am 3. Tag um 19:00 Uhr bekannt gegeben.',
'Tüm üyeler istediği zaman aday olabilir; en yüksek 5 etki kullanıcıya bonus aday olur':
  'Jedes Mitglied kann jederzeit kandidieren; die 5 Nutzer mit dem größten Einfluss werden Bonuskandidaten',
'En çok oyu alan başkan, 2-3-4. sıra yardımcı olur':'Wer die meisten Stimmen erhält, wird Präsident; Platz 2–4 werden Vertreter',
'Eşitlikte daha yüksek etki sahibi kazanır':'Bei Gleichstand gewinnt der mit dem größeren Einfluss',
'Sezonun 1. günü 00:00\'da oylama başlayana kadar':'bis die Abstimmung am 1. Saisontag um 00:00 Uhr beginnt',
'oy kullanıldı · oylar gizlidir, yalnızca toplamlar görünür':'Stimmen abgegeben · die Stimmen sind geheim, nur die Summen sind sichtbar',
'federasyon seçiminde kime oy verdiğin hiç kimseye gösterilmez.':'wem du bei einer Verbandswahl deine Stimme gibst, wird niemandem angezeigt.',
'Bu federasyonun üyesi değilsin (izleyici modu). Aday olamaz veya oy veremezsin.':
  'Du bist kein Mitglied dieses Verbands (Zuschauermodus). Du kannst weder kandidieren noch abstimmen.',
'Bir sonraki sezon tekrar aday olabilirsin.':'In der nächsten Saison kannst du erneut kandidieren.',
'Federasyon Yetkiler sekmesinden detayları görebilirsin.':'Die Details findest du in der Registerkarte „Verbandsbefugnisse“.',
'Davet zorunludur, oyuncunun onayı gerekmez.':'Die Berufung ist verpflichtend, die Zustimmung des Spielers ist nicht nötig.',
'milli takım kadrosuna alınacak ve oyuncuya bilgilendirme mesajı gönderilecek.':
  'wird in den Nationalkader aufgenommen und der Spieler wird benachrichtigt.',
'milli takımdan çıkarılacak. Boşalan slot için Analiz sekmesinden yeni bir oyuncu davet etmeyi unutma.':
  'wird aus der Nationalmannschaft gestrichen. Vergiss nicht, über die Registerkarte „Analyse“ einen Ersatz zu berufen.',
'milli takımdan çıkarılacak. Boşalan slot için yeni bir oyuncu davet etmeyi unutma.':
  'wird aus der Nationalmannschaft gestrichen. Vergiss nicht, einen Ersatz zu berufen.',
'Oyuncu hâlâ milli takım havuzunda kalır, daha sonra geri alabilirsin.':
  'Der Spieler bleibt im Pool der Nationalmannschaft; du kannst ihn später zurückholen.',
'Milli takımla kazanacağın ilk kupa burada görünecek. Önce kadroya davet edilmen, sonra eleme grubunu geçmen gerekir.':
  'Deine erste Trophäe mit der Nationalmannschaft erscheint hier. Zuerst musst du berufen werden, dann die Qualifikationsgruppe überstehen.',
'Milli takım fikstürü sezon başında oluşturulur.':'Der Spielplan der Nationalmannschaft wird zu Saisonbeginn erstellt.',
'Sadece milli takım prestiji ve oyuncu istatistikleri.':'Nur Prestige der Nationalmannschaft und Spielerstatistiken.',
'Lig fikstürü sezon başında oluşturulacak.':'Der Ligaspielplan wird zu Saisonbeginn erstellt.',

'Turnuva fikstürü "Turnuvalar" menüsünde görüntülenebilir.':'Die Turnierspielpläne findest du im Menü „Turniere“.',
'Turnuvaya hak kazanan takımlar lig sonunda belirlenir.':'Welche Teams sich für das Turnier qualifizieren, entscheidet sich am Ende der Liga.',
'Takımlar belirlendiğinde burada listelenecek':'Sobald die Teams feststehen, werden sie hier aufgeführt',
'EURO Cup kurası henüz çekilmedi — fikstür belli olunca burada görünür.':
  'Die Auslosung des EURO Cups hat noch nicht stattgefunden — der Spielplan erscheint hier, sobald er feststeht.',
'⏳ Play-Off 2 eşleşmeleri henüz belirlenmedi.':'⏳ Die Paarungen für Play-off 2 stehen noch nicht fest.'
});

/* ── 15. dalga · turnuva formatı, yasal metinler, kısa parçalar, hava ── */
Object.assign(window.I18N.de, {
'PO1 maçları tamamlandığında burada listelenecek.':'Sobald die PO1-Spiele beendet sind, erscheinen sie hier.',
'PO1\'den düşenler · Kazanan Grup Aşamasına geçer':'Verlierer aus PO1 · der Sieger zieht in die Gruppenphase ein',
'· Her ligin 1.si diğer ligin 2.siyle eşleşir · Kazanan Grup Aşamasına geçer':
  '· Der Erste jeder Liga trifft auf den Zweiten der anderen Liga · der Sieger zieht in die Gruppenphase ein',
'Cross-bracket (1A-2B, 1B-2A vb.) tek maç eleme':'Überkreuz-Paarungen (1A–2B, 1B–2A usw.), K.-o.-Spiele',
'8 grup × 4 takım, tek maç round-robin (48 maç)':'8 Gruppen × 4 Teams, einfache Runde (48 Spiele)',
'Sonuç puanına eklenir (grup maçında bonus yok):':'Wird den Ergebnispunkten hinzugefügt (kein Bonus in Gruppenspielen):',
'Lig şampiyonluğu veya Avrupa kupası kazanın':'Gewinne die Meisterschaft oder einen Europapokal',
'İlk sezon henüz tamamlanmadı — hak kazananlar belirleniyor.':'Die erste Saison ist noch nicht beendet — die Qualifizierten werden ermittelt.',
'Sezon 1 · Bekleme · Hak kazananlar 1. sezon bittiğinde belirlenecek':
  'Saison 1 · Wartend · Die Qualifizierten stehen nach Ende von Saison 1 fest',
'· Hak kazananlar 1. sezon bittiğinde belirlenecek':'· Die Qualifizierten stehen nach Ende von Saison 1 fest',
'— Sezon 2\'ye geçildiğinde turnuvalar tek tıkla aktif olacak':'— Mit dem Start von Saison 2 sind die Turniere mit einem Klick aktiv',
'gün — turnuvalar 1. sezon sonunda hak kazananlarla başlar.':'Tage — die Turniere starten am Ende von Saison 1 mit den Qualifizierten.',
'gün kaldı — sezon başlayınca her gün canlanacak':'Tage übrig — ab Saisonstart wird es täglich lebendig',
'sonra ilk maçlar oynanacak. Bu süreçte takımını gelişimine ve antrenmana odaklanabilirsin.':
  'werden die ersten Spiele ausgetragen. Bis dahin kannst du dich auf die Entwicklung deines Teams und aufs Training konzentrieren.',
'Pre-season devam ediyor. Sezon başladıktan sonra Gün':'Die Vorbereitung läuft. Nach dem Saisonstart, an Tag',
'dakika sonra başlayacak — şimdi izlenemez':'beginnt in wenigen Minuten — noch nicht anzusehen',
'bugün maç yapmıyor. Yarın yeni maçlar var.':'spielt heute nicht. Morgen gibt es neue Spiele.',




'💡 Senin ve rakip takımın gerçek lig maçlarına en az':'💡 Mindestabstand zu deinen und den Pflichtspielen des Gegners:',
'💡 Serbest oyuncular bu kuraldan etkilenmez — her zaman katılabilir.':'💡 Vereinslose Spieler sind von dieser Regel ausgenommen — sie können jederzeit beitreten.',
'💡 Şartları karşılayan oyuncular onaysız direkt katılır. Karşılamayanlar onay isteğini gönderir, sen veya yardımcı kaptanlar onaylar.':
  '💡 Spieler, die die Kriterien erfüllen, treten ohne Zustimmung direkt bei. Alle anderen senden eine Anfrage, die du oder deine Vize-Kapitäne genehmigen.',
'). Tesisleri yükselt veya bir oyuncu kov.':'). Bau die Anlagen aus oder stelle einen Spieler frei.',
'). 32 milli takım 8 gruba ayrılacak. Eşleşmeler kura sonrası burada görünecek.':
  '). 32 Nationalmannschaften werden in 8 Gruppen aufgeteilt. Die Paarungen erscheinen nach der Auslosung hier.',
'\'de takvimimiz uygun değil. Başka bir zaman tekrar deneyebilirsin.':'passt unser Kalender nicht. Versuch es zu einem anderen Zeitpunkt erneut.',
': Çeviri yakında! Şimdilik Türkçe kullanılıyor.':': Übersetzung folgt in Kürze! Vorerst wird Türkisch verwendet.',
'Backend bağlandığında dünya üzerindeki kullanıcıların paylaşımları burada gözükecek.':
  'Sobald das Backend verbunden ist, erscheinen hier Beiträge von Nutzern aus aller Welt.',
'Backend bağlandığında takip ettiğin kullanıcıların paylaşımları burada gözükecek.':
  'Sobald das Backend verbunden ist, erscheinen hier Beiträge der Nutzer, denen du folgst.',
'Backend bağlandığında ülkendeki kullanıcıların paylaşımları burada gözükecek.':
  'Sobald das Backend verbunden ist, erscheinen hier Beiträge von Nutzern aus deinem Land.',
'Hesabını tanımak ve ilerlemeni cihazlar arası korumak':'Um dein Konto zu identifizieren und deinen Fortschritt geräteübergreifend zu sichern',
'Diğer oyuncularla etkileşimi (takım, transfer, sohbet) sağlamak':'Um die Interaktion mit anderen Spielern zu ermöglichen (Team, Transfer, Chat)',
'Maçları simüle etmek, lig ve turnuvaları yürütmek':'Um Spiele zu simulieren und Ligen und Turniere durchzuführen',
'Konum, kişi listesi, kamera, mikrofon veya reklam kimliği':'Standort, Kontakte, Kamera, Mikrofon oder Werbe-ID',
'e-posta adresi, kullanıcı adı, oyuncu adı, uyruk ve yaş aralığı.':'E-Mail-Adresse, Benutzername, Spielername, Nationalität und Altersgruppe.',
'e-posta adresin, cüzdan hareketlerin, gelen kutun, ekipmandan gelen bonus ayrıntıların.':
  'deine E-Mail-Adresse, Geldbörsenbewegungen, dein Posteingang und Details zu Ausrüstungsboni.',
'oyuncu adın, takımın, yetenek toplamların, maç istatistiklerin, paylaşımların.':
  'dein Spielername, dein Team, deine Fähigkeitssummen, Spielstatistiken und Beiträge.',
'takım sohbeti, CSC Media paylaşımları, gelen kutusu mesajları, federasyon oyları.':
  'Team-Chat, CSC-Media-Beiträge, Posteingangsnachrichten und Verbandsstimmen.',

'Veriler Supabase (PostgreSQL) altyapısında, şifreli bağlantı üzerinden saklanır. Şifreler tek yönlü olarak saklanır; hiç kimse ham şifreni göremez.':
  'Die Daten werden auf Supabase (PostgreSQL) über eine verschlüsselte Verbindung gespeichert. Passwörter werden als Einweg-Hash abgelegt; niemand kann dein Klartextpasswort sehen.',
'Hesabın aktif olduğu sürece. Hesabını sildiğinde kişisel verilerin kalıcı olarak kaldırılır (bkz. madde 7).':
  'Solange dein Konto aktiv ist. Löschst du dein Konto, werden deine personenbezogenen Daten dauerhaft entfernt (siehe Ziffer 7).',
'hangi verilerin tutulduğunu talep edebilirsin.':'kannst du Auskunft darüber verlangen, welche Daten gespeichert sind.',
'İstediğin zaman Ayarlar → Hesabımı Sil ile hesabını kalıcı olarak silebilirsin.':
  'Du kannst dein Konto jederzeit über Einstellungen → Mein Konto löschen dauerhaft löschen.',
'Ayarlar → Hesabımı Sil ile tüm verini kalıcı silebilirsin.':'Über Einstellungen → Mein Konto löschen kannst du alle deine Daten dauerhaft löschen.',
'profil bilgilerini uygulama içinden değiştirebilirsin.':'kannst du deine Profildaten in der App ändern.',
'Oyun 13 yaşın altındaki kullanıcılara yönelik değildir. Bilerek 13 yaş altından veri toplamayız.':
  'Das Spiel richtet sich nicht an Nutzer unter 13 Jahren. Wir erheben wissentlich keine Daten von Personen unter 13.',
'Başkasının hesabını kullanmak veya hesap alışverişi yasaktır.':'Das Nutzen fremder Konten sowie der Handel mit Konten sind verboten.',
'Hile, otomasyon (bot), açık kötüye kullanımı yasaktır.':'Cheats, Automatisierung (Bots) und das Ausnutzen von Fehlern sind verboten.',
'Hakaret, taciz, nefret söylemi ve spam yasaktır.':'Beleidigungen, Belästigung, Hassrede und Spam sind verboten.',
'Kural ihlalinde hesap askıya alınabilir veya kapatılabilir.':'Bei Regelverstößen kann das Konto gesperrt oder geschlossen werden.',
'Paylaştığın metinlerden sen sorumlusun. Kurallara aykırı içerik uyarı yapılmadan kaldırılabilir.':
  'Für die von dir geposteten Texte bist du verantwortlich. Regelwidrige Inhalte können ohne Vorwarnung entfernt werden.',
'Oyun geliştirme aşamasındadır. Özellikler değişebilir, denge ayarları yapılabilir; bakım nedeniyle geçici kesintiler olabilir.':
  'Das Spiel befindet sich in der Entwicklung. Funktionen können sich ändern, die Balance kann angepasst werden; wegen Wartungsarbeiten kann es zu kurzen Ausfällen kommen.',
'Oyun "olduğu gibi" sunulur. Veri kaybı veya kesintilerden doğan dolaylı zararlardan sorumluluk kabul edilmez.':
  'Das Spiel wird „wie besehen“ bereitgestellt. Für mittelbare Schäden durch Datenverlust oder Ausfälle wird keine Haftung übernommen.',
'yalnızca oyun içinde geçerli sanal değerlerdir. Gerçek para karşılığı değildir, nakde çevrilemez, oyun dışına aktarılamaz ve gerçek bir değer taşımaz.':
  'sind ausschließlich spielinterne virtuelle Werte. Sie entsprechen keinem echten Geld, können nicht ausgezahlt oder aus dem Spiel übertragen werden und haben keinen realen Wert.',
'Sorular için Ayarlar → Talep İlet üzerinden yöneticiye ulaşabilirsin.':
  'Bei Fragen erreichst du den Administrator über Einstellungen → Anfrage einreichen.',

'⬇️ Bir alt lige düştün. Toparlanma vakti.':'⬇️ Du bist abgestiegen. Zeit, dich neu zu sortieren.',
'\'de iyi bir maç çıkaralım.':'lass uns ein gutes Spiel abliefern.','\'de kura çekilecek.':'wird ausgelost.',
'\'de sahada görüşürüz.':'sehen wir uns auf dem Platz.',', Gün':', Tag',', oyuncumuz':', unser Spieler',
'/4 TAKSİT (GÜN':'/4 RATEN (TAG',
'1. günü 00:00':'Tag 1 um 00:00','3. günü 19:00':'Tag 3 um 19:00',
'16-18. günler':'Tage 16–18','34-40. günler':'Tage 34–40',
'4 takım · 6 maç':'4 Teams · 6 Spiele','takım · 6 maç':'Teams · 6 Spiele','takım · Tier':'Teams · Stufe','takım · ★':'Teams · ★',
'Bonusu (':'Bonus (','Cuma 17:00':'Freitag 17:00','Maç ·':'Spiele ·','Sezon 1 · Gün':'Saison 1 · Tag',
'Sezon 2\'de':'in Saison 2','• Sezon 2 başında':'• Zu Beginn von Saison 2','Sonu (Gün 40) ·':'Ende (Tag 40) ·',
'Sonuç: "':'Ergebnis: „','En iyi 50\'de':'In den Top 50','Top 10\'a fark':'Rückstand auf Top 10',
'K / hafta':'K / Woche','K/hafta ·':'K/Woche ·','adlı oyuncu':'der Spieler namens',
'davetinizi kabul etti ve takıma katıldı (#':'hat eure Einladung angenommen und ist dem Team beigetreten (#',
'gün içinde bitiyor — Tıkla, yenile':'Tage bis zum Ablauf — tippe zum Verlängern','gün içinde sona eriyor':'Tage bis zum Ablauf',
'kullanılabilir.':'verfügbar.','lig · En yüksek ★':'Ligen · Höchste ★','lig · 💎':'Ligen · 💎',
'maç':'Spiele','maç daha':'weitere Spiele',
'maç dışında':'außer dem Spiel',
'maç)':'Spiele)','maç,':'Spiele,',
'maçta':'im Spiel','oy · %':'Stimmen · ','oyuncu havuzu ·':'Spielerpool ·','oyuncu listede':'Spieler in der Liste',
'oyuncu olmalı.':'Spieler erforderlich.','oyuncusunda kullanılıyor.':'wird von diesem Spieler genutzt.',
'oyuncusunda zaten kullanılıyor.':'wird von diesem Spieler bereits genutzt.','sakatlığı (':'Verletzung (','sakatlığı · ~':'Verletzung · ~',
'seviye!)':'Level!)','sona erdi!':'ist beendet!','sonra (Sezon':'später (Saison',
'sonu ·':'Ende ·','yabancı slotu boş':'Ausländerplätze frei','yabancı slotu kaldı':'Ausländerplätze übrig',
'yarışında **#':'im Rennen **#','· Gün':'· Tag','· Güncel aşama:':'· Aktuelle Phase:','· Takım:':'· Team:',
'— Senin Takımın':'— Dein Team','— fikstürünü kontrol et':'— prüfe deinen Spielplan','✅ Gönderildi:':'✅ Gesendet:',
'✅ Talep gönderildi:':'✅ Anfrage gesendet:','💰 Sezon Ödülü: €':'💰 Saisonprämie: €','🔄 Sıfırlanmaya:':'🔄 Zurücksetzen in:',
'🏷️ Transferde':'🏷️ Auf der Transferliste','💎 500 Diamond':'💎 500 Diamanten','💎 Diamond':'💎 Diamanten',
'(Top 30)':'(Top 30)','00:00 TR':'00:00 TR',
'Elite\'e,':'in die Elite,','Pzr':'So',

'☀️ Güneşli':'☀️ Sonnig','⛅ Bulutlu':'⛅ Bewölkt','🌧️ Yağmurlu':'🌧️ Regnerisch','⛈️ Fırtına':'⛈️ Sturm',
'❄️ Karlı':'❄️ Schneefall','🔥 Sıcak':'🔥 Heiß',
'Güneşli':'Sonnig','Bulutlu':'Bewölkt','Yağmurlu':'Regnerisch','Fırtına':'Sturm','Karlı':'Schneefall','Sıcak':'Heiß',
'Gol attı':'Traf ins Tor','Sakatlandı':'Verletzt','Kurtarış':'Parade',
'Gol VAR ile iptal edildi (ofsayt)':'Tor vom VAR aberkannt (Abseits)','Maç Başlıyor':'Das Spiel beginnt',
'şutunu kaleci son anda çıkardı':'der Torwart kratzte den Schuss im letzten Moment heraus',
'şutunu kaleci kucakladı':'der Torwart fing den Schuss sicher','şutunu kaleci çeldi':'der Torwart lenkte den Schuss ab',
'👁 İZLEYİCİ MODU · Bu maçta yetkin yok, yalnızca izliyorsun':'👁 ZUSCHAUERMODUS · In diesem Spiel hast du keine Befugnisse, du siehst nur zu'
});

/* ── 16. dalga · yetenek açıklamaları, maç anlatımı ──────────────── */
Object.assign(window.I18N.de, {
'Bu maçta yetkin yok, yalnızca izliyorsun':'In diesem Spiel hast du keine Befugnisse, du siehst nur zu',
'Top Kontrolü':'Ballkontrolle','Top Sürme':'Dribbling','Hava Hakimiyeti':'Kopfballstärke','Hava Topu':'Kopfballduell',
'Kaleci Pozisyonu':'Torwartstellung','Kaleci Zekası':'Torwartübersicht','Bitiriş':'Abschluss','Akın':'Konter',
'Çalım':'Trick','Taç':'Einwurf','Saha':'Platz','Yarı':'Halbzeit','Tur':'Runde','çeyrek':'Viertel',
'Alanı okuma':'Raumaufteilung lesen','Ani şutlara tepki':'Reaktion auf plötzliche Schüsse','Baskı altında sakinlik':'Ruhe unter Druck',
'Baskı kırıcı':'Pressingresistenz','Boş alanı kapatma':'Räume schließen','Defans arkasına koşu':'Läufe in die Tiefe',
'Defanstan çıkış paşı':'Spielaufbau aus der Abwehr','Defansı geçme':'die Abwehr überwinden','Doğru konumlanma':'gutes Stellungsspiel',
'Fiziksel güç':'Körperkraft','Gol soğukkanlılığı':'Nervenstärke vor dem Tor','Havadaki erişim':'Reichweite in der Luft',
'Hava topu hakimiyeti':'Lufthoheit','Hücumcuyla birebir':'Eins-gegen-eins mit dem Stürmer','Hücumcuyu yakalama':'den Stürmer stellen',
'Hızlı doğru karar':'schnelle, richtige Entscheidungen','Kritik anda gol':'Tore in entscheidenden Momenten',
'Müdahale altında denge':'Balance im Zweikampf','Omuz omuza mücadele':'Schulter-an-Schulter-Duelle',
'Ortaya iyi yükselen':'steigt gut zu Flanken hoch','Sprint patlaması':'Antrittsschnelligkeit','Şut bloklama':'Schüsse blocken',
'Şut kuvveti':'Schusskraft','Topla müdahale':'Tackling mit Ball','Topla çıkış kalitesi':'Qualität im Ballvortrag',
'Topu sıkı tutma':'den Ball sicher halten','Uzaktan şut isabeti':'Genauigkeit bei Distanzschüssen',
'Uzaktan şutları durdur':'Distanzschüsse halten','Uzun süre odak':'anhaltende Konzentration','Uzun vuruşlar':'weite Abschläge',
'Yakın şutları kapat':'Nahschüsse abwehren','Çeviklik ve ivme':'Wendigkeit und Beschleunigung','Müthiş dribbling':'überragendes Dribbling',
'Adam markajı':'Manndeckung','Merkez üstünlüğü':'Überlegenheit im Zentrum','Orta saha üstünlüğü':'Mittelfeldüberlegenheit',
'Kanat baskısı':'Druck über die Flügel','Kapalı blok':'kompakter Block','Kontrollü oyun':'kontrolliertes Spiel',
'Dengeli hücum':'ausgeglichener Angriff','Savunma ağırlıklı':'defensiv ausgerichtet','Savunma yapısı':'Defensivstruktur',
'Yoğun orta saha':'dicht besetztes Mittelfeld','Ani ölüm':'Sudden Death',

'GOL':'TOR','KORNERDEN GOL!':'TOR NACH ECKE!','KURTARIŞ!':'PARADE!','🧤 MÜTHİŞ KURTARIŞ!':'🧤 ÜBERRAGENDE PARADE!',
'SARI KART':'GELBE KARTE','OFSAYT · GOL İPTAL':'ABSEITS · TOR ABERKANNT','MAÇ SONU':'ABPFIFF',
'Normal Süre Bitti':'Reguläre Spielzeit beendet','Uzatma Arası':'Pause der Verlängerung','Devre Arası':'Halbzeit',
'İlk yarı tamamlandı.':'Die erste Halbzeit ist beendet.','Ve başlıyoruz!':'Und los geht es!','Maç başlıyor...':'Das Spiel beginnt...',
'Maç bitti':'Spiel beendet','Maç sona erdi.':'Das Spiel ist beendet.','Maç 5dk sonra':'Spiel in 5 Min.',
'Sıradaki Maç':'Nächstes Spiel','Sıradaki':'Als Nächstes',
'VAR':'VAR','VAR · Penaltı':'VAR · Elfmeter','VAR İncelemesi':'VAR-Überprüfung',
'Penaltı':'Elfmeter','Penaltı Kaçtı':'Elfmeter verschossen','penaltı golü':'Elfmetertor','penaltıdan gol':'Tor vom Elfmeterpunkt',
'penaltılar':'Elfmeter','penaltılarla':'im Elfmeterschießen','penaltı kurtarışı':'gehaltener Elfmeter','Penaltı kurtarışı':'Gehaltener Elfmeter',
'penaltıyı kaçırdı!':'hat den Elfmeter verschossen!','Frikik golü':'Freistoßtor','Serbest Vuruş':'Freistoß',
'Kafa golü':'Kopfballtor','Kafa ile gol':'Tor per Kopf','Kornerden gol':'Tor nach Ecke','Köşe vuruşunda':'nach dem Eckstoß',
'Kısa korner kullanıldı':'Kurze Ecke ausgeführt','Kale vuruşu':'Abstoß','Faul Kazanıldı':'Foul erspielt',
'Mücadele Kazandı':'Zweikampf gewonnen','Mücadele Kaybı':'Zweikampf verloren','Pozisyon Kaçtı':'Chance vergeben',
'İsabetsiz Şut':'Schuss daneben','Oyuncu Değişikliği':'Auswechslung','Zorunlu değişiklik':'Erzwungene Auswechslung',
'Taktik değişikliği':'Taktische Umstellung','Taktik değişiklik':'Taktische Umstellung','Taktik Değişti':'Taktik geändert',
'Diziliş Değişti':'Aufstellung geändert','Sakatlık':'Verletzung','Hafif sakatlık':'Leichte Verletzung',
'Orta sakatlık':'Mittelschwere Verletzung','Ağır sakatlık':'Schwere Verletzung','🏥 Sakatlık İyileşti':'🏥 Verletzung ausgeheilt',
'Çok Yorgun':'Sehr müde','Tükenmiş':'Erschöpft','Yedek kaldı':'Blieb auf der Bank','Kadroda değil':'Nicht im Kader',
'sahaya alındı':'wurde eingewechselt','takımdan ayrıldı':'hat das Team verlassen','Takımdan ayrıldı':'Hat das Team verlassen',

'ağlara gönderdi!':'jagte ihn ins Netz!','fileleri havalandırdı!':'ließ das Netz zappeln!',
'vurdu, top ağlarda!':'schoss — und der Ball ist im Netz!','şutunda top ağlarda':'der Schuss landet im Netz',
'golü buldu!':'hat das Tor erzielt!','farkı buldu!':'hat den Unterschied gemacht!','skoru değiştirdi.':'hat den Spielstand verändert.',
'fırsatı gole çevirdi.':'hat die Chance genutzt.','bitirdi — gol!':'schloss ab — Tor!','kafayla gol attı!':'traf per Kopf!',
'Uzaktan şut!':'Ein Schuss aus der Distanz!','Uzaktan çektiği şutla':'mit einem Schuss aus der Distanz',
'üstten gönderdi':'setzte ihn über die Latte','yan dışına gönderdi':'setzte ihn daneben','şutu auta gitti':'der Schuss ging daneben',
'şutu yandan auta':'der Schuss ging am Pfosten vorbei','şutu üstten auta':'der Schuss ging über das Tor',
'şutu hedefi bulmadı':'der Schuss verfehlte das Ziel','şutu kaçırdı':'verzog den Schuss',
'şutu direkten döndü':'der Schuss klatschte an den Pfosten','direkten döndü':'kam vom Pfosten zurück',
'şutu bloke edildi':'der Schuss wurde geblockt','şutu blokladı':'blockte den Schuss','kaleci kurtardı':'der Torwart hielt',
'Kaleci çeldi, korner!':'Der Torwart lenkt ab — Ecke!','Savunma kornere çeldi':'Die Abwehr klärt zur Ecke',
'topu kucakladı.':'fing den Ball sicher.','kurtardı.':'hielt den Ball.','inanılmaz çıkardı!':'zeigte eine unglaubliche Parade!',
'Şahin müthiş kurtardı!':'Eine überragende Parade!','boş pozisyonu kaçırdı':'vergab eine freie Chance',
'değerlendiremedi.':'konnte sie nicht nutzen.','pozisyona geç çıktı':'kam zu spät an den Ball','topu kaptırdı.':'verlor den Ball.',
'pası kesti.':'fing den Pass ab.','rakibini geçti.':'ließ seinen Gegenspieler stehen.','rakiplerini geçiyor':'lässt seine Gegner stehen',
'topun başına geçiyor.':'legt sich den Ball zurecht.','hava topunu kazandı.':'gewann das Kopfballduell.',
'faul kazandı.':'holte ein Foul heraus.','faul yaptı.':'beging ein Foul.','sarı kart gördü.':'sah Gelb.',
'ofsayta düştü.':'stand im Abseits.','Hakem bayrak kaldırdı':'Die Fahne geht hoch','gol iptal edildi':'das Tor zählt nicht',
'gol geri alındı':'das Tor wurde aberkannt','frikiği barajdan döndü':'der Freistoß kam von der Mauer zurück',
'frikiği direğe çarptı':'der Freistoß traf den Pfosten','frikiğinde top ağlarda':'der Freistoß landet im Netz',
'Burak topla süzülüyor':'zieht mit dem Ball davon'
});

/* ── 17. dalga · maç atmosferi, ülkeler, itemler, tesisler, kupalar ── */
Object.assign(window.I18N.de, {
'🟢 Yumuşak Hakem':'🟢 Milder Schiedsrichter','👥 Tenha Tribün':'👥 Wenige Zuschauer','👥 Yoğun Tribün':'👥 Volles Haus',
'👥 İyi Doluluk':'👥 Gute Auslastung','🔥 Tribünler Dolu':'🔥 Ausverkauftes Stadion','🌤️ Açık':'🌤️ Klar',
'⛈️ Fırtınada kaydı':'⛈️ rutschte im Sturm aus','❄️ Karda kaydı':'❄️ rutschte im Schnee aus',
'🌧️ Islak zeminde kaydı':'🌧️ rutschte auf nassem Boden aus','— maçı izleyen yok':'— niemand sieht zu',
'⭐ Senin Maçın ·':'⭐ Dein Spiel ·','👁️ Maçı İzle':'👁️ Spiel ansehen','⏩ Hızlı':'⏩ Schnell',

'⚽ Maç Günü':'⚽ Spieltag','⚽ Maç':'⚽ Spiel','⚽ İlk 11':'⚽ Startelf','🪑 Yedek (maç kadrosu)':'🪑 Ersatz (Spieltagskader)',
'Maç Kadrosuna Al':'In den Spieltagskader','📅 Yaklaşan Maç':'📅 Kommendes Spiel','🧪 Test Maçı':'🧪 Testpartie',
'🏆 Turnuva Maçı':'🏆 Turnierspiel','⚔️ Eşleşme':'⚔️ Paarung','😞 Mağlubiyet':'😞 Niederlage',
'Maç sonrası nasıldın?':'Wie ging es dir nach dem Spiel?',
'⚽ Kaleci':'⚽ Torwart','🧤 Kaleci':'🧤 Torwart','🛡️ Defans':'🛡️ Abwehr','⚙️ Orta Saha':'⚙️ Mittelfeld',
'⚡ Forvet':'⚡ Sturm','⚽ Hücum':'⚽ Angriff','Hücum Hareketi':'Offensivbewegung',
'Merkez Orta Saha':'Zentraler Mittelfeldspieler','Defansif Orta Saha':'Defensiver Mittelfeldspieler',
'Gölge forvet':'Hängende Spitze','orta saha':'Mittelfeld','defans oyuncusu':'Abwehrspieler','tüm mevkiler':'alle Positionen',

'Antigua ve Barbuda':'Antigua und Barbuda','Bangladeş':'Bangladesch','Doğu Timor':'Osttimor','Fildişi Sahili':'Elfenbeinküste',
'Güney Afrika':'Südafrika','Güney Kore':'Südkorea','Güney Sudan':'Südsudan','Gürcistan':'Georgien','Kamboçya':'Kambodscha',
'Karadağ':'Montenegro','Kıbrıs':'Zypern','Kırgızistan':'Kirgisistan','Küba':'Kuba','Lihtenştayn':'Liechtenstein',
'Lübnan':'Libanon','Lüksemburg':'Luxemburg','Marshall Adaları':'Marshallinseln','Moğolistan':'Mongolei','Mısır':'Ägypten',
'Papua Yeni Gine':'Papua-Neuguinea','Saint Kitts ve Nevis':'St. Kitts und Nevis','Sao Tome ve Principe':'São Tomé und Príncipe',
'Solomon Adaları':'Salomonen','Trinidad ve Tobago':'Trinidad und Tobago','Türkmenistan':'Turkmenistan',
'Yeni Zelanda':'Neuseeland','Çad':'Tschad','Çin':'China','Özbekistan':'Usbekistan','Ürdün':'Jordanien',
'İran':'Iran','İzlanda':'Island','Şili':'Chile',
'🇧🇪 Belçika':'🇧🇪 Belgien','🇨🇭 İsviçre':'🇨🇭 Schweiz','🇨🇿 Çekya':'🇨🇿 Tschechien','🇪🇸 İspanya':'🇪🇸 Spanien',
'🇭🇷 Hırvatistan':'🇭🇷 Kroatien','🇮🇪 İrlanda':'🇮🇪 Irland','🇮🇱 İsrail':'🇮🇱 Israel','🇮🇹 İtalya':'🇮🇹 Italien',
'🇳🇴 Norveç':'🇳🇴 Norwegen','🇷🇸 Sırbistan':'🇷🇸 Serbien','🇸🇪 İsveç':'🇸🇪 Schweden','🇹🇷 Türkiye':'🇹🇷 Türkei',
'🌍 Tüm ülkeler':'🌍 Alle Länder','🌍 Ülke Seç':'🌍 Land wählen','Ülke ara...':'Land suchen...',
'Tüm Ülkeler':'Alle Länder','Tüm Ligler':'Alle Ligen','Tüm Kupalar':'Alle Trophäen',
'vatandaşı değil':'ist kein Staatsangehöriger von','Asyalı':'Asiatisch','Farklı uyruk ·':'Andere Nationalität ·',

'Akıllı Oyun Eldiveni':'Smart-Play-Handschuhe','Analiz Gözlüğü':'Analysebrille','Blok Aparatı':'Blocktrainer',
'Denge Bandı':'Balanceband','Elit Gol Kramponu':'Elite-Torjägerschuhe','Forvet Diz Bandı':'Stürmer-Kniebandage',
'Golcü Bilek Sargısı':'Torjäger-Handgelenkbandage','Hücum Ayak Bandı':'Offensiv-Fußbandage','Kaptan Kol Bandı':'Kapitänsbinde',
'Karbon Tabanlık':'Karbon-Einlegesohlen','Kayma Dizliği':'Rutsch-Knieschoner','Keskin Vuruş Aparatı':'Präzisionsschuss-Trainer',
'Konsantrasyon Bandı':'Konzentrationsband','Maç Ritüel Bandı':'Spieltags-Ritualband','Motivasyon Kulaklığı':'Motivationskopfhörer',
'Müdahale Bilekliği':'Tackling-Armband','Odak Bilekliği':'Fokus-Armband','Omuz Bandı':'Schulterbandage',
'Oyun Kurucu Bilekliği':'Spielmacher-Armband','Pas Kontrol Aparatı':'Passtrainer','Savunma Tekmeliği':'Defensiv-Schienbeinschoner',
'Sert Tabanlık':'Feste Einlegesohlen','Soğuk Hava Eldiveni':'Kaltwetter-Handschuhe','Soğukkanlılık Bandı':'Nervenstärke-Band',
'Sprint Çorabı':'Sprintsocken','Teknik Ayak Bandı':'Technik-Fußbandage','Vizyon Gözlüğü':'Übersichtsbrille',
'Yağmur Maçı Eldiveni':'Regenspiel-Handschuhe',
'Antrenman Merkezi':'Trainingszentrum','Sağlık Merkezi':'Medizinisches Zentrum','Tesisleri Yükselt':'Anlagen ausbauen',
'Takım Kapasitesi':'Teamkapazität',

'Şampiyonlar Ligi':'Champions League','🏆 Şampiyonlar Ligi':'🏆 Champions League','Dünya Kupası':'Weltmeisterschaft',
'Avrupa Şampiyonası':'Europameisterschaft','Avrupa Turnuvası':'Europapokal','Avrupa Geçmişi':'Europa-Historie',
'MİLLİ TAKIMLAR KUPASI':'NATIONS CUP','Elit Lig':'Elite League','🥈 Elit Lig':'🥈 Elite League',
'Lig Geçmişi':'Liga-Historie','Süper Lig Şampiyonu':'Superliga-Meister',
'Süper Lig şampiyonu ol':'Werde Superliga-Meister','Championship Şampiyonu':'Championship-Sieger',
'Convergence Şampiyonu':'Convergence-Sieger','Elite Şampiyonu':'Elite-Sieger','Elite şampiyonu ol':'Werde Elite-Sieger',
'Euro Cup Şampiyonu':'Euro-Cup-Sieger','Euro Cup şampiyonu ol':'Werde Euro-Cup-Sieger',
'Klasman Şampiyonu':'Ligameister','Klasman şampiyonu ol':'Werde Ligameister','Eleme Grubu Şampiyonu':'Sieger der Qualifikationsgruppe',
'Lig şampiyonluğu':'Meistertitel','Milli takıma seçil':'Werde in die Nationalmannschaft berufen',
'Finalist Ödülü':'Prämie für den Finalisten','Yarı Final Primi':'Halbfinal-Prämie','Çeyrek Final Primi':'Viertelfinal-Prämie',
'Son 16 Geçiş Primi':'Achtelfinal-Prämie','Son 32 Geçiş Primi':'Sechzehntelfinal-Prämie','Sezon Sonu Ödülü':'Saisonabschluss-Prämie',
'ŞAMPİYON ÖDÜLÜ':'MEISTERPRÄMIE','Kupa ödülü':'Trophäenprämie','Kupa vitrini':'Trophäenschrank',
'Kupa Vitrinine Git →':'Zum Trophäenschrank →','Eleme Aşamasına Git →':'Zur K.-o.-Runde →',
'Kura Çekimi 🎲':'Die Auslosung 🎲','Tur kurası bekleniyor':'Warten auf die Auslosung der Runde','Turu Geçtin':'Du bist weiter',
'Ulaştığın tur':'Erreichte Runde','Üst tura yükselir':'zieht in die nächste Runde ein','En son ulaşılan aşama':'Weiteste erreichte Runde',
'Bir Alt Lige Düşüş':'Abstieg','Bir Üst Lige Çıkış':'Aufstieg','➡️ Ligde kaldın':'➡️ Du bleibst in der Liga',
'EURO Grup 1':'EURO-Gruppe 1'
});

/* ── 18. dalga · turnuva adları, rozetler, kısa etiketler, onay metinleri ── */
Object.assign(window.I18N.de, {
'EURO Grup 2':'EURO-Gruppe 2','EURO Grup 3':'EURO-Gruppe 3','EURO Yarı Final':'EURO-Halbfinale',
'EURO Çeyrek Final':'EURO-Viertelfinale','EURO Cup hazırlanıyor':'Der EURO Cup wird vorbereitet',
'🏆 Final':'🏆 Finale','Final 🏆':'Finale 🏆','CHM Grup Aşaması Sonu':'Ende der CHM-Gruppenphase',
'CON Son 32\'ye düşer':'CON fällt ins Sechzehntelfinale','ELI Son 32\'ye düşer':'ELI fällt ins Sechzehntelfinale',
'Süper Lig 1. ve 2.':'Superliga, Platz 1 und 2','🏆 Turnuva Seç':'🏆 Turnier wählen','⚽ Klasman Seç':'⚽ Liga wählen',
'🔍 Takım Seç':'🔍 Team wählen','🛒 Takım Seç':'🛒 Team wählen',
'⚽ Gol Kralı':'⚽ Torschützenkönig','🎯 Asist Kralı':'🎯 Vorlagenkönig','Gol Krallığı':'Torjägerliste','Asist Krallığı':'Vorlagenliste',
'En Yüksek Reyting':'Beste Note','⭐ Sezon Reytingi':'⭐ Saisonnote','En Avantajlı':'Bestes Preis-Leistungs-Verhältnis',
'En İyi Değer':'Bester Wert','Sonuçlanma oranı':'Abrechnungsquote',

'🏅 Başarımlar':'🏅 Erfolge','🌱 Genç Geliştirici':'🌱 Talentförderer','🎯 Antrenör':'🎯 Trainer','🔥 Motivatör':'🔥 Motivator',
'⚔️ Hücum Uzmanı':'⚔️ Offensivspezialist','🛡️ Savunma Uzmanı':'🛡️ Defensivspezialist','📋 Eski Okul':'📋 Alte Schule',
'📢 Yönetim':'📢 Führung','🏆 Lig Yönetimi':'🏆 Ligaverwaltung','🏆 Yarış Komisyonu':'🏆 Rennkommission',
'🏆 Milli Takım Daveti':'🏆 Berufung in die Nationalmannschaft','🎁 Günlük Giriş':'🎁 Tägliche Anmeldung',
'Daha Fazla Yetenek':'Mehr Fähigkeiten',

'Anladım':'Verstanden','Anladım, teşekkürler.':'Verstanden, danke.','Tamam, aklımda olacak.':'Alles klar, ich merke es mir.',
'Önemli değil dostum.':'Kein Problem, mein Freund.','Estağfurullah.':'Keine Ursache.','Selam! Hoşbuldum.':'Hallo! Schön, hier zu sein.',
'Az önce':'Gerade eben','Şimdi':'Jetzt','Başlangıç':'Beginn','Belirtilmemiş':'Nicht angegeben','Diğer':'Sonstige',
'İyi':'Gut','Süper':'Super','Ağır':'Schwer','Yumuşak':'Mild','Planlı':'Geplant','Popüler':'Beliebt', 'Efsane':'Legende',
'AÇIK':'OFFEN','AÇILIŞ':'ANPFIFF','GİZLE ▴':'AUSBLENDEN ▴','GİR':'BETRETEN','YARIN':'MORGEN',
'BAŞARI':'ERFOLG','BİLGİ':'INFO','KUPA':'TROPHÄE','SONUÇ':'ERGEBNIS','PUAN ·':'PUNKTE ·',
'GELİŞİM':'FORTSCHRITT','ÖZEL':'BESONDERS','GÖREVDE':'IM AMT','ELİT':'ELITE',
'SEZON BİTTİ':'SAISON BEENDET','YARIŞ TAMAMLANDI':'RENNEN ABGESCHLOSSEN','Haftalık Yarış Bitti':'Wochenrennen beendet',
'KABUL EDİLDİ':'ANGENOMMEN','REDDEDİLDİ':'ABGELEHNT','SÖZ REDDİ':'ANGEBOT ABGELEHNT','IPTAL':'ABBRECHEN',

'Geri al':'Rückgängig','Satın al':'Kaufen','Sat ve Ayrıl':'Verkaufen und gehen','ayrıl':'verlassen',
'Botu Çıkar':'Bot entfernen','Yeni Bot':'Neuer Bot','Evet, Sil':'Ja, löschen','Evet, Tümünü Sil':'Ja, alle löschen',
'Evet, Devret':'Ja, übergeben','Evet, kaptan olsun':'Ja, zum Kapitän machen','Evet, oy ver':'Ja, abstimmen',
'Evet, çekil':'Ja, zurückziehen','Hayır, kalsın':'Nein, behalten','Hayır, mevcut kalsın':'Nein, das aktuelle behalten',
'Tümünü Sil?':'Alle löschen?','Konuşmayı Sil?':'Unterhaltung löschen?','Satıştan Kaldır?':'Vom Verkauf nehmen?',
'↩️ Satıştan Kaldır':'↩️ Vom Verkauf nehmen','💰 Satışa Çıkar':'💰 Zum Verkauf anbieten','— Satışa Çıkar':'— Zum Verkauf anbieten',
'✓ Fiyatı Güncelle':'✓ Preis aktualisieren','💸 Listemi Düzenle':'💸 Mein Angebot bearbeiten',
'Senin İlanın':'Dein Angebot','senin ilanın':'dein Angebot','TAKIMININ İLANI':'ANGEBOT DEINES TEAMS',

'Kızıl':'Rothaarig','Sarışın':'Blond','Sakallı':'Bärtig','Açık Mavi':'Hellblau','Camgöbeği':'Türkis','Yeşil':'Grün',
'Tunç':'Bronze','Ateş':'Feuer','Avcı':'Jäger','Güven':'Vertrauen','Çam ağacı':'Kiefer',
'Özel An':'Besonderer Moment','Eski Format Mesaj':'Nachricht im alten Format',
'· Hafta':'· Woche','· en yeni üstte':'· neueste zuerst','· ilk maç kaydı':'· erster Spieleintrag',
'· oyuna katılım':'· Beitritt zum Spiel','· serbest, ödenmez':'· frei, nicht vergütet','· tüm aşamalar':'· alle Phasen',
'· ⏱ saati geçti':'· ⏱ Zeit abgelaufen',
'üye ·':'Mitglied ·','→ şimdi':'→ jetzt','kaldı':'übrig','kişi':'Personen','kazanç':'Gewinn',
'piyasa değeri':'Marktwert','sözleşme':'Vertrag','muhteşem':'großartig','nasıl':'wie',
'olduğu gibi':'wie besehen','olası':'möglich','güzel oyna':'spiel gut','iyi maç':'gutes Spiel','günaydın':'guten Morgen',
'iyi günler':'guten Tag','iyi akşamlar':'guten Abend','teşekkür':'danke','sağ ol':'danke','sağol':'danke',
'arkadaşını':'deinen Freund','bu kişi':'diese Person','bu aday':'dieser Kandidat','gerçek)':'echt)',
'altına inemez':'darf nicht darunter liegen','alıcı takıma':'an das kaufende Team','baldır':'Wade',
'milli takım':'Nationalmannschaft','milli takımlar':'Nationalmannschaften','milli takımı':'Nationalmannschaft von',
'Milli Stadı':'Nationalstadion','takım sahibi':'Teambesitzer','maç günü':'Spieltag','en üst kademe':'oberste Stufe',
'orta kademe':'mittlere Stufe','üst lig':'höhere Liga','eşleşme bekliyor':'wartet auf eine Paarung',
'Adaylıktan Çekil':'Kandidatur zurückziehen','Adaylıktan çekildin':'Du hast deine Kandidatur zurückgezogen',
'Aday seçilmedi':'Kein Kandidat gewählt','Kaptanlığı Devret':'Kapitänsamt übergeben',
'Kaptanlığı Bota Devret':'Kapitänsamt an einen Bot übergeben','Kaptan Oylaması':'Kapitänswahl'
});

/* ── 19. dalga · roller, hata ve durum mesajları ─────────────────── */
Object.assign(window.I18N.de, {
'Formasyon Oylaması':'Formationswahl','Katılma Talebi':'Beitrittsanfrage','Katılım hakkı kazandın':'Du hast dich qualifiziert',
'🚀 Hemen Katıl':'🚀 Jetzt beitreten','⭐ Bu Takıma Katıl':'⭐ Diesem Team beitreten','✅ Katıldın!':'✅ Du bist beigetreten!',
'✅ Zaten Bu Takımdasın':'✅ Du bist bereits in diesem Team','Zaten Takımda':'Bereits im Team',
'Zaten milli takımda':'Bereits in der Nationalmannschaft','Takımın Yok':'Du hast kein Team','Takımın yok':'Du hast kein Team',
'Takımın yok.':'Du hast kein Team.','Bir takımda değilsin.':'Du bist in keinem Team.','Takım satıldı':'Team verkauft',
'🚪 Takımdan ayrıldın.':'🚪 Du hast das Team verlassen.','Takım Uyumsuz':'Team passt nicht',
'Yetki Yok':'Keine Berechtigung','Yetki yok':'Keine Berechtigung','Yetkin Yok':'Keine Berechtigung',
'Yetkin yok':'Keine Berechtigung','yetki hatası':'Berechtigungsfehler',
'Bu maça yetkin yok':'In diesem Spiel hast du keine Befugnisse','⚠️ Kaptan ayrılamaz':'⚠️ Der Kapitän kann nicht gehen',
'Federasyon Başkanı':'Verbandspräsident','Federasyon Yardımcısı':'Verbandsvertreter','Yardımcı Kaptan':'Vize-Kapitän',
'Yrd. Başkan':'Vizepräsident','👑 Başkan':'👑 Präsident','👑 Yeni kaptan:':'👑 Neuer Kapitän:','Başkan:':'Präsident:',
'Eski başkan':'Früherer Präsident','yardımcılıktan alındı':'wurde als Vertreter abberufen',
'🗳️ Oylama Sonuçlandı':'🗳️ Abstimmung beendet','🗳️ Seçim Adayları':'🗳️ Wahlkandidaten',
'Seçim Sonuçları 🏛️':'Wahlergebnisse 🏛️','🔒 Seçim Günü Değil':'🔒 Kein Wahltag',

'Oyuncu Bulunamadı':'Spieler nicht gefunden','Oyuncu bulunamadı':'Spieler nicht gefunden',
'Oyuncu kadroda yok':'Der Spieler ist nicht im Kader','Oyuncu seçili değil.':'Kein Spieler ausgewählt.',
'Oyuncu uyruğu belirsiz':'Nationalität des Spielers unbekannt','İsimsiz Oyuncu':'Namenloser Spieler',
'Bu oyuncu bot değil.':'Dieser Spieler ist kein Bot.','Bu oyuncu çıkarılamaz':'Dieser Spieler kann nicht entfernt werden',
'Bu pozisyonda yer yok':'Auf dieser Position ist kein Platz','Eklenecek oyuncu yok':'Kein Spieler zum Hinzufügen',
'pozisyonunda yedek yok':'kein Ersatzspieler auf dieser Position','Alt mevki seçin.':'Wähle eine Nebenposition.',
'Mevki seçin.':'Wähle eine Position.','Mevki değiştirilemedi.':'Die Position konnte nicht geändert werden.',
'Uyruk seçin.':'Wähle eine Nationalität.','Yaş aralığı seçin.':'Wähle eine Altersgruppe.',
'Forma numaranız':'Deine Trikotnummer','Numara değişmedi:':'Nummer unverändert:','Forma rengi değişimi':'Wechsel der Trikotfarbe',
'İlk 11 tamamlanmalı (':'Die Startelf muss vollständig sein (','Bu sensin':'Das bist du','Senin Takımın':'Dein Team',
'Bir oyuncu':'Ein Spieler','Bilinmeyen Kullanıcı':'Unbekannter Nutzer','Serbest oyuncu':'Vereinsloser Spieler',
'Sözleşmesiz oyuncular':'Spieler ohne Vertrag','Slotlar yer değiştirdi':'Slots getauscht',
'Mevcut değerle aynı.':'Identisch mit dem aktuellen Wert.','milli takıma alındı':'wurde in die Nationalmannschaft berufen',
'Sezon devam ediyor':'Die Saison läuft','Yeni sezon başlayacak':'Eine neue Saison beginnt','Ara Dönem':'Zwischenzeitraum',
'📋 Kadro Dışı':'📋 Nicht im Kader','📄 Sözleşme':'📄 Vertrag','📈 Gelişim':'📈 Fortschritt',
'Antrenmana Başla':'Training beginnen','Antrenman Atlama':'Training überspringen','Hazırlık...':'Vorbereitung...',
'Bütçe Hareketleri':'Budgetbewegungen','Elmas Hareketleri':'Diamantenbewegungen',
'Kasaya bağış':'Spende an die Kasse','Pazar satışı:':'Marktplatzverkauf:','Piyasa değeri:':'Marktwert:',
'dolabına eklendi!':'wurde deinem Spind hinzugefügt!','dolaba çıkarıldı':'in den Spind gelegt',
'pazara çıkarıldı · 💎':'auf dem Markt angeboten · 💎','satıştan kaldırıldı':'vom Verkauf genommen','kilidi açıldı!':'freigeschaltet!',
'Kullanım Koşulları':'Nutzungsbedingungen','Şikayet':'Beschwerde','İstek':'Anfrage','Uzaklaştırma':'Sperre',
'Süresiz (kalıcı engel)':'Unbefristet (dauerhafte Sperre)',

'Geçmiş Tarih':'Vergangenes Datum','Tarih geçersiz':'Datum ungültig',
'Tarih çok ileride':'Datum liegt zu weit in der Zukunft','Geçersiz tarih':'Ungültiges Datum','Geçersiz Süre':'Ungültige Dauer',
'Geçersiz formasyon':'Ungültige Formation','Geçersiz mevki.':'Ungültige Position.',
'Geçerli bir tutar gir.':'Gib einen gültigen Betrag ein.','⚠️ Geçersiz':'⚠️ Ungültig',
'Maç saati geçmiş':'Die Anstoßzeit ist verstrichen','Maç bulunamadı':'Spiel nicht gefunden',
'Maç verisi bulunamadı':'Spieldaten nicht gefunden','Maç verisi eksik':'Spieldaten unvollständig',
'Maç ekranı açılamadı':'Der Spielbildschirm konnte nicht geöffnet werden','Bu görünümde maç yok':'Keine Spiele in dieser Ansicht',
'Transfer Dönemi Kapalı':'Transferfenster geschlossen',
'Transfer hatası.':'Transferfehler.','Teklif bulunamadı.':'Angebot nicht gefunden.','Alıcı bulunamadı.':'Käufer nicht gefunden.',
'İlan bulunamadı.':'Angebot nicht gefunden.','İlan geri alınamadı.':'Das Angebot konnte nicht zurückgezogen werden.',
'Bu ilan zaten kapalı.':'Dieses Angebot ist bereits geschlossen.','Item bulunamadı.':'Gegenstand nicht gefunden.',
'Bu item zaten sende.':'Diesen Gegenstand besitzt du bereits.','Bu item':'Dieser Gegenstand',
'Satın alınamadı.':'Der Kauf konnte nicht abgeschlossen werden.','Bu paket tanınmıyor.':'Dieses Paket ist unbekannt.',
'Ürün tanınmıyor.':'Produkt unbekannt.','❌ Stok Yok':'❌ Nicht vorrätig','Yetersiz Elmas':'Nicht genug Diamanten',
'Yetersiz elmas.':'Nicht genug Diamanten.','Yeterli bakiyen yok.':'Dein Guthaben reicht nicht aus.',
'❌ Bakiye düşülemedi.':'❌ Das Guthaben konnte nicht abgebucht werden.','Ödeme İşleniyor':'Zahlung wird verarbeitet',
'Ödeme Tamamlanamadı':'Die Zahlung konnte nicht abgeschlossen werden','Ödeme başlatılamadı.':'Die Zahlung konnte nicht gestartet werden.',
'❌ Ödeme yapılamadı.':'❌ Zahlung fehlgeschlagen.','💳 Ödeme hazırlanıyor…':'💳 Zahlung wird vorbereitet…',
'⏳ Satın alınıyor…':'⏳ Kauf läuft…','⏳ Transfer işleniyor…':'⏳ Transfer wird verarbeitet…',
'⏳ İlan geri alınıyor…':'⏳ Angebot wird zurückgezogen…','Ödendi':'Bezahlt',






'Maaş Hesaplanamadı':'Gehalt konnte nicht berechnet werden','Bağlantı Hatası':'Verbindungsfehler','❌ Bağlantı yok':'❌ Keine Verbindung',
'Sunucuya ulaşılamadı.':'Der Server ist nicht erreichbar.','sunucu hatası':'Serverfehler','Veritabanı Hatası':'Datenbankfehler',
'Oturum Hazır Değil':'Sitzung nicht bereit','Oturum yok':'Keine Sitzung','Önce giriş yapmalısın':'Du musst dich zuerst anmelden',
'Giriş yapılıyor...':'Anmeldung läuft...','Giriş hatası:':'Anmeldefehler:','Kayıt hatası:':'Registrierungsfehler:',
'Kayıt başarısız.':'Registrierung fehlgeschlagen.','Kayıt yok':'Kein Eintrag',
'Şifreler eşleşmiyor.':'Die Passwörter stimmen nicht überein.','Şifremi Unuttum':'Passwort vergessen',
'Sıfırlama bağlantısı':'Link zum Zurücksetzen','adresine gönderildi.':'wurde gesendet an',
'İşlem':'Vorgang','İşlem kaydedilemedi':'Der Vorgang konnte nicht gespeichert werden','Güncellenemedi:':'Konnte nicht aktualisiert werden:'
});

/* ── 20. dalga · doğrulama/hata cümleleri, turnuva yolları ───────── */
Object.assign(window.I18N.de, {
'Güncelleniyor…':'Wird aktualisiert…','Devir başarısız.':'Übergabe fehlgeschlagen.','Devir başarısız:':'Übergabe fehlgeschlagen:',
'Ayrılma başarısız:':'Verlassen fehlgeschlagen:','Kov başarısız:':'Freistellen fehlgeschlagen:',
'Mesaj boş olamaz!':'Die Nachricht darf nicht leer sein!','Mesaj çok uzun.':'Die Nachricht ist zu lang.',
'Mesaj gönderilemedi':'Die Nachricht konnte nicht gesendet werden','Mesaj gönderilemedi.':'Die Nachricht konnte nicht gesendet werden.',
'Mesaj gönderilemedi:':'Die Nachricht konnte nicht gesendet werden:','Mesajlaşma':'Nachrichten',
'Yeni mesaj var':'Du hast eine neue Nachricht','Henüz mesaj yok':'Noch keine Nachrichten',
'Gönderi bulunamadı':'Beitrag nicht gefunden','Gönderilemedi:':'Konnte nicht gesendet werden:',
'Henüz paylaşımı yok.':'Noch keine Beiträge.','Gönderileri':'Beiträge','Gönderilerin':'Deine Beiträge',
'Paylaşılamadı':'Konnte nicht gepostet werden','❌ Paylaşılamadı':'❌ Konnte nicht gepostet werden',
'❌ Paylaşılamadı:':'❌ Konnte nicht gepostet werden:','🗑️ Gönderi silindi':'🗑️ Beitrag gelöscht','🗑️ İlan kaldırıldı.':'🗑️ Angebot entfernt.',
'Beğeni kaydedilemedi':'Das Like konnte nicht gespeichert werden','CSC Media hazır değil':'CSC Media ist nicht bereit',
'Sohbet doğrulanamadı.':'Der Chat konnte nicht verifiziert werden.','❌ Mesaj bulunamadı':'❌ Nachricht nicht gefunden',
'❌ Oyuncu kimliği eksik':'❌ Spieler-ID fehlt','❌ Talep gönderilemedi':'❌ Die Anfrage konnte nicht gesendet werden',
'📤 Talep Gönderildi':'📤 Anfrage gesendet','🎭 Avatar güncellendi!':'🎭 Avatar aktualisiert!',
'takvime yazılamadı:':'konnte nicht in den Kalender eingetragen werden:','💎. Takım pazara döner.':'💎. Das Team kehrt auf den Markt zurück.',

'Ad 2-32 karakter olmalı.':'Der Name muss 2–32 Zeichen lang sein.','Ad soyad alanını doldurun.':'Bitte fülle das Feld für den vollständigen Namen aus.',
'Ad yalnızca harf, boşluk, tire ve kesme işareti içerebilir.':'Der Name darf nur Buchstaben, Leerzeichen, Bindestriche und Apostrophe enthalten.',
'Ad-soyad sadece harf içerebilir (rakam, nokta, tire vb. yasak).':'Der vollständige Name darf nur Buchstaben enthalten (keine Ziffern, Punkte, Bindestriche usw.).',
'E-posta ve şifre gerekli.':'E-Mail und Passwort sind erforderlich.','E-posta, ad ve kullanıcı adı gerekli.':'E-Mail, Name und Benutzername sind erforderlich.',
'Geçerli bir e-posta adresi girin.':'Bitte gib eine gültige E-Mail-Adresse ein.','Geçerli bir e-posta adresi yaz.':'Bitte gib eine gültige E-Mail-Adresse ein.',
'Geçerli bir kullanıcı adı gir.':'Bitte gib einen gültigen Benutzernamen ein.','Geçersiz oyuncu kimliği.':'Ungültige Spieler-ID.',
'Form alanlarını kontrol et':'Überprüfe die Formularfelder','Hesabınız oluşturuluyor...':'Dein Konto wird erstellt...',
'Henüz kayıtlı kullanıcı yok.':'Noch keine registrierten Nutzer.','Giriş başarısız (kullanıcı yok)':'Anmeldung fehlgeschlagen (Nutzer nicht gefunden)',
'Gelen kutusunu ve spam klasörünü kontrol et.':'Prüfe deinen Posteingang und den Spam-Ordner.',
'Bağlantının süresi dolmuş. Giriş ekranından yeniden sıfırlama iste.':'Der Link ist abgelaufen. Fordere im Anmeldebildschirm ein neues Zurücksetzen an.',
'Hesabın kalıcı olarak silindi. Oyun yeniden başlatılıyor.':'Dein Konto wurde dauerhaft gelöscht. Das Spiel wird neu gestartet.',
'Bağlantı kurulamadı, tekrar dene.':'Verbindung fehlgeschlagen, bitte erneut versuchen.','Bağlantı yok, tekrar dene.':'Keine Verbindung, bitte erneut versuchen.',
'Bağlantı yok, sayfayı yenile.':'Keine Verbindung, lade die Seite neu.','Bağlantı yok. Sayfayı yenile.':'Keine Verbindung. Lade die Seite neu.',
'Bakiye değişti, tekrar dene':'Dein Guthaben hat sich geändert, bitte erneut versuchen',
'Bakiye düşülemedi (cüzdan hatası).':'Das Guthaben konnte nicht abgebucht werden (Geldbörsenfehler).',
'Cüzdan bakiyesi yetersiz':'Guthaben in der Geldbörse reicht nicht aus','Cüzdan işlemi başarısız.':'Die Geldbörsentransaktion ist fehlgeschlagen.',
'Ayrılma kaydedilemedi, tekrar dene.':'Dein Austritt konnte nicht gespeichert werden, bitte erneut versuchen.',
'Dil dosyası indirilemedi, bağlantını kontrol et.':'Die Sprachdatei konnte nicht geladen werden, prüfe deine Verbindung.',
'Aynı isimde birden çok oyuncu var, transfer yapılamadı.':'Es gibt mehrere Spieler mit diesem Namen; der Transfer war nicht möglich.',

'Aynı türde bir oylama zaten aktif. Bekleyin veya iptal edin.':'Eine Abstimmung dieser Art läuft bereits. Warte ab oder brich sie ab.',
'Bu oylamada zaten oy kullandın':'In dieser Abstimmung hast du bereits gewählt',
'Bu talebe zaten karar verilmiş.':'Über diese Anfrage wurde bereits entschieden.',
'Bu transfer zaten tamamlanmış.':'Dieser Transfer ist bereits abgeschlossen.','Bu ödülü zaten topladın.':'Diese Belohnung hast du bereits abgeholt.',
'Bu ilan sana ait değil.':'Dieses Angebot gehört nicht dir.','Bu gönderiyi silemezsin':'Diesen Beitrag kannst du nicht löschen',
'Bu istek mesajında kullanıcı ID yok':'In dieser Anfrage fehlt die Nutzer-ID',
'Bu item az önce başkası tarafından alındı.':'Diesen Gegenstand hat gerade jemand anderes gekauft.',
'Bu takım az önce başkası tarafından alındı.':'Dieses Team hat gerade jemand anderes gekauft.',
'Bu takımın artık bir sahibi var.':'Dieses Team hat jetzt einen Besitzer.',
'Bu takım satın alınmadı, satış yapılamaz.':'Dieses Team wurde nicht gekauft, es kann nicht verkauft werden.',
'Bu takımın kaptanı değilsin':'Du bist nicht der Kapitän dieses Teams',
'Bu takımın henüz manifestosu yazılmadı.':'Für dieses Team wurde noch kein Manifest verfasst.',
'Henüz manifesto yazılmadı':'Noch kein Manifest verfasst','Bu işlem sadece kaptana özeldir.':'Diese Aktion ist dem Kapitän vorbehalten.',
'Bu özelliği sadece kaptan ve yardımcı kaptan kullanabilir':'Diese Funktion können nur Kapitän und Vize-Kapitän nutzen',
'Bu teklifi kabul etme yetkin yok.':'Du darfst dieses Angebot nicht annehmen.',
'Bu oyuncu artık takımında değil.':'Dieser Spieler ist nicht mehr in deinem Team.',
'Bu oyuncu bu ülkenin uyruğunda değil':'Dieser Spieler besitzt nicht die Staatsangehörigkeit dieses Landes',
'Bu oyuncu yardımcı değil.':'Dieser Spieler ist kein Vertreter.','Bu oyuncu zaten kaptan.':'Dieser Spieler ist bereits Kapitän.',
'Bu oyuncu zaten yardımcı.':'Dieser Spieler ist bereits Vertreter.','Bu oyuncu zaten takımda':'Dieser Spieler ist bereits im Team',
'Bu oyuncu zaten ilk 11\'de':'Dieser Spieler steht bereits in der Startelf','Bu oyuncu zaten yedekte':'Dieser Spieler sitzt bereits auf der Bank',
'Bu oyuncu zaten oyundan çıktı':'Dieser Spieler wurde bereits ausgewechselt','Bu oyuncu oyundan çıktı (':'Dieser Spieler hat den Platz verlassen (',
'Bu oyuncunun bağlı bir kullanıcı hesabı yok, mesaj gönderilemez.':'Dieser Spieler hat kein verknüpftes Nutzerkonto, es kann keine Nachricht gesendet werden.',



'Bu sezon lig verisi bulunamadı':'Für diese Saison wurden keine Ligadaten gefunden',




'Geçmiş bir tarih seçemezsin':'Du kannst kein vergangenes Datum wählen',
'Bu slot kilitli. Önce slotu aç.':'Dieser Slot ist gesperrt. Schalte ihn zuerst frei.',
'Dolabın dolu. Önce bir item çıkar.':'Dein Spind ist voll. Nimm zuerst einen Gegenstand heraus.',
'Dolabında 10 item var. Önce bir item satışa çıkar.':'Du hast 10 Gegenstände im Spind. Biete zuerst einen zum Verkauf an.',
'Dolabında 10 item var (max kapasite). Yeni item satın almadan önce dolaptan bir item satışa çıkar veya pazarda sat.':
  'Du hast 10 Gegenstände im Spind (Höchstzahl). Bevor du einen neuen kaufst, biete einen Gegenstand aus dem Spind an oder verkaufe ihn auf dem Markt.',
'Bu yetenek için zaten aktif antrenman var!':'Für diese Fähigkeit läuft bereits eine Einheit!',
'Bu yetenek MAX seviyede (150).':'Diese Fähigkeit hat die MAX-Stufe erreicht (150).',
'Antrenman henüz bitmedi!':'Die Trainingseinheit ist noch nicht beendet!',
'Enerjin Doldu — Antrenman Zamanı':'Deine Energie ist voll — Zeit zu trainieren',
'Aktif yenilenebilir sözleşmen yok':'Du hast keinen verlängerbaren Vertrag',
'Bonservis bedeli bu oyuncu için fazla yüksek.':'Die Ablöse ist für diesen Spieler zu hoch.',
'Bir değer gir (1.000 - 500.000.000 €).':'Gib einen Wert ein (1.000 – 500.000.000 €).',



'Eşleşen kullanıcı bulunamadı.':'Kein passender Nutzer gefunden.',
'Henüz bir takımın yok. Önce takım satın al ya da bir takıma katıl.':'Du hast noch kein Team. Kaufe zuerst eines oder tritt einem bei.',
'Henüz paylaşım yapmadın.':'Du hast noch nichts gepostet.',
'Hesabın, takımın veya bir işlemle ilgili talebini yaz.':'Schreibe dein Anliegen zu deinem Konto, deinem Team oder einer Transaktion.',
'Hesabından para çekilmedi':'Von deinem Konto wurde kein Geld abgebucht',
'Elmaslar birkaç dakika içinde yatacak':'Die Diamanten werden in wenigen Minuten gutgeschrieben',
'Bu genelde birkaç dakika içinde kendiliğinden düzelir — mağaza sayfasını':'Das löst sich meist innerhalb weniger Minuten von selbst — die Shop-Seite',
'Hesap oluşturuldu ama oyuncu kaydın hazırlanamadı. Birkaç saniye sonra':'Das Konto wurde erstellt, aber dein Spielereintrag konnte nicht angelegt werden. In wenigen Sekunden',
'Inbox\'ı kontrol et — bazı mesajlar yanıt bekliyor':'Prüfe deinen Posteingang — einige Nachrichten warten auf Antwort',
'Haftalık turnuva sonuçlandı, sıralamayı gör':'Das Wochenturnier ist beendet — sieh dir die Rangliste an',


'1-2. Sıra: Son 16\'ya yükselir (Şampiyonlar yolu)':'Platz 1–2: Einzug ins Achtelfinale (Champions-Weg)',
'1-2. Sıra: Son 32\'ye yükselir (Convergence yolu)':'Platz 1–2: Einzug ins Sechzehntelfinale (Convergence-Weg)',
'1-2. Sıra: Son 32\'ye yükselir (Elite yolu)':'Platz 1–2: Einzug ins Sechzehntelfinale (Elite-Weg)',
'3-4. Sıra: Convergence Son 32\'ye düşer':'Platz 3–4: Abstieg ins Convergence-Sechzehntelfinale',
'3-4. Sıra: Elite Son 32\'ye düşer':'Platz 3–4: Abstieg ins Elite-Sechzehntelfinale',
'3-6. Sıra: Elenir (alt turnuva yok)':'Platz 3–6: ausgeschieden (kein tieferes Turnier)',
'8 grubun 1. ve 2.\'leri Son 16\'ya yükselir (16 takım). Final hariç tüm turlar çift maçlıdır (ev+deplasman, toplam skor).':
  'Die Ersten und Zweiten der 8 Gruppen ziehen ins Achtelfinale ein (16 Teams). Außer dem Finale werden alle Runden über zwei Spiele ausgetragen (Hin- und Rückspiel, Gesamtergebnis).',
'8 grubun ilk 2\'si Son 16\'ya yükselir. Her tur tek maç eleme (berabere durumunda penaltı).':
  'Die besten zwei der 8 Gruppen ziehen ins Achtelfinale ein. Jede Runde ist ein K.-o.-Spiel (bei Unentschieden Elfmeterschießen).',
'CON grupların 1-2\'leri (16) + ELI gruplarının 3-4\'leri (16) = 32 takım Son 32\'de buluşur. Final hariç tüm turlar çift maçlıdır.':
  'Die Gruppenersten und -zweiten der CON (16) plus die Dritt- und Viertplatzierten der ELI (16) ergeben 32 Teams im Sechzehntelfinale. Außer dem Finale werden alle Runden über zwei Spiele ausgetragen.',
'ELI grupların 1-2\'leri (16) + CHM gruplarının 3-4\'leri (16) = 32 takım Son 32\'de buluşur. Final hariç tüm turlar çift maçlıdır.':
  'Die Gruppenersten und -zweiten der ELI (16) plus die Dritt- und Viertplatzierten der CHM (16) ergeben 32 Teams im Sechzehntelfinale. Außer dem Finale werden alle Runden über zwei Spiele ausgetragen.',
'Her ülkenin Süper Lig 1. ve 2. sırası (32×2=64 takım)':'Die Plätze 1 und 2 der Superliga jedes Landes (32×2 = 64 Teams)',
'Her ülkenin Süper Lig 1. ve 2. sırası (32×2=64 → Play-Off → 32 takım)':'Die Plätze 1 und 2 der Superliga jedes Landes (32×2 = 64 → Play-off → 32 Teams)',
'Her ülkenin Süper Lig 3. ve 4. sırası (32×2=64 takım)':'Die Plätze 3 und 4 der Superliga jedes Landes (32×2 = 64 Teams)',
'Her ülkenin Süper Lig 3. ve 4. sırası (32×2=64 → PO1 → PO2 → 32 takım)':'Die Plätze 3 und 4 der Superliga jedes Landes (32×2 = 64 → PO1 → PO2 → 32 Teams)',
'Her ülkenin Süper Lig 5. ve 6. sırası (32×2=64 takım)':'Die Plätze 5 und 6 der Superliga jedes Landes (32×2 = 64 Teams)',
'Her ülkenin Süper Lig 5. ve 6. sırası (32×2=64 → PO1 → PO2 → 32 takım)':'Die Plätze 5 und 6 der Superliga jedes Landes (32×2 = 64 → PO1 → PO2 → 32 Teams)',
'Eleme turu fikstürü, grup aşaması tamamlandığında otomatik oluşturulacak.':'Der K.-o.-Spielplan wird automatisch erstellt, sobald die Gruppenphase beendet ist.',
'Gruplarını tamamlayan takımlar elemeye yükseldi. Rakipler, üst lig grupları bittikçe eşleştirilecek.':
  'Die Teams, die ihre Gruppen beendet haben, sind in die K.-o.-Runde eingezogen. Die Gegner werden ausgelost, sobald die Gruppen der höheren Stufen abgeschlossen sind.',
'EURO Cup sezon içinde kurulur.':'Der EURO Cup wird im Saisonverlauf aufgesetzt.','EURO Final & Sezon Sonu':'EURO-Finale & Saisonende',
'CHM Finali 🏆 · Lig Sonu':'CHM-Finale 🏆 · Ligaende','CON/ELI Grup Aşaması Sonu':'Ende der CON/ELI-Gruppenphase',
'Avrupa Play-off · Sezon Başı':'Europäische Play-offs · Saisonbeginn','Avrupa Yarı Final Sonrası':'Nach den europäischen Halbfinals',
'Avrupa kupalarına katıl':'Qualifiziere dich für die Europapokale','Avrupa kupasına katılmadı':'Hat an keinem Europapokal teilgenommen',
'Federasyon Seçimi · CON MD1':'Verbandswahl · CON MD1','Championship şampiyonu ol':'Werde Championship-Sieger',
'Convergence şampiyonu ol':'Werde Convergence-Sieger',
'Bu günlerde lig maçları oynanmaz. Takımlar transfer pazarı açık kalır;':'An diesen Tagen finden keine Ligaspiele statt. Der Transfermarkt für Teams bleibt geöffnet;',

'Ev sahibi maçlarda bilet geliri sağlayan taraftar kapasitesi. Süper Lig\'de €25/bilet, alt liglerde daha az.':
  'Die Zuschauerkapazität, die bei Heimspielen Ticketeinnahmen bringt. In der Superliga 25 € pro Ticket, in den unteren Ligen weniger.',
'Bilet satışı gelirlerini yüzdelik olarak artırır.':'Erhöht die Einnahmen aus dem Ticketverkauf prozentual.',
'Günlük 450 enerjiye ek, takımdaki tüm oyunculara bonus enerji sağlar.':'Gibt zusätzlich zu den täglichen 450 Energie allen Spielern im Team Bonusenergie.',
'Aynı anda kaç oyuncunun yetenek çalışabileceğini belirler.':'Legt fest, wie viele Spieler gleichzeitig eine Fähigkeit trainieren können.',
'Bu davet zorunludur — milli takım maçlarında oynamakla yükümlüsünüz.':'Diese Berufung ist verpflichtend — du musst in den Länderspielen auflaufen.',
'Adaylıktan çekilmek istediğinden emin misin? Çekildikten sonra tekrar aday olabilirsin (oylama başlamadan önce).':
  'Möchtest du deine Kandidatur wirklich zurückziehen? Danach kannst du erneut kandidieren (bevor die Abstimmung beginnt).',
'Bu botu takımdan çıkarmak istediğine emin misin?':'Möchtest du diesen Bot wirklich aus dem Team entfernen?',
'Ceza sahasında konumlanma':'Stellungsspiel im Strafraum','Ayakla Oyun Kurma':'Spielaufbau mit dem Fuß',
'Düdük çalındı, maç başladı!':'Der Anpfiff ertönt, das Spiel läuft!','Düdük çaldı! Maç sona erdi!':'Der Schlusspfiff! Das Spiel ist vorbei!',
'90 dakika bitti — sahadan final skoru!':'90 Minuten sind gespielt — das ist der Endstand!'
});

/* ── 21. dalga · maç anlatımı devamı, yetki uyarıları, hata metinleri ── */
Object.assign(window.I18N.de, {
'Devre bitti. Soyunma odası konuşmaları kritik olacak.':'Halbzeit. Die Ansprache in der Kabine wird entscheidend sein.',
'Defansın son müdahalesi kornere gitti.':'Die letzte Rettungstat der Abwehr endete im Eckball.',
'Direkten döndü! İsmail çok yakındı':'Pfostenschuss! Das war ganz knapp',
'Geç müdahale — İstanbul\'a sarı kart':'Zu spät gekommen — Gelbe Karte','Asist yaptı':'Legte das Tor auf',
'Boşta · Serbest Transfer':'Vereinslos · ablösefrei',
'Anladım, takım için değerlendiririm.':'Verstanden, ich prüfe das fürs Team.',
'Antrenmanda detaylı anlatırım.':'Im Training erkläre ich es ausführlich.',
'Antrenmandan sonra detaylı konuşalım.':'Lass uns nach dem Training in Ruhe reden.',
'Antrenmanlar yoğun ama keyifli.':'Die Einheiten sind hart, aber machen Spaß.',
'Bu konuda yönetimle görüşeceğim.':'Darüber spreche ich mit der Führung.',
'Bu konuyu sonra konuşalım istersen.':'Wenn du willst, reden wir später darüber.',
'Doğru söylüyorsun, üzerinde duracağım.':'Du hast recht, daran arbeite ich.',
'Düşüneyim, sonra dönerim sana.':'Ich denke darüber nach und melde mich.',
'Eyvallah, görüşmek üzere.':'Alles klar, bis bald.','Eyvallah, takım çalışması her şey.':'Alles klar — Teamarbeit ist alles.',
'Form üzerinde çalışıyorum, iyi gidiyor.':'Ich arbeite an meiner Form, es läuft gut.',
'Görüşün için teşekkürler, dikkate alacağım.':'Danke für deine Einschätzung, ich nehme sie mir zu Herzen.',

'⏰ Maç başlamayı bekliyor...':'⏰ Warten auf den Anpfiff...',
'🚀 Maç yeni başladı, takımlar tempoyu yakalıyor.':'🚀 Das Spiel hat gerade begonnen, die Teams finden ihren Rhythmus.',
'⚽ İlk yarı — temkin ve gözlem dönemi.':'⚽ Erste Halbzeit — eine vorsichtige, abwartende Phase.',
'🔥 İlk yarı sonu yaklaşıyor, baskılar artıyor.':'🔥 Das Ende der ersten Halbzeit naht, der Druck wächst.',
'İlk 45 dakika tamamlandı.':'Die ersten 45 Minuten sind gespielt.',
'📢 İLK YARI BİTTİ. Devre arası başladı.':'📢 HALBZEIT. Die Pause hat begonnen.',
'☕ Devre arası — oyuncular dinleniyor.':'☕ Halbzeit — die Spieler erholen sich.',
'⚡ İkinci yarı — taktiksel hamleler yapılıyor.':'⚡ Zweite Halbzeit — es werden taktische Wechsel vorgenommen.',
'🎯 Son düzlük — her saniye değerli.':'🎯 Die Schlussphase — jede Sekunde zählt.',
'🏁 MAÇ BİTTİ. Hakem son düdüğü çaldı.':'🏁 ABPFIFF. Der Schiedsrichter hat das Spiel beendet.',
'⏰ Eşitlik bozulmadı! Uzatma devreleri başlıyor.':'⏰ Immer noch unentschieden! Die Verlängerung beginnt.',
'⏰ UZATMA BAŞLIYOR! 90 dakika yetmedi, 30 dakika daha oynanacak.':'⏰ VERLÄNGERUNG! 90 Minuten reichten nicht — es folgen weitere 30.',
'🔃 Uzatmanın 1. devresi bitti, takımlar saha değiştiriyor.':'🔃 Die erste Hälfte der Verlängerung ist vorbei, die Teams wechseln die Seiten.',
'🎯 Maç penaltı atışlarına gitti! Şimdi kalbi olan kazanır.':'🎯 Es geht ins Elfmeterschießen! Jetzt entscheiden die Nerven.',
'🎯 PENALTI ATIŞLARI! Uzatmalar da yetmedi, kazananı noktadan vuruşlar belirleyecek!':
  '🎯 ELFMETERSCHIESSEN! Auch die Verlängerung brachte keine Entscheidung — jetzt entscheidet der Punkt!',
'🚨 Ceza sahasında faul — PENALTI':'🚨 Foul im Strafraum — ELFMETER',
'İki şehir takımı sahada!':'Zwei Stadtrivalen auf dem Platz!',
'Top ceza sahasında kaldı, ikinci top mücadelesi':'Der Ball bleibt im Strafraum — Gerangel um den zweiten Ball',
'Çizgi değiştiren toplar':'Bälle, die die Richtung ändern','ceza sahasında bitirdi.':'schloss im Strafraum ab.',
'kafayı vurdu, top ağlarda!':'köpfte ein, der Ball ist im Netz!',
'denedi ve tuttu — muhteşem gol!':'versuchte es — und es sitzt: ein großartiges Tor!',
'denedi, top yandan dışarı çıktı.':'versuchte es, der Ball ging am Tor vorbei.',
'direği vurdu! Şansına küstü.':'traf den Pfosten! Kein Glück.',
'kaçırdı — çok net pozisyondu!':'vergab — das war eine hundertprozentige Chance!',
'vurdu, top üstten auta gitti.':'schoss, der Ball flog über die Latte.',
'şutu savunma bloke etti':'die Abwehr blockte den Schuss',
'ağları buldu ama ofsayt bayrağı kalktı — gol iptal.':'traf ins Netz, doch die Fahne ging hoch — das Tor zählt nicht.',
'ikinci sarıdan kırmızı gördü!':'sah Gelb-Rot!','İkinci sarı — oyundan atıldı':'Zweite Gelbe — Platzverweis',
'kırmızı kart gördü — takımı 10 kişi kaldı.':'sah Rot — sein Team spielt nur noch zu zehnt.',
'hak sakatlık değişikliğine gitti':'musste verletzungsbedingt ausgewechselt werden',
'uçtu ve topu çeldi — büyük kurtarış!':'flog hin und lenkte den Ball ab — eine große Parade!',
'kale vuruşunu kullanıyor.':'führt den Abstoß aus.','korner vuruşunu kullanacak.':'wird die Ecke ausführen.',
'serbest vuruşu kullanacak.':'wird den Freistoß ausführen.','serbest vuruşu direkt gole çevirdi!':'verwandelte den Freistoß direkt!',
'taç atışını kullanıyor.':'führt den Einwurf aus.','frikiği yandan auta gitti':'der Freistoß ging am Tor vorbei',
'frikiği üstten auta gitti':'der Freistoß ging über das Tor',
'frikiğini kaleci kornere çeldi':'der Torwart lenkte den Freistoß zur Ecke',
'frikiğini kaleci kucakladı':'der Torwart fing den Freistoß','frikiğini kaleci çeldi, top oyunda':'der Torwart wehrte den Freistoß ab, der Ball ist im Spiel',
'penaltıyı gole çevirdi.':'verwandelte den Elfmeter.','penaltıyı ortadan yumuşacık attı':'lupfte den Elfmeter sanft in die Mitte',
'penaltıyı yandan dışarı attı':'setzte den Elfmeter neben das Tor','penaltıyı üstten dışarı attı':'jagte den Elfmeter über das Tor',
'penaltısı direğe çarptı':'der Elfmeter traf den Pfosten','penaltısını kaleci kurtardı':'der Torwart hielt den Elfmeter',
'penaltısını kaleci çeldi':'der Torwart wehrte den Elfmeter ab',
'Tek başına Şahin direkten döndürdü':'hielt ihn allein heraus — an den Pfosten',
'formasını gururla taşıyın!':'trage das Trikot mit Stolz!',

'⚖️ Dengeli: Normal hücum/savunma dağılımı.':'⚖️ Ausgeglichen: normale Verteilung zwischen Angriff und Abwehr.',
'🗡️ Hücum: Daha fazla gol şansı, savunma açık. Kart riski +.':'🗡️ Offensiv: mehr Torchancen, die Abwehr steht offen. Kartenrisiko +.',
'🔥 Aşırı Hücum: Maksimum saldırı, çok riskli. Kart + sakatlık ihtimali +++.':
  '🔥 Brechstange: maximaler Angriff, sehr riskant. Karten- und Verletzungsrisiko +++.',
'🛡️ Defansif: Az gol yeme, düşük kart riski. Atak çok sınırlı.':
  '🛡️ Defensiv: weniger Gegentore, geringes Kartenrisiko. Der Angriff ist stark eingeschränkt.',
'💡 Strateji değişiklikleri direkt motora etki eder':'💡 Strategieänderungen wirken direkt auf die Spiel-Engine',
'⚡ Süper ilerliyorsun! Antrenmana devam.':'⚡ Du machst super Fortschritte! Trainiere weiter.',
'🚀 Harika bir başlangıç! Devam et, yükselişin başladı.':'🚀 Ein toller Start! Mach weiter, dein Aufstieg hat begonnen.',
'🔥 Süper performans! Takımının yıldızı oluyorsun.':'🔥 Starke Leistung! Du wirst zum Star deines Teams.',
'⭐ Mükemmel! Profesyonel seviyeye çok yakınsın.':'⭐ Ausgezeichnet! Du bist ganz nah am Profiniveau.',
'🏆 İnanılmaz! Top oyunculardan birisin.':'🏆 Unglaublich! Du gehörst zu den besten Spielern.',
'👑 Efsane oluyorsun! Sahanın hakimi sensin.':'👑 Du wirst zur Legende! Der Platz gehört dir.',
'💎 SEN BİR EFSANESİN! Tüm dünya seni izliyor.':'💎 DU BIST EINE LEGENDE! Die ganze Welt sieht dir zu.',
'Yapışkan Tutuş Eldiveni':'Griffhandschuhe',

'🔒 Sadece kaptan forma numarası değiştirebilir.':'🔒 Nur der Kapitän kann Trikotnummern ändern.',
'🔒 Sadece kaptan oyuncu kovabilir.':'🔒 Nur der Kapitän kann Spieler freistellen.',
'🔒 Sadece kaptan oyuncu satışa çıkarabilir.':'🔒 Nur der Kapitän kann Spieler zum Verkauf anbieten.',
'🔒 Sadece kaptan oyuncu transfer edebilir.':'🔒 Nur der Kapitän kann Spieler verpflichten.',
'🔒 Sadece kaptan yardımcı atayabilir.':'🔒 Nur der Kapitän kann Vertreter ernennen.',
'🔒 Sadece kaptan ve yardımcı kaptan bağış yapabilir.':'🔒 Nur Kapitän und Vize-Kapitän können spenden.',
'🔒 Sadece kaptan ve yardımcı kaptan tesis geliştirebilir.':'🔒 Nur Kapitän und Vize-Kapitän können Anlagen ausbauen.',
'🔒 Sadece kaptan/yardımcı kaptan teklif sunabilir.':'🔒 Nur Kapitän oder Vize-Kapitän können Angebote abgeben.',
'🔒 Sadece Teknik Direktör değiştirebilir':'🔒 Nur der Trainer kann das ändern',
'⚠️ Sadece kaptan forma rengini değiştirebilir.':'⚠️ Nur der Kapitän kann die Trikotfarben ändern.',
'⚠️ Sadece kaptan veya yardımcı kaptan düzenleyebilir.':'⚠️ Nur Kapitän oder Vize-Kapitän können das bearbeiten.',
'⚠️ Sadece kaptan veya yardımcı kaptan şartları belirleyebilir.':'⚠️ Nur Kapitän oder Vize-Kapitän können die Kriterien festlegen.',
'👁️ İzleyici modu — bu takımda değişiklik yapamazsın':'👁️ Zuschauermodus — an diesem Team kannst du nichts ändern',
'👁️ İzleyici modu — taktik yalnızca federasyon başkanı ve yardımcılarında':
  '👁️ Zuschauermodus — die Taktik bestimmen nur der Verbandspräsident und seine Vertreter',
'🔒 Oylama başladı, başvuru kapalı':'🔒 Die Abstimmung läuft, Bewerbungen sind geschlossen',
'🔒 Oylama başladığı için çekilemezsin':'🔒 Da die Abstimmung läuft, kannst du dich nicht zurückziehen',
'🔒 Oyunu zaten verdin — değiştirilemez':'🔒 Du hast bereits abgestimmt — das ist nicht änderbar',
'⭐ Aday oldun! Sonraki seçimde listede yer alacaksın':'⭐ Du kandidierst! Bei der nächsten Wahl stehst du auf der Liste',
'🗳️ Sonraki Sezon Adayları':'🗳️ Kandidaten der nächsten Saison',
'Yeterli katılım olmadı (en az 2 oy gerekli).':'Zu geringe Beteiligung (mindestens 2 Stimmen erforderlich).',
'Ülke Sıralaması — Kurallar':'Länderrangliste — Regeln',
'📋 Championship Grup Aşaması Kuralları':'📋 Regeln der Championship-Gruppenphase',
'📋 Convergence Grup Aşaması Kuralları':'📋 Regeln der Convergence-Gruppenphase',
'📋 Elite Grup Aşaması Kuralları':'📋 Regeln der Elite-Gruppenphase',
'🏆 En İyi 50 Oyuncu — seviye (level) sırasıyla':'🏆 Top 50 Spieler — nach Level',
'⭐ Yetenek puanına göre sıralı':'⭐ Nach Fähigkeitspunkten sortiert',
'⚡ Antrenman enerjisine göre sıralı (eşitlikte yetenek)':'⚡ Nach Trainingsenergie sortiert (bei Gleichstand die Fähigkeit)',
'📊 Maç reytingine göre sıralı (eşitlikte yetenek)':'📊 Nach Spielnote sortiert (bei Gleichstand die Fähigkeit)',
'🏆 Takımın bu sezon Avrupa turnuvasına hak kazanamadı. Lig sıralamanı yükselt!':
  '🏆 Dein Team hat sich diese Saison nicht für Europa qualifiziert. Verbessere deine Ligaplatzierung!',
'Yeni Sezon Fikstürleri Belirleniyor 📋':'Die Spielpläne der neuen Saison werden erstellt 📋',
'Yeni takıma transfer (TM)':'Transfer zu einem neuen Team (TM)',
'Yeni bir mesaj aldın, tıkla oku':'Du hast eine neue Nachricht — tippe zum Lesen',

'Transfer hakkında yanıtla...':'Zum Transfer antworten...','Transfer tamamlanamadı.':'Der Transfer konnte nicht abgeschlossen werden.',
'Teslim edilemedi, elmasların iade edildi.':'Konnte nicht geliefert werden; deine Diamanten wurden erstattet.',
'Bu eşyanın stoğu tükendi.':'Dieser Gegenstand ist ausverkauft.',
'Stok kontrol edilemedi, tekrar dene.':'Der Bestand konnte nicht geprüft werden, versuch es erneut.',
'Ürün dolabına konamadı, ilan açık bırakıldı.':'Der Gegenstand konnte nicht in deinen Spind gelegt werden; das Angebot blieb offen.',
'Test maçı başlatılamadı:':'Das Testspiel konnte nicht gestartet werden:',
'Test maçı için takım bulunamadı.':'Für das Testspiel wurde kein Team gefunden.',
'Yedek dolu (7) — önce yedekten birini çıkar':'Die Bank ist voll (7) — nimm zuerst jemanden herunter',
'Zaten bir takımda değilsin.':'Du bist in keinem Team mehr.','Yetersiz elmas — bütçen değişti.':'Nicht genug Diamanten — dein Budget hat sich geändert.',
'Yetersiz Diamond! Mevki değişimi 500 💎.':'Nicht genug Diamanten! Ein Positionswechsel kostet 500 💎.',
'İmza bedeli fazla yüksek.':'Das Handgeld ist zu hoch.','İki şifre birbirini tutmuyor.':'Die beiden Passwörter stimmen nicht überein.',
'Şifre en az 6 karakter olmalı.':'Das Passwort muss mindestens 6 Zeichen lang sein.',
'Şifre en az 8 karakter olmalı.':'Das Passwort muss mindestens 8 Zeichen lang sein.',
'Şifren güncellendi. Yeni şifrenle giriş yapabilirsin.':'Dein Passwort wurde aktualisiert. Du kannst dich mit dem neuen anmelden.',
'Şimdilik e-posta ile giriş yapabilir sin.':'Vorerst kannst du dich per E-Mail anmelden.',
'Şimdilik e-posta ile giriş yapabilirsin.':'Vorerst kannst du dich per E-Mail anmelden.',
'ile giriş yakında aktif olacak.':'-Anmeldung wird bald verfügbar sein.',
'Önce e-posta adresini yaz, sonra "Şifremi Unuttum" a bas.':'Gib zuerst deine E-Mail-Adresse ein und tippe dann auf „Passwort vergessen“.',
'Önce giriş yapman gerekiyor.':'Du musst dich zuerst anmelden.','⚠️ Önce giriş yapman gerekiyor.':'⚠️ Du musst dich zuerst anmelden.',
'Önce bir takıma katılmalısın.':'Du musst zuerst einem Team beitreten.','Önce bir takıma sahip olmalısın.':'Du musst zuerst ein Team besitzen.',
'Önce mevcut takımdan ayrıl, sonra istek gönderebilirsin.':'Verlasse zuerst dein aktuelles Team, dann kannst du eine Anfrage senden.',
'⚠️ Önce mevcut takımdan ayrıl, sonra istek gönderebilirsin.':'⚠️ Verlasse zuerst dein aktuelles Team, dann kannst du eine Anfrage senden.',
'İstek yapan kullanıcı sistemde yok':'Der anfragende Nutzer existiert nicht',
'İlanını kaldırmak istediğine emin misin? Takımın hala senin olacak.':'Möchtest du dein Angebot wirklich entfernen? Das Team bleibt weiterhin deins.',
'Çok hızlı mesaj gönderiyorsun, biraz bekle.':'Du sendest zu schnell Nachrichten — warte einen Moment.',
'Çok sık denendi. Birkaç dakika sonra tekrar dene.':'Zu viele Versuche. Versuch es in ein paar Minuten erneut.',
'Ödeme sağlayıcısına bağlanılamadı.':'Es konnte keine Verbindung zum Zahlungsanbieter hergestellt werden.',
'Ödeme sistemi henüz yapılandırılmadı.':'Das Zahlungssystem ist noch nicht eingerichtet.',
'Ödeme yapılamadı, tekrar dene.':'Zahlung fehlgeschlagen, bitte erneut versuchen.',
'⚠️ Ödeme penceresi açılamadı.':'⚠️ Das Zahlungsfenster konnte nicht geöffnet werden.',
'⚠️ Ödeme tamamlanamadı.':'⚠️ Die Zahlung konnte nicht abgeschlossen werden.','⏳ Ödemen kontrol ediliyor…':'⏳ Deine Zahlung wird geprüft…',
'Ödül toplama penceresi kapalı.':'Das Fenster zur Belohnungsabholung ist geschlossen.','🎁 Ödül toplamaya kalan:':'🎁 Verbleibende Zeit zum Abholen:',
'⚠️ Antrenman kaydı sunucuya yazılamadı':'⚠️ Der Trainingseintrag konnte nicht auf dem Server gespeichert werden',
'⚠️ Değişiklik sunucuya iletilemedi':'⚠️ Die Änderung konnte nicht an den Server übermittelt werden',
'⚠️ Bu talep zaten karar verilmiş':'⚠️ Über diese Anfrage wurde bereits entschieden',
'⚠️ Kasa modülü yüklenemedi.':'⚠️ Das Kassenmodul konnte nicht geladen werden.',
'⚠️ Satış ekranı açılamadı:':'⚠️ Der Verkaufsbildschirm konnte nicht geöffnet werden:',
'⚠️ Takıma katılınamadı, tekrar dene.':'⚠️ Der Beitritt ist fehlgeschlagen, bitte erneut versuchen.',
'⚠️ Tarih ve saat seçmelisin.':'⚠️ Du musst Datum und Uhrzeit wählen.',
'⚠️ Sezon maaşı hesaplanamadı — oyuncu seviyesi geçersiz':'⚠️ Das Saisongehalt konnte nicht berechnet werden — ungültiges Spielerlevel',
'⚠️ En az birini (€ veya 💎) 0\'dan büyük belirle.':'⚠️ Setze mindestens einen der Werte (€ oder 💎) über 0.',
'⚠️ En fazla 3 yardımcı kaptan olabilir.':'⚠️ Es kann höchstens 3 Vize-Kapitäne geben.',
'⛔ Değer 1.000 € ile 500.000.000 € arasında olmalı.':'⛔ Der Wert muss zwischen 1.000 € und 500.000.000 € liegen.',
'❌ Gönderi paylaşılamadı, tekrar dene':'❌ Der Beitrag konnte nicht veröffentlicht werden, bitte erneut versuchen',

'❌ Oyuncu bilgisi okunamadı':'❌ Die Spielerdaten konnten nicht gelesen werden',
'❌ Oyuncu verisi bulunamadı':'❌ Spielerdaten nicht gefunden','❌ Takım verisi bulunamadı':'❌ Teamdaten nicht gefunden'
});

/* ── 22. dalga · bildirim gövdeleri, yetenek adları, kaleci anlatımı ── */
Object.assign(window.I18N.de, {
'❌ Takip işlemi kaydedilemedi':'❌ Das Folgen konnte nicht gespeichert werden',
'❌ Kasadan elmas düşülemedi.':'❌ Die Diamanten konnten nicht von der Kasse abgebucht werden.',
'❌ Satın alma sırasında bir hata oluştu.':'❌ Beim Kauf ist ein Fehler aufgetreten.',
'❌ Bağlantı yok, tekrar dene':'❌ Keine Verbindung, bitte erneut versuchen',
'⚠️ Bağlantı yok, tekrar dene.':'⚠️ Keine Verbindung, bitte erneut versuchen.',
'⚠️ Bağlantı yok, sayfayı yenile.':'⚠️ Keine Verbindung, lade die Seite neu.',

'✉️ Davet gönderildi! Karşı takım kaptanının cevabı bekleniyor…':'✉️ Einladung gesendet! Wir warten auf die Antwort des gegnerischen Kapitäns…',
'📨 Katılım İsteği Gönder':'📨 Beitrittsanfrage senden','✅ Onaylandı — Sözleşme imzalandı':'✅ Genehmigt — Vertrag unterschrieben',
'✅ Oyun kaydedildi:':'✅ Stimme gespeichert:','✅ Piyasa değeri güncellendi:':'✅ Marktwert aktualisiert:',
'✅ İlan geri alındı, ürün dolabında.':'✅ Angebot zurückgezogen, der Gegenstand liegt in deinem Spind.',
'💶 Piyasa değeri oyun tarafından belirlenir, değiştirilemez.':'💶 Der Marktwert wird vom Spiel festgelegt und ist nicht änderbar.',
'💡 Dolaptan item sürükleyerek bu slota bırak':'💡 Zieh einen Gegenstand aus dem Spind in diesen Slot',
'💡 Item\'i çıkarmak için dolaba sürükle':'💡 Zum Ablegen zieh ihn zurück in den Spind',
'👑 Bir oyuncunun kartını aç → "Kaptan Yap" ile yetkiyi devret.':'👑 Öffne die Karte eines Spielers → übergib die Befugnisse mit „Zum Kapitän machen“.',
'👑 Takım Sahibi · Kontrat Yok':'👑 Teambesitzer · kein Vertrag','🚫 Takımsız · Yeni başlangıç':'🚫 Ohne Team · Neuanfang',
'🆓 Boşta · Serbest Transfer':'🆓 Vereinslos · ablösefrei',
'· Oyuncu profilini incelemek için tıkla':'· Tippe, um das Spielerprofil anzusehen',
'· Oyuncuya tıklayarak milli takıma davet edebilirsin':'· Tippe einen Spieler an, um ihn in die Nationalmannschaft zu berufen',
'sonraki transfer dönemi':'nächstes Transferfenster',
'sözleşme süren dolduğu için':'weil dein Vertrag ausgelaufen ist',
'takım maaş ödemesini yapamadığı için':'weil das Team die Gehälter nicht zahlen konnte',
'yenileme reddedildiği için':'weil die Verlängerung abgelehnt wurde',
'sezon bitti, ilk ödeme yeni sezonda':'die Saison ist vorbei, die erste Zahlung folgt in der neuen Saison',
'yardımcı kaptan yapıldı':'wurde zum Vize-Kapitän ernannt',
'milli takıma alındı (kadro değişti)':'wurde in die Nationalmannschaft berufen (Kader geändert)',
'takımı sattı/ayrıldı':'hat das Team verkauft / verlassen',
'Yaşadığın sorunu, hatayı veya kural ihlalini yaz. Mümkünse takım/oyuncu adı ekle.':
  'Beschreibe das Problem, den Fehler oder den Regelverstoß. Nenne nach Möglichkeit den Team- oder Spielernamen.',
'Yeniden paylaşım şu an kullanılamıyor':'Das erneute Teilen ist derzeit nicht verfügbar',
'Şu an takımımla mutluyum aslında.':'Ehrlich gesagt bin ich mit meinem Team zufrieden.',
'İyi soru, biraz düşüneyim.':'Gute Frage — lass mich kurz nachdenken.',
'Çok teşekkür ederim, motive oldum!':'Vielen Dank, das motiviert mich!',
'aynı e-posta ile GİRİŞ YAP. Sorun sürerse destekle iletişime geç.':'MELDE DICH mit derselben E-Mail an. Besteht das Problem weiter, wende dich an den Support.',
'— Aynı e-posta ile giriş yapmayı dene.':'— Versuch, dich mit derselben E-Mail anzumelden.',
'yenileyip bakabilirsin. Yine olmazsa Ayarlar → Geri Bildirim üzerinden':'neu laden und nachsehen. Klappt es dann immer noch nicht, nutze Einstellungen → Feedback',

'Refleks':'Reflexe','Top Tutma':'Ballsicherheit','Degaj':'Abschläge','Konsantrasyon':'Konzentration','Markaj':'Deckung',
'Blok':'Blocken','Bitiricilik':'Abschlussstärke','Alan Kapatma':'Räume schließen','Ayakta Kalma':'Standfestigkeit',
'Geriden Pas':'Spielaufbau von hinten','Karar Verme':'Entscheidungsfindung','Savunma Pozisyonu':'Defensives Stellungsspiel',
'Teknik Beceri':'Technik','Top Kontrol':'Ballkontrolle','Uzun Pas':'Langer Pass',
'Havadaki toplar':'Bälle in der Luft','Topu tutma kalitesi':'Qualität beim Fangen','Topu kontrol etme':'den Ball kontrollieren',
'Teknik yetenek':'technische Fähigkeit','Rakipten top kapma':'dem Gegner den Ball abnehmen',
'Dar alanda pas kalitesi':'Passqualität auf engem Raum','Oyun ritmini kontrol':'das Spieltempo steuern',
'Pozisyon dengesi':'Positionsbalance',
'Penaltı Ustası Eldiveni':'Elfmeterkiller-Handschuhe','Profesyonel Maç Eldiveni':'Profi-Spielhandschuhe',
'Reaksiyon Eldiveni':'Reaktionshandschuhe','Refleks Eldiveni':'Reflexhandschuhe','Markaj Eldiveni':'Deckungshandschuhe',
'Hafif Bileklik':'Leichtes Armband','Hafif Krampon':'Leichte Schuhe','Stoper Kramponu':'Innenverteidiger-Schuhe',
'Kompresyon Forma':'Kompressionsshirt','Liderlik Rozeti':'Führungsabzeichen','Mental':'Mental','Oyun Kurucu':'Spielmacher',
'Item':'Gegenstände','Galip':'Sieger','Koleksiyoner':'Sammler','Milli Gurur':'Nationalstolz',
'COMMON':'COMMON','PRO':'PRO','LİGİM':'MEINE LIGA','MAÇ YOK':'KEIN SPIEL','Geçmiş':'Vergangenheit','İleri':'Vor',
'Devam':'Weiter','Dolap Dolu!':'Spind voll!','Kadroya Al':'In den Kader',
'Milli Takım Sıralaması — Kurallar':'Nationalmannschafts-Rangliste — Regeln','Oyuncu Sıralaması — Kurallar':'Spieler-Rangliste — Regeln',
'Takım Sıralaması — Kurallar':'Team-Rangliste — Regeln','Onay servisi yanıt vermedi':'Der Bestätigungsdienst antwortete nicht',
'Oyuncu seviyesi geçersiz, sayfayı yenile.':'Ungültiges Spielerlevel, lade die Seite neu.','Oyunu Onayla':'Stimme bestätigen',
'Sayfayı yenileyip tekrar deneyin':'Lade die Seite neu und versuch es erneut',
'Sözleşme süresi 1-5 sezon arasında olmalı.':'Die Vertragslaufzeit muss zwischen 1 und 5 Saisons liegen.',
'Yetersiz Diamond':'Nicht genug Diamanten','Zaten Sahipsin':'Besitzt du bereits','📈 Aktif':'📈 Aktiv',

'Kulübünle sözleşmen sezon sonunda sona eriyor.':'Dein Vertrag mit dem Verein läuft am Saisonende aus.',
'sözleşmesini yenilemek istiyor.':'möchte den Vertrag verlängern.','kaptanı yenileme talebini ONAYLADI.':'der Kapitän hat die Verlängerungsanfrage GENEHMIGT.',
'ile sözleşmen başarıyla yenilendi.':'dein Vertrag wurde erfolgreich verlängert.','ile sözleşmeni yenilemedin.':'hast du deinen Vertrag nicht verlängert.',
'takımına katılma isteği gönderdin.':'du hast eine Beitrittsanfrage gesendet.',
'takımına şartlarla katılma isteği gönderdin.':'du hast eine Beitrittsanfrage mit Bedingungen gesendet.',
'adlı oyuncu takımına katılmak istiyor.':'möchte deinem Team beitreten.',', takımına katılma isteğini reddetti.':'hat deine Beitrittsanfrage abgelehnt.',
'bonservis kasasına aktarıldı.':'die Ablöse wurde in die Kasse überwiesen.','Önerdiği şartlar:':'Die vorgeschlagenen Bedingungen:',
'Kazandığın bonuslar:':'Deine verdienten Boni:','Kazandığın ödülü henüz almadın.':'Du hast deine Belohnung noch nicht abgeholt.',
'Performansın karşılığını buluyor.':'Deine Leistung zahlt sich aus.',
'Daha iyi bir teklif arıyorsan transfer yapabilirsin.':'Wenn du ein besseres Angebot suchst, kannst du wechseln.',
'İyi maçlar!':'Viel Spaß bei den Spielen!','Yeni yarış Cuma 17:00\'da başlayacak. Bol şans!':'Das neue Rennen startet am Freitag um 17:00. Viel Glück!',
'Kaptan veya yardımcı kaptan olarak onaylayabilir veya reddedebilirsin.':'Als Kapitän oder Vize-Kapitän kannst du zustimmen oder ablehnen.',
'Kaptan veya yardımcı kaptan onaylarsa sözleşme imzalanacak. Yanıt geldiğinde bilgilendirileceksin.':
  'Stimmt der Kapitän oder Vize-Kapitän zu, wird der Vertrag unterschrieben. Du wirst über die Antwort informiert.',
'Takım yönetimi (kaptan ve yardımcı kaptanlar) isteğini değerlendirip yanıt verecek. Yanıt geldiğinde mesajlarına bildirim düşecek.':
  'Die Teamführung (Kapitän und Vize-Kapitäne) prüft deine Anfrage und antwortet. Du erhältst dann eine Benachrichtigung in deinen Nachrichten.',
'Bu süreçte başka takımları görüntülemeye veya başka takımlara da istek göndermeye devam edebilirsin.':
  'In der Zwischenzeit kannst du weiter andere Teams ansehen und auch ihnen Anfragen senden.',
'Kadroda oyuncunun kondisyonu kritik seviyede (%30 altı).':'Ein Spieler im Kader ist in kritischer Verfassung (unter 30 %).',
'Not: Bot oyuncuların maaşı 0 €\'dur, sezonluk ödeme listesine eklenmez.':'Hinweis: Bot-Spieler haben ein Gehalt von 0 € und stehen nicht auf der Saisonzahlungsliste.',

'• Artık takımdan istediğin an ayrılabilirsin':'• Du kannst das Team jetzt jederzeit verlassen',
'• Artık takımdan istediğin an ayrılabilirsin (Finans/Profil sayfasından)':'• Du kannst das Team jetzt jederzeit verlassen (über die Finanz-/Profilseite)',
'• Başka takımlardan teklif gelebilir':'• Andere Teams können dir ein Angebot machen',
'• Güncel piyasa değerin: üzeri':'• Dein aktueller Marktwert: darüber',
'• Hediyeni Etkinlik > Görevler ekranından al.':'• Hol dein Geschenk unter Events > Aufgaben ab.',
'• Kaptan veya yardımcı kaptan yeni sözleşme teklifi sunabilir':'• Der Kapitän oder Vize-Kapitän kann dir einen neuen Vertrag anbieten',
'• Karar verildiğinde inbox\'una bildirim gelir.':'• Sobald entschieden ist, erhältst du eine Nachricht im Posteingang.',
'• Maaşın hâlâ ödeniyor — yenileme yapana kadar mevcut şartlarla devam edersin':
  '• Dein Gehalt wird weiter gezahlt — bis zur Verlängerung gelten die aktuellen Bedingungen',
'• Mevcut maaş:':'• Aktuelles Gehalt:','• Onaylarsan: yeni maaşla devam':'• Bei Zustimmung: weiter mit dem neuen Gehalt',
'• Reddedersen: oyuncu ilk maaşa düşer + ayrılma serbestliği kazanır':
  '• Bei Ablehnung: Der Spieler fällt auf das Anfangsgehalt zurück und darf gehen',
'• Sezon Maaşı:':'• Saisongehalt:',

'Kaleci ayağıyla kurtardı':'Der Torwart parierte mit dem Fuß','Kaleci kafa vuruşunu kurtardı':'Der Torwart hielt den Kopfball',
'Kaleci sağ köşede son anda yetişti':'Der Torwart kam im rechten Eck gerade noch hin',
'Kaleci yumrukla uzaklaştırdı':'Der Torwart faustete den Ball weg','Kaleci çıkıp topu kucakladı':'Der Torwart kam heraus und fing den Ball',
'Kaleyle karşı karşıya kalan':'allein vor dem Tor','Kafa vuruşu yandan auta gitti':'Der Kopfball ging am Tor vorbei',
'Kafa vuruşu üstten auta gitti':'Der Kopfball ging über das Tor','Savunma kafayla uzaklaştırdı':'Die Abwehr köpfte den Ball weg',
'Savunmacı çizgide çıkardı!':'Der Verteidiger klärte auf der Linie!','Orta ilk adamda kesildi':'Die Flanke wurde am ersten Pfosten abgefangen',
'Orta çok uzun, top auta gitti':'Die Flanke geriet zu lang, der Ball ging ins Aus',
'Tehlikeli bölgeden serbest vuruş kazanıldı!':'Ein Freistoß aus gefährlicher Position!',
'MUHTEŞEM GOL! Tribünler çılgına döndü!':'WAS FÜR EIN TOR! Die Ränge rasten aus!',
'Kırmızı kart — oyundan atıldı':'Rote Karte — Platzverweis','Sarı kart! Ankara oyuncusu uyarıldı':'Gelbe Karte! Der Spieler wurde verwarnt',
'Sezon sona erdi — yeni fikstürler oluşturuldu':'Die Saison ist beendet — neue Spielpläne wurden erstellt',
'Sıradaki maçın hazırlanıyor, kadronu kontrol et':'Dein nächstes Spiel wird vorbereitet — prüfe deinen Kader',
'Sezon öncesi son hazırlık — stadyum ve antrenman merkezini geliştir':'Letzte Vorbereitung vor der Saison — bau Stadion und Trainingszentrum aus',
'Kura bekleniyor — fikstür belli olunca burada görünecek.':'Warten auf die Auslosung — der Spielplan erscheint hier, sobald er feststeht.',
'Sıralama sezon sonunda kesinleşir':'Die Tabelle wird am Saisonende endgültig',
'Sezon ortalama maç reytingleri':'Durchschnittliche Spielnoten der Saison',

'Otomatik hesaplanan değer':'Automatisch berechneter Wert','Kaptan tarafından belirlendi':'Vom Kapitän festgelegt',
'Standart iyileşme süresi':'Standard-Genesungsdauer',
'Sakatlık iyileşme süresini kısaltır. Her seviye %5 daha hızlı iyileşme sağlar.':
  'Verkürzt die Genesungsdauer nach Verletzungen. Jedes Level bringt 5 % schnellere Heilung.',
'Takımda başkan dahil bulunabilecek maksimum oyuncu sayısı.':'Die maximale Spielerzahl im Team, den Präsidenten eingeschlossen.',
'Takımın felsefesi, hedeflerini ve değerlerini düzenleyebilirsin':'Du kannst die Philosophie, Ziele und Werte deines Teams bearbeiten'
});

/* ── 23. dalga · sohbet cevapları, doğrulama, ödül tabloları ─────── */
Object.assign(window.I18N.de, {
'Takımın kupa koleksiyonu ve tarihçesi':'Die Trophäensammlung und Historie des Teams',
'Takımının kupa koleksiyonu ve tarihçesi':'Die Trophäensammlung und Historie deines Teams',
'Takımın yöneticileri tarafından yazıldı':'Von der Teamführung verfasst',
'Takım Bul, Satın Al veya katılma isteği gönder':'Finde ein Team, kaufe eines oder sende eine Beitrittsanfrage',
'Satışa çıkarılan oyuncular':'Zum Verkauf angebotene Spieler',
'Sahadaki bir oyuncuya tıkla → yedeklerden birini seç. Veya yedeği sahaya sürükle.':
  'Tippe einen Spieler auf dem Feld an → wähle jemanden von der Bank. Oder zieh einen Ersatzspieler auf das Feld.',
'Oyunda görmek istediğin özelliği veya iyileştirmeyi anlat.':'Beschreibe die Funktion oder Verbesserung, die du dir im Spiel wünschst.',
'Pas & Çıkış':'Pass & Spielaufbau','Taktik & Akıl':'Taktik & Spielintelligenz',
'Pazar yerinden satın alma':'Kauf auf dem Marktplatz','Sözleşmeli oyuncu transferi':'Transfer eines Spielers unter Vertrag',
'Sözleşmeli oyuncuya teklif':'Angebot für einen Spieler unter Vertrag','Takım kasasına yatırıldı':'In die Teamkasse eingezahlt',
'Birleşik Arap Emirlikleri':'Vereinigte Arabische Emirate','Orta Afrika Cumhuriyeti':'Zentralafrikanische Republik',
'Saint Vincent ve Grenadinler':'St. Vincent und die Grenadinen',

'Merhaba, nasıl gidiyor?':'Hallo, wie läuft es?','Sağ ol, devamı gelecek.':'Danke, da kommt noch mehr.',
'Memnun ettin beni, teşekkürler.':'Das freut mich, danke.','Söylediğin mantıklı geliyor.':'Was du sagst, klingt vernünftig.',
'Tam emin değilim aslında.':'Ganz sicher bin ich mir nicht.','Sonra detaylı konuşalım istersen.':'Wenn du magst, reden wir später ausführlich.',
'Kadro dengesini düşünmem lazım, sonra konuşalım.':'Ich muss über die Kaderbalance nachdenken — reden wir später.',
'Kontrat süresi bitmeden net bir şey diyemem.':'Vor Vertragsende kann ich nichts Konkretes sagen.',
'Menajerimle konuşman daha iyi olur.':'Sprich am besten mit meinem Berater.',
'Maç günü hazır olacağım, merak etme.':'Am Spieltag bin ich bereit, keine Sorge.',
'Takım için en doğru karar neyse onu yaparım.':'Ich tue das, was für das Team am besten ist.',
'Takımın başarısı için elimden geleni yapıyorum.':'Ich gebe alles für den Erfolg des Teams.',
'Milli Takım kadrosuna alındınız.':'Du wurdest in den Nationalkader berufen.',

'Sadece kaptan transfer yapabilir.':'Nur der Kapitän kann Transfers tätigen.',
'Sadece kaptan veya yardımcı diziliş kaydedebilir':'Nur Kapitän oder Vertreter können die Aufstellung speichern',
'Sadece kaptan veya yardımcı diziliş kurabilir':'Nur Kapitän oder Vertreter können die Aufstellung festlegen',
'Sadece kaptan veya yardımcı kaptan onaylayabilir':'Nur Kapitän oder Vize-Kapitän können zustimmen',
'Sadece kaptan yardımcı atayabilir':'Nur der Kapitän kann Vertreter ernennen',
'Kaptan satışa çıkarılamaz.':'Der Kapitän kann nicht zum Verkauf angeboten werden.',
'Kaptanlık devredilemedi, tekrar dene.':'Das Kapitänsamt konnte nicht übergeben werden, bitte erneut versuchen.',
'Bu ürün bağlı hesabına ait, satın alınamaz.':'Dieser Artikel gehört zu deinem verknüpften Konto und kann nicht gekauft werden.','Kendi ilanını satın alamazsın.':'Dein eigenes Angebot kannst du nicht kaufen.',
'Kendine yardımcı atayamazsın.':'Dich selbst kannst du nicht zum Vertreter ernennen.',
'Kendini satışa çıkaramazsın.':'Dich selbst kannst du nicht zum Verkauf anbieten.',
'Sen artık bu takımın kaptanı değilsin':'Du bist nicht mehr der Kapitän dieses Teams',
'Sen kaptansın, kadrodan çıkarılamazsın':'Du bist Kapitän und kannst nicht aus dem Kader entfernt werden',
'Takımda başka oyuncu yok, kaptanlığı devredemiyorsun.':'Es ist kein anderer Spieler im Team, du kannst das Kapitänsamt nicht übergeben.',
'Kontenjan dolu — yeni yabancı eklenemez':'Kontingent voll — es können keine weiteren Ausländer aufgenommen werden',
'Oyuncunun aktif sözleşmesi yok.':'Der Spieler hat keinen laufenden Vertrag.','Oyuncu Seviyesi Yetersiz':'Spielerlevel zu niedrig',
'Oyuncu kaydı bulunamadı.':'Spielereintrag nicht gefunden.','Oyuncu kaydı doğrulanamadı:':'Der Spielereintrag konnte nicht verifiziert werden:',
'Oyuncu kaydı yazılamadı':'Der Spielereintrag konnte nicht gespeichert werden',
'Oyuncu taşınamadı, ödeme iade edildi.':'Der Spieler konnte nicht verschoben werden; deine Zahlung wurde erstattet.',
'Takım bilgileri bulunamadı.':'Teaminformationen nicht gefunden.','Takım sayfası bulunamadı':'Teamseite nicht gefunden',
'Takım devredilemedi, ödemen iade edildi.':'Das Team konnte nicht übertragen werden; deine Zahlung wurde erstattet.',
'Kaydedilemedi, elmasların iade edildi.':'Konnte nicht gespeichert werden; deine Diamanten wurden erstattet.',
'Satın alma iptal edildi.':'Der Kauf wurde abgebrochen.','Kasada yeterli bakiye yok.':'Das Guthaben der Kasse reicht nicht aus.',
'Kartında sorun olabilir ya da banka işlemi onaylamamış olabilir.':'Möglicherweise gibt es ein Problem mit deiner Karte oder die Bank hat die Zahlung abgelehnt.',
'Maç anahtarı bulunamadı':'Spielschlüssel nicht gefunden','Maç sunucuda bulunamadı':'Das Spiel wurde auf dem Server nicht gefunden',
'Maç motoru yüklenemedi.':'Die Spiel-Engine konnte nicht geladen werden.',
'Maç verisi yükleniyor, lütfen tekrar dene…':'Die Spieldaten werden geladen, bitte versuch es erneut…',
'Maç henüz kabul edilmedi':'Das Spiel wurde noch nicht bestätigt',


'Lig sıralaması yeterli olmadı':'Die Ligaplatzierung hat nicht gereicht',
'Oturumun doğrulanamadı, tekrar giriş yap.':'Deine Sitzung konnte nicht verifiziert werden — melde dich erneut an.',
'Oturumun düşmüş, tekrar giriş yap.':'Deine Sitzung ist abgelaufen — melde dich erneut an.',
'Sıralama okunamadı, birazdan tekrar dene.':'Die Tabelle konnte nicht geladen werden — versuch es gleich noch einmal.',
'Bu yarışa katılmadığın için ödülün yok.':'Du hast an diesem Wettbewerb nicht teilgenommen, daher gibt es keine Belohnung.',
'Kullanıcı adı alanını doldurun.':'Bitte fülle das Feld für den Benutzernamen aus.',
'Kullanıcı adı en az 3 karakter olmalı.':'Der Benutzername muss mindestens 3 Zeichen lang sein.',
'Kullanıcı adı en fazla 30 karakter olmalı.':'Der Benutzername darf höchstens 30 Zeichen lang sein.',
'Kullanıcı adı sadece harf, rakam, nokta, tire ve alt çizgi içerebilir.':
  'Der Benutzername darf nur Buchstaben, Ziffern, Punkte, Bindestriche und Unterstriche enthalten.',
'Soyisim zorunlu. Örnek: Ahmet Yılmaz':'Ein Nachname ist erforderlich. Beispiel: Max Mustermann',
'Soru ve en az 2 seçenek gir':'Gib eine Frage und mindestens 2 Optionen ein',
'T.D. profilin güncellendi ✓':'Dein Trainerprofil wurde aktualisiert ✓','Seçim Sonuçları (19:00)':'Wahlergebnisse (19:00)',
'(sonraki sezon)':'(nächste Saison)','(henüz sayaç yok)':'(noch kein Zähler)',
'. Başvurun, sonraki sezon seçiminde otomatik olarak aday listesine eklenir.':
  '. Deine Bewerbung wird automatisch auf die Kandidatenliste der nächsten Saisonwahl gesetzt.',

'. Tesis seviyelerini görebilirsin ama yükseltme veya bağış yapamazsın.':
  '. Du kannst die Anlagenstufen sehen, aber weder ausbauen noch spenden.',
'. Diziliş\'ten yedek oyuncularla rotasyon yapmanı öneririz.':'. Wir empfehlen, über die Aufstellung mit Ersatzspielern zu rotieren.',
'CSC Media\'da paylaş':'Auf CSC Media teilen','CSC Media\'da paylaşıldı':'Auf CSC Media geteilt',
'PAZARTESİ':'MONTAG','ÇARŞAMBA':'MITTWOCH','PERŞEMBE':'DONNERSTAG','CUMARTESİ':'SAMSTAG','🔴 Bugün':'🔴 Heute',
'VE':'UND','YOK':'KEINE','yarı':'Halbzeit','dk önce':'Min. her','sa önce':'Std. her','g önce':'T. her','hf önce':'Wo. her',
'gördü,':'sah,','için Sezon':'für Saison','takım · Sezon':'Team · Saison',
'oyuncu kaldı — maça çıkabilmek için daha fazla çıkaramazsın':'Spieler übrig — mehr kannst du nicht entfernen, sonst bist du nicht spielfähig',
'pozisyonunda saha oyuncusu yok':'auf dieser Position gibt es keinen Feldspieler',
'ilk imza maaşına düşer (4× 5) + takımdan ayrılma serbestliği kazanırsın.':
  'sinkt auf das Einstiegsgehalt und du darfst das Team verlassen.',
'€ tutarı...':'€-Betrag...','💎 tutarı...':'💎-Betrag...','→ senaryo moduna dön':'→ zurück zum Szenariomodus',
'↩ Taçı':'↩ Einwurf','✅ Onayladın':'✅ Du hast zugestimmt','✓ AKTİF':'✓ AKTIV','✔ TAM SÜRÜ':'✔ VOLLSTÄNDIGER KADER',
'⚽ Transfer Teklifi':'⚽ Transferangebot','⚽ Oyuncuna Gelen Transfer Teklifi':'⚽ Transferangebot für deinen Spieler',
'· kaydetme AÇIK':'· Speichern AN','· kaydetme KİLİTLİ':'· Speichern GESPERRT',
'Sezon Takvimi':'Saisonkalender','Sonraki Dönem':'Nächstes Fenster',
'Bu istek, sistem güncellemesinden önce gönderilmiş. Oyuncudan yeni istek göndermesini iste.':
  'Diese Anfrage wurde vor dem Systemupdate gesendet. Bitte den Spieler, eine neue zu schicken.',
'Ödeme sağlayıcı işlemi tamamlayamadı.':'Der Zahlungsanbieter konnte die Transaktion nicht abschließen.',
'Ödemen alındı ama elmaslar henüz görünmüyor.':'Deine Zahlung ist eingegangen, die Diamanten sind aber noch nicht sichtbar.',
'İnternet bağlantını kontrol et, tekrar dene.':'Prüfe deine Internetverbindung und versuch es erneut.',
'Farklı bir kart veya ödeme yöntemiyle tekrar deneyebilirsin.':'Du kannst es mit einer anderen Karte oder Zahlungsart erneut versuchen.',
'bize yaz, işlem kaydın bizde duruyor.':'schreib uns — wir haben deinen Transaktionsbeleg.',
'oyuncunun yeteneklerinin ortalamasıdır ve':'ist der Durchschnitt der Fähigkeiten des Spielers und',
'Sonuç puanına eklenir (grup maçında bonus yok)':'Wird den Ergebnispunkten hinzugefügt (kein Bonus in Gruppenspielen)',
'Günlük Giriş Ödülleri':'Tägliche Login-Belohnungen','Eksik çeviriler':'Fehlende Übersetzungen',
'dokun → kopyala':'tippen → kopieren','liste boş ✓':'Liste leer ✓','önce İngilizceye geç':'wechsle zuerst auf Englisch',
'kopyalanamadı':'konnte nicht kopiert werden','G / B / M':'S / U / N','resmi':'Pflichtspiel',
'EURO Cup · Kura Çekimi 🎲':'EURO Cup · Die Auslosung 🎲','Kura Çekimi':'Die Auslosung',
'3. Sağ Forvet':'3. Rechter Stürmer','Santrfor':'Mittelstürmer',
'LIG MAÇ ÖDÜLLERİ':'PRÄMIEN FÜR LIGASPIELE','KUPA MAÇ ÖDÜLLERİ':'PRÄMIEN FÜR POKALSPIELE',
'TURNUVA TUR & ŞAMPİYONLUK BONUSU':'TURNIERRUNDEN- & TITELBONUS',
'LIG SEZON-SONU SIRALAMA (ŞAMPİYON)':'LIGA-ABSCHLUSSPLATZIERUNG (MEISTER)',
'AŞAMA':'PHASE','Aşama':'Phase','Gruba çıkış':'Einzug in die Gruppenphase','Çeyrek':'Viertelfinale','Finalist':'Finalist',
'İlk 16 sıraya ödül verilir; aşağı sıralar kademeli azalır. Değerler 1.\'lik içindir.':
  'Die ersten 16 Plätze erhalten eine Prämie; darunter sinkt sie stufenweise. Die Werte gelten für Platz 1.',
'EURO National Cup finansal ödül vermez — yalnızca milli takım prestiji ve oyuncu istatistikleri.':
  'Der EURO National Cup bringt keine Geldprämie — nur Prestige für die Nationalmannschaft und Spielerstatistiken.',
'finansal ödül vermez — yalnızca milli takım prestiji ve oyuncu istatistikleri.':
  'bringt keine Geldprämie — nur Prestige für die Nationalmannschaft und Spielerstatistiken.',
'Elite Ligi':'Elite League','Elite Ligi · Play-off':'Elite League · Play-off','Özel Etkinlik':'Sonderevent',
'Sezon Başı':'Saisonbeginn','Sezon Sonu':'Saisonende','Avrupa Play-off':'Europäisches Play-off','Federasyon Seçimi':'Verbandswahl',
'SALI':'DI','PAZAR':'SO','CUMA':'FR','KAZANDIN':'GEWONNEN',
'ÖDÜLÜ AL':'BELOHNUNG ABHOLEN','🏆 ÖDÜLÜ AL':'🏆 BELOHNUNG ABHOLEN',
'Slovenya':'Slowenien','Bosna Hersek':'Bosnien und Herzegowina','Kuzey Makedonya':'Nordmazedonien','Bulgar':'Bulgarisch'
});

Object.assign(window.I18N.de, {
'Lig Performansı':'Ligaleistung','Kazanımlar':'Erfolge','Sezon Ödülü':'Saisonprämie',
'lig sıralama ödülü':'Prämie für die Ligaplatzierung','Kasaya yatan':'In die Kasse gezahlt',
'Beraber':'Unentschieden','Mağlup':'Verloren','Attı':'Geschossen','Yedi':'Kassiert','Averaj':'Tordiff.',
'TAKIM':'TEAM','SZN':'SAI','🏆 Şampiyon':'🏆 Meister',
'Takıma katıldığında sezon özetin burada görünecek.':'Sobald du einem Team beitrittst, erscheint hier deine Saisonübersicht.',
'1-4 Yükselme':'1-4 Aufstieg','1 CHM':'1 CHM','2 CHM-PO':'2 CHM-PO','3 ELI':'3 ELI','4 ELI-PO':'4 ELI-PO',
'5 CON':'5 CON','6 CON-PO':'6 CON-PO','Kupa Kazananlar':'Pokalsieger','Tüm takımlar':'Alle Teams',
'🌍 Tüm Ülkeler':'🌍 Alle Länder','tüm turnuvalar':'alle Turniere','📋 TÜM TURNUVA DETAYLARI ▸':'📋 ALLE TURNIERDETAILS ▸',
'Aşama verisi yok.':'Keine Daten zur Phase.','Bu sezon için maç kaydı yok.':'Für diese Saison gibt es keine Spieleinträge.',
'Final oynandı · kazanan penaltılarla belirlendi (kayıt yok)':'Das Finale wurde gespielt · der Sieger wurde im Elfmeterschießen ermittelt (kein Eintrag)',
'⏳ Final henüz oynanmadı.':'⏳ Das Finale wurde noch nicht gespielt.','● Devam ediyor':'● Läuft','· CANLI':'· LIVE',
'Avrupa':'Europa','Avrupa kupası katılım hakkı':'Qualifikation für den Europapokal',
'🌍 Avrupa kupası katılım hakkı':'🌍 Qualifikation für den Europapokal','Sezon Kazananlar':'Saisonsieger','alt kademe':'untere Stufe',
'Rekorlar':'Rekorde','🌍 Rekorlar için yukarıdan bir ülke seç.':'🌍 Wähle oben ein Land, um die Rekorde zu sehen.',
'Rekorlar için yukarıdan bir ülke seç.':'Wähle oben ein Land, um die Rekorde zu sehen.',
'CHAMPIONSHIP LEAGUE':'CHAMPIONSHIP LEAGUE','ELITE LEAGUE':'ELITE LEAGUE','CONVERGENCE LEAGUE':'CONVERGENCE LEAGUE',
'Tüm ülkeler':'Alle Länder','tüm ülkeler':'alle Länder','tüm takımlar':'alle Teams',
'yetenek':'Fähigkeit','puan':'Punkte','toplam':'gesamt','gol':'Tore','asist':'Vorlagen','seviye':'Level',
'Serbest':'Frei','Buraya yaz...':'Schreib hier...','Sorunu Bildir':'Problem melden','Talep İlet':'Anfrage einreichen',
'Pas':'Pässe','seçim gününde':'am Wahltag','yönetimsiz':'leaderless.',
'ALTIN':'GOLD','AL':'ABHOLEN',
'📭 Satışta oyuncu yok.':'📭 Keine Spieler im Angebot.','Satışta oyuncu yok.':'Keine Spieler im Angebot.',
'Takım liderleri buraya oyuncu ekleyebilir.':'Die Teamführung kann hier Spieler eintragen.',
'Satış Listesi':'Verkaufsliste','Serbest Oyuncu Listesi':'Liste der Vereinslosen',
'Yrd. Kaptan':'Vize-Kapitän','YRD. KAPTAN':'VIZE-KAPITÄN','Yrd. Kaptan · Sen':'Vize-Kapitän · Du','★ Sen':'★ Du',
'Kariyer:':'Karriere:','🎬 Kariyer:':'🎬 Karriere:','Teklif Yap':'Angebot abgeben','Takımı Gör':'Team ansehen',
'Bekliyor':'Ausstehend','BEKLİYOR':'AUSSTEHEND','belirleniyor':'wird ermittelt','tarih bekleniyor':'Datum ausstehend',
'PLANLI':'GEPLANT','Bu turnuva için takvim olayı bulunamadı.':'Für dieses Turnier wurde kein Kalendereintrag gefunden.',
'UZT':'n.V.','Pen':'E.','Sen':'Du','Yrd. Kpt.':'Vize-Kpt.','YRD. KPT.':'VIZE-KPT.','Kpt.':'Kpt.','BOT':'BOT',
'Milli Takım Kadrosu':'Nationalkader','⭐ Milli Takım Kadrosu':'⭐ Nationalkader',
'Güncel aşama:':'Aktuelle Phase:','Güncel aşama':'Aktuelle Phase',
'Galibiyet Primi':'Siegprämie','Beraberlik Primi':'Prämie für Unentschieden','Bilet Geliri':'Ticketeinnahmen',
'Maaş Ödemesi':'Gehaltszahlung','Finans Merkezi Bonus':'Bonus des Finanzzentrums','TREASURY':'KASSE',
'Gelir':'Einnahmen','Gider':'Ausgaben',
'Beyaz':'Weiß','Siyah':'Schwarz','Koyu Mavi':'Marineblau','Turuncu':'Orange','Mor':'Violett','Pembe':'Rosa',
'Bordo':'Bordeaux','Lacivert':'Dunkelblau','Gri':'Grau','elmas':'Diamanten','Kariyer başlangıcı:':'Karrierestart:',
'Uluslararası':'International',
'KL':'TW','OS':'MF','SV':'LV','Sv':'Lv','STB':'IV','SB':'RV','DOS':'DM','SAK':'RM','SOK':'LM',
'EN YÜKSEK REYTİNG':'BESTE NOTE','EN YÜKSEK':'HÖCHSTE','Ortalama Reyting':'Durchschnittsnote',
'En iyi savunma':'Beste Abwehr','En yüksek puan':'Meiste Punkte','En çok gol atan':'Bester Torschütze',
'Toplam gol':'Tore gesamt','Takım sayısı':'Anzahl der Teams',
'Top Kapma':'Balleroberung','Yükselme':'Aufstieg','Önceki Sezonlar':'Frühere Saisons',
'ÇİFTE KUPA':'DAS DOUBLE','ÜÇLEME':'DAS TRIPLE','🔥 DERBİ':'🔥 DERBY','👑 BAŞKAN':'👑 PRÄSIDENT','✓ Top 10':'✓ Top 10',
'Konuşma':'Unterhaltung','Senin Maaş Yükün':'Deine Gehaltslast','Alıcının Ödeyeceği Maaş':'Gehalt, das der Käufer zahlt',
'Her Taksit (×4/sezon)':'Jede Rate (×4/Saison)','İmza Elması (oyuncuya)':'Handgeld-Diamanten (an den Spieler)',
'Takım Sahibi · Kontrat Yok':'Teambesitzer · kein Vertrag','TAKIMDAN ÇIKARSIN':'DU VERLÄSST DAS TEAM',
'⭐ Senin Ülken':'⭐ Dein Land','EN İYİ DEĞER':'BESTER WERT',
'🎒 Aktif slot · maçlarda yetenek bonusu aktif':'🎒 Aktiver Slot · Fähigkeitsbonus gilt in Spielen',
'📋 Detay & Kaptana Talep Gönder':'📋 Details & Anfrage an den Kapitän senden',
'⚽ Takım seç…':'⚽ Team wählen…','🏆 Klasman seç…':'🏆 Liga wählen…',
'↕ daha eski sezonlar için kaydır':'↕ für ältere Saisons scrollen',

'Sezonluk dereceler için “Lig Şampiyonluğu” veya “Avrupa Kupası” kutusuna dokun.':
  'Für Saisonerfolge tippe auf das Feld „Meistertitel“ oder „Europapokal“.',
'Kaptan doğrudan ayrılamaz; aksi halde takım':'Der Kapitän kann nicht direkt gehen; sonst bleibt das Team',
'Bir oyuncuyu kaptan yap, üye olarak kal.':'Mach einen anderen Spieler zum Kapitän und bleib als Mitglied.',
'Kovulan veya takımı dağılan oyuncular burada listelenir.':'Hier stehen Spieler, die freigestellt wurden oder deren Team aufgelöst wurde.',
'Başkanlığa aday olanlar · oylama sezon başında açılır · oy verme':
  'Kandidaten für die Präsidentschaft · die Abstimmung öffnet zu Saisonbeginn · Abstimmung',
'sözleşmesiz oyuncu kabul ediyor':'nimmt Spieler ohne Vertrag auf','sözleşmesiz oyuncu kabul etmiyor':'nimmt keine Spieler ohne Vertrag auf',
'katılım şartlarını (min yetenek/seviye) karşılamıyorsun':'du erfüllst die Aufnahmekriterien nicht (Mindestfähigkeit/-level)',
'En fazla 3 kelime: 1-2 ad + 1 soyad.':'Höchstens 3 Wörter: 1–2 Vornamen + 1 Nachname.',
'Kullanıcı adı 3-20 karakter olmalı; harf, rakam, nokta, alt çizgi ve tire içerebilir.':
  'Der Benutzername muss 3–20 Zeichen lang sein und darf Buchstaben, Ziffern, Punkte, Unterstriche und Bindestriche enthalten.',
'Engellenme Sebebi':'Grund',
'Tekrar Oyna':'Sperre endet',
'Hesabın Engellendi':'Dein Konto ist gesperrt',
'Bu hesap yönetici tarafından askıya alındı. Aşağıdaki süre boyunca oyuna giriş yapamazsın.':
  'Dieses Konto wurde von einem Administrator gesperrt. Für den unten genannten Zeitraum kannst du dich nicht anmelden.',
'Hata olduğunu düşünüyorsan yöneticiyle iletişime geç.':'Wenn du glaubst, dass es sich um einen Irrtum handelt, wende dich an einen Administrator.'
});

/* ── 25. dalga · boş durum metinleri, tesisler, son parçalar ─────── */
Object.assign(window.I18N.de, {
'Elmasların Hazır':'Deine Diamanten sind bereit','Avrupa geçmişi yok.':'Keine Europa-Historie.','Lig geçmişi yok.':'Keine Liga-Historie.',
'Takım geçmişi henüz yok':'Noch keine Teamhistorie','Henüz fikstür yok':'Noch kein Spielplan','Henüz işlem yok':'Noch keine Transaktionen',
'Bu sezon henüz işlem yok.':'In dieser Saison noch keine Transaktionen.','Henüz kupa kazanılmadı.':'Noch keine Trophäen gewonnen.',
'Henüz oyuncu profili yok':'Noch kein Spielerprofil','Henüz teklif yok.':'Noch keine Angebote.',
'Henüz yardımcı atanmadı.':'Noch keine Vertreter ernannt.','Henüz yarışma verisi yok':'Noch keine Wettbewerbsdaten',
'Henüz seçim yapılmadı — ilk başkan seçimle belirlenecek.':'Es gab noch keine Wahl — der erste Präsident wird gewählt.',
'Bu lig için henüz veri yok.':'Für diese Liga gibt es noch keine Daten.','Bu sezon için veri yok.':'Für diese Saison gibt es keine Daten.',
'Bu kategoride üye yok.':'Keine Mitglieder in dieser Kategorie.','Bu mevkide oyuncu yok.':'Keine Spieler auf dieser Position.',
'Bu filtreye uygun olay bulunamadı.':'Keine Ereignisse passen zu diesem Filter.','Bu görünümde maç bulunmuyor':'Keine Spiele in dieser Ansicht',
'Bu tarihte maç bulunmuyor':'An diesem Datum keine Spiele','Kadroda oyuncu yok.':'Keine Spieler im Kader.',
'Dolabında satılacak item yok.':'In deinem Spind gibt es nichts zu verkaufen.','Diziliş bulunamadı.':'Aufstellung nicht gefunden.',
'Diziliş verisi yok':'Keine Aufstellungsdaten','Yedek listesi bulunamadı.':'Ersatzbankliste nicht gefunden.','Yedek yok.':'Keine Ersatzspieler.',
'Sezon verisi bulunamadı':'Saisondaten nicht gefunden','Sezon verisi yok':'Keine Saisondaten','Sonuç bulunamadı':'Keine Ergebnisse gefunden',
'🔍 Sonuç bulunamadı':'🔍 Keine Ergebnisse gefunden','Sonuç verisi yok':'Keine Ergebnisdaten','İstatistik verisi yok':'Keine Statistikdaten',
'Piyasa değeri geçmişi yok':'Kein Marktwertverlauf','Piyasa değeri verisi yok':'Keine Marktwertdaten',
'Grafik için yeterli veri yok':'Nicht genug Daten für ein Diagramm','Yetenek bonusu yok':'Kein Fähigkeitsbonus',
'Tur bilgisi yok':'Keine Rundeninformation','Ülke bulunamadı.':'Land nicht gefunden.',
'Şu an aktif oylama yok':'Derzeit keine laufende Abstimmung','Şu anda canlı maç yok':'Derzeit keine Live-Spiele',
'Oynanmış maçlar burada görünmez.':'Bereits gespielte Partien erscheinen hier nicht.',
'Backend bağlandığında burada gözükecek.':'Das erscheint hier, sobald das Backend verbunden ist.',
'EURO Cup için takvim olayı bulunamadı.':'Für den EURO Cup wurde kein Kalendereintrag gefunden.',
'11 oyuncu yok. Önce takım sayfasında diziliş yap.':'Du hast keine 11 Spieler. Stelle zuerst auf der Teamseite auf.',
'🆓 Boşta oyuncu yok.':'🆓 Keine vereinslosen Spieler.','📭 Mesaj yok':'📭 Keine Nachrichten',
'📭 Şu anda satışta takım yok.':'📭 Derzeit steht kein Team zum Verkauf.',
'⏳ Fikstür yükleniyor…':'⏳ Spielplan wird geladen…','Maç akışı birazdan başlıyor…':'Der Spielticker startet gleich…',
'• yakında':'• demnächst','Yok':'Keine','Orta':'Mittel','Minimal':'Minimal','Düşük':'Niedrig','Hafif':'Leicht','Normal':'Normal',
'Bu ülkede lig yok.':'In diesem Land gibt es keine Ligen.','ŞL/AVL/KL':'CL/EL/TW',
'Lig Maç Ödülleri':'Prämien für Ligaspiele','Kupa Maç Ödülleri':'Prämien für Pokalspiele',
'Turnuva Tur & Şampiyonluk Bonusu':'Turnierrunden- & Titelbonus','Lig Sezon-Sonu Sıralama (Şampiyon)':'Liga-Abschlusstabelle (Meister)',
'Şampiyon ödülü':'Meisterprämie',
'İlk 16 sıraya ödül verilir; aşağı sıralar kademeli azalır. Değerler 1.’lik içindir.':
  'Die ersten 16 Plätze erhalten eine Prämie; darunter sinkt sie stufenweise. Die Werte gelten für Platz 1.',
'Sezonda atılan toplam gol':'Insgesamt erzielte Tore der Saison','Sezonda atılan toplam asist':'Insgesamt gegebene Vorlagen der Saison',
'Sezonda yapılan toplam asist':'Insgesamt gegebene Vorlagen der Saison',
'Bu günlerde lig maçları oynanmaz. Takımlar transfer pazarı açık kalır; kadronu güçlendirmek, sakat veya formdan düşen oyuncularını değiştirmek için sezon ortasındaki son fırsattır.':
  'An diesen Tagen finden keine Ligaspiele statt. Der Transfermarkt bleibt geöffnet — es ist die letzte Gelegenheit mitten in der Saison, den Kader zu verstärken und verletzte oder formschwache Spieler zu ersetzen.',
'Lig sezonu sona erdi. Bu dönemde sezon sonu transfer pazarı açılır ve milli takımların katıldığı':
  'Die Ligasaison ist beendet. Jetzt öffnet der Transfermarkt der Saisonpause und das Turnier der Nationalmannschaften,',
'turnuvası başlar. Bir sonraki sezon hazırlıkları için kadronu yeniden şekillendirme zamanı.':
  'beginnt. Zeit, den Kader für die nächste Saison umzubauen.',
'Stadyum Kapasitesi':'Stadionkapazität','Performans Merkezi':'Leistungszentrum','Finans Merkezi':'Finanzzentrum',
'Maksimum':'Maximum','İlerleme':'Fortschritt','Yükselt':'Ausbauen','Standart':'Standard','dakika':'Min.',
'Puan Durumu':'Tabelle','Sonuç kaydedildi.':'Das Ergebnis wurde gespeichert.',
'Takip Et':'Folgen','Takipten Çık':'Nicht mehr folgen','Gönderilerim':'Deine Beiträge','Beğeni':'Gefällt mir',
'Kulüp Arıyorum':'Suche einen Verein','Küresel':'Weltweit',
'📊 Sistemce hesaplanan yeni maaş teklifi:':'📊 Vom System berechnetes neues Gehaltsangebot:',
'📊 Sistemce hesaplanan yeni maaş:':'📊 Vom System berechnetes neues Gehalt:',
'• Yeni sezon maaşı:':'• Neues Saisongehalt:','• Yeni yıllık maaş:':'• Neues Jahresgehalt:','• İlk imza maaşı:':'• Einstiegsgehalt:',
'• İmza primi:':'• Handgeld:','• Yeni bitiş: 1 sezon uzatma':'• Neues Ende: um 1 Saison verlängert',
'Mesaj kaydedilemedi.':'Die Nachricht konnte nicht gespeichert werden.','Tüm mesajları sil':'Alle Nachrichten löschen',
'Mesajı sil':'Nachricht löschen','Okundu işaretle':'Als gelesen markieren','Yeni mesaj yok':'Keine neuen Nachrichten',
'🔁 Transferler':'🔁 Transfers','Transferler':'Transfers','📅 Sezonluk Performans':'📅 Saisonleistung','Sezonluk Performans':'Saisonleistung',
'oyuna katılım':'Beitritt zum Spiel','ilk maç kaydı':'erster Spieleintrag','Kariyer başlangıcı':'Karrierestart',
'Piyasa Değeri Gelişimi':'Marktwertentwicklung','Başarımlar':'Erfolge','Klasik':'Klassisch','Esmer':'Dunkelhaarig',
'Profilinde görünecek avatarı seç':'Wähle den Avatar für dein Profil','Değiştir':'Ändern',
'✅ Ceza Bitti':'✅ Sperre abgelaufen','Ceza Bitti':'Sperre abgelaufen','💰 Kulüp Kasası':'💰 Vereinskasse','Kulüp Kasası':'Vereinskasse',
'⭐ Maçın Adamı':'⭐ Spieler des Spiels','Maçın Adamı Seçildin!':'Du wurdest zum Spieler des Spiels gewählt!',
'🏋️ Antrenman Yıldızı':'🏋️ Trainingsstar','⭐ Haftanın Yıldızı':'⭐ Spieler der Woche',
'Oylama süresi doldu.':'Die Abstimmungsfrist ist abgelaufen.','Maç Geliri':'Spieleinnahmen',
'GALİBİYET':'SIEG','BERABERLİK':'UNENTSCHIEDEN','MAĞLUBİYET':'NIEDERLAGE','Reyting:':'Note:',
'sakatlığı atlattı ve antrenmanlara döndü.':'hat die Verletzung überstanden und ist zurück im Training.',
'kart cezasını tamamladı ve tekrar maçlara çıkmaya hazır.':'hat die Kartensperre abgesessen und ist wieder einsatzbereit.',
'Son 8':'Viertelfinale','Son 4':'Halbfinale','Play-off':'Play-off','Play-off 2':'Play-off 2',
'Lig Sahnesi':'Ligaphase','Eleme':'K.-o.-Runde','Eleme Turu':'K.-o.-Runde','OYUNCULAR':'SPIELER','TAKIMLAR':'TEAMS',
'Sıralamalar':'Ranglisten','KORNER':'ECKE','FAUL':'FOUL','PENALTI!':'ELFMETER!','OFSAYT':'ABSEITS','PENALTI':'ELFMETER',
'UZ 1':'V1','UZ 2':'V2','UZATMADA KAZANAN':'SIEGER NACH VERLÄNGERUNG','PENALTILARLA KAZANAN':'SIEGER IM ELFMETERSCHIESSEN',
'OY VER':'ABSTIMMEN','✓ OYUM':'✓ MEINE STIMME','UYARI':'WARNUNG','SERBEST':'VEREINSLOS','1. Yarı':'1. Halbzeit','2. Yarı':'2. Halbzeit',
'Teklifler':'Angebote','✓ Kabul Et':'✓ Annehmen','✓ Kabul Et, Sat':'✓ Annehmen und verkaufen','✕ Reddet':'✕ Ablehnen',
'✅ Kabul Edildi':'✅ Angenommen','❌ Reddedildi':'❌ Abgelehnt','❌ Teklif reddedildi.':'❌ Angebot abgelehnt.',
'Kadro dolu.':'Der Kader ist voll.','Kadro dolu (18/18) — önce oyuncu çıkar.':'Kader voll (18/18) — stelle zuerst einen Spieler frei.',
'⚠️ En az birini (€ veya 💎) 0’dan büyük belirle.':'⚠️ Setze mindestens einen der Werte (€ oder 💎) über 0.',
'Bu oyuncu ':'Dieser Spieler ist ','serbest':'vereinslos',' — bonservis yok.':' — keine Ablöse.',
'Kabul edersen bonservis ':'Wenn du zustimmst, geht die Ablöse an die '
});

/* ── 26. dalga · gelen kutusu gövdeleri, son eksikler ────────────── */
Object.assign(window.I18N.de, {
'takım kasasına':'Teamkasse','• Süre: 1 sezon':'• Laufzeit: 1 Saison',
'1 gol +50XP':'1 Tor +50 XP','1 asist +30XP':'1 Vorlage +30 XP','Galibiyet +20XP':'Sieg +20 XP','Beraberlik +5XP':'Unentschieden +5 XP',
'Bir başarımı tamamladın.':'Du hast einen Erfolg abgeschlossen.','Gönderdiğin mesaj:':'Deine Nachricht:',
'— Yönetim cevabı —':'— Antwort des Teams —','📊 Oy sonuçları:':'📊 Abstimmungsergebnisse:','Yetkilerin:':'Deine Befugnisse:',
'• Milli takım kadrosu seçimi':'• Auswahl des Nationalkaders','• Diziliş ve taktik':'• Aufstellung und Taktik',
'• 3 yardımcı atama':'• 3 Vertreter ernennen','Durum: 🆓 Serbest (kontratsız)':'Status: 🆓 Vereinslos (ohne Vertrag)',
'Kulüp onayı gerekmiyor — kabul edersen sözleşme imzalanır.':'Keine Vereinszustimmung nötig — wenn du annimmst, wird der Vertrag unterschrieben.',
'Kulüp yönetimi olarak teklifi değerlendirip oyuncu ile görüşme izni verip vermeyeceğimize karar vereceğiz.':
  'Als Vereinsführung prüfen wir das Angebot und entscheiden, ob wir Gespräche mit dem Spieler zulassen.',
'Kulüp onay verirse oyuncu ile kişisel görüşmeye geçebilirsin.':'Stimmt der Verein zu, kannst du in persönliche Gespräche mit dem Spieler gehen.',
'💰 Ödül:':'💰 Belohnung:','• Yeteneklerin gelişti, piyasa değerin arttı.':'• Deine Fähigkeiten sind gewachsen, dein Marktwert ist gestiegen.',
'• Ödülünü Etkinlik > Yarış ekranından almayı unutma.':'• Vergiss nicht, deine Belohnung unter Events > Rennen abzuholen.',

'• Yenileme talebini Takımım > Sözleşme ekranından gönderebilirsin.':'• Die Verlängerungsanfrage sendest du unter Mein Team > Vertrag.',
'• Diziliş ekranından yedeklerle rotasyon yap.':'• Rotiere im Aufstellungsbildschirm mit den Ersatzspielern.',
'• Antrenman sayfasından yeteneklerini geliştirebilirsin.':'• Auf der Trainingsseite kannst du deine Fähigkeiten verbessern.',
'• Ödüllerini Etkinlik > Başarımlar ekranından "Topla" butonuyla alabilirsin.':
  '• Deine Belohnungen holst du unter Events > Erfolge mit der Taste „Einsammeln“ ab.',
'Bitir':'Beenden','Sözleşme şartların:':'Deine Vertragsbedingungen:','• Takım kasasına yatırıldı.':'• In die Teamkasse eingezahlt.',
'• Tür: Sözleşmesiz (istediğin zaman ayrılabilirsin)':'• Art: ohne Vertrag (du kannst jederzeit gehen)',
'Duyuru':'Ankündigung','Pazar Yeri':'Marktplatz','Teknik Ekip':'Trainerstab',
'Performans':'Leistung','Sistem':'System',
'Kasa Yetersiz — Maaşlar Ödenemiyor':'Kasse zu leer — Gehälter können nicht gezahlt werden',
'Başkanlık görevin sona erdi':'Deine Amtszeit als Präsident ist beendet',
'Federasyon Yardımcısı Oldun':'Du bist Vizepräsident des Verbands geworden','Federasyon Seçimi Sonuçlandı':'Die Verbandswahl ist entschieden',
'Milli Takıma Seçildin!':'Du wurdest in die Nationalmannschaft berufen!',
'Milli Takım Kadrosundan Çıkarıldın':'Du wurdest aus dem Nationalkader gestrichen',
'Kırmızı Kart — Ceza Aldın':'Rote Karte — du bist gesperrt','Sakatlandın':'Du hast dich verletzt','Sezon Ödülleri':'Saisonauszeichnungen',
'Disiplin Kurulu':'Sportgericht','Sağlık Ekibi':'Medizinische Abteilung','Kulüp Yönetimi':'Vereinsführung',
'• Şampiyonluk ödülü kulüp kasasına yatırıldı.':'• Die Meisterprämie wurde in die Vereinskasse eingezahlt.',
'Kupa dolabında yerini aldı. Tebrikler!':'Die Trophäe hat ihren Platz im Schrank gefunden. Glückwunsch!',
'• Yeni sezon fikstürü kısa süre içinde açılacak.':'• Der Spielplan der neuen Saison erscheint in Kürze.',
'Kadronu güçlendirmeyi unutma.':'Vergiss nicht, deinen Kader zu verstärken.',
'• Gelecek sezon geri dönmek için kadroyu ve tesisleri güçlendir.':'• Verstärke Kader und Anlagen, um nächste Saison zurückzukommen.',
'Borç 2 taksite ulaşırsa serbest kalma hakkın doğar.':'Erreichen die Rückstände 2 Raten, erhältst du das Recht, ablösefrei zu gehen.',
'• Oyuncular 2 taksit borçta serbest kalma hakkı kazanır.':'• Bei 2 offenen Raten erhalten Spieler das Recht, ablösefrei zu gehen.',
'Gelir artırmak için tesisleri yükselt, oyuncu sat veya bağış topla.':
  'Um die Einnahmen zu steigern, bau die Anlagen aus, verkaufe Spieler oder sammle Spenden.',
'Yeni seçim açıldı, tekrar aday olabilirsin.':'Eine neue Wahl wurde eröffnet; du kannst erneut kandidieren.',
'• Milli takım kaptanlığı da sende — kadroyu sen belirlersin.':'• Du bist auch Kapitän der Nationalmannschaft — du bestimmst den Kader.',
'Milli Takım sayfasından kadro ve dizilişi düzenleyebilirsin.':'Auf der Seite der Nationalmannschaft kannst du Kader und Aufstellung bearbeiten.',
'Milli takım kararlarında görüş bildirebilirsin.':'Bei Entscheidungen der Nationalmannschaft kannst du deine Meinung einbringen.',
'Sezonu en yüksek ortalama maç reytingiyle tamamladın. ⭐':'Du hast die Saison mit der besten Durchschnittsnote beendet. ⭐',
'Ödülünü Etkinlik > Başarımlar ekranından almayı unutma.':'Vergiss nicht, deine Belohnung unter Events > Erfolge abzuholen.',
'• Milli takım maçları EURO Nations Cup takviminde.':'• Die Länderspiele richten sich nach dem Kalender des EURO Nations Cup.',
'Formayı hak ettin, sahada göster!':'Du hast dir das Trikot verdient — zeig es auf dem Platz!',
'• Kulübünde iyi performans göstererek kadroya geri dönebilirsin.':'• Mit guten Leistungen im Verein kannst du dich zurück in den Kader spielen.',
'• Kadroyu federasyon başkanı (milli takım kaptanı) belirler.':'• Den Kader bestimmt der Verbandspräsident (Kapitän der Nationalmannschaft).',
'Maç detaylarını Sonuçlar sayfasından inceleyebilirsin.':'Die Spieldetails findest du auf der Ergebnisseite.',
'• Bir sonraki lig maçında forma giyemezsin.':'• Das nächste Ligaspiel musst du aussetzen.',
'• Ceza durumunu Takımım > Kadro ekranından takip edebilirsin.':'• Deine Sperre verfolgst du unter Mein Team > Kader.',
'• İyileşme süren dolana kadar maçlarda oynayamazsın.':'• Bis zum Ende deiner Genesungszeit kannst du nicht spielen.',
'• Kalan süreyi Takımım > Kadro ekranında görebilirsin.':'• Die Restzeit siehst du unter Mein Team > Kader.',
'• Bilet geliri (ev sahibi)':'• Ticketeinnahmen (Heimteam)','• Galibiyet primi':'• Siegprämie',
'• Beraberlik primi':'• Prämie für Unentschieden','• Prim yok':'• Keine Prämie',
'Ayrıntılar için Takımım > Kasa ekranına bak.':'Einzelheiten findest du unter Mein Team > Kasse.',
'Pazar yerindeki ilanın satıldı.':'Dein Angebot auf dem Marktplatz wurde verkauft.',
'Elmaslar cüzdanına yatırıldı.':'Die Diamanten wurden deiner Geldbörse gutgeschrieben.',
'Cüzdanına yatırıldı. İyi antrenmanlar!':'Deiner Geldbörse gutgeschrieben. Viel Erfolg beim Training!',
'Final tek maç oynanır. Kadronu ve taktiğini hazırla.':'Das Finale ist ein einziges Spiel. Mach Kader und Taktik bereit.',
'• Aşama ödülü kulüp kasasına işlendi.':'• Die Prämie für diese Phase wurde der Vereinskasse gutgeschrieben.',
'Yeni sezonda tekrar!':'Auf ein Neues in der nächsten Saison!','Elendin':'Ausgeschieden',
'Turnuva geliri':'Turniereinnahmen','Tek maç':'Einzelspiel','Gruba Git →':'Zur Gruppe →','Yetersiz Enerji':'Nicht genug Energie',
'İSTATİSTİK':'STATISTIK',
'KAZANDI':'GEWONNEN','KAYBETTİ':'VERLOREN',
'DEVAM EDİYOR':'LÄUFT','ödül bekliyor':'Belohnung ausstehend','Hızlı Atak':'Schneller Angriff',
'Üst lige yükseldin':'Du bist aufgestiegen','Alt lige düştün':'Du bist abgestiegen',
'Henüz mesaj yok — ilk yazan sen ol.':'Noch keine Nachrichten — schreib als Erster.','Henüz takipçin yok.':'Du hast noch keine Follower.',
'Fikstür verisi yok':'Keine Spielplandaten','13-16 Düşme':'13-16 Abstieg','Az':'Selten',
'✅ Yenilendi':'✅ Verlängert','❌ Reddettin':'❌ Du hast abgelehnt','❌ Teklif verisi bozuk':'❌ Angebotsdaten fehlerhaft',
'KAPTAN AYRILAMAZ':'KAPITÄN KANN NICHT GEHEN','Yetkiyi Devret':'Kapitänsamt übergeben','TAKIMDA KALIRSIN':'DU BLEIBST IM TEAM',
'NEDEN?':'WARUM?',
'takımının kaptanısın. Ayrılabilmen için önce kaptanlığı devretmen ya da takımı satman gerekiyor.':
  '— du bist der Kapitän dieses Teams. Um zu gehen, musst du zuerst das Kapitänsamt übergeben oder das Team verkaufen.',
'kalır. Takımda başka gerçek oyuncu yoksa yetkiyi bir':'Ist kein weiterer echter Spieler im Team, kannst du das Kapitänsamt',
'bota':'an einen Bot','devredebilirsin.':'übergeben.',
'. Yani toplamda':'. Also insgesamt',
});

/* ── 27. dalga · kalan iki anahtar ───────────────────────────────── */
Object.assign(window.I18N.de, {
'ile başlarsın. Takım tesisin (Performans Merkezi) her seviye için':
  'startest du. Dein Teamgelände (Leistungszentrum) gibt pro Stufe',
});

/* ══ DESENLER · 1. küme · sezon/gün/hafta, fikstür, sözleşme, cüzdan ══ */
window.I18N_PATTERNS.de.push(
  [/^Sezon (\d+) · Gün (\d+)$/,                    'Saison $1 · Tag $2'],
  [/^Sezon (\d+) · Gün (\d+) \/ (\d+)$/,           'Saison $1 · Tag $2 / $3'],
  [/^Sezon (\d+) · Gün (\d+)\/(\d+)$/,             'Saison $1 · Tag $2/$3'],
  [/^(.+?) · Sezon (\d+) · Gün (\d+) \/ (\d+)$/,
    m => _icD(m[1]) + ' · Saison ' + m[2] + ' · Tag ' + m[3] + ' / ' + m[4]],
  [/^(.+?) · Sezon (\d+) · Gün (\d+)$/,
    m => _icD(m[1]) + ' · Saison ' + m[2] + ' · Tag ' + m[3]],
  [/^Sezon (\d+) · Gün (\d+) — fikstürünü kontrol et$/,
    'Saison $1 · Tag $2 — prüfe deinen Spielplan'],
  [/^Gün (\d+)\/(\d+)$/,                           'Tag $1/$2'],
  [/^Sezon Günü (\d+)$/,                           'Saisontag $1'],
  [/^Sezon (\d+) Sonu \(Gün (\d+)\)$/,             'Ende von Saison $1 (Tag $2)'],
  [/^Sezon (\d+) Sonu$/,                           'Ende von Saison $1'],
  [/^Sezon (\d+) sonu$/,                           'Ende von Saison $1'],
  [/^Sezon (\d+)'de$/,                             'in Saison $1'],
  [/^(\d+)\. sezon sonu$/,                         'Ende von Saison $1'],
  [/^Bitiş (\d+)\. sezon sonu$/,                   'Endet am Ende von Saison $1'],
  [/^Yeni Bitiş (\d+)\. sezon sonu$/,              'Neues Ende: Ende von Saison $1'],
  [/^kalan: (\d+) sezon$/,                         'noch $1 Saisons'],

  [/^(\d+)\. eşleşme$/,                            'Paarung $1'],
  [/^(\d+)\. Maç Günü$/,                           'Spieltag $1'],
  [/^(\d+) Maç$/,                                  '$1 Spiele'],
  [/^(\d+)\.Lig$/,       m => _DE_LIG[Number(m[1]) - 1] || (m[1] + '. Liga')],
  [/^(\d+)\.Lig → (\d+)\.Lig$/,
    m => (_DE_LIG[Number(m[1]) - 1] || (m[1] + '. Liga')) + ' → '
       + (_DE_LIG[Number(m[2]) - 1] || (m[2] + '. Liga'))],
  [/^\+(\d+) maç daha$/,                           '+$1 weitere Spiele'],
  [/^(\d+) maç daha$/,                             '$1 weitere Spiele'],
  
  
  [/^(\d+) oyuncu$/,                               '$1 Spieler'],
  [/^(\d+)\. Sıra$/,                               'Platz $1'],
  [/^(\d+) korner kazandı$/,                       '$1 holte eine Ecke heraus'],
  [/^(\d+) İsabet$/,                               '$1 aufs Tor'],
  [/^🌐 Tüm Ligler \((\d+)\)$/,                    '🌐 Alle Ligen ($1)'],
  [/^(\d+) takım · ★(.+)$/,                        '$1 Teams · ★$2'],

  [/^⚠️ Kadroda en az (\d+) oyuncu olmalı\.$/,     '⚠️ Du brauchst mindestens $1 Spieler im Kader.'],
  [/^⚠️ Kadroda en az (\d+) oyuncu olmalı\. Önce yeni oyuncu transfer et\.$/,
    '⚠️ Du brauchst mindestens $1 Spieler im Kader. Verpflichte zuerst einen neuen Spieler.'],
  [/^Bu takımda yabancı oyuncu kontenjanı dolu \((\d+)\/(\d+)\)\.$/,
    'Das Ausländerkontingent dieses Teams ist voll ($1/$2).'],
  [/^Sadece (\d+) yabancı slotu kaldı$/,           'Nur noch $1 Ausländerplätze frei'],
  [/^(\d+) yabancı slotu boş$/,                    '$1 Ausländerplätze frei'],
  [/^Katılma İsteği — (.+)$/,                      'Beitrittsanfrage — $1'],
  [/^(.+) zaten satışta\.$/,                       '$1 steht bereits zum Verkauf.'],

  [/^Sezon Maaşı (.+)$/,                           'Saisongehalt $1'],
  [/^Mevcut Maaş (.+)$/,                           'Aktuelles Gehalt $1'],
  [/^İlk İmza Maaşı (.+)$/,                        'Einstiegsgehalt $1'],
  [/^İlk Maaş \(sözleşme imzasında\) (.+)$/,       'Erstes Gehalt (bei Unterschrift) $1'],
  [/^İmza Elması: (\d+)\/(\d+)$/,                  'Handgeld-Diamanten: $1/$2'],
  [/^Sözleşme Yenileme Teklifi — (.+)$/,           'Angebot zur Vertragsverlängerung — $1'],
  [/^Sözleşme Yenileme Talebi — (.+)$/,            'Anfrage zur Vertragsverlängerung — $1'],
  [/^Yenileme Talebi Gönderildi — (.+)$/,          'Verlängerungsanfrage gesendet — $1'],
  [/^⚠️ Sözleşmen (\d+) gün içinde bitiyor — Tıkla, yenile$/,
    '⚠️ Dein Vertrag läuft in $1 Tagen aus — tippe zum Verlängern'],
  [/^⚠️ Sözleşmen (\d+) gün içinde sona eriyor$/,  '⚠️ Dein Vertrag läuft in $1 Tagen aus'],
  [/^Taksit \(4× gün 10\/20\/30\/40\) (.+)$/,      'Rate (4× an den Tagen 10/20/30/40) $1'],
  [/^✅ Talep gönderildi: (.+)$/,                   '✅ Anfrage gesendet: $1'],

  [/^Cüzdan (.+) €$/,                              'Geldbörse $1 €'],
  
  [/^👑 (.+) artık kaptan\. Sen üye oldun\.$/,      '👑 $1 ist jetzt Kapitän. Du bist Mitglied.'],
  [/^⚠️ Bu numara (.+) oyuncusunda zaten kullanılıyor\.$/,
    '⚠️ Diese Nummer wird bereits von $1 genutzt.'],
  [/^📩 (.+) takımına zaten istek gönderdin \(beklemede\)\.$/,
    '📩 Du hast $1 bereits eine Anfrage gesendet (ausstehend).'],
  [/^(\d+) kazandı$/,                              '$1 gewann'],
  [/^(\d+) gol$/,                                  '$1 Tore']
);

/* ══ DESENLER · 2. küme · dakika, geri sayım, tarih, başarımlar ══ */
window.I18N_PATTERNS.de.push(
  [/^(\d+)\. dakika$/,                'Minute $1'],
  [/^(\d+)\. dk$/,                    '$1\''],
  [/^(\d+)\. dakikada$/,              'in der $1. Minute'],

  [/^Sezonun sona ermesine (\d+) gün kaldı$/, 'Noch $1 Tage bis zum Saisonende'],
  [/^Sezonun başlamasına (\d+) gün kaldı$/,   'Noch $1 Tage bis zum Saisonstart'],
  [/^Sezon başlangıcına (\d+) gün kaldı$/,    'Noch $1 Tage bis zum Saisonstart'],

  [/^Maçın başlamasına (\d+):(\d+)$/,         'Anpfiff in $1:$2'],
  [/^Maçın başlamasına (\d+) dakika (\d+) saniye var$/, 'Anpfiff in $1 Min. $2 Sek.'],
  [/^Maçın başlamasına (\d+) saniye var$/,    'Anpfiff in $1 Sek.'],
  [/^Maçın başlamasına (.+) var$/,            'Anpfiff in $1'],
  [/^Maça (\d+) dakika kaldı$/,               'Noch $1 Minuten bis zum Anpfiff'],

  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)$/,
    m => m[1] + '. ' + _icD(m[2])],
  [/^(Pzr|Paz|Pzt|Sal|Çar|Per|Cum|Cmt|Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi), (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara|Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)$/,
    m => _icD(m[1]) + ', ' + m[2] + '. ' + _icD(m[3])],
  [/^(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)$/,
    m => m[1] + '. ' + _icD(m[2])],
  [/^(Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi), (\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)$/,
    m => _icD(m[1]) + ', ' + m[2] + '. ' + _icD(m[3])],
  [/^(Bugün|Dün|Yarın) · (.+)$/,
    m => _icD(m[1]) + ' · ' + _icD(m[2])]
);

window.I18N_PATTERNS.de.push(
  [/^(\d+) maça çık$/,              'Bestreite $1 Spiele'],
  [/^(\d+)\. seviyeye ulaş$/,       'Erreiche Level $1'],
  [/^(\d+)\. gün oyunda$/,          'Tag $1 im Spiel'],
  [/^(\d+) antrenman yap$/,         'Absolviere $1 Trainingseinheiten'],
  [/^Mağazadan (\d+) item al$/,     'Kaufe $1 Gegenstände im Shop'],
  [/^(\d+)\. Yarı$/, m => (m[1] === '1' ? 'Erste' : 'Zweite') + ' Halbzeit'],
  [/^(\d+)\.lig$/,   m => _DE_LIG[Number(m[1]) - 1] || (m[1] + '. Liga')],
  [/^(\d+)\. lig$/,  m => _DE_LIG[Number(m[1]) - 1] || (m[1] + '. Liga')],
  [/^(\d+)\. Lig$/,  m => _DE_LIG[Number(m[1]) - 1] || (m[1] + '. Liga')],
  [/^(\d+)\. Maç$/,                 'Spiel $1'],
  [/^(\d+)\. sıra$/,                'Platz $1'],
  [/^(\d+) kişi kaldı$/,            'Noch $1 Spieler'],
  [/^(\d+) oyuncu$/,                '$1 Spieler'],
  [/^Sezon (\d+), Gün$/,            'Saison $1, Tag'],
  [/^(\d+) dk önce$/,               'vor $1 Min.'],
  [/^(\d+) sa önce$/,               'vor $1 Std.'],
  [/^(\d+) g önce$/,                'vor $1 Tagen'],
  [/^(\d+) hf önce$/,               'vor $1 Wochen'],
  [/^(.+?) \+(\d+)%$/, m => _icD(m[1]) + ' +' + m[2] + '%']
);

/* ══ DESENLER · 3. küme · maç olayları, kadro, gruplar, ödüller ══ */
window.I18N_PATTERNS.de.push(
  [/^(.+?) maç kadrosuna alındı$/,        '$1 wurde in den Spieltagskader aufgenommen'],
  [/^(.+?) maç kadrosundan çıkarıldı$/,   '$1 wurde aus dem Spieltagskader entfernt'],
  [/^(.+?) yedek kadroya alındı$/,        '$1 wurde auf die Bank gesetzt'],
  [/^(.+?) kadrodan çıkarıldı$/,          '$1 wurde aus dem Kader entfernt'],
  [/^(.+?) takımdan ayrıldı$/,            '$1 hat das Team verlassen'],
  [/^(.+?) yeni kaptan oldu\.$/,          '$1 ist der neue Kapitän.'],
  [/^(.+?) yardımcı kaptan oldu\.$/,      '$1 wurde Vize-Kapitän.'],
  [/^(.+?) sarı kart gördü$/,             '$1 sah Gelb'],
  [/^(.+?) sarı kart gördü\.$/,           '$1 sah Gelb.'],
  [/^(.+?) ofsayta düştü$/,               '$1 stand im Abseits'],
  [/^(.+?) ofsayta düştü\.$/,             '$1 stand im Abseits.'],
  [/^(.+?) faul yaptı$/,                  '$1 beging ein Foul'],
  [/^(.+?) faul yaptı\.$/,                '$1 beging ein Foul.'],
  [/^(.+?) faul kazandı\.$/,              '$1 holte ein Foul heraus.'],
  [/^(.+?) topu kaptırdı\.$/,             '$1 verlor den Ball.'],
  [/^(.+?) pası kesti\.$/,                '$1 fing den Pass ab.'],
  [/^(.+?) rakibini geçti\.$/,            '$1 ließ seinen Gegenspieler stehen.'],
  [/^(.+?) hava topunu kazandı\.$/,       '$1 gewann das Kopfballduell.'],
  [/^(.+?) topu kucakladı\.$/,            '$1 fing den Ball sicher.'],
  [/^(.+?) kurtardı\.$/,                  '$1 hielt den Ball.'],
  [/^(.+?) korner kazandı$/,              '$1 holte eine Ecke heraus'],
  [/^(.+?) sakatlandı$/,                  '$1 hat sich verletzt'],
  [/^(.+?) yerde kaldı — oyun durdu$/,    '$1 bleibt liegen — das Spiel ist unterbrochen'],
  [/^(.+?) oyuna girdi \((.+?)\)$/,       '$1 kam ins Spiel ($2)'],
  [/^(.+?) oyuncu yorgun$/,               '$1 Spieler ist müde'],
  [/^(.+?) cezası bitti$/,                'Sperre von $1 ist abgelaufen'],
  [/^(.+?) şutunu çevirdi$/,              '$1 lenkte den Schuss ab'],
  [/^(.+?)'in şutu direkten döndü!$/,     'Der Schuss von $1 klatschte an den Pfosten!'],
  [/^(.+?)'ın şutu direkten döndü!$/,     'Der Schuss von $1 klatschte an den Pfosten!'],
  [/^(.+?) topla özgürce sürüyor$/,       '$1 zieht frei nach vorn'],
  [/^(.+?) topla süzülüyor$/,             '$1 zieht mit dem Ball davon'],
  [/^(.+?)'un vuruşu direğe çarptı!$/,    'Der Schuss von $1 traf den Pfosten!'],
  [/^(.+?)'nin vuruşu direğe çarptı!$/,   'Der Schuss von $1 traf den Pfosten!'],
  [/^(.+?) vurdu — (.+?) kurtardı$/,      '$1 schoss — $2 hielt'],
  [/^(.+?) milli takımdan çıkarılacak\..*$/, '$1 wird aus der Nationalmannschaft gestrichen. Vergiss nicht, einen Ersatz zu berufen.'],
  [/^(.+?) Milli Takım kadrosuna eklenecek$/, '$1 wird in den Nationalkader aufgenommen'],
  [/^(.+?) kasasına$/,                    'in die Kasse von $1'],
  [/^(.+?) kazananı$/,                    'Sieger von $1'],
  [/^(.+?) ŞAMPİYONU!$/,                  '$1 — MEISTER!'],
  [/^(.+?) Şampiyonu$/, m => _icD(m[1]) + '-Sieger'],
  [/^(.+?) okunmamış mesaj$/,             '$1 ungelesene Nachrichten'],
  [/^(.+?) kişi maçı izliyor$/,           '$1 Personen sehen das Spiel'],
  [/^(.+?) oyuncu sahada$/,               '$1 Spieler auf dem Platz'],
  [/^(.+?) oyuncu satışta$/,              '$1 Spieler zu verkaufen'],
  [/^(.+?) oyuncu kapasitesi$/,           '$1 Zuschauerkapazität'],
  [/^(.+?) sözleşmesiz oyuncu$/,          '$1 Spieler ohne Vertrag'],
  [/^(.+?) zaten dolabında\..*$/,         '$1 ist bereits in deinem Spind. Denselben Gegenstand kannst du kein zweites Mal kaufen.'],
  [/^(.+?) ülkesinden henüz gönderi yok\.$/, 'Aus $1 gibt es noch keine Beiträge.'],
  [/^(.+?) başarımı tamamladın\.$/,       'Du hast den Erfolg „$1“ abgeschlossen.'],
  [/^Bugün (.+?) ile maç var!$/,          'Heute steht das Spiel gegen $1 an!'],
  [/^Gün (\d+) hediyesi: (.+)$/,          'Geschenk für Tag $1: $2'],
  [/^Grup (\d+) · (\d+)\. Sıra$/,         'Gruppe $1 · Platz $2'],
  [/^Grup (\d+)$/,                        'Gruppe $1'],
  [/^Final: (\d+) - (\d+)$/,              'Finale: $1 - $2'],
  [/^Final Sıralaman: (\d+)\. \((.+)\)$/, m => 'Deine Endplatzierung: ' + m[1] + '. (' + _icD(m[2]) + ')'],
  [/^(\d+)\. Hafta Lig Maçı$/,            'Ligaspiel, Woche $1'],
  [/^(\d+)\. MAÇ GÜNÜ$/,                  'SPIELTAG $1'],
  [/^(\d+)\. Sezon Seçim Sonuçları$/,     'Wahlergebnisse der Saison $1'],
  [/^(\d+)\/(\d+) oynandı$/,              '$1/$2 gespielt'],
  [/^Eş zamanlı (\d+) antrenman$/,        '$1 gleichzeitige Einheiten'],
  [/^En fazla (\d+) yardımcı kaptan seçilebilir$/, 'Es können höchstens $1 Vize-Kapitäne gewählt werden'],
  [/^En iyi (\d+) oyuncu listede$/,       'Die besten $1 Spieler in der Liste'],
  [/^\+(\d+) puan$/,                      '+$1 Punkte'],
  [/^\+(\d+) bonus enerji\/gün$/,         '+$1 Bonusenergie/Tag'],
  [/^\+%(\d+) hücum$/,                    '+$1 % Angriff'],
  [/^\(\+(\d+) seviye!\)$/,               '(+$1 Level!)'],
  [/^Antrenman: (.+)$/,                   'Training: $1'],
  [/^Asist: (.+)$/,                       'Vorlagen: $1'],
  [/^Eski: (.+)$/,                        'Alt: $1'],
  [/^Görev ödülü: (.+)$/,                 'Aufgabenbelohnung: $1'],
  [/^Beklenen Hava: (.+)$/, m => 'Wettervorhersage: ' + _icD(m[1])],
  [/^Formasyon değişti: (.+)$/,           'Formation geändert: $1'],
  [/^Formasyon (.+) olarak değiştirildi\.$/, 'Formation auf $1 geändert.'],
  [/^Formasyonu (.+) olarak değiştirelim mi\?$/, 'Sollen wir die Formation auf $1 ändern?'],
  [/^Başlangıç Kasası: (.+)$/,            'Startkapital: $1'],
  [/^Başlatan: (.+?) · Toplam (\d+) oy$/, 'Gestartet von $1 · insgesamt $2 Stimmen'],
  [/^Bildirim Gönderildi — (.+)$/,        'Benachrichtigung gesendet — $1'],
  [/^GOL! (.+)$/,                         'TOR! $1'],
  [/^Gol! (.+)$/,                         'Tor! $1']
);

window.I18N_PATTERNS.de.push(
  [/^Tümü \((\d+)\)$/,                         'Alle ($1)'],
  [/^🌐 Tüm Ligler \((\d+)\)$/,                '🌐 Alle Ligen ($1)'],
  [/^Yarın (.+?) maçı var$/,                   'Morgen steht ein $1-Spiel an'],
  [/^Toplam: (\d+) puan · (\d+)G (\d+)B (\d+)M$/, 'Gesamt: $1 Punkte · $2 S $3 U $4 N'],
  [/^· (\d+) dakika$/,                         '· $1 Minuten'],
  [/^· (\d+) gol kaydı$/,                      '· $1 Tore'],
  [/^· (\d+) gün kaldı$/,                      '· noch $1 Tage'],
  [/^· (\d+) maç$/,                            '· $1 Spiele'],
  [/^· (\d+) sezon kaldı$/,                    '· noch $1 Saisons'],
  [/^· İmza: (.+)$/,                           '· Handgeld: $1'],
  [/^↳ Asist: (.+)$/,                          '↳ Vorlage: $1'],
  [/^→ (\d+) eş zamanlı$/,                     '→ $1 gleichzeitig'],
  [/^→ (\d+) oyuncu$/,                         '→ $1 Spieler'],
  [/^→ −%(\d+) iyileşme$/,                     '→ −$1 % Genesungszeit'],
  [/^Yarı Final · (\d+)\. Maç$/,               'Halbfinale · Spiel $1'],
  [/^Çeyrek Final · (\d+)\. Maç$/,             'Viertelfinale · Spiel $1'],
  [/^Şampiyon · Sezon (\d+)$/,                 'Meister · Saison $1'],
  [/^Şampiyon: (.+)$/,                         'Meister: $1'],
  [/^Grup (\d+) · 4 Ülke$/,                    'Gruppe $1 · 4 Länder'],
  [/^🎫 Sezon (\d+) Hak Kazananları$/,         '🎫 Qualifizierte der Saison $1'],
  [/^📊 (.+?) Seçim Sonuçları$/,               '📊 Wahlergebnisse $1'],
  [/^🏛️ (.+?) Yeni Federasyon Başkanı$/,       '🏛️ $1 — neuer Verbandspräsident'],
  [/^🎉 (.+?) Federasyon Başkanı Seçildin!$/,  '🎉 Du wurdest zum Verbandspräsidenten von $1 gewählt!'],
  [/^📜 (.+?) artık üye\.$/,                   '📜 $1 ist jetzt Mitglied.'],
  [/^🎉 (.+?) takımı senin oldu!$/,            '🎉 $1 gehört jetzt dir!'],
  [/^🎉 (.+?) takımına katıldın!$/,            '🎉 Du bist $1 beigetreten!'],
  [/^🚀 (.+?) takımına katıldın!$/,            '🚀 Du bist $1 beigetreten!'],
  [/^✅ (.+?) takımına katıldın \(sözleşmesiz — istediğin zaman ayrılabilirsin\)\.$/,
    '✅ Du bist $1 beigetreten (ohne Vertrag — du kannst jederzeit gehen).'],
  [/^👑 (.+?) takımını satın aldın! Artık kaptansın\.$/,
    '👑 Du hast $1 gekauft! Du bist jetzt Kapitän.'],
  [/^🤝 (.+?) takımına katılma isteği gönderildi!$/, '🤝 Beitrittsanfrage an $1 gesendet!'],
  [/^📨 (.+?) kaptanına katılma isteği gönderildi$/, '📨 Eine Beitrittsanfrage wurde an den Kapitän von $1 gesendet'],
  [/^⚠️ (.+?) takımına zaten bekleyen bir isteğin var\.$/, '⚠️ Du hast bereits eine offene Anfrage an $1.'],
  [/^📨 (.+?) davetinizi kabul etti ve takıma katıldı \((.+?)\)\.$/,
    '📨 $1 hat eure Einladung angenommen und ist dem Team beigetreten ($2).'],
  [/^✅ (.+?) takıma katıldı \((.+?)\)\.$/,     '✅ $1 ist dem Team beigetreten ($2).'],
  [/^✅ (.+?) takıma katıldı! (.+?) kasadan ödendi\.$/, '✅ $1 ist dem Team beigetreten! $2 wurden aus der Kasse gezahlt.'],
  [/^✅ (.+?) kişisi takımdan çıkartıldı \((.+?)\)\.$/, '✅ $1 Spieler wurden aus dem Team entfernt ($2).'],
  [/^✅ (.+?) satın alındı \((.+?)\)$/,         '✅ $1 gekauft ($2)'],
  [/^✅ (.+?) satıştan geri alındı\.$/,         '✅ $1 wurde vom Verkauf zurückgezogen.'],
  [/^✅ (.+?) Seviye (\d+)! \((.+?)\)$/,        '✅ $1 Level $2! ($3)'],
  [/^✅ Alt mevki (.+?) olarak güncellendi\.$/, '✅ Nebenposition auf $1 aktualisiert.'],
  [/^✅ Forma renkleri güncellendi \((.+?)\)$/, '✅ Trikotfarben aktualisiert ($1)'],
  [/^✅ Gönderildi: (.+)$/,                     '✅ Gesendet: $1'],
  [/^✅ Yenileme onaylandı: (.+)$/,             '✅ Verlängerung genehmigt: $1'],
  [/^✅ Takımın satışa çıkarıldı: (.+)$/,       '✅ Dein Team steht zum Verkauf: $1'],
  [/^✅ İlanın güncellendi: (.+)$/,             '✅ Dein Angebot wurde aktualisiert: $1'],
  [/^✅ Ödül alındı[:·] (.+)$/,                 '✅ Belohnung abgeholt: $1'],
  [/^✅ Transfer kabul edildi! (.+?) → sözleşme imzalandı\.$/, '✅ Transfer angenommen! $1 → Vertrag unterschrieben.'],
  [/^✅ Transfer kabul edildi! (.+)$/,          '✅ Transfer angenommen! $1'],
  
  
  
  
  
  
  [/^🏆 (.+?) hesabına eklendi!$/,             '🏆 $1 wurde deinem Konto gutgeschrieben!'],
  [/^💎 \+(\d+) elmas kazandın!$/,             '💎 Du hast $1 Diamanten gewonnen!'],
  [/^💎 Yetersiz elmas! (.+?) daha gerekli\.$/, '💎 Nicht genug Diamanten! $1 mehr erforderlich.'],
  [/^❌ (.+?) daha gerek$/,                     '❌ $1 mehr erforderlich'],
  [/^❌ Cüzdanında yeterli (.+?) yok\.$/,       '❌ Du hast nicht genug $1 in deiner Geldbörse.'],
  [/^Cüzdanında yeterli (.+?) yok\.$/,         'Du hast nicht genug $1 in deiner Geldbörse.'],
  [/^🤝 (.+?) kasaya bağışlandı!$/,            '🤝 $1 an die Kasse gespendet!'],
  [/^🏷️ (.+?) satışa çıktı: (.+)$/,            '🏷️ $1 steht zum Verkauf: $2'],
  [/^💶 (.+?) piyasa değeri güncellendi: (.+)$/, '💶 Marktwert von $1 aktualisiert: $2'],
  [/^⭐ En güçlü: (.+)$/,                       '⭐ Stärkste: $1'],
  [/^⭐ Milli Takım Kadrosu \((.+?)\)$/,        '⭐ Nationalkader ($1)'],
  [/^⏰ (.+?) vs (.+?) · (.+?)'de başlayacak$/, '⏰ $1 vs. $2 · beginnt um $3'],
  [/^(.+?) vs (.+?) — (\d+) dakikaya başlıyor$/, '$1 vs. $2 — Anpfiff in $3 Minuten'],
  [/^Yeni kaptan (.+?) olsun mu\?$/,           '$1 zum neuen Kapitän machen?'],
  [/^Tüm mesajların \((\d+) adet\) silinecek\. Bu işlem geri alınamaz\.$/,
    'Alle deine Nachrichten ($1) werden gelöscht. Das kann nicht rückgängig gemacht werden.'],
  [/^Şu an (\d+) aktif teklif var, hepsi iptal olacak\.$/, 'Es gibt derzeit $1 aktive Angebote; alle werden storniert.'],
  [/^Top 50 içinde (.+)$/,                     'In den Top 50: $1'],
  [/^İlk 4 takım (.+?)e yükselir\.$/,          'Die besten 4 Teams steigen in $1 auf.'],
  [/^İlk (\d+)$/,                              'Top $1'],
  [/^Gün (\d+) Hediyen Hazır$/,                'Geschenk für Tag $1 bereit'],
  [/^(\d+) sezon$/,                            '$1 Saisons'],
  [/^(\d+) yıl$/,                              '$1 Jahre'],
  [/^(\d+) antrenman$/,                        '$1 Einheiten'],
  [/^(\d+) asist$/,                            '$1 Vorlagen'],
  [/^(\d+) kulüp$/,                            '$1 Vereine'],
  [/^(\d+) dakika$/,                           '$1 Minuten']
);

window.I18N_PATTERNS.de.push(
  [/^(\d+) galibiyet al$/,                    'Gewinne $1 Spiele'],
  [/^Takım sohbetinde (\d+) mesaj at$/,       'Schreibe $1 Nachrichten im Team-Chat'],
  [/^(\d+) kez maçın adamı ol$/,              'Werde $1-mal Spieler des Spiels'],
  [/^(\d+) kez takıma katıl$/,                'Tritt $1-mal einem Team bei'],
  [/^(\d+)\. gün oyunda$/,                    'Tag $1 im Spiel'],
  [/^90 dk performans$/,                      '90-Minuten-Leistung']
);

window.I18N_PATTERNS.de.push(
  [/^(Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) · G(\d+)$/,
    m => _icD(m[1]) + ' · T' + m[2]],
  [/^G(\d+)$/, 'T$1']
);

window.I18N_PATTERNS.de.push(
  [/^\((.+?)\) takıma katıldı\.$/,                    '($1) ist dem Team beigetreten.'],
  [/^Kaptan (.+?)'a sözleşme yenileme talebi gönderdin\.$/, 'Du hast Kapitän $1 eine Anfrage zur Vertragsverlängerung gesendet.'],
  [/^Enerjin tamamen doldu \((.+?)\)\.$/,             'Deine Energie ist voll ($1).'],
  [/^Giriş serin (\d+)\. günde\.$/,                   'Deine Login-Serie steht bei Tag $1.'],
  [/^Haftalık yarışını (\d+)\. sırada tamamladın\.$/, 'Du hast das Wochenrennen auf Platz $1 beendet.'],
  [/^Tebrikler! Maçtaki performansınla XP kazanarak (\d+)\. seviyeye yükseldin\.$/,
    'Glückwunsch! Deine Leistung brachte XP und dich auf Level $1.'],
  [/^Tebrikler, (\d+)\. seviyeye ulaştın\.$/,         'Glückwunsch, du hast Level $1 erreicht.'],
  [/^Tebrikler! (.+?) yarışında \*\*#(\d+)\*\* sırada bitirdin\.$/,
    m => 'Glückwunsch! Im Rennen „' + _icD(m[1]) + '“ hast du Platz #' + m[2] + ' belegt.'],
  [/^ile sözleşmen (\d+)\. sezon sonunda doldu\.$/,   'ist dein Vertrag am Ende von Saison $1 ausgelaufen.'],
  [/^ile sözleşmen (\d+) gün içinde sona eriyor\.$/,  'läuft dein Vertrag in $1 Tagen aus.']
);

window.I18N_PATTERNS.de.push(
  [/^Seviye (\d+)$/,                          'Level $1'],
  [/^Seviye (\d+) Oldun!$/,                   'Du hast Level $1 erreicht!'],
  [/^Seviye (\d+) → (\d+)$/,                  'Level $1 → $2'],
  [/^Seviye (\d+)'a Yükseldin!$/,             'Du bist auf Level $1 aufgestiegen!'],
  [/^Sv\.(\d+)'e yükseldi$/,                  'stieg auf Lv.$1'],
  [/^Oyuncu Sv\.(\d+)$/,                      'Spieler Lv.$1'],
  [/^Sezon (\d+) \(Aktif\)$/,                 'Saison $1 (aktiv)'],
  [/^SEZON (\d+) SONA ERDİ$/,                 'SAISON $1 IST BEENDET'],
  [/^Sezon (\d+) sona erdi!$/,                'Saison $1 ist beendet!'],
  [/^Sezon (\d+) Federasyon Başkanı:$/,       'Verbandspräsident der Saison $1:'],
  [/^Sezona (\d+) gün$/,                      'Noch $1 Tage bis zur Saison'],
  [/^Sezonun (\d+)\. gününde · (\d+) gün kaldı$/, 'Am $1. Saisontag · noch $2 Tage'],
  
  [/^Sezon Sonu \((.+?)\)$/,                  'Saisonende ($1)'],
  [/^Slot (\d+) Aç\?$/,                       'Slot $1 freischalten?'],
  [/^Slot (\d+) açma$/,                       'Slot $1 freischalten'],
  [/^Önce Slot (\d+)'i açmalısın!$/,          'Du musst zuerst Slot $1 freischalten!'],
  [/^Evet, (.+?) ile Aç$/,                    'Ja, mit $1 freischalten'],
  [/^Minimum fiyat (.+?) olmalı\.$/,          'Der Mindestpreis muss $1 betragen.'],
  [/^Son (\d+) · (\d+)\. Maç$/,               'Runde der letzten $1 · Spiel $2'],
  [/^Penaltılar (\d+)-(\d+)$/,                'Elfmeter $1-$2'],
  [/^Penaltı! (.+)$/,                         'Elfmeter! $1'],
  [/^Kale vuruşu — (.+)$/,                    'Abstoß — $1'],
  [/^Taç — (.+)$/,                            'Einwurf — $1'],
  [/^Sakatlık · (.+)$/,                       'Verletzung · $1'],
  [/^Sarı kart · (.+)$/,                      'Gelbe Karte · $1'],
  [/^Kırmızı kart · (.+)$/,                   'Rote Karte · $1'],
  [/^KIRMIZI KART! (.+?) oyun dışı$/,         'ROTE KARTE! $1 muss runter'],
  [/^Maç (.+?) dakika sonra başlayacak — şimdi izlenemez$/, 'Das Spiel beginnt in $1 Minuten — noch nicht anzusehen'],
  [/^Maç (.+?) otomatik başlayacak$/,         'Das Spiel startet $1 automatisch'],
  [/^Mağaza · (.+)$/,                         'Shop · $1'],
  [/^Oyuncu Analizi (.+)$/,                   'Spieleranalyse $1'],
  [/^Piyasa Değerin (.+?) Sınırını Geçti$/,   'Dein Marktwert hat die Grenze von $1 überschritten'],
  [/^Sözleşmen (\d+) Gün Sonra Bitiyor$/,     'Dein Vertrag läuft in $1 Tagen aus'],
  [/^Bu sezon (.+?) maçı yok$/,               'Diese Saison kein $1-Spiel'],
  [/^Bu sezon: \+(.+)$/,                      'Diese Saison: +$1'],
  
  [/^TAKİP ETTİKLERİM · (.+)$/,               'ICH FOLGE · $1'],
  [/^TAKİPÇİLERİM · (.+)$/,                   'MEINE FOLLOWER · $1'],
  
  [/^Kullanıcı bulunamadı: @(.+)$/,           'Nutzer nicht gefunden: @$1'],
  [/^Henüz mesaj yok\. (.+?) ile konuşmaya başla\.$/, 'Noch keine Nachrichten. Beginne eine Unterhaltung mit $1.'],
  [/^Antrenman Merkezi Sv\.(\d+) · Eş Zamanlı: (.+)$/, 'Trainingszentrum Lv.$1 · gleichzeitig: $2'],
  [/^Antrenman Merkezi Sv\.(\d+): Eş zamanlı en fazla (\d+) antrenman\. Tesisi yükselt!$/,
    'Trainingszentrum Lv.$1: höchstens $2 gleichzeitige Einheiten. Bau die Anlage aus!'],
  [/^Sakatlık süresi −%(\d+)$/,               'Verletzungsdauer −$1 %'],
  [/^⚡\+(\d+) bonus enerji takıma eklendi!$/, '⚡+$1 Bonusenergie zum Team hinzugefügt!'],
  [/^Sezon başlangıcına (\d+) gün — şimdi antrenmanla seviyeni yükselt$/,
    'Noch $1 Tage bis zum Saisonstart — steigere jetzt dein Level durch Training'],
  
  [/^Yeterli paran yok! Gerekli: (.+?) · Mevcut: (.+)$/, 'Du hast nicht genug Geld! Erforderlich: $1 · Aktuell: $2'],
  [/^❌ Bonservis için kasa yetersiz! Gereken: (.+?) · Mevcut: (.+)$/,
    '❌ Die Kasse reicht für die Ablöse nicht! Erforderlich: $1 · Aktuell: $2'],
  [/^❌ İmza elması için kasa yetersiz! Gereken: (.+?) · Mevcut: (.+)$/,
    '❌ Die Kasse reicht für das Handgeld nicht! Erforderlich: $1 · Aktuell: $2'],
  [/^❌ Kasada yeterli elmas yok! Mevcut: (.+)$/, '❌ Nicht genug Diamanten in der Kasse! Aktuell: $1'],
  [/^❌ Teklif satıcı fiyatının altında olamaz \(min (.+?)\)\.$/,
    '❌ Das Angebot darf nicht unter dem Preis des Verkäufers liegen (min. $1).'],
  [/^⚠️ Kadro dolu \((.+?)\)\. Tesisleri yükselt veya bir oyuncu kov\.$/,
    '⚠️ Kader voll ($1). Bau die Anlagen aus oder stelle einen Spieler frei.'],
  [/^⚠️ Mevcut takımın \((.+?)\) varken yeni takım satın alırsan, eski takımın senden ayrılır\.$/,
    '⚠️ Kaufst du ein neues Team, während du $1 hast, trennt sich dein altes Team von dir.'],
  [/^⚠️ Takım kasasında yetersiz elmas\. Gerekli: (.+?), kasada: (.+?)\.$/,
    '⚠️ Nicht genug Diamanten in der Teamkasse. Erforderlich: $1, in der Kasse: $2.'],
  [/^⚠️ Bu numara (.+?) oyuncusunda kullanılıyor\.$/, '⚠️ Diese Nummer wird von $1 genutzt.'],
  [/^İmza elması için kasada yeterli elmas yok \(mevcut: (.+?)\)$/,
    'Für das Handgeld sind nicht genug Diamanten in der Kasse (aktuell: $1)'],
  [/^Bu slotu açmak için (.+?) harcanacak\. \(Mevcut: (.+?)\)$/,
    'Das Freischalten dieses Slots kostet $1. (Aktuell: $2)'],
  [/^Bu item için (.+?) gerekli ama sende sadece (.+?) var\..*$/,
    'Dieser Gegenstand kostet $1, du hast aber nur $2. Du kannst ein Diamantenpaket kaufen.'],
  [/^Avatar değişimi için (.+?) gerekli ama sende sadece (.+?) var\.$/,
    'Ein Avatarwechsel kostet $1, du hast aber nur $2.'],
  [/^(Senin|Rakip) takımın maçıyla çakışıyor: (.+?)\. En az 1 saat boşluk gerekli\.$/,
    'Kollidiert mit einem Spiel: $2. Mindestens 1 Stunde Abstand ist erforderlich.'],
  [/^Senin maçınla çakışıyor: (.+?)\. En az 1 saat boşluk gerekli\.$/,
    'Kollidiert mit deinem Spiel: $1. Mindestens 1 Stunde Abstand ist erforderlich.'],
  [/^Rakip takımın maçıyla çakışıyor: (.+?)\. En az 1 saat boşluk gerekli\.$/,
    'Kollidiert mit einem Spiel des Gegners: $1. Mindestens 1 Stunde Abstand ist erforderlich.'],
  [/^✓ Kaydedildi · (.+)$/,                   '✓ Gespeichert · $1'],
  [/^✅ Ödül alındı · (.+)$/,                  '✅ Belohnung abgeholt · $1'],
  [/^🏆 ÖDÜLÜ AL[:·] (.+)$/,                   '🏆 BELOHNUNG ABHOLEN: $1'],
  [/^💰 Sezon Ödülü: (.+)$/,                   '💰 Saisonprämie: $1'],
  [/^💎 (.+?)'den başlıyor$/,                  '💎 ab $1'],
  
  [/^🚪 Takım satıldı, (.+?) iade edildi\.$/,  '🚪 Team verkauft, $1 erstattet.'],
  
  [/^🌍 (.+?): Çeviri yakında! Şimdilik Türkçe kullanılıyor\.$/,
    '🌍 $1: Übersetzung folgt in Kürze! Vorerst wird Türkisch verwendet.']
);

/* ══ DESENLER · 7. küme · tarih biçimleri, lig/grup, arşiv ══ */
window.I18N_PATTERNS.de.push(
  [/^(Pzr|Paz|Pzt|Sal|Çar|Per|Cum|Cmt) (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)$/,
    m => _icD(m[1]) + ' ' + m[2] + '. ' + _icD(m[3])],
  [/^(Pzr|Paz|Pzt|Sal|Çar|Per|Cum|Cmt) (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (\d{4})$/,
    m => _icD(m[1]) + ' ' + m[2] + '. ' + _icD(m[3]) + ' ' + m[4]],
  [/^(Pzr|Paz|Pzt|Sal|Çar|Per|Cum|Cmt) (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) · (.+)$/,
    m => _icD(m[1]) + ' ' + m[2] + '. ' + _icD(m[3]) + ' · ' + m[4]],
  [/^· Gün (\d+)$/,                    '· Tag $1'],
  [/^- Gün (\d+)$/,                    '- Tag $1'],
  [/^Gün (\d+)$/,                      'Tag $1'],
  [/^· Gün (\d+) \/ (\d+)$/,           '· Tag $1 / $2'],
  [/^Sezon$/,                          'Saison'],
  [/^Sezonun (\d+)\. gününde$/,        'Am $1. Saisontag'],
  [/^Sezonun (\d+)\. gününde · (\d+) gün kaldı$/, 'Tag $1 der Saison · noch $2 Tage'],
  [/^(\d+) gün kaldı$/,                'noch $1 Tage'],
  [/^(\d+)\. gününde$/,                'am Tag $1'],

  [/^(.*?)(\d+)\. Lig · Week (\d+)$/,
    m => m[1] + (_DE_LIG[Number(m[2])] || (m[2] + '. Liga')) + ' · Woche ' + m[3]],
  [/^(.*?)(\d+)\. Lig · (.+)$/,
    m => m[1] + (_DE_LIG[Number(m[2])] || (m[2] + '. Liga')) + ' · ' + _icD(m[3])],
  [/^(.*?)Grup ([A-H]) · (\d+) Ülke$/, m => m[1] + 'Gruppe ' + m[2] + ' · ' + m[3] + ' Länder'],
  [/^(.*?)Grup ([A-H])$/,              m => m[1] + 'Gruppe ' + m[2]],
  [/^(.*?)(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi)$/,
    m => m[1] + _icD(m[4]) + ', ' + m[2] + '. ' + _icD(m[3])],
  
  
  [/^(🟨|🟥|⚽|🅰️) (\d+) maç$/, m => m[1] + ' ' + m[2] + (m[2] === '1' ? ' Spiel' : ' Spiele')],
  [/^(🟨|🟥|⚽|🅰️) (\d+) gol$/,  m => m[1] + ' ' + m[2] + (m[2] === '1' ? ' Tor' : ' Tore')],

  [/^(.+?) · Süper Lig$/,  m => _icD(m[1]) + ' · Superliga'],
  [/^(.+?) · (\d+)\. Lig$/, m => _icD(m[1]) + ' · ' + (_DE_LIG[Number(m[2])] || (m[2] + '. Liga'))],
  [/^(.+?) \((\d+)\)$/, m => _icD(m[1]) + ' (' + m[2] + ')'],
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) · (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi)$/,
    m => m[1] + '. ' + _icD(m[2]) + ' · ' + _icD(m[3])],
  [/^(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) · (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi)$/,
    m => m[1] + '. ' + _icD(m[2]) + ' · ' + _icD(m[3])],
  [/^(🏆 )?ÖDÜLÜ AL · (.+)$/,     m => (m[1] || '') + 'BELOHNUNG ABHOLEN · ' + m[2]],
  [/^Elite Ligi · (.+)$/,         'Elite League · $1'],
  [/^(\d+) maçlık$/,              '$1-Spiele'],

  [/^⬆️ (.+?)'e yükseldi$/,  m => '⬆️ Aufgestiegen in ' + _icD(m[1])],
  [/^⬆️ (.+?)'a yükseldi$/,  m => '⬆️ Aufgestiegen in ' + _icD(m[1])],
  [/^⬇️ (.+?)'e düştü$/,     m => '⬇️ Abgestiegen in '  + _icD(m[1])],
  [/^⬇️ (.+?)'a düştü$/,     m => '⬇️ Abgestiegen in '  + _icD(m[1])],
  [/^✔️ (.+?)'de kaldı$/,    m => '✔️ Verblieben in '   + _icD(m[1])],
  [/^✔️ (.+?)'da kaldı$/,    m => '✔️ Verblieben in '   + _icD(m[1])],
  [/^⬆️ (.+?)'e yükselenler$/, m => '⬆️ Aufsteiger in ' + _icD(m[1])],
  [/^⬇️ (.+?)'e düşenler$/,    m => '⬇️ Absteiger in '  + _icD(m[1])],
  [/^🏆 (.+?) Şampiyonu$/,   m => '🏆 ' + _icD(m[1]) + '-Sieger'],
  [/^🏅 Ligde (\d+)\.$/,     '🏅 Platz $1 in der Liga'],
  [/^(.+?) · (\d+)\. sıra$/, m => _icD(m[1]) + ' · Platz ' + m[2]],
  [/^(.+?) · (\d+)\.$/,      m => _icD(m[1]) + ' · ' + m[2] + '.'],
  [/^(.+?) · Sezon (\d+)$/,  m => _icD(m[1]) + ' · Saison ' + m[2]],
  [/^(\d+) maç · (.+)$/,     m => m[1] + ' Spiele · ' + _icD(m[2])],
  [/^SEZON (\d+)$/,          'SAISON $1'],
  [/^SEZON (\d+) · CANLI$/,  'SAISON $1 · LIVE'],
  [/^(.+?) için Sezon (\d+) lig kaydı bulunamadı\.$/, 'Für $1 wurde in Saison $2 kein Ligaeintrag gefunden.'],
  [/^Sezon (\d+) için (.+?) lig kaydı yok\.$/,        'Für $2 gibt es in Saison $1 keinen Ligaeintrag.'],
  [/^(.+?) · Sezon (\d+) · (\d+) kupa$/,
    m => _icD(m[1]) + ' · Saison ' + m[2] + ' · ' + m[3] + (m[3] === '1' ? ' Trophäe' : ' Trophäen')],
  [/^Sezon (\d+) Kazananlar$/,  'Sieger der Saison $1'],
  [/^🌍 Avrupa kupası katılım hakkı · Sezon (\d+)$/, '🌍 Qualifikation für den Europapokal · Saison $1'],
  [/^(\d+) takım · Sezon (\d+)$/, '$1 Teams · Saison $2'],
  [/^Bu filtrede Sezon (\d+) kupası yok\.$/, 'Zu diesem Filter gibt es keine Trophäen aus Saison $1.'],
  [/^Bu filtrede (.+?) kupası yok\.$/, m => 'Zu diesem Filter gibt es keine Trophäen von ' + _icD(m[1]) + '.'],
  [/^Sezon (\d+) · (.+)$/, m => 'Saison ' + m[1] + ' · ' + _icD(m[2])],
  [/^(\d+) takım$/,               '$1 Teams'],
  [/^(\d+) takım · (.+)$/,        m => m[1] + ' Teams · ' + _icD(m[2])],
  [/^(\d+) PUAN · (.+)$/,         '$1 PUNKTE · $2'],
  [/^(\d+) PUAN$/,                '$1 PUNKTE'],
  [/^(\d+) puan · (.+)$/,         m => m[1] + ' Punkte · ' + _icD(m[2])],
  [/^(\d+) maç · (\d+) puan · (.+) av\.$/, '$1 Spiele · $2 Punkte · $3 TD']
);

/* ══ DESENLER · 8. küme · kariyer, maç günü, kasa hareketleri ══ */
window.I18N_PATTERNS.de.push(
  [/^Sv\.\s?(\d+)$/,                     'Lv. $1'],
  [/^Sv\.(\d+) · (.+)$/,   m => 'Lv.' + m[1] + ' · ' + _icD(m[2])],
  [/^🎬 Kariyer: (.+)$/,   m => '🎬 Karriere: ' + _icD(m[1])],
  [/^Kariyer: (.+)$/,      m => 'Karriere: ' + _icD(m[1])],
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (\d{4}) · S(\d+)$/,
    m => m[1] + '. ' + _icD(m[2]) + ' ' + m[3] + ' · S' + m[4]],
  [/^(.+?) · Lig$/,        m => m[1] + ' · Liga'],

  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) · (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)$/,
    m => m[1] + '. ' + _icD(m[2]) + ' · ' + m[3] + '. ' + _icD(m[4])],
  [/^1\.M (.+?) · 2\.M (.+)$/, m => 'Hinspiel ' + _icD(m[1]) + ' · Rückspiel ' + _icD(m[2])],
  [/^(\d+)\.M (.+)$/,          m => 'Spiel ' + m[1] + ' ' + _icD(m[2])],
  [/^(.+?) · tek maç$/,        m => _icD(m[1]) + ' · ein Spiel'],
  [/^(\d+)\. Maç Günü · (.+)$/, m => 'Spieltag ' + m[1] + ' · ' + _icD(m[2])],
  [/^Sezon (\d+) sonu sıralamasından · Play-Off'a gidecek takımlar$/,
    'Aus der Abschlusstabelle von Saison $1 · Teams, die in die Play-offs gehen'],
  [/^(.+?) — Senin Takımın$/,  m => _icD(m[1]) + ' — dein Team'],


  [/^(.+?) vurdu, top auta gitti$/,          '$1 schoss, der Ball ging daneben'],
  [/^(.+?) vurdu — (.+?) kurtardı$/,         '$1 schoss — $2 hielt'],
  [/^(.+?)['’](in|ın|nin|nın) şutu direkten döndü!$/, 'Der Schuss von $1 klatschte an den Pfosten!'],
  [/^(.+?)['’](in|ın|nin|nın) vuruşu direğe çarptı!$/, 'Der Schuss von $1 traf den Pfosten!'],
  [/^(.+?): (.+?) çıktı, (.+?) girdi$/,      '$1: $2 raus, $3 rein'],
  [/^(.+?) topu kaptı$/,                     '$1 eroberte den Ball'],
  [/^(.+?) ofsayta düştü$/,                  '$1 stand im Abseits'],
  [/^(.+?) kafayla gol attı!$/,              '$1 traf per Kopf!'],
  [/^(.+?) penaltıyı gole çevirdi\.?$/,      '$1 verwandelte den Elfmeter'],
  [/^(.+?) penaltıyı kaçırdı!$/,             '$1 verschoss den Elfmeter!'],
  [/^(.+?) sakatlandı$/,                     '$1 hat sich verletzt'],

  [/^(\d+)\. MAÇ GÜNÜ · (\d{1,2}) (OCA|ŞUB|MAR|NİS|MAY|HAZ|TEM|AĞU|EYL|EKİ|KAS|ARA) (Paz|Pzt|Sal|Çar|Per|Cum|Cmt)$/,
    m => 'SPIELTAG ' + m[1] + ' · ' + _icD(m[4]) + ' ' + m[2] + '. ' + _icD(m[3])],
  [/^(\d+)\. MAÇ GÜNÜ · (.+)$/,  m => 'SPIELTAG ' + m[1] + ' · ' + _icD(m[2])],
  [/^(\d+)\. MAÇ GÜNÜ$/,         'SPIELTAG $1'],
  [/^(\d+)\. Maç Günü · (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (Paz|Pzt|Sal|Çar|Per|Cum|Cmt)$/,
    m => 'Spieltag ' + m[1] + ' · ' + _icD(m[4]) + ' ' + m[2] + '. ' + _icD(m[3])],
  [/^(\d{1,2}) (OCA|ŞUB|MAR|NİS|MAY|HAZ|TEM|AĞU|EYL|EKİ|KAS|ARA) (Paz|Pzt|Sal|Çar|Per|Cum|Cmt)$/,
    m => _icD(m[3]) + ' ' + m[1] + '. ' + _icD(m[2])],
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (Paz|Pzt|Sal|Çar|Per|Cum|Cmt)$/,
    m => _icD(m[3]) + ' ' + m[1] + '. ' + _icD(m[2])],
  [/^(.+?) · Güncel aşama: (.+)$/, m => _icD(m[1]) + ' · Aktuelle Phase: ' + _icD(m[2])],
  [/^(.+?) · Güncel aşama:$/,      m => _icD(m[1]) + ' · Aktuelle Phase:'],
  [/^⭐ Milli Takım Kadrosu \((\d+)\/(\d+)\)$/, '⭐ Nationalkader ($1/$2)'],
  [/^Milli Takım Kadrosu \((\d+)\/(\d+)\)$/,   'Nationalkader ($1/$2)'],

  [/^Yetenek (\d+)$/,                        'Fähigkeit $1'],
  [/^Seviye (\d+) → (\d+)$/,                 'Level $1 → $2'],
  [/^🎉 Yetenek (\d+) → (\d+)$/,             '🎉 Fähigkeit $1 → $2'],
  [/^Galibiyet Primi @ (.+)$/,               'Siegprämie @ $1'],
  [/^Galibiyet Primi vs (.+)$/,              'Siegprämie gegen $1'],
  [/^Beraberlik Primi @ (.+)$/,              'Prämie für Unentschieden @ $1'],
  [/^Beraberlik Primi vs (.+)$/,             'Prämie für Unentschieden gegen $1'],
  [/^Bilet Geliri: (.+)$/,                   'Ticketeinnahmen: $1'],
  [/^Bilet Geliri \((.+?) \/ (.+?) kapasite\)$/, 'Ticketeinnahmen ($1 / $2 Kapazität)'],
  [/^Bilet Geliri \((.+)\)$/,                'Ticketeinnahmen ($1)'],
  [/^Maaş Ödemesi: (.+?) \(Sezon (\d+) Gün (\d+)\)$/, 'Gehaltszahlung: $1 (Saison $2, Tag $3)'],
  [/^Maaş Ödemesi: (.+)$/,                   'Gehaltszahlung: $1'],
  [/^Finans Merkezi Bonus \(\+%(\d+)\)$/,    'Bonus des Finanzzentrums (+$1 %)'],
  [/^Sezon Sonu \((.+)\)$/,                  'Saisonende ($1)'],
  [/^(.+?) Bonusu \((.+?)\)$/,     m => _icD(m[1]) + '-Bonus (' + m[2] + ')'],
  [/^Sonraki değişim: (\d+) elmas$/,         'Nächste Änderung: $1 Diamanten'],
  [/^(\d+) elmas$/,                          '$1 Diamanten'],
  [/^Maliyet kasadan düşülür · her değişimde \+(\d+) artar$/,
    'Die Kosten werden der Kasse entnommen · steigen mit jeder Änderung um +$1'],

  [/^(\d+)\. (Kaleci|Sağ Bek|Stoper|Sol Bek|Defansif Orta Saha|Merkez Orta Saha|Sağ Kanat|Sol Kanat|Forvet Arkası|Sağ Forvet|Sol Forvet|Forvet)$/,
    m => m[1] + '. ' + _icD(m[2])],
  [/^🎬 Kariyer başlangıcı: (.+)$/,  m => '🎬 Karrierestart: ' + _icD(m[1])],
  [/^Kariyer başlangıcı: (.+)$/,     m => 'Karrierestart: ' + _icD(m[1])],
  [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (\d{4})$/,
    m => m[1] + '. ' + _icD(m[2]) + ' ' + m[3]],
  [/^SV (\d+)$/,   'LV $1'],
  [/^SV(\d+)$/,    'LV$1'],
  [/^→ ?LV\.(\d+)$/, '→ LV.$1']
);

/* ══ DESENLER · 9. küme · arşiv/istatistik, maç anlatımı, tesis ══ */
window.I18N_PATTERNS.de.push(
  [/^İlk (\d+)$/,                              'Top $1'],
  [/^(.+?) \(Top (\d+)\)$/,       m => _icD(m[1]) + ' (Top ' + m[2] + ')'],
  [/^(.+?) \(Toplam (\d+)-(\d+)\)$/, m => _icD(m[1]) + ' (Gesamt ' + m[2] + '-' + m[3] + ')'],
  [/^(\d+) lig · (\d+) takım$/,                '$1 Ligen · $2 Teams'],
  [/^(\d+) şehir · (\d+) lig$/,                '$1 Städte · $2 Ligen'],
  [/^(.+?) · (.+?) · (.+?) nüfus$/, m => _icD(m[1]) + ' · ' + _icD(m[2]) + ' · ' + m[3] + ' Einwohner'],
  [/^(\d+) maç sonuçları$/,                    '$1 Spielergebnisse'],
  [/^(\d+) asist \+(\d+)XP$/,                  '$1 Vorlagen +$2 XP'],
  [/^(\d+) gol \+(\d+)XP$/,                    '$1 Tore +$2 XP'],
  [/^(\d+) dk (\d+) sn sonra$/,                'in $1 Min. $2 Sek.'],
  [/^(\d+) sa (\d+) dk sonra$/,                'in $1 Std. $2 Min.'],
  [/^(\d+) gün (\d+) sa sonra$/,               'in $1 T. $2 Std.'],
  [/^(\d+) saniye sonra$/,                     'in $1 Sekunden'],
  [/^(\d+) gün sonra$/,                        'in $1 Tagen'],
  [/^(\d+) dakika · (.+)$/,       m => m[1] + ' Minuten · ' + _icD(m[2])],
  [/^(\d+)\. atış ·$/,                         'Schütze $1 ·'],
  [/^(\d+)\/4 TAKSİT \(GÜN (\d+)\)$/,          '$1/4 RATEN (TAG $2)'],
  [/^(\d+)\/(\d+) · yabancı (\d+)\/(\d+)$/,    '$1/$2 · Ausländer $3/$4'],
  [/^(\d+)K \/ hafta$/,                        '$1K / Woche'],
  [/^(.+?) · Seviye$/,            m => _icD(m[1]) + ' · Level'],
  [/^(.+?) · Takım: (.+)$/,       m => _icD(m[1]) + ' · Team: ' + m[2]],
  [/^(.+?) · Satıcı: (.+)$/,      m => _icD(m[1]) + ' · Verkäufer: ' + m[2]],
  [/^(.+?) · Kupa Koleksiyonu$/,  m => _icD(m[1]) + ' · Trophäensammlung'],
  [/^(.+?) · (\d+) Lig$/,         m => _icD(m[1]) + ' · ' + m[2] + ' Ligen'],
  [/^(.+?) — Henüz Hazır Değil$/, m => _icD(m[1]) + ' — noch nicht bereit'],
  [/^(.+?) — (\d+)\. günde \((\d+) günlük\)$/, m => _icD(m[1]) + ' — am Tag ' + m[2] + ' (' + m[3] + ' Tage)'],
  [/^(.+?)'dan (.+?)'a transfer$/,             'Transfer von $1 zu $2'],
  [/^(.+?) Başarım Açıldı — Ödüllerini Al$/,   m => _icD(m[1]) + ' Erfolg freigeschaltet — hol dir deine Belohnungen'],
  [/^Başarım Açıldı — Ödülünü Al$/,            'Erfolg freigeschaltet — hol dir deine Belohnung'],
  [/^(.+?) Boşta · Bonservis yok$/,            m => _icD(m[1]) + ' vereinslos · keine Ablöse'],
  [/^(.+?) Kontratlı oyuncu\. Bonservis kasandan$/, m => _icD(m[1]) + ' Spieler unter Vertrag. Die Ablöse kommt aus deiner Kasse'],
  [/^(.+?) Oyuncu Bitkin — Rotasyon Öner$/,    m => _icD(m[1]) + ' Spieler erschöpft — Rotation vorschlagen'],
  [/^(.+?) Yönetimi$/,            m => _icD(m[1]) + '-Verwaltung'],
  [/^(.+?) Milli Takım$/,         m => 'Nationalmannschaft ' + _icD(m[1])],
  [/^(.+?) işlemi sadece transfer dönemlerinde yapılabilir$/,
    m => _icD(m[1]) + ' ist nur während der Transferfenster möglich'],
  
  [/^(.+?) takımı şu an dolu$/,                m => _icD(m[1]) + ' ist derzeit voll'],
  [/^(.+?) milli takımıyla kazanılan kupalar$/, m => 'Trophäen mit der Nationalmannschaft ' + _icD(m[1])],
  [/^(.+?) sakatlığı \((\d+) maç\)$/,          '$1-Verletzung ($2 Spiele)'],
  [/^(.+?) sakatlığı · ~(\d+) maç dışında$/,   '$1-Verletzung · fällt etwa $2 Spiele aus'],
  [/^(.+?) seyirci · €(.+?)\/maç \(Süper Lig\)$/, '$1 Zuschauer · $2 €/Spiel (Superliga)'],
  [/^→ (.+?) seyirci · €(.+?)\/maç$/,          '→ $1 Zuschauer · $2 €/Spiel'],
  [/^(.+?) ile olan tüm konuşma silinecek\. Bu işlem geri alınamaz\.$/,
    'Deine gesamte Unterhaltung mit $1 wird gelöscht. Das kann nicht rückgängig gemacht werden.'],
  [/^(.+?) pazar yerinden geri alınacak\.$/,   '$1 wird vom Marktplatz zurückgezogen.'],
  [/^(.+?) pazar yerinden geri alınacak ve dolabında tekrar kullanılabilir olacak\.$/,
    '$1 wird vom Marktplatz zurückgezogen und ist in deinem Spind wieder nutzbar.'],
  [/^(.+?) transfer pazarından geri alınacak ve takımında kalmaya devam edecek\.$/,
    '$1 wird vom Transfermarkt zurückgezogen und bleibt in deinem Team.'],
  [/^(.+?) kişisini KAPTAN yapacaksın\..*$/,
    'Du machst $1 zum KAPITÄN. Die Befugnisse gehen über, du wirst einfaches Mitglied. Bestätigst du das?'],
  [/^Sezon (\d+) Sonu \(Gün 40\) · (.+)$/,     'Ende von Saison $1 (Tag 40) · $2'],
  [/^Sezon (\d+) sonu · (.+)$/,                'Ende von Saison $1 · $2'],
  [/^Sezon (\d+) başkanlık seçimi · (\d+)\. günün$/, 'Präsidentenwahl der Saison $1 · am Tag $2 um'],
  [/^Sezonda atılan toplam (\d+)$/,            'insgesamt $1 in dieser Saison'],
  [/^Sezona (\d+) gün kaldı — sezon başlayınca her gün canlanacak$/,
    'Noch $1 Tage bis zur Saison — ab Saisonstart wird es täglich lebendig'],
  [/^Sezon başlangıcına (\d+) gün — turnuvalar 1\. sezon sonunda hak kazananlarla başlar\.$/,
    'Noch $1 Tage bis zum Saisonstart — die Turniere beginnen am Ende von Saison 1 mit den Qualifizierten.'],
  [/^Takım Satın Alma: (.+)$/,                 'Teamkauf: $1'],
  [/^Satışta: (.+?) · İlanı Düzenle$/,         'Zu verkaufen: $1 · Angebot bearbeiten'],
  [/^Piyasa Değeri(.+)$/,         m => 'Marktwert' + m[1]],
  
  [/^(.+?) Gönder$/,              m => _icD(m[1]) + ' senden'],
  [/^(.+?) MAÇ$/,                 m => _icD(m[1]) + ' SPIELE'],
  [/^(.+?) Mesaj Gönder$/,        m => _icD(m[1]) + ' Nachricht senden'],
  [/^(.+?) Profili Görüntüle$/,   m => _icD(m[1]) + ' Profil ansehen'],
  [/^(.+?) Takımını Gör$/,        m => _icD(m[1]) + ' Team ansehen'],
  [/^(.+?) × 4 \(gün 10\/20\/30\/40\)$/,       '$1 × 4 (Tage 10/20/30/40)'],
  [/^(.+?) özelliğine sahip bu itemi pazar yerinde satışa çıkar\..*$/,
    m => 'Biete diesen Gegenstand mit der Eigenschaft ' + _icD(m[1]) + ' auf dem Marktplatz an. Empfohlene Preisspanne: 100–800 💎.'],
  [/^(.+?)\. Diziliş'ten yedek oyuncularla rotasyon yapmanı öneririz\.$/,
    m => _icD(m[1]) + '. Wir empfehlen, über die Aufstellung mit Ersatzspielern zu rotieren.'],
  [/^(.+?) kadromuz hazır\..*$/,  m => _icD(m[1]) + ' unser Kader steht. Lass uns ein gutes Spiel abliefern.'],
  [/^(.+?) → (.+?) · (\d+) gün(.*)$/, m => _icD(m[1]) + ' → ' + _icD(m[2]) + ' · ' + m[3] + ' Tage' + m[4]],
  [/^(.+?) \/ (.+?) oyuncu — önce kadroda yer aç$/, '$1 / $2 Spieler — mach zuerst Platz im Kader'],
  [/^(.+?) uyruklu · (.+?) oyuncu havuzu · (.+)$/, m => 'Nationalität ' + _icD(m[1]) + ' · Spielerpool ' + m[2] + ' · ' + m[3]],
  [/^(.+?) bugün maç yapmıyor\. Yarın yeni maçlar var\.$/, m => _icD(m[1]) + ' spielt heute nicht. Morgen gibt es neue Spiele.'],
  [/^(.+?) katılımı kazandın!$/,  m => 'Du hast dich für ' + _icD(m[1]) + ' qualifiziert!'],
  [/^Bugün(\d+)$/,                'Heute $1'],
  [/^(.+?) · (\d+)-(\d+)\. günler$/, m => _icD(m[1]) + ' · Tage ' + m[2] + '–' + m[3]],

  [/^(.+?) hız kazanıyor sağ kanattan$/,      '$1 nimmt über rechts Fahrt auf'],
  [/^(.+?) hız kazanıyor sol kanattan$/,      '$1 nimmt über links Fahrt auf'],
  [/^(.+?) kafası üstten geçti$/,             'Der Kopfball von $1 ging über das Tor'],
  [/^(.+?) sol alt köşeyi kapattı$/,          '$1 deckte die linke untere Ecke ab'],
  [/^(.+?) sağ alt köşeyi kapattı$/,          '$1 deckte die rechte untere Ecke ab'],
  [/^(.+?)['’]?(in|ın|nin|nın)? şutu yanından geçti!$/, 'Der Schuss von $1 ging knapp daneben!'],
  [/^(.+?) tek başına alan buluyor!$/,        '$1 findet allein den Raum!'],
  [/^(.+?) pres uyguluyor$/,                  '$1 setzt zum Pressing an'],
  [/^GOOOL! (.+?) farka gidiyor!$/,           'TOOOR! $1 zieht davon!'],
  [/^GOOOL! (.+?) eşitledi!$/,                'TOOOR! $1 gleicht aus!'],
  [/^GOOOL! (.+?) öne geçiyor!$/,             'TOOOR! $1 geht in Führung!'],
  [/^GOL! (.+?) eşitledi!$/,                  'TOR! $1 gleicht aus!'],
  [/^GOL! GOL! GOL! (.+?) öne geçiyor!$/,     'TOR! TOR! TOR! $1 geht in Führung!'],
  [/^(\d+)\. oldun! Haftalık turnuva ödülleri hesabına yatırıldı$/,
    'Du wurdest $1.! Die Belohnungen des Wochenturniers wurden deinem Konto gutgeschrieben'],
  [/^(.+?): "Maç sonrası nasıldın\?"$/,       '$1: „Wie ging es dir nach dem Spiel?“'],
  [/^İlk 11 tamamlanmadan kaydedilemez \((.*)$/, 'Kann nicht gespeichert werden, bevor die Startelf steht ($1'],

  [/^(Paz|Pzt|Sal|Çar|Per|Cum|Cmt) (\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (\d{4})$/,
    m => _icD(m[1]) + ' ' + m[2] + '. ' + _icD(m[3]) + ' ' + m[4]],
  [/^(Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi), (\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (\d{4})$/,
    m => _icD(m[1]) + ', ' + m[2] + '. ' + _icD(m[3]) + ' ' + m[4]],
  [/^Sezonda atılan toplam (gol|asist)$/,
    m => (m[1] === 'gol' ? 'Insgesamt erzielte Tore' : 'Insgesamt gegebene Vorlagen') + ' in dieser Saison'],

  [/^Sv (\d+)\/(\d+)$/,                        'Lv $1/$2'],
  [/^(\d+) oyuncu kapasitesi$/,                '$1 Zuschauerkapazität'],
  [/^→ (\d+) oyuncu kapasitesi$/,              '→ $1 Zuschauerkapazität'],
  [/^(.+?) seyirci · €(.+?)\/maç \(Süper Lig\)$/, '$1 Zuschauer · $2 €/Spiel (Superliga)'],
  [/^(.+?) seyirci · €(.+?)\/maç$/,            '$1 Zuschauer · $2 €/Spiel'],
  [/^Eş zamanlı (\d+) antrenman$/,             '$1 gleichzeitige Einheiten'],
  [/^→ Eş zamanlı (\d+) antrenman$/,           '→ $1 gleichzeitige Einheiten'],
  [/^Sakatlık süresi −%(\d+)$/,                'Verletzungsdauer −$1 %'],
  [/^→ Sakatlık süresi −%(\d+)$/,              '→ Verletzungsdauer −$1 %'],
  [/^\+(\d+) bonus enerji\/gün$/,              '+$1 Bonusenergie/Tag'],
  [/^→ \+(\d+) bonus enerji\/gün$/,            '→ +$1 Bonusenergie/Tag'],
  [/^\+%(\d+) bilet geliri$/,                  '+$1 % Ticketeinnahmen'],
  [/^→ \+%(\d+) bilet geliri$/,                '→ +$1 % Ticketeinnahmen'],
  [/^\+%(\d+) gelir$/,                         '+$1 % Einnahmen'],
  [/^→ \+%(\d+) gelir$/,                       '→ +$1 % Einnahmen'],
  [/^%(\d+)$/,                                 '$1 %'],
  [/^%(\d+) (.+)$/,           m => m[1] + ' % ' + _icD(m[2])],
  [/^\+%(\d+)$/,                               '+$1 %'],
  [/^−%(\d+)$/,                                '−$1 %'],
  [/^→ −%(\d+) (.+)$/,  m => '→ −' + m[1] + ' % ' + _icD(m[2])],
  [/^−%(\d+) (.+)$/,    m => '−' + m[1] + ' % ' + _icD(m[2])],
  [/^→ \+%(\d+) (.+)$/, m => '→ +' + m[1] + ' % ' + _icD(m[2])],
  [/^\+%(\d+) (.+)$/,   m => '+' + m[1] + ' % ' + _icD(m[2])],
  [/^gelir$/,           'Einnahmen'],
  [/^bilet geliri$/,    'Ticketeinnahmen'],
  [/^\+(\d+) enerji$/,   '+$1 Energie'],
  [/^→ \+(\d+) enerji$/, '→ +$1 Energie']
);

/* ══ DESENLER · 10. küme · gelen kutusu gövdeleri, sözleşme satırları ══
   (dil-en.js'te bu blok unshift ile öne alınmıştı; sıra korunuyor.) */
(function () {
  function gunDE(n) { return n + (String(n) === '1' ? ' Tag' : ' Tagen'); }

  window.I18N_PATTERNS.de.unshift(
    [/^(\d+) başarımı tamamladın\.$/,          'Du hast $1 Erfolge abgeschlossen.'],
    [/^• Taksit: (.+?) × 4 \(gün 10\/20\/30\/40\)$/, '• Rate: $1 × 4 (Tage 10/20/30/40)'],
    [/^• (Sezon maaşı|Yeni maaş): (.+?) \((\+?)%(-?\d+)\)$/,
      m => '• ' + (m[1] === 'Yeni maaş' ? 'Neues Gehalt' : 'Saisongehalt') + ': ' + m[2] + ' (' + m[3] + m[4] + ' %)'],
    [/^%(\d+) iade: (.+?) 💎\. Takım pazara döner\.$/, '$1 % Erstattung: $2 💎. Das Team kehrt auf den Markt zurück.'],
    [/^Maaş Ödemesi — (\d+)\/4 Taksit$/,             'Gehaltszahlung — Rate $1/4'],
    [/^(.+?): (.+?) 💎 ödülün hesabına eklendi$/,     m => _icD(m[1]) + ': ' + m[2] + ' 💎 Belohnung wurde deinem Konto gutgeschrieben']
  );

  window.I18N_PATTERNS.de.push(
    [/^(.+?) kadromuz hazır\. (.+?) (\d{1,2}:\d{2})'de iyi bir maç çıkaralım\.$/,
      m => 'Unser Kader für ' + _icD(m[1]) + ' steht. Lass uns am ' + m[2] + ' um ' + m[3] + ' ein gutes Spiel abliefern.'],
    [/^(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi)$/,
      m => _icD(m[3]) + ', ' + m[1] + '. ' + _icD(m[2])],
    [/^(Bugün|Dün|Yarın) · (\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi)$/,
      m => _icD(m[1]) + ' · ' + _icD(m[4]) + ', ' + m[2] + '. ' + _icD(m[3])],
    [/^(\d+)' dakika$/,        "$1' Min."],
    [/^(\d+)'$/,               "$1'"],
    [/^Aklından ne geçiyor\? \(en fazla (\d+) karakter\)$/, 'Woran denkst du gerade? (max. $1 Zeichen)'],
    [/^\(en fazla (\d+) karakter\)$/,  '(max. $1 Zeichen)'],
    [/^en fazla (\d+) karakter$/,      'max. $1 Zeichen'],

    [/^• Sezon maaşı: (.+?) \((.+?)\)$/,          '• Saisongehalt: $1 ($2)'],
    [/^• Sezon maaşı: (.+)$/,                     '• Saisongehalt: $1'],
    [/^• Yeni maaş: (.+?) \((.+?)\)$/,            '• Neues Gehalt: $1 ($2)'],
    [/^• Yeni maaş: (.+)$/,                       '• Neues Gehalt: $1'],
    [/^• Yeni sezon maaşı: (.+)$/,                '• Neues Saisongehalt: $1'],
    [/^• Yeni sezon maaşın: (.+?) \(ilk imza maaşı\)$/, '• Dein neues Saisongehalt: $1 (Einstiegsgehalt)'],
    [/^• Yeni sezon maaşın: (.+?) \(ilk imzaladığın maaş — büyüme yansıtılmadı\)$/,
      '• Dein neues Saisongehalt: $1 (dein erstes Gehalt — die Entwicklung ist nicht berücksichtigt)'],
    [/^• Yeni sezon maaşın: (.+)$/,               '• Dein neues Saisongehalt: $1'],
    [/^• Yeni yıllık maaş: (.+)$/,                '• Neues Jahresgehalt: $1'],
    [/^• İlk imza maaşı: (.+)$/,                  '• Einstiegsgehalt: $1'],
    [/^• İmza primi: (.+)$/,                      '• Handgeld: $1'],
    [/^• İmza Talebi: (.+)$/,                     '• Handgeldforderung: $1'],
    [/^• Süre: (\d+) sezon$/,                     m => '• Laufzeit: ' + m[1] + (m[1] === '1' ? ' Saison' : ' Saisons')],
    [/^• Yeni bitiş: (\d+)\. sezon sonu$/,        '• Neues Ende: Ende von Saison $1'],
    [/^• Sözleşme bir sezon daha uzadı: (\d+)\. sezon sonu$/,
      '• Der Vertrag wurde um eine weitere Saison verlängert: Ende von Saison $1'],
    [/^⚠️ Reddedersen: maaşın ilk imza seviyene \((.+?)\) düşer \+ takımdan ayrılma serbestliği kazanırsın\.$/,
      '⚠️ Bei Ablehnung: Dein Gehalt sinkt auf das Einstiegsniveau ($1) und du darfst das Team verlassen.'],

    [/^Seviye (\d+)'e Yükseldin!$/,               'Du hast Level $1 erreicht!'],
    [/^(.+?) Sv\.(\d+)'e yükseldi$/,              '$1 stieg auf Lv.$2'],
    [/^(.+?) maçta \+(\d+) XP kazandı$/,          '$1 sammelte im Spiel +$2 XP'],
    
    
    [/^💰 Ödül: (.+)$/,                           '💰 Belohnung: $1'],
    [/^💎 (.+?) elmas hesabına yansıdı\.$/,        '💎 $1 Diamanten wurden deinem Konto gutgeschrieben.'],
    [/^(.+?) adayına oy vermek üzeresin\..*$/,
      'Du bist dabei, für $1 zu stimmen. ⚠️ Eine abgegebene Stimme kann weder geändert noch zurückgenommen werden.'],
    [/^Takımda başka gerçek oyuncu yok\. (.+?) \(bot\) kaptan olacak.*$/,
      'Es ist kein weiterer echter Spieler im Team. $1 (Bot) wird Kapitän und du wirst einfaches Mitglied — so kannst du gehen. Bestätigst du das?'],
    [/^Sezon (\d+) Sonuçlandı — (\d+)\. Sıra$/,   'Saison $1 abgeschlossen — Platz $2'],

    [/^Resmi Transfer Teklifi — (.+)$/,        'Offizielles Transferangebot — $1'],
    [/^Transfer Tamamlandı — (.+)$/,           'Transfer abgeschlossen — $1'],
    [/^Transfer Bildirimi — (.+)$/,            'Transfermitteilung — $1'],
    [/^Teklif Gönderildi — (.+)$/,             'Angebot gesendet — $1'],
    [/^Kişisel Teklif — (.+)$/,                'Persönliches Angebot — $1'],
    [/^Katılma İsteğin Reddedildi — (.+)$/,    'Deine Beitrittsanfrage wurde abgelehnt — $1'],
    [/^Sözleşmen Sona Erdi — (.+)$/,           'Dein Vertrag ist ausgelaufen — $1'],
    [/^Sözleşmen Yenilendi — (.+)$/,           'Dein Vertrag wurde verlängert — $1'],
    [/^Yenileme Onaylandı — (.+)$/,            'Verlängerung genehmigt — $1'],
    [/^Yenileme Reddedildi — (.+)$/,           'Verlängerung abgelehnt — $1'],
    [/^Milli Takıma Davet — (.+)$/,            'Berufung in die Nationalmannschaft — $1'],
    [/^Maaş Ödemesi — (.+)$/,                  'Gehaltszahlung — $1'],
    [/^🎬 Kariyer başlangıcı → (.+)$/,   '🎬 Karrierestart → $1'],
    [/^Kariyer başlangıcı → (.+)$/,      'Karrierestart → $1'],
    [/^(.+?) · oyuna katılım$/,     m => _icD(m[1]) + ' · Beitritt zum Spiel'],
    [/^(.+?) · ilk maç kaydı$/,     m => _icD(m[1]) + ' · erster Spieleintrag'],
    [/^(\d+) maç · ortalama (.+?) gol$/, '$1 Spiele · $2 Tore pro Spiel'],
    [/^ortalama (.+?) gol$/,    '$1 Tore pro Spiel'],
    [/^ortalama (.+?) asist$/,  '$1 Vorlagen pro Spiel'],
    [/^ortalama (.+?) reyting$/,'$1 Durchschnittsnote'],
    [/^ortalama (.+)$/,         'Durchschnitt $1'],
    [/^(.+?) kart cezasını tamamladı ve tekrar maçlara çıkmaya hazır\.$/,
      '$1 hat die Kartensperre abgesessen und ist wieder einsatzbereit.'],
    [/^(.+?) sakatlığı atlattı ve antrenmanlara döndü\.$/,
      '$1 hat die Verletzung überstanden und ist zurück im Training.'],
    [/^Pozisyon: (.+?) Reyting: (\d+)$/,  m => 'Position: ' + _icD(m[1]) + ' Note: ' + m[2]],
    [/^Pozisyon: (.+)$/,                  m => 'Position: ' + _icD(m[1])],
    [/^Reyting: (\d+)$/,                  'Note: $1'],
    [/^Maç Geliri — (.+)$/,               'Spieleinnahmen — $1'],
    [/^GALİBİYET — (.+)$/,                'SIEG — $1'],
    [/^BERABERLİK — (.+)$/,               'UNENTSCHIEDEN — $1'],
    [/^MAĞLUBİYET — (.+)$/,               'NIEDERLAGE — $1'],
    [/^Antrenman Yıldızı — (\d+)\. Oldun!$/, 'Trainingsstar — du wurdest $1.!'],
    [/^Haftanın Yıldızı — (\d+)\. Oldun!$/,  'Spieler der Woche — du wurdest $1.!'],
    [/^(\d+)\. Oldun!$/,                     'Du wurdest $1.!'],
    [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (\d{1,2}:\d{2})$/,
      m => m[1] + '. ' + _icD(m[2]) + ' ' + m[3]],
    [/^· (\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (\d{1,2}:\d{2})$/,
      m => '· ' + m[1] + '. ' + _icD(m[2]) + ' ' + m[3]],
    [/^(.+?) · (Son 16|Son 32|Son 8|Son 4|Çeyrek Final|Yarı Final|Grup Aşaması|Play-off 2|Play-off|Final|Eleme|Eleme Turu)$/,
      m => _icD(m[1]) + ' · ' + _icD(m[2])],
    [/^(.+?) - (Son 16|Son 32|Son 8|Son 4|Çeyrek Final|Yarı Final|Grup Aşaması|Play-off 2|Play-off|Final)$/,
      m => _icD(m[1]) + ' - ' + _icD(m[2])],
    [/^Final · (\d+)\. Maç$/,             'Finale · Spiel $1'],
    [/^Son (\d+)$/,                       'Runde der letzten $1'],
    [/^Son (\d+):$/,                      'Runde der letzten $1:'],
    [/^Son (\d+) ·$/,                     'Runde der letzten $1 ·'],
    [/^Son (\d+) Geçiş Primi$/,           'Prämie für die Runde der letzten $1'],
    [/^\((\d+)\/(\d+) yardımcı\)$/,       '($1/$2 Vertreter)'],
    [/^Teklif: (.+)$/,                    'Angebot: $1'],
    [/^(.+) · gün 10\/20\/30\/40$/,       '$1 · Tage 10/20/30/40'],
    [/^(.+) — (\d+)\. günde \((\d+) günlük\)$/, '$1 — am Tag $2 ($3 Tage)'],
    [/^Bonservis \((.+) kasasına\)$/,     'Ablöse (an die Kasse von $1)'],
    [/^ ?yatar, oyuncu (.+?) kadrosuna geçer ve maaşı artık onların kasasından ödenir\.$/,
      '; der Spieler wechselt zu $1 und sein Gehalt wird ab sofort von diesem Verein gezahlt.'],
    [/^Saat (\d{1,2}):(\d{2})$/,          'Uhrzeit $1:$2'],
    [/^Sonuç: "(.+)" \((\d+)\/(\d+) oy\)$/, 'Ergebnis: „$1“ ($2/$3 Stimmen)'],
    [/^(.+?) ile sözleşmen (\d+) gün içinde sona eriyor\.$/,
      m => 'Dein Vertrag mit ' + m[1] + ' läuft in ' + gunDE(m[2]) + ' aus.'],
    [/^(.+?) ile sözleşmen (\d+)\. sezon sonunda doldu\.$/, 'Dein Vertrag mit $1 ist am Ende von Saison $2 ausgelaufen.'],
    [/^(.+?) ile sözleşmen başarıyla yenilendi\.$/,         'Dein Vertrag mit $1 wurde erfolgreich verlängert.'],
    [/^(.+?) ile sözleşmeni yenilemedin\.$/,                'Du hast deinen Vertrag mit $1 nicht verlängert.'],
    [/^(.+?) sözleşmesini yenilemek istiyor\.$/,            '$1 möchte den Vertrag verlängern.'],
    [/^• Mevcut maaş: (.+)$/,                               '• Aktuelles Gehalt: $1'],
    [/^• Reddedersen: oyuncu (.+?) ilk maaşa düşer \+ ayrılma serbestliği kazanır$/,
      '• Bei Ablehnung: Der Spieler fällt auf das Anfangsgehalt von $1 zurück und darf gehen'],
    [/^(.+?) kaptanı yenileme talebini ONAYLADI\.$/,        'Der Kapitän von $1 hat die Verlängerungsanfrage GENEHMIGT.']
  );
})();

/* ══ DESENLER · 11. küme · gelen kutusu bildirimleri (tamamı) ══ */
window.I18N_PATTERNS.de.push(
  [/^(.+?) kaptanı yenileme talebini REDDETTİ\.(?: \(Gerekçe: (.+)\))?$/,
    m => 'Der Kapitän von ' + m[1] + ' hat die Verlängerungsanfrage ABGELEHNT.' + (m[2] ? ' (Grund: ' + _icD(m[2]) + ')' : '')],
  [/^(.+?) takımına şartlarla katılma isteği gönderdin\.$/, 'Du hast $1 eine Beitrittsanfrage mit deinen Bedingungen gesendet.'],
  [/^(.+?) takımına katılma isteği gönderdin\.$/,          'Du hast $1 eine Beitrittsanfrage gesendet.'],
  [/^(.+?) adlı oyuncu (.+?) takımına katılmak istiyor\.$/, '$1 möchte $2 beitreten.'],
  [/^(.+?), (.+?) takımına katılma isteğini reddetti\.$/,   '$1 hat deine Anfrage, $2 beizutreten, abgelehnt.'],
  [/^• Sezon Maaşı: (.+?)( \(sistem maaşı\)| \(sistem\))?$/, m => '• Saisongehalt: ' + m[1] + (m[2] ? ' (Systemgehalt)' : '')],
  [/^Tebrikler! Maçtaki performansınla (\d+) XP kazanarak (\d+)\. seviyeye yükseldin\.$/,
    'Glückwunsch! Deine Leistung im Spiel brachte dir $1 XP und Level $2.'],
  [/^Tebrikler! (.+?) Futbol Federasyonu (\d+)\. sezon başkanı olarak seçildin\.$/,
    m => 'Glückwunsch! Du wurdest zum Präsidenten des Fußballverbands ' + _icD(m[1]) + ' für Saison ' + m[2] + ' gewählt.'],
  [/^Maalesef (\d+)\. sezon başkan seçimini kazanamadın\.$/, 'Leider hast du die Präsidentenwahl der Saison $1 nicht gewonnen.'],
  [/^(\d+)\. sezon (.+?) Futbol Federasyonu başkan seçimi tamamlandı\.$/,
    m => 'Die Präsidentenwahl des Fußballverbands ' + _icD(m[2]) + ' für Saison ' + m[1] + ' ist abgeschlossen.'],
  [/^• Aldığın oy: (\d+)\/(\d+)$/,                        '• Erhaltene Stimmen: $1/$2'],
  
  [/^(🏛️ )?Yeni başkan: (.+)$/,                           m => (m[1] || '') + 'Neuer Präsident: ' + m[2]],
  [/^Toplam oy: (\d+)$/,                                  'Stimmen gesamt: $1'],
  [/^Tebrikler! (.+?) Milli Takım kadrosuna alındınız\. Forma numaranız (.+?), kadrodaki rolünüz: (İlk 11|Yedek kadro)\. Bu davet zorunludur — milli takım maçlarında oynamakla yükümlüsünüz\. (.+?) formasını gururla taşıyın!(.*)$/,
    m => 'Glückwunsch! Du wurdest in den Nationalkader von ' + _icD(m[1]) + ' berufen. Deine Trikotnummer ist ' + m[2]
       + ', deine Rolle im Kader: ' + (m[3] === 'İlk 11' ? 'Startelf' : 'Ersatzbank')
       + '. Diese Berufung ist verpflichtend — du musst in den Länderspielen auflaufen. Trage das Trikot von '
       + _icD(m[4]) + ' mit Stolz!' + m[5]],
  [/^(.+?) \((\d+) OVR\) takıma katıldı\.$/,               '$1 ($2 OVR) ist dem Team beigetreten.'],
  [/^(.+?) bonservis (.+?) kasasına aktarıldı\.$/,         m => m[1] + ' Ablöse wurde in die Kasse von ' + m[2] + ' überwiesen.'],
  [/^(.+?) sana doğrudan kişisel bir transfer teklifi sundu\.$/, '$1 hat dir ein direktes persönliches Transferangebot gemacht.'],
  [/^(.+?), oyuncumuz (.+?) için kulübümüze resmi bir transfer teklifi sundu\.$/,
    '$1 hat unserem Verein ein offizielles Transferangebot für unseren Spieler $2 gemacht.'],
  [/^(.+?) adlı boştaki oyuncuya kişisel teklif gönderdin\.$/, 'Du hast dem vereinslosen Spieler $1 ein persönliches Angebot gesendet.'],
  [/^(.+?) kulübüne (.+?) için resmi transfer teklifi gönderdin\.$/, 'Du hast $1 ein offizielles Transferangebot für $2 gesendet.'],
  [/^Kontrat Durumu: (.+)$/,                              m => 'Vertragsstatus: ' + _icD(m[1])],
  [/^• Bonservis: (.+?) \((.+?) kasasına\)$/,             m => '• Ablöse: ' + m[1] + ' (an die Kasse von ' + m[2] + ')'],
  [/^• Sezonluk Maaş: (.+?) \(4 taksit, gün 10\/20\/30\/40\)$/, '• Saisongehalt: $1 (4 Raten, Tage 10/20/30/40)'],
  [/^↳ Her taksit: (.+)$/,                                '↳ Jede Rate: $1'],
  [/^• İmza Parası: (.+?) \(oyuncu elmas cüzdanına\)$/,    '• Handgeld: $1 (in die Diamanten-Geldbörse des Spielers)'],
  
  [/^• Güncel piyasa değerin: (.+?) üzeri$/,              '• Dein aktueller Marktwert: über $1'],
  [/^Haftalık (.+?) yarışını (\d+)\. sırada tamamladın\.(.*)$/,
    m => 'Du hast das Wochenrennen ' + _icD(m[1]) + ' auf Platz ' + m[2] + ' beendet.' + m[3]],
  [/^Kadroda (\d+) oyuncunun kondisyonu kritik seviyede \(%30 altı\)\.$/,
    '$1 Spieler im Kader sind in kritischer Verfassung (unter 30 %).'],
  [/^Davet için teşekkürler\. (.+?) tarihinde (\d{1,2}:\d{2})'de sahada görüşürüz\.$/,
    m => 'Danke für die Einladung. Wir sehen uns am ' + m[1] + ' um ' + m[2] + ' auf dem Platz.'],
  [/^Maalesef (.+?) (\d{1,2}:\d{2})'de takvimimiz uygun değil\. Başka bir zaman tekrar deneyebilirsin\.$/,
    m => 'Leider passt unser Kalender am ' + m[1] + ' um ' + m[2] + ' nicht. Versuch es zu einem anderen Zeitpunkt erneut.'],
  [/^(⚡\s*)?\d+\s*💎\s*Bitir$/,  m => m[0].replace(/Bitir$/, 'Beenden')],
  [/^(\d+)\/(\d+) Aktif$/,       '$1/$2 aktiv'],

  [/^(.+?) kasasından maaş ödemen yatırıldı\.$/, 'Dein Gehalt wurde aus der Kasse von $1 überwiesen.'],
  [/^• Taksit: (\d+)\/4$/,                       '• Rate: $1/4'],
  [/^• Tutar: (.+)$/,                            '• Betrag: $1'],
  [/^• Sezon (\d+) · Gün (\d+)$/,                '• Saison $1 · Tag $2'],
  [/^• Gönderen: (.+)$/,                         '• Von: $1'],
  [/^Sezon (\d+) (.+?) Sıralama Ödülü$/,         m => 'Platzierungsprämie ' + _icD(m[2]) + ' · Saison ' + m[1]],
  [/^(.+?), (.+?)'nde sezonu (\d+)\. sırada tamamladı\.$/,
    m => m[1] + ' beendete die Saison in der ' + _icD(m[2]) + ' auf Platz ' + m[3] + '.'],
  [/^• Sıralama ödülü: (.+)$/,                   '• Platzierungsprämie: $1'],
  [/^Sözleşmen Onaylandı — (.+)$/,               'Dein Vertrag wurde genehmigt — $1'],
  [/^Takıma Katıldın — (.+)$/,                   'Du bist dem Team beigetreten — $1'],
  [/^(.+?) İçin Sözleşme Onayladın$/,            'Du hast einen Vertrag für $1 genehmigt'],
  [/^(.+?) Takıma Katıldı$/,                     '$1 ist dem Team beigetreten'],
  [/^🎉 Tebrikler! (.+?), (.+?) takımına katılma isteğini onayladı\.$/,
    '🎉 Glückwunsch! $1 hat deine Anfrage, $2 beizutreten, genehmigt.'],
  [/^• İmza Parası: (.+?) \(cüzdanına yatırıldı\)$/,  '• Handgeld: $1 (deiner Geldbörse gutgeschrieben)'],
  [/^• İmza Parası: (.+?) \(kasadan oyuncu cüzdanına\)$/, '• Handgeld: $1 (aus der Kasse in die Geldbörse des Spielers)'],
  [/^Artık (.+?) takımının kontratlı oyuncususun\.$/,  'Du bist jetzt ein Spieler von $1 unter Vertrag.'],
  [/^Artık (.+?) takımının üyesisin\.$/,               'Du bist jetzt Mitglied von $1.'],
  [/^(.+?) adlı oyuncuyu takıma kattın( \(sözleşmesiz üye\))?\.$/,
    m => 'Du hast ' + m[1] + ' ins Team geholt' + (m[2] ? ' (Mitglied ohne Vertrag)' : '') + '.'],
  [/^(.+?) sahada$/,                             '$1 ist zurück auf dem Platz'],
  [/^(Şikayet|İste[kğ]|Tale[pb]|Bildirim)ine Cevap Geldi$/,
    m => 'Antwort auf deine ' + ({'Şikayet':'Beschwerde','İstek':'Anfrage','Talep':'Eingabe','Bildirim':'Meldung'}[m[1].replace('ğ', 'k').replace(/b$/, 'p')] || m[1]) + ' ist da'],
  [/^Resmi Teklif — (.+)$/,                      'Offizielles Angebot — $1'],
  [/^(.+?) Federasyonu$/,                        m => 'Verband ' + _icD(m[1])],
  [/^Federasyon (Başkanı|Yardımcısı) · (.+)$/,
    m => 'Verbands' + (m[1] === 'Başkanı' ? 'präsident' : 'vertreter') + ' · ' + _icD(m[2])],
  [/^(.+?) Kaptanı$/,                            'Kapitän von $1'],
  [/^ŞAMPİYON OLDUK! — (.+)$/,                   m => 'WIR SIND MEISTER! — ' + _icD(m[1])],
  [/^Üst Lige Yükseldik! — (.+)$/,               m => 'WIR SIND AUFGESTIEGEN! — ' + _icD(m[1])],
  [/^Alt Lige Düştük — (.+)$/,                   m => 'Wir sind abgestiegen — ' + _icD(m[1])],
  [/^Maaşın Ödenemedi — (\d+)\. Taksit Borcu$/,  'Dein Gehalt konnte nicht gezahlt werden — Rückstand bei Rate $1'],
  [/^GOL KRALI OLDUN! — Sezon (\d+)$/,           'DU BIST TORSCHÜTZENKÖNIG! — Saison $1'],
  [/^ASİST KRALI OLDUN! — Sezon (\d+)$/,         'DU BIST VORLAGENKÖNIG! — Saison $1'],
  [/^SEZONUN OYUNCUSU — Ortalama (.+)$/,         'SPIELER DER SAISON — Durchschnitt $1'],
  [/^Ürünün Satıldı — (.+)$/,                    m => 'Dein Artikel wurde verkauft — ' + _icD(m[1])],
  [/^Kaptanlık Sende — (.+)$/,                   'Du bist jetzt Kapitän — $1'],
  [/^(.+?) — #(\d+) Ödülün$/,                    m => _icD(m[1]) + ' — deine Belohnung für Platz #' + m[2]],
  [/^(.+?) Rakibin Belli Oldu$/,                 m => 'Dein Gegner in ' + _icD(m[1]) + ' steht fest'],
  [/^(.+?) Grubuna Kaldın — Rakiplerin$/,        'Du bist in Gruppe $1 — deine Gegner'],
  [/^FİNALDEYİZ! — (.+)$/,                       'WIR SIND IM FINALE! — $1'],
  [/^(.+?)'desin!$/,                             m => 'Du bist in ' + _icD(m[1]) + '!'],
  [/^(.+?) Turunda Elendin$/,                    m => 'Du bist in der Runde ' + _icD(m[1]) + ' ausgeschieden'],
  [/^(.+?) Milli Takımı$/,                       m => 'Nationalmannschaft ' + _icD(m[1])],
  [/^(.+?) Sezon (\d+) (.+?) şampiyonu! 🏆$/,    m => m[1] + ' ist Sieger der ' + _icD(m[3]) + ' in Saison ' + m[2] + '! 🏆'],
  [/^• Sıralama: (\d+)\.$/,                      '• Platzierung: $1.'],
  [/^(.+?) sezonu (.+?)'nde (\d+)\. sırada bitirdi ve bir üst lige yükseldi\.$/,
    m => m[1] + ' beendete die Saison in der ' + _icD(m[2]) + ' auf Platz ' + m[3] + ' und ist aufgestiegen.'],
  [/^(.+?) sezonu (.+?)'nde (\d+)\. sırada tamamladı ve alt lige düştü\.$/,
    m => m[1] + ' beendete die Saison in der ' + _icD(m[2]) + ' auf Platz ' + m[3] + ' und ist abgestiegen.'],
  [/^• Yeni lig: (.+)$/,                         m => '• Neue Liga: ' + _icD(m[1])],
  [/^(.+?) kasasında yeterli bakiye olmadığı için bu taksit ödenemedi\.$/,
    'Diese Rate konnte nicht gezahlt werden, weil die Kasse von $1 nicht gedeckt ist.'],
  [/^• Sezon (\d+), Gün (\d+)$/,                 '• Saison $1, Tag $2'],
  [/^• Toplam borç: (\d+) taksit$/,              m => '• Gesamtschuld: ' + m[1] + (m[1] === '1' ? ' Rate' : ' Raten')],
  [/^🔓 (\d+) taksit borç birikti — sözleşmeni tek taraflı feshedip serbest kalabilirsin\.$/,
    '🔓 $1 Raten stehen aus — du kannst deinen Vertrag einseitig auflösen und vereinslos werden.'],
  [/^(.+?) kasasında maaş ödemeleri için yeterli bakiye yok\.$/,
    'Die Kasse von $1 reicht nicht aus, um die Gehälter zu zahlen.'],
  [/^• Ödenemeyen taksit: (.+)$/,                '• Nicht gezahlte Rate: $1'],
  [/^(\d+) gün boyunca oyuna girmediğin için federasyon başkanlığı ve milli takım teknik direktörlüğü görevin sona erdi\.$/,
    'Weil du dich $1 Tage nicht angemeldet hast, endeten deine Verbandspräsidentschaft und dein Amt als Nationaltrainer.'],
  [/^(.+?) federasyon başkanlığını kazandın\. 🏛️$/, m => 'Du hast die Präsidentschaft des Verbands ' + _icD(m[1]) + ' gewonnen. 🏛️'],
  [/^(.+?) federasyonunda başkan yardımcısı oldun\.$/, m => 'Du bist Vizepräsident des Verbands ' + _icD(m[1]) + ' geworden.'],
  [/^(.+?) federasyon seçimi tamamlandı\.$/,     m => 'Die Wahl des Verbands ' + _icD(m[1]) + ' ist abgeschlossen.'],
  [/^• Yardımcılar: (.+)$/,                      '• Vizepräsidenten: $1'],
  [/^• Başkan: (.+)$/,                           '• Präsident: $1'],
  [/^Sezonu (\d+) golle en golcü oyuncu olarak tamamladın\. 👑$/, 'Du hast die Saison mit $1 Toren als Torschützenkönig beendet. 👑'],
  [/^Sezonu (\d+) asistle lider tamamladın\. 🎯$/, 'Du hast die Saison mit $1 Vorlagen als Bester beendet. 🎯'],
  [/^• Takım: (.+)$/,                            '• Team: $1'],
  [/^• Gol: (\d+)$/,                             '• Tore: $1'],
  [/^• Asist: (\d+)$/,                           '• Vorlagen: $1'],
  [/^• Ortalama reyting: (.+)$/,                 '• Durchschnittsnote: $1'],
  [/^(.+?) milli takım kadrosuna çağrıldın\.$/,  m => 'Du wurdest in den Nationalkader von ' + _icD(m[1]) + ' berufen.'],
  [/^(.+?) milli takım kadrosunda artık yer almıyorsun\.$/, m => 'Du gehörst nicht mehr zum Nationalkader von ' + _icD(m[1]) + '.'],
  [/^• Forma numaran: (.+)$/,                    '• Deine Trikotnummer: $1'],
  [/^(.+?) maçı tamamlandı\.$/,                  m => 'Das Spiel ' + _icD(m[1]) + ' ist beendet.'],
  [/^• Skor: (.+)$/,                             '• Ergebnis: $1'],
  [/^• Maç reytingin: (.+)$/,                    '• Deine Spielnote: $1'],
  [/^(.+?) - (.+?) maçının en iyi oyuncusu sensin\.$/, 'Du warst der beste Spieler in $1 - $2.'],
  [/^• Turnuva: (.+)$/,                          m => '• Wettbewerb: ' + _icD(m[1])],
  [/^(.+?) - (.+?) maçında kırmızı kart gördün\.$/, 'Du hast in $1 - $2 die Rote Karte gesehen.'],
  [/^(.+?) - (.+?) maçında sakatlandın\.$/,      'Du hast dich in $1 - $2 verletzt.'],
  [/^(.+?) maçının gelirleri kasaya işlendi\.$/, m => 'Die Einnahmen aus dem Spiel ' + _icD(m[1]) + ' wurden der Kasse gutgeschrieben.'],
  [/^• Ürün: (.+)$/,                             m => '• Artikel: ' + _icD(m[1])],
  [/^(.+?) takımdan ayrıldı\.$/,                 '$1 hat das Team verlassen.'],
  [/^(.+?) takımının yeni kaptanı sensin\. Kadro, taktik ve kasa yetkileri artık senin sorumluluğunda\.$/,
    'Du bist der neue Kapitän von $1. Kader, Taktik und Kassenrechte liegen jetzt in deiner Verantwortung.'],
  [/^Kaptan (.+?) sözleşme yenileme talebini ONAYLADI\.$/, 'Kapitän $1 hat deine Verlängerungsanfrage GENEHMIGT.'],
  [/^Kaptan (.+?) sözleşme yenileme talebini REDDETTİ\.$/, 'Kapitän $1 hat deine Verlängerungsanfrage ABGELEHNT.'],
  [/^(.+?) haftası (.+?) yarışını #(\d+)\. sırada tamamladın\.$/,
    m => 'Du hast das Rennen ' + _icD(m[2]) + ' in der Woche ' + m[1] + ' auf Platz #' + m[3] + ' beendet.'],
  [/^• Ödül: (.+)$/,                             '• Belohnung: $1'],
  
  
  
  [/^Bu sezon (Championship League|Elite League|Convergence League|EURO Nations Cup|Turnuva) (.+?) turunda (.+?) ile eşleştin\.$/,
    m => 'Diese Saison wurdest du in der ' + _icD(m[1]) + ', Runde ' + _icD(m[2]) + ', gegen ' + m[3] + ' gelost.'],
  [/^(Championship League|Elite League|Convergence League|EURO Nations Cup|Turnuva) grup aşamasında (.+?) Grubu'na düştün\. Gruptaki rakiplerin aşağıda\.$/,
    m => 'In der Gruppenphase der ' + _icD(m[1]) + ' wurdest du in Gruppe ' + m[2] + ' gelost. Deine Gruppengegner stehen unten.'],
  [/^(.+?) (Championship League|Elite League|Convergence League|EURO Nations Cup|Turnuva) finaline yükseldi!$/,
    m => m[1] + ' steht im Finale der ' + _icD(m[2]) + '!'],
  [/^(.+?) turunu geçtin ve (.+?) turuna yükseldin\.$/,
    m => 'Du hast die Runde ' + _icD(m[1]) + ' überstanden und bist in ' + _icD(m[2]) + ' eingezogen.'],
  [/^(.+?) (Championship League|Elite League|Convergence League|EURO Nations Cup|Turnuva) yolculuğunu (.+?) turunda tamamladı\.$/,
    m => m[1] + ' beendete die Reise in der ' + _icD(m[2]) + ' in der Runde ' + _icD(m[3]) + '.'],
  [/^• Ulaşılan aşama: (.+)$/,                   m => '• Erreichte Phase: ' + _icD(m[1])],
  [/^(🎯 )?([A-Z]) Grubu$/,                      m => (m[1] || '') + 'Gruppe ' + m[2]],
  [/^(\d+) (Takım|Ülke)$/,                       m => m[1] + ' ' + (m[2] === 'Takım' ? 'Teams' : 'Länder')],
  [/^✅ (.+?) Sonucu$/,                          m => '✅ Ergebnis: ' + _icD(m[1])],
  [/^(\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)(?: (\d{4}))? (\d{1,2}:\d{2})$/,
    m => m[1] + '. ' + _icD(m[2]) + (m[3] ? ' ' + m[3] : '') + ' ' + m[4]],
  [/^(⚡\s*)?(\d+) · \+(\d+) puan$/,             m => (m[1] || '') + m[2] + ' · +' + m[3] + ' Punkte'],
  [/^(⚡\s*)?(\d+) \((\d+) mevcut\)$/,           m => (m[1] || '') + m[2] + ' (' + m[3] + ' verfügbar)'],
  [/^Sv\.(\d+) → Sv\.(\d+)$/,                    'Lv.$1 → Lv.$2'],
  [/^(\d{2})\.(\d{2})\.(\d{4})$/,                '$1.$2.$3'],
  [/^(\d{2})\.(\d{2})\.(\d{4}) (\d{1,2}:\d{2})$/, '$1.$2.$3 $4'],
  [/^(\d+) Gol$/,                                '$1 Tore'],
  [/^(\d+) Asist$/,                              '$1 Vorlagen'],
  [/^Serbest · (.+)$/,                           'Vereinslos · $1'],
  [/^(.+?)'e yükseldin$/,                        m => 'Du bist in ' + _icD(m[1]) + ' aufgestiegen'],
  [/^(.+?)'a yükseldin$/,                        m => 'Du bist in ' + _icD(m[1]) + ' aufgestiegen'],
  [/^(.+?) · ([A-Z]{2,3})$/,                     m => _icD(m[1]) + ' · ' + m[2]],
  [/^([\d.,]+)M kişi$/,                          '$1 Mio. Einwohner'],
  [/^([\d.,]+)K kişi$/,                          '$1 Tsd. Einwohner'],
  [/^(\d+)’LÜ KUPA$/,                            '$1 TROPHÄEN'],
  [/^(.+?) tam puan durumu$/,                    m => 'Vollständige Tabelle: ' + _icD(m[1])],
  [/^(.+?) turnuvasına git$/,                    m => 'Zum Turnier ' + _icD(m[1])],
  [/^(.+?)'e düştün$/,                           m => 'Du bist in ' + _icD(m[1]) + ' abgestiegen'],
  [/^(.+?)'a düştün$/,                           m => 'Du bist in ' + _icD(m[1]) + ' abgestiegen'],
  [/^(.+?) turu geçti$/,                         m => _icD(m[1]) + ' ist weiter'],

  [/^(\d+)sn$/, '$1 Sek.'],
  [/^(\d+)dk$/, '$1 Min.'],
  [/^(\d+)sa$/, '$1 Std.'],
  [/^(\d+)g$/,  '$1 T.'],
  [/^· Kademe (\d+)$/, '· Stufe $1'],
  [/^[^–\n]{2,40}–[^–\n]{2,40}$/, m => m[0].split('–').map(_esAdDe).join('–')],
  [/^Kulübü: (.+)$/,                m => 'Verein: ' + _icD(m[1])],
  [/^(.+?) Slot (\d+)'e kuşanıldı$/, m => _icD(m[1]) + ' in Slot ' + m[2] + ' ausgerüstet'],
  [/^(\d+)\. Klas\.$/,              'Stufe $1'],
  [/^En iyi 50'de (.+?) yok\. Tümü'ne dönüp listeye bak\.$/,
    m => 'Kein ' + _icD(m[1]) + ' in den Top 50. Geh zurück zu „Alle“ und sieh in der Liste nach.']
);

/* ══ DESENLER · 12. küme · genel tarih düğümü çevirici + yardımcı ══ */
window._i18nEsAdDe = function (s) {
  try {
    var m = String(s).match(/^([^A-Za-zÇĞİÖŞÜçğıöşü]*)([\s\S]*?)([^A-Za-zÇĞİÖŞÜçğıöşü]*)$/);
    if (!m || !m[2]) return s;
    return m[1] + _icD(m[2]) + m[3];
  } catch (e) { return s; }
};
var _esAdDe = window._i18nEsAdDe;

(function () {
  var GUN = {
    'Pazartesi':'Montag','Salı':'Dienstag','Çarşamba':'Mittwoch','Perşembe':'Donnerstag',
    'Cuma':'Freitag','Cumartesi':'Samstag','Pazar':'Sonntag',
    'Pzt':'Mo','Sal':'Di','Çar':'Mi','Per':'Do','Cum':'Fr','Cmt':'Sa','Paz':'So','Pzr':'So'
  };
  var AY = {
    'Ocak':'Januar','Şubat':'Februar','Mart':'März','Nisan':'April','Mayıs':'Mai','Haziran':'Juni',
    'Temmuz':'Juli','Ağustos':'August','Eylül':'September','Ekim':'Oktober','Kasım':'November','Aralık':'Dezember',
    'Oca':'Jan','Şub':'Feb','Mar':'Mär','Nis':'Apr','May':'Mai','Haz':'Jun',
    'Tem':'Jul','Ağu':'Aug','Eyl':'Sep','Eki':'Okt','Kas':'Nov','Ara':'Dez'
  };
  var OZEL = { 'Bugün':'Heute','Dün':'Gestern','Yarın':'Morgen','Saat':'Uhrzeit','Gün':'Tag','Sezon':'Saison' };
  var HARITA = {};
  [GUN, AY, OZEL].forEach(function (o) { for (var k in o) HARITA[k] = o[k]; });
  var ANAHTARLAR = Object.keys(HARITA).sort(function (a, b) { return b.length - a.length; });
  var PARCA = new RegExp('(' + ANAHTARLAR.join('|') + ')', 'g');
  var SINIR = '[^A-Za-zÇĞİÖŞÜçğıöşü]*';
  var TARIH_RE = new RegExp('^' + SINIR + '(?:(?:' + ANAHTARLAR.join('|') + ')' + SINIR + ')+$');
  window.I18N_PATTERNS.de.push(
    [TARIH_RE, function (m) {
      // Almanca: gün numarasından sonra nokta gelir → "12. September 2026"
      return m[0].replace(PARCA, function (t) { return HARITA[t]; })
        .replace(/(^|[\s·|(])(\d{1,2}) (Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|Jan|Feb|Mär|Apr|Jun|Jul|Aug|Sep|Okt|Nov|Dez)(?=$|[\s·|),])/g, '$1$2. $3');
    }]
  );
})();

/* ── Giriş ekranı dil seçici (509) ─────────────────────────────── */
Object.assign(window.I18N.de, {
  'hazır. Diğer diller için çeviri yakında.':'sind verfügbar. Weitere Sprachen folgen in Kürze.',
  'Dil / Language':'Sprache'
});

/* ── Maç motoru düzeltmeleri (511) ─────────────────────────────── */
Object.assign(window.I18N.de, {
  'Bitti':'Beendet','Uzatma':'Verlängerung',
  '🟥 Kırmızı kart gören oyuncunun yerine oyuncu alınamaz':'🟥 Ein vom Platz gestellter Spieler kann nicht ersetzt werden',
  'Bu oyuncu artık sahada değil':'Dieser Spieler ist nicht mehr auf dem Platz',
  '⏳ Değişiklik gönderiliyor…':'⏳ Wechsel wird gesendet…',
  '⚠️ Oyuncu numarası bulunamadı':'⚠️ Rückennummer nicht gefunden',
  '❌ Bu oyuncu artık sahada değil':'❌ Dieser Spieler ist nicht mehr auf dem Platz',
  '❌ Oyundan çıkan oyuncu tekrar giremez':'❌ Ein ausgewechselter Spieler darf nicht zurückkehren',
  '❌ Bu yedek maç kadrosunda yok':'❌ Dieser Ersatzspieler steht nicht im Spieltagskader',
  '❌ Maç bitti':'❌ Das Spiel ist beendet',
  '❌ Değişiklik yetkin yok':'❌ Du darfst keine Wechsel vornehmen',
  '❌ Bu maç senin takımının değil':'❌ Das ist nicht das Spiel deines Teams',
  '❌ Değişiklik sunucuya iletilemedi':'❌ Der Wechsel konnte nicht an den Server übermittelt werden'
});
window.I18N_PATTERNS.de.unshift(
  [/^🚑 (.+) sakat — (\d+) gün sonra oynayabilir$/,  function (m) { return '🚑 ' + m[1] + ' ist verletzt — wieder verfügbar in ' + m[2] + (m[2] === '1' ? ' Tag' : ' Tagen'); }],
  [/^🚑 (.+) sakat — (\d+) saat sonra oynayabilir$/, function (m) { return '🚑 ' + m[1] + ' ist verletzt — wieder verfügbar in ' + m[2] + (m[2] === '1' ? ' Stunde' : ' Stunden'); }],
  [/^🟥 (.+) cezalı — (\d+) resmi maç oynayamaz$/,   function (m) { return '🟥 ' + m[1] + ' ist gesperrt — fehlt ' + m[2] + (m[2] === '1' ? ' Pflichtspiel' : ' Pflichtspiele'); }]
);

/* ── Sakatlık geri sayımı (512) ────────────────────────────────── */
Object.assign(window.I18N.de, {
  'Sakat':'Verletzt',
  'İyileşmeye kalan':'Wieder fit in',
  'Her sakatlık 50 saat sürer. Her seviye iyileşme süresini %5 kısaltır.':'Jede Verletzung dauert 50 Stunden. Jede Stufe verkürzt die Ausfallzeit um 5%.'
});
window.I18N_PATTERNS.de.unshift(
  [/^(.+?) sakatlığı · (.+) sahalardan uzak$/, function (m) { return _icD(m[1]) + '-Verletzung · fällt ' + m[2] + ' aus'; }]
);

/* ── Maç detayı modalı (512) ───────────────────────────────────── */
Object.assign(window.I18N.de, {
  'DEVAM':'LÄUFT','Rövanş maçı bekleniyor':'Rückspiel steht noch aus','tur atladı':'ist weiter',
  'Penaltılarla':'Im Elfmeterschießen:','Uzatmada':'In der Verlängerung:','Eşleşme':'Duell','TOPLAM':'GESAMT',
  'UZATMA SONU':'NACH VERLÄNGERUNG','Gol yok':'Keine Tore','Penaltı atışları':'Elfmeterschießen',
  'Tüm atışlar':'Alle Schüsse','Kaleci kurtardı':'Gehalten','Direkten döndü':'Pfosten','Auta gitti':'Vorbei',
  'Kaçtı':'Verschossen','Maç Detayı ›':'Spieldetails ›',
  'Atış ayrıntısı bu maç için kayıtlı değil':'Für dieses Spiel sind keine Einzelschüsse gespeichert',
  'Uzatma/penaltı kaydı yok (eski maç)':'Keine Daten zu Verlängerung/Elfmetern (älteres Spiel)'
});
window.I18N_PATTERNS.de.unshift(
  [/^(\d)\. MAÇ$/, function (m) { return m[1] + '. SPIEL'; }],
  [/^(\d)\. maç$/, function (m) { return m[1] + '. Spiel'; }],
  [/^(\d)\. Maç ›$/, function (m) { return m[1] + '. Spiel ›'; }],
  [/^İlk atan: (.+)$/, function (m) { return 'Beginnt: ' + m[1]; }],
  [/^Toplam (\d+)-(\d+)( \(uzt\. (\d+)-(\d+)\))?$/, function (m) { return 'Gesamt ' + m[1] + '-' + m[2] + (m[3] ? ' (n.V. ' + m[4] + '-' + m[5] + ')' : ''); }],
  [/^90' (\d+)-(\d+) · Uzatma (\d+)-(\d+)$/, function (m) { return "90' " + m[1] + '-' + m[2] + ' · Verlängerung ' + m[3] + '-' + m[4]; }]
);

Object.assign(window.I18N.de, {
  'Kartlar':'Karten','Topla oynama':'Ballbesitz','İsabetli şut':'Schüsse aufs Tor','Pas isabeti':'Passquote',
  'Ofsayt':'Abseits','Oyuncu reytingleri':'Spielerbewertungen'
});
Object.assign(window.I18N.de, { 'Çıkış yapılıyor…':'Abmelden…' });
Object.assign(window.I18N.de, { 'Giriş başarılı, oyun yükleniyor…':'Angemeldet, Spiel wird geladen…' });

/* ── 522 · Kadro durum bildirimi (zil + modal) ── */
Object.assign(window.I18N.de, {
  'Durum bildirimleri':'Statusmeldungen','Bildirim yok':'Keine Meldungen','Oyuncu maça hazır':'Spieler ist einsatzbereit',
  'İyileşme süresi — geri sayım':'Genesungszeit — Countdown',
  'Kırmızı kart cezası · resmi maçlarda oynayamaz':'Rotsperre · darf in Pflichtspielen nicht spielen',
  '4 sarı kart cezası · resmi maçlarda oynayamaz':'Gelbsperre (4 Gelbe) · darf in Pflichtspielen nicht spielen',
  'Sezon birikimi · 4. sarıda 1 maç ceza':'Saisonzähler · 4. Gelbe = 1 Spiel Sperre',
  'Yorgunluk':'Müdigkeit','Yorgun':'Müde','Kondisyon düşük · dinlenmesi gerekiyor':'Kondition niedrig · braucht Erholung',
  'Düşük moral':'Niedrige Moral','Maç performansı düşebilir':'Leistung im Spiel kann sinken',
  'Yüksek moral':'Hohe Moral','Formunun zirvesinde':'In Topform',
  'Satış ilanı aktif':'Verkaufsanzeige aktiv','Transferde':'Auf der Transferliste'
});
I18N_PATTERNS.de.unshift([/^🏷️ Transferde(?: · (.+))?$/, function (m) { return '🏷️ Auf der Transferliste' + (m[1] ? ' · ' + m[1] : ''); }]);

/* ── 524 · Federasyon seçim kuralları ── */
Object.assign(window.I18N.de, {
  'Kulüp kaptanları seçim açılana kadar istediği zaman aday olabilir; adaylar burada listelenir':'Vereinskapitäne können bis zur Eröffnung der Wahl jederzeit kandidieren; die Kandidaten werden hier aufgeführt',
  '\'da biter — öncesinde oy verilemez':' — vorher kann nicht abgestimmt werden',
  'Oy çıkmazsa:':'Keine Stimmen:',
  'Tek aday varsa o aday başkan olur; birden fazla aday varsa etkisi yüksek olan kazanır':'ein einziger Kandidat wird Präsident; bei mehreren gewinnt der mit dem höchsten Einfluss',
  'Aday yoksa:':'Keine Kandidaten:',
  'Başkanlığa bot kaptanlı en güçlü kulüp atanır':'der stärkste Verein mit Bot-Kapitän wird zum Präsidenten ernannt',
  'Gerçek aday çıkmazsa başkanlığa bot kaptanlı en güçlü kulüp atanır.':'Tritt kein echter Kandidat an, wird der stärkste Verein mit Bot-Kapitän zum Präsidenten ernannt.'
});

/* ── 525 · Kovma engeli + sözleşme modalı ── */
Object.assign(window.I18N.de, {
  'Oyuncu Satış Listesinde':'Spieler steht auf der Verkaufsliste',
  'Satış listesindeki oyuncu kovulamaz.':'Ein Spieler auf der Verkaufsliste kann nicht entlassen werden.',
  'Önce oyuncuyu satış listesinden çıkar, sonra takımdan kovabilirsin.':'Nimm den Spieler zuerst von der Verkaufsliste, dann kannst du ihn entlassen.',
  'Satış listesindeki oyuncu kovulamaz. Önce satış listesinden çıkar.':'Gelistete Spieler können nicht entlassen werden. Zuerst von der Verkaufsliste nehmen.',
  'Sözleşmen Aktif':'Dein Vertrag ist aktiv','ile sözleşmen var':'— du stehst unter Vertrag',
  'Sözleşme bitişi':'Vertragsende','Kalan süre':'Restlaufzeit','Sezon maaşı':'Saisongehalt',
  'sezon':'Saison(s)','· 4 taksit':'· 4 Raten',
  'Sözleşmeli oyuncu kendi isteğiyle takımdan ayrılamaz.':'Ein Spieler unter Vertrag kann das Team nicht freiwillig verlassen.',
  'Ayrılma hakkı şu durumlarda doğar':'Du darfst gehen, wenn',
  'Takım 2 maaş taksitini ödeyemezse (kasa yetersiz)':'das Team 2 Gehaltsraten nicht zahlt (zu wenig Geld)',
  'Sözleşme süresi dolarsa':'dein Vertrag ausläuft',
  'Sezon sonu yenileme reddedildiyse':'die Verlängerung zum Saisonende abgelehnt wurde',
  'Ayrılamazsın':'Du kannst nicht gehen','Takımın yok.':'Du hast kein Team.','Şu anda ayrılamazsın.':'Du kannst gerade nicht gehen.'
});

/* ── 526 · Milli takım ziyaretçi modu ── */
Object.assign(window.I18N.de, {
  'Ziyaretçi görünümü — milli takım kadrosunda olmadığın için sohbet ve diziliş kapalı.':'Besucheransicht — Chat und Aufstellung sind gesperrt, da du nicht im Nationalkader stehst.',
  'Milli takım sohbetine yalnızca kadrodaki oyuncular yazabilir.':'Nur Spieler im Kader können im Nationalteam-Chat schreiben.'
});

/* ── 527 · Banner bantları (alt yazılar) ── */
Object.assign(window.I18N.de, {
  'Elit şehirler':'Elite-Städte','Yeni şehirler':'Neue Städte','Güçlü şehirler':'Stärkere Städte',
  'Yükselen yetenekler':'Aufstrebende Talente','Küçük şehir, büyük tutku':'Kleine Stadt, große Leidenschaft',
  'Bir maç, büyük yarın':'Ein Spiel, ein größeres Morgen',
  'Avrupa’nın en iyisi':'Das Beste Europas','Avrupa’nın elitleri':'Europas Elite',
  'Daha çok kulüp':'Mehr Vereine','Ülkeler yarışır':'Nationen messen sich',
  'En iyi performans':'Beste Leistungen','Çok çalış, yüksel':'Hart arbeiten, aufsteigen',
  'Keşfet ve yüksel':'Entdecken und aufsteigen','Şehirler, kulüpler':'Städte und Vereine',
  'Ülkeler ve gurur':'Nationen und Stolz','Daha çok şehir':'Mehr Städte'
});

/* ── 528 · Yeni sezon fikstürü ── */
Object.assign(window.I18N.de, { 'Yeni Sezon':'Neue Saison' });

/* ── 538 · Bildirimler ── */
Object.assign(window.I18N.de, {
  'Maç başlıyor!':'Anpfiff steht bevor!',
  'maçına 2 dakika kaldı. Yerini al!':'— noch 2 Minuten bis zum Anpfiff. Nimm deinen Platz ein!',
  'Maç hatırlatmaları':'Spielerinnerungen',
  'Maç başlamadan önce hatırlatma':'Eine Erinnerung vor dem Spielbeginn',
  'Maç başlangıcı (2 dk önce)':'Spielbeginn (2 Min. vorher)',
  'Bildirim izni kapalı':'Benachrichtigungen sind blockiert',
  'Bildirimleri açmak için telefon ayarlarından izin vermelisin.':'Erlaube Benachrichtigungen in den Telefoneinstellungen.'
});

/* ── 540 · Bildirim türleri ── */
Object.assign(window.I18N.de, {
  'Maç bitti!':'Spiel beendet!',
  'maçının sonucu hazır. Sonuca bak!':'— das Ergebnis steht fest. Schau es dir an!',
  'Günlük hediyen hazır!':'Dein Tagesgeschenk wartet!',
  'Bugünkü giriş hediyeni henüz almadın. Serini bozma!':'Du hast dein heutiges Login-Geschenk noch nicht abgeholt. Halte deine Serie!',
  'Federasyon seçimi başladı':'Verbandswahl ist eröffnet',
  'Oyunu kullan — seçim 3. günün akşamı kapanıyor.':'Gib deine Stimme ab — die Wahl endet am Abend des 3. Tages.',
  'Yeni sezon başlıyor!':'Eine neue Saison beginnt!',
  'Yeni fikstür ve ligler belli oldu. Kadronu kontrol et!':'Neue Spielpläne und Ligen stehen fest. Prüfe deinen Kader!',
  'Maç sonucu':'Spielergebnis',
  'Günlük giriş hediyesi':'Tägliches Login-Geschenk',
  'Federasyon seçimi':'Verbandswahl',
  'Yeni sezon ve fikstür':'Neue Saison und Spielplan',
  'Mesaj ve anlık olaylar':'Nachrichten und Live-Ereignisse'
});

/* ── 541 · Test bildirimi ── */
Object.assign(window.I18N.de, {
  'Test bildirimi gönder':'Testbenachrichtigung senden',
  'Test bildirimi':'Testbenachrichtigung',
  'Bildirimler çalışıyor! Maç hatırlatmaları telefonuna gelecek.':'Benachrichtigungen funktionieren! Spielerinnerungen kommen auf dein Handy.',
  '10 saniye içinde bildirim gelecek':'In 10 Sekunden kommt eine Benachrichtigung',
  'Uygulamayı arka plana alıp bekle.':'Lege die App in den Hintergrund und warte.',
  'Planlı bildirim:':'Geplante Benachrichtigungen:',
  'Tarayıcı modunda sayfa açık kalmalı.':'Im Browsermodus muss die Seite geöffnet bleiben.',
  'Bildirim eklentisi yüklü değil':'Benachrichtigungs-Plugin nicht installiert',
  'APK bildirim eklentisi olmadan derlenmiş. Uygulamayı güncellemelisin.':'Diese App-Version enthält das Benachrichtigungs-Plugin nicht. Bitte aktualisiere die App.',
  'Test bildirimi gönderilemedi':'Testbenachrichtigung fehlgeschlagen'
});

/* ── 544 · EURO Cup kura bekleme ── */
Object.assign(window.I18N.de, {
  'Yeni turnuvaya':'Neues Turnier:',
  'Kura bugün çekiliyor':'Die Auslosung findet heute statt'
});

/* ── 547 · Federasyon seçim sekmesi ── */
Object.assign(window.I18N.de, {
  'Adaylar — Oyunu Ver':'Kandidaten — Stimme abgeben',
  'Seçim Adayları':'Wahlkandidaten',
  'Sonraki Sezon Adayları':'Kandidaten der nächsten Saison',
  'Üye Değil':'Kein Mitglied',
  'Başkanlığa aday olanlar · oy verme yalnızca':'Kandidaten für das Präsidentenamt · Abstimmung nur',
  'Henüz aday yok.':'Noch keine Kandidaten.',
  'Başkan:':'Präsident:'
});

/* ── 548 · Bildirim ayarları modalı ── */
Object.assign(window.I18N.de, {
  'Bildirim Ayarları':'Benachrichtigungseinstellungen',
  'Açık':'An',
  'Kapalı':'Aus',
  'Bildirimler, uygulama kapalıyken de telefonuna gelir.':'Benachrichtigungen erreichen dein Handy auch bei geschlossener App.'
});

/* ── 550 · Push kanalı ── */
Object.assign(window.I18N.de, {
  'Mesajlar ve teklifler':'Nachrichten und Angebote',
  'Yeni mesaj, transfer teklifi ve katılma isteği':'Neue Nachrichten, Transferangebote und Beitrittsanfragen'
});

/* ── 553 · Lig: geçen sezon tablosu ── */
Object.assign(window.I18N.de, {
  'Final tablosu':'Abschlusstabelle',
  'Geçen sezonun son hâli — renkler o sezon kazanılan Avrupa bileti ve küme düşmeyi gösterir.':'Endstand der letzten Saison — die Farben zeigen die in jener Saison erreichten Europapokalplätze und Abstiege.',
  'Bu lig için geçen sezon kaydı bulunamadı.':'Für diese Liga wurde keine Vorsaison gefunden.'
});

// 🆕 554 — mağaza kartı
Object.assign(window.I18N.de, {
  'Stok Yok':'Nicht vorrätig'
});

// 🆕 556 — sıralama kuralları (son 5 sezon · ülke puanı 1.-2. kademe)
Object.assign(window.I18N.de, {
  'Takım Puanı yalnızca son 5 sezonun maçlarından hesaplanır; 6. sezon başlayınca en eski sezon düşer.':'Teampunkte werden nur aus Spielen der letzten 5 Saisons berechnet; mit Beginn der 6. Saison fällt die älteste Saison weg.',
  'Milli takım puanı yalnızca son 5 sezonun maçlarından hesaplanır; 6. sezon başlayınca en eski sezon düşer.':'Nationalmannschaftspunkte werden nur aus Spielen der letzten 5 Saisons berechnet; mit Beginn der 6. Saison fällt die älteste Saison weg.',
  'Ülke puanına yalnızca':'Für die Länderwertung werden nur',
  '1. ve 2. kademe':'Ligaspiele der 1. und 2. Spielklasse',
  'lig maçları ile':'sowie Spiele im',
  'maçları sayılır.':'gezählt.',
  'Böylece alt ligi çok olan ülkeler, kulüp sayısı fazla diye avantajlı olmaz.':'So haben Länder mit vielen unteren Ligen keinen Vorteil nur wegen der größeren Anzahl an Vereinen.',
  '🌍 Ülke Puanı — 1. ve 2. kademe + Avrupa kupaları · son 5 sezon':'🌍 Länderpunkte — 1. & 2. Spielklasse + Europapokale · letzte 5 Saisons'
});

// 🆕 557 — pazar yeri (filtre, sıralama, ilan detayı)
Object.assign(window.I18N.de, {
  'Fiyat':'Preis', 'Mağaza fiyatı':'Shoppreis', 'İlanı Geri Al':'Angebot zurückziehen',
  'En yeni':'Neueste', 'En ucuz':'Günstigste', 'En pahalı':'Teuerste',
  'ilan':'Angebote', 'SENİN':'DEINS', 'Bu filtrede ilan yok.':'Keine Angebote für diesen Filter.'
});

// 🆕 558 — satıştaki takımlar
Object.assign(window.I18N.de, {
  'Euro':'Euro', 'En güçlü':'Stärkste', 'Bu filtrede takım yok.':'Keine Teams für diesen Filter.'
});

// 🆕 560 — antrenman toplama sunucu hatası
Object.assign(window.I18N.de, {
  'Sunucuya ulaşılamadı, antrenman toplanmadı. Biraz sonra tekrar dene.':'Server nicht erreichbar, Training wurde nicht eingesammelt. Bitte versuche es gleich noch einmal.'
});

Object.assign(window.I18N.de, {
  "Son 3 gün": "Letzte 3 Tage",
  
  
  
  "devam ediyor": "laufen noch",
  
  
});

/* 571 — Menü grup başlıkları */
Object.assign(window.I18N.de, {
  "Dünya": "Welt",
  "Ekstra": "Extras"
});

/* ─── 572 · Milli takım: uyruk kuralı, yetkiler (başkan + yardımcılar), otomatik kadro,
   milli maç cezası, gizli oy, EURO Nations Cup şampiyonluğu ─────────────────── */
Object.assign(window.I18N.de, {
  "Milli Takım Yardımcıları": "Co-Trainer der Nationalmannschaft",
  "En fazla 3 · başkan seçer": "Bis zu 3 · wählt der Präsident",
  "1 kişi · milli takımın teknik direktörü": "1 Person · Nationaltrainer",
  "✓ Milli takım kadrosunu seçer (18 kişi)": "✓ Wählt den Nationalkader (18 Spieler)",
  "✓ Diziliş ve taktiği belirler": "✓ Legt Aufstellung und Taktik fest",
  "✓ En fazla 3 yardımcı seçer": "✓ Wählt bis zu 3 Co-Trainer",
  "✗ Kadroyu kurmazsa en güçlü 18 oyuncu otomatik oynar": "✗ Ohne eigenen Kader spielen automatisch die 18 stärksten Spieler",
  "✓ Kadroya oyuncu çağırır / çıkarır": "✓ Beruft Spieler ein / streicht sie",
  "✓ Diziliş ve taktiği düzenler": "✓ Bearbeitet Aufstellung und Taktik",
  "✗ Yardımcı atayamaz (yalnız başkan)": "✗ Kann keine Co-Trainer ernennen (nur der Präsident)",
  "Kulüp kaptanları": "Vereinskapitäne",
  "✓ Başkan seçiminde kulübü adına 1 oy": "✓ 1 Stimme für den Verein bei der Präsidentenwahl",
  "✓ Başkanlığa aday olabilir": "✓ Kann für das Präsidentenamt kandidieren",
  "✗ Kadroya doğrudan müdahale yok": "✗ Kein direkter Einfluss auf den Kader",
  "Kaptan olmayan oyuncular": "Spieler ohne Kapitänsamt",
  "✓ Federasyonu ve milli takımı görüntüler": "✓ Sieht Verband und Nationalmannschaft",
  "Federasyonun üyeleri bu ülkedeki kulüplerin kaptanlarıdır. Milli takım ise uyruğa göre kurulur: başka ülkede oynayan oyuncular da kendi ülkelerinin milli takımına çağrılabilir.": "Mitglieder des Verbands sind die Kapitäne der Vereine dieses Landes. Die Nationalmannschaft richtet sich dagegen nach der Staatsangehörigkeit: Auch Spieler bei Vereinen im Ausland können für ihr Land berufen werden.",
  "Başkan seçimle belirlenir": "Der Präsident wird gewählt",
  "⚽ Milli Takımı Yönet": "⚽ Nationalmannschaft verwalten",
  "Başkan henüz yardımcı seçmedi.": "Der Präsident hat noch keine Co-Trainer gewählt.",
  "Yardımcıları başkan, milli takım oyuncuları arasından seçer (en fazla 3).": "Der Präsident wählt die Co-Trainer aus den Nationalspielern (bis zu 3).",
  "Yeni sezon başkanlık seçimi · 1.–3. günler · bitiş saati": "Präsidentenwahl der neuen Saison · Tage 1–3 · Ende um",
  "Yeni sezonda oylama başlayana kadar": "Bis die Abstimmung in der neuen Saison beginnt,",
  "Federasyon üyeleri kulüp kaptanlarıdır. Kaptan olmadığın için aday olamaz ve oy veremezsin (izleyici).": "Mitglieder des Verbands sind die Vereinskapitäne. Da du kein Kapitän bist, kannst du weder kandidieren noch abstimmen (Zuschauer).",
  "🔒 Kaptan Değil": "🔒 Kein Kapitän",
  "Üyeler:": "Mitglieder:",
  "Bu ülkedeki kulüplerin kaptanları (kaptan yoksa yardımcı kaptanı)": "Die Kapitäne der Vereine dieses Landes (ohne Kapitän der Vize-Kapitän)",
  "Kulüp kaptanları seçim açılana kadar istediği zaman aday olabilir": "Vereinskapitäne können bis zur Eröffnung der Wahl jederzeit kandidieren",
  "Sezonun 1. günü başlar, 3. gün saat": "Beginnt an Tag 1 der Saison und endet an Tag 3 um",
  "itibarıyla sonuçlanır — öncesinde oy verilemez": "— vorher kann nicht abgestimmt werden",
  "Her kulübün 1 oyu vardır; oyu kulüp kaptanı kullanır — adaylar da oy verebilir": "Jeder Verein hat 1 Stimme, die der Kapitän abgibt — auch Kandidaten dürfen abstimmen",
  "En çok oyu alan kulübün kaptanı başkan olur; eşitlikte daha güçlü kulüp kazanır": "Der Kapitän des Vereins mit den meisten Stimmen wird Präsident; bei Gleichstand gewinnt der stärkere Verein",
  "Tek aday varsa o başkan olur; aday yoksa bot kaptanlı en güçlü kulüp atanır": "Bei nur einem Kandidaten wird dieser Präsident; ohne Kandidaten wird der stärkste Verein mit Bot-Kapitän ernannt",
  "Milli takımın teknik direktörüdür — kadroyu, dizilişi belirler ve en fazla 3 yardımcı seçer": "Ist Nationaltrainer — bestimmt Kader und Aufstellung und wählt bis zu 3 Co-Trainer",
  "20 gün kuralı:": "20-Tage-Regel:",
  "Oyuna 20 gün girmeyen başkan görevden alınır; yeni başkan sonraki sezon seçilir": "Ein Präsident, der sich 20 Tage nicht einloggt, wird abgesetzt; der neue wird in der nächsten Saison gewählt",
  "Aday çıkmadı · otomatik atandı": "Keine Kandidaten · automatisch ernannt",
  "Kulüp": "Verein",
  "Aday": "Kandidat",
  "Final:": "Finale:",
  "Oy verilemedi": "Die Stimme konnte nicht abgegeben werden",
  "Seçimler her sezonun 1–3. günleri arasında yapılır; sonuçlar 3. gün açıklanır.": "Wahlen finden an den Tagen 1–3 jeder Saison statt; die Ergebnisse werden an Tag 3 bekanntgegeben.",
  "🔒 Kulübün oyunu zaten kullandı": "🔒 Dein Verein hat bereits abgestimmt",
  "Oyu kulüp kaptanı kullanır": "Die Stimme gibt der Vereinskapitän ab",
  "Seçim şu an açık değil": "Die Wahl ist gerade nicht geöffnet",
  "Bu aday oy pusulasında yok": "Dieser Kandidat steht nicht auf dem Stimmzettel",
  "Bu federasyonun üyesi değilsin": "Du bist kein Mitglied dieses Verbands",
  "Teknik direktör olarak yönetiyorsun": "Du leitest die Mannschaft als Trainer",
  "· Teknik direktör olarak yönetiyorsun": "· Du leitest die Mannschaft als Trainer",
  "↩ Kendi Milli Takımım": "↩ Meine Nationalmannschaft",
  "Yalnız teknik direktör ve yardımcıları değiştirebilir": "Nur der Trainer und seine Co-Trainer können Änderungen vornehmen",
  "Yardımcıları yalnız federasyon başkanı seçer": "Nur der Verbandspräsident wählt die Co-Trainer",
  "En fazla 3 yardımcı seçilebilir": "Es können höchstens 3 Co-Trainer gewählt werden",
  "Milli takım kadrosu en fazla 18 kişi olabilir": "Der Nationalkader darf höchstens 18 Spieler haben",
  "Milli takım sohbetine yalnızca kadrodakiler ve teknik ekip yazabilir.": "Im Chat der Nationalmannschaft dürfen nur Kaderspieler und das Trainerteam schreiben.",
  "Bu milli takımda yetkin yok (yalnız başkan ve yardımcıları)": "Du hast für diese Nationalmannschaft keine Berechtigung (nur Präsident und Co-Trainer)",
  "İşlem yapılamadı": "Die Aktion konnte nicht ausgeführt werden",
  "Kadro kaydedilemedi": "Der Kader konnte nicht gespeichert werden",
  "Kadro kaydedilemedi — bağlantını kontrol et": "Der Kader konnte nicht gespeichert werden — prüfe deine Verbindung",
  "Yardımcı kaydedilemedi": "Der Co-Trainer konnte nicht gespeichert werden",
  "Yalnız gerçek oyuncular yardımcı olabilir": "Nur echte Spieler können Co-Trainer sein",
  "Kendini yardımcı yapamazsın": "Du kannst dich nicht selbst zum Co-Trainer machen",
  "Bu oyuncu boş yere otomatik geldi — yerine başka birini çağırabilirsin": "Dieser Spieler hat einen freien Platz automatisch besetzt — du kannst stattdessen jemand anderen berufen",
  "🎩 T.D.": "🎩 Trainer",
  "© KAPTAN": "© KAPITÄN",
  "🎽 Yardımcı": "🎽 Co-Trainer",
  "OTO": "AUTO",
  "🟥 Milli maç cezalı": "🟥 Für Länderspiel gesperrt",
  "Kadroyu henüz kurmadın.": "Du hast den Kader noch nicht zusammengestellt.",
  "Maçlarda bu otomatik kadro (en güçlü 18 oyuncu) oynar. Analiz sekmesinden oyuncu çağırarak ya da buradan çıkararak kendi kadronu kurabilirsin.": "In den Spielen tritt dieser automatische Kader (die 18 stärksten Spieler) an. Stelle deinen eigenen zusammen, indem du im Analyse-Tab Spieler berufst oder sie hier streichst.",
  "OTO: boş yerlere maç günü sunucu aynı mevkiden en güçlü uygun oyuncuyu koyar.": "AUTO: Am Spieltag besetzt der Server freie Plätze mit dem stärksten verfügbaren Spieler derselben Position.",
  "🚑 / 🟥 Sakat ya da milli maç cezalı oyuncunun yerine maçta aynı mevkiden oyuncu oynar.": "🚑 / 🟥 Ein verletzter oder gesperrter Spieler wird im Spiel durch einen Spieler derselben Position ersetzt.",
  "Bu ülkenin uyruğunda oyuncu bulunamadı.": "Keine Spieler dieser Staatsangehörigkeit gefunden.",
  "Bu uyruktan bu mevkide oyuncu bulunamadı.": "Keine Spieler dieser Staatsangehörigkeit auf dieser Position gefunden.",
  "Diziliş kaydedilemedi": "Die Aufstellung konnte nicht gespeichert werden",
  "Oyuncu yok": "Kein Spieler",
  "Havuz yükleniyor…": "Spielerpool wird geladen…",
  "Turnuva Tamamlandı": "Turnier beendet",
  "⛔ Yardımcılıktan Al": "⛔ Als Co-Trainer entfernen",
  "⭐ Yardımcı Yap": "⭐ Zum Co-Trainer machen",
  "Bu oyuncu boş yere otomatik geldi. Yerine Analiz sekmesinden başka birini çağırabilirsin.": "Dieser Spieler hat einen freien Platz automatisch besetzt. Im Analyse-Tab kannst du jemand anderen berufen.",
  "Oyuncular yükleniyor…": "Spieler werden geladen…",
  "Kadroda · OTO": "Im Kader · AUTO",
  "⭐ Yetenek puanına göre sıralı · Davet ile oyuncuyu kadroya çağırabilirsin": "⭐ Nach Fähigkeitspunkten sortiert · Mit „Einladen“ berufst du einen Spieler",
  "📊 Maç reytingine göre sıralı (eşitlikte yetenek) · Davet ile oyuncuyu kadroya çağırabilirsin": "📊 Nach Spielbewertung sortiert (bei Gleichstand Fähigkeit) · Mit „Einladen“ berufst du einen Spieler",
  "⭐ Yetenek puanına göre sıralı · Oyuncu profilini incelemek için tıkla": "⭐ Nach Fähigkeitspunkten sortiert · Tippe, um das Spielerprofil zu sehen",
  "📊 Maç reytingine göre sıralı (eşitlikte yetenek) · Oyuncu profilini incelemek için tıkla": "📊 Nach Spielbewertung sortiert (bei Gleichstand Fähigkeit) · Tippe, um das Spielerprofil zu sehen",
  "EURO Nations Cup'ı kazanınca kupa burada görünür. Turnuvaya her ülke katılır: 8 grup, ardından Son 16, Çeyrek Final, Yarı Final ve Final.": "Der Pokal erscheint hier, sobald ihr den EURO Nations Cup gewinnt. Jedes Land nimmt teil: 8 Gruppen, dann Achtelfinale, Viertelfinale, Halbfinale und Finale.",
  "🥈 Final": "🥈 Finale",
  "📜 EURO Nations Cup Şampiyonları": "📜 Sieger des EURO Nations Cup",
  "EURO Nations Cup Şampiyonları": "Sieger des EURO Nations Cup",
  "Başkan seçimle belirlenir.": "Der Präsident wird gewählt.",
  "Milli takıma 18 kişilik kadro seçimi (başkan ve yardımcıları)": "Auswahl des 18-köpfigen Nationalkaders (Präsident und Co-Trainer)",
  "Diziliş ve maç taktiği (başkan ve yardımcıları)": "Aufstellung und Spieltaktik (Präsident und Co-Trainer)",
  "Yardımcıları seçme / değiştirme (en fazla 3)": "Co-Trainer wählen / wechseln (bis zu 3)",
  "Bu ülkedeki kulüplerin kaptanları otomatik olarak federasyon üyesidir. Sezon başındaki seçimde her kulübün 1 oyu vardır.": "Die Kapitäne der Vereine dieses Landes sind automatisch Verbandsmitglieder. Bei der Wahl zu Saisonbeginn hat jeder Verein 1 Stimme.",
  "• Milli takım oyuncuları arasından en fazla 3 yardımcı seçebilirsin.": "• Du kannst bis zu 3 Co-Trainer aus den Nationalspielern wählen.",
  "Federasyon sayfasındaki \"Milli Takımı Yönet\" düğmesinden kadroyu düzenleyebilirsin.": "Über die Schaltfläche „Nationalmannschaft verwalten“ auf der Verbandsseite kannst du den Kader bearbeiten.",
  "Yeni başkan bir sonraki sezonun başındaki seçimle belirlenecek; tekrar aday olabilirsin.": "Der neue Präsident wird bei der Wahl zu Beginn der nächsten Saison bestimmt; du kannst erneut kandidieren.",
  "• Kupa milli takım vitrinine eklendi.": "• Der Pokal wurde der Vitrine der Nationalmannschaft hinzugefügt.",
  "• Bir sonraki milli maçta forma giyemezsin.": "• Du verpasst das nächste Länderspiel.",
  "• Kulübündeki maçlar bu cezadan etkilenmez.": "• Die Spiele deines Vereins sind von dieser Sperre nicht betroffen.",
  "• Kadroyu federasyon başkanı (milli takım teknik direktörü) belirler.": "• Den Kader bestimmt der Verbandspräsident (Nationaltrainer)."
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.unshift(
    [/^Sezon (\d+) görev süresi$/, "Amtszeit Saison $1"],
    [/^Onaylarsan (.+?) milli takım kadrosuna alınacak; oyuncuya sunucudan bilgilendirme mesajı gider\.\s+Çağrı zorunludur, oyuncunun onayı gerekmez\.$/, "Wenn du bestätigst, wird $1 in den Nationalkader berufen; der Server benachrichtigt den Spieler. Die Berufung ist verpflichtend, eine Zustimmung ist nicht nötig."],
    [/^(.+?) milli takımdan çıkarılacak\. Boşalan yere maç günü otomatik oyuncu gelir; istersen Analiz sekmesinden başka birini çağırabilirsin\.$/, "$1 wird aus der Nationalmannschaft gestrichen. Am Spieltag rückt automatisch ein Spieler nach; du kannst auch im Analyse-Tab jemand anderen berufen."],
    [/^(.+?) milli takımdan çıkarılacak\. Boşalan yere maç günü otomatik oyuncu gelir; istersen başka birini çağırabilirsin\.$/, "$1 wird aus der Nationalmannschaft gestrichen. Am Spieltag rückt automatisch ein Spieler nach; du kannst auch jemand anderen berufen."],
    [/^(.+?) uyruklu · (\d+) oyuncu havuzu · En iyi (\d+) oyuncu listede$/, m => 'Staatsangehörigkeit ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' · ' + m[2] + ' Spieler im Pool · die besten ' + m[3] + ' gelistet'],
    [/^(.+?) uyruklu · (\d+) oyuncu havuzu · En iyi (\d+) · (kaleciler|defans|orta saha|forvet)$/, m => 'Staatsangehörigkeit ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' · ' + m[2] + ' Spieler im Pool · die besten ' + m[3] + ' · ' + ({'kaleciler':'Torhüter','defans':'Abwehr','orta saha':'Mittelfeld','forvet':'Sturm'}[m[4]])],
    [/^T\.D\. (.+?) \(SEN\)$/, "Trainer $1 (DU)"],
    [/^(.+?) federasyon başkanlığını kazandın\. 🏛️$/, m => 'Du hast die Präsidentschaft des Verbands ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' gewonnen. 🏛️'],
    [/^(.+?) federasyon seçimi tamamlandı\.$/, m => 'Die Wahl des Verbands ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' ist abgeschlossen.']
  );
  P.push(
    [/^Sezon (\d+) başkanlık seçimi · bitiş: 3\. gün, saat$/, "Präsidentenwahl Saison $1 · Ende an Tag 3 um"],
    [/^(.+?) milli takımının kazandığı kupalar$/, m => 'Titel der Nationalmannschaft: ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1])],
    [/^(Kaleci|Defans|Orta saha|Forvet) yerleri dolu \((\d+)\/(\d+)\) — önce bu mevkiden birini çıkar$/, m => ({'Kaleci':'Torwart','Defans':'Abwehr','Orta saha':'Mittelfeld','Forvet':'Sturm'}[m[1]]) + '-Plätze sind voll (' + m[2] + '/' + m[3] + ') — streiche zuerst einen Spieler dieser Position'],
    [/^Kadroda (\d+) oyuncu kaldı — maça çıkabilmek için daha fazla çıkaramazsın$/, "Nur noch $1 Spieler im Kader — du kannst keine weiteren streichen, sonst kann die Mannschaft nicht antreten"],
    [/^🎽 (.+?) milli takıma çağrıldı$/, "🎽 $1 wurde in die Nationalmannschaft berufen"],
    [/^⭐ (.+?) yardımcı yapıldı$/, "⭐ $1 ist jetzt Co-Trainer"],
    [/^(.+?) yardımcılıktan alındı$/, "$1 ist kein Co-Trainer mehr"],
    [/^Bu saatlerde milli maçlar oynanıyor \((.+?)\)\. Başka bir saat seç\.$/, "Zu diesen Zeiten finden Länderspiele statt ($1). Wähle eine andere Uhrzeit."],
    [/^T\.D\. (.+)$/, "Trainer $1"],
    [/^• (.+?) milli takımının teknik direktörü artık sensin: kadroyu ve dizilişi sen belirlersin\.$/, m => '• Du bist jetzt Nationaltrainer von ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ': Du bestimmst Kader und Aufstellung.'],
    [/^• Yeni başkan: (.+)$/, "• Neuer Präsident: $1"],
    [/^(.+?) EURO Nations Cup Şampiyonu!$/, m => (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' ist Sieger des EURO Nations Cup!'],
    [/^(.+?) milli takımı (\d+)\. sezon EURO Nations Cup şampiyonu oldu\.$/, m => 'Die Nationalmannschaft von ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' hat den EURO Nations Cup der Saison ' + m[2] + ' gewonnen.'],
    [/^• Final: (.+)$/, "• Finale: $1"]
  );
})();

/* ─── 573 · Canlı maç değişiklikleri: tekrar giremez uyarısı, olay satırı ─── */
Object.assign(window.I18N.de, {
  "⛔ Oyundan çıkanlar tekrar giremez:": "⛔ Ausgewechselte Spieler dürfen nicht zurück:",
  "⛔ Bu oyuncu oyundan çıktı — tekrar oyuna giremez": "⛔ Dieser Spieler wurde ausgewechselt — er darf nicht zurück",
  "Oyuncu Değişikliği · sakatlık": "Auswechslung · Verletzung",
  "Yedeği sahadaki oyuncunun üstüne sürükle ya da önce sahadaki oyuncuya, sonra yedeğe dokun.": "Ziehe einen Ersatzspieler auf einen Spieler auf dem Feld oder tippe erst den Spieler und dann den Ersatz an."
});
window.I18N_PATTERNS.de.unshift(
  [/^⛔ (.+?) oyundan çıktı — tekrar oyuna giremez$/, "⛔ $1 wurde ausgewechselt — darf nicht zurück"]
);

/* ─── 574 · Canlı maç Gece Mavisi: skorbord, atak şeridi, taktik, istatistik ─── */
Object.assign(window.I18N.de, {
  "Önemli olaylar": "Wichtige Ereignisse",
  "Strateji": "Strategie",
  "Formasyon seç": "Formation wählen",
  "Uygula": "Anwenden",
  "Anlık strateji": "Live-Strategie",
  "Kalan dakikalara etki eder": "Wirkt auf die restlichen Minuten",
  "Tempo": "Tempo",
  "Maç başlamadı": "Nicht begonnen",
  "Devre arası": "Halbzeit",
  "Maç sonu": "Abpfiff",
  "Santra": "Anstoß",
  "Top kontrolü": "Ballbesitz",
  "Oyun kuruyor": "Spielaufbau",
  "Büyük fırsat!": "Große Chance!",
  "Penaltı kaçtı": "Elfmeter verschossen",
  "Serbest vuruş": "Freistoß",
  "Tehlikeli atak": "Gefährlicher Angriff",
  "Atak": "Angriff",
  "Faul kazanıldı": "Foul gezogen",
  "Top kazanıldı": "Ballgewinn",
  "Top kaybı": "Ballverlust",
  "Hava topu": "Kopfballduell",
  "Oyuncu değişikliği": "Auswechslung",
  "İzleyici modu": "Zuschauermodus",
  "Bu maçta yetkin yok — taktikleri görebilir, değiştiremezsin.": "Du hast in diesem Spiel keine Befugnis — du kannst die Taktik sehen, aber nicht ändern.",
  "Teknik direktör": "Cheftrainer",
  "Kaptan yardımcısı": "Vizekapitän",
  "Değişiklikler anında maça işler": "Änderungen wirken sofort im Spiel",
  "Değişiklik hakkı": "Wechsel übrig",
  "aktif taktik": "aktive Taktik",
  "Stil": "Stil",
  "Agresif baskı": "Aggressives Pressing",
  "Defansif blok": "Defensivblock",
  "Geç pres": "Mittelfeldpressing",
  "Tiki-taka": "Tiki-Taka",
  "Hızlı & direkt": "Schnell & direkt",
  "Çok hızlı": "Sehr schnell",
  "Sol kanat": "Linke Seite",
  "Sağ kanat": "Rechte Seite",
  "Orta alan": "Durch die Mitte",
  "Uzun top": "Lange Bälle",
  "Çok derin": "Sehr tief",
  "Yüksek hat": "Hohe Linie",
  "Çok yüksek": "Sehr hoch",
  "Çok az": "Sehr selten",
  "Çok sık": "Sehr oft",
  "Hücum ve savunma dengede.": "Angriff und Abwehr im Gleichgewicht.",
  "Önde baskı: top kazanma artar, kart riski yükselir.": "Hohes Pressing: mehr Ballgewinne, höheres Kartenrisiko.",
  "Geride kompakt blok, az gol yeme.": "Kompakter tiefer Block, weniger Gegentore.",
  "Rakibi kendi yarı sahanda karşılar.": "Empfängt den Gegner in der eigenen Hälfte.",
  "Top kaybında anında baskı; kondisyon hızlı düşer.": "Sofortiges Gegenpressing nach Ballverlust; Kondition sinkt schnell.",
  "Kısa paslarla topa sahip olma.": "Ballbesitz mit Kurzpässen.",
  "Oyunu soğutur, skoru korur.": "Beruhigt das Spiel, sichert das Ergebnis.",
  "Sabırlı, kontrollü kuruluş.": "Geduldiger, kontrollierter Aufbau.",
  "Dengeli tempo.": "Ausgewogenes Tempo.",
  "Direkt geçiş, daha çok şut.": "Direktes Umschalten, mehr Schüsse.",
  "Maksimum tempo; kondisyon hızla düşer.": "Maximales Tempo; Kondition sinkt schnell.",
  "Ataklar tüm alana dağılır.": "Angriffe über die ganze Breite.",
  "Ataklar sol kanattan gelir.": "Angriffe über links.",
  "Ataklar sağ kanattan gelir.": "Angriffe über rechts.",
  "Merkezden kombinasyon oyunu.": "Kombinationsspiel durch die Mitte.",
  "Forvete direkt uzun toplar.": "Direkte lange Bälle auf den Stürmer.",
  "Ceza sahası önünde bekler.": "Wartet vor dem Strafraum.",
  "Dengeli savunma hattı.": "Ausgewogene Abwehrlinie.",
  "Ofsayt taktiği; arkası riskli.": "Abseitsfalle; Raum dahinter ist riskant.",
  "Agresif hat; kontra riski yüksek.": "Aggressive Linie; hohes Konterrisiko.",
  "Yalnız net pozisyonda şut.": "Schießt nur bei klaren Chancen.",
  "Dengeli şut kararı.": "Ausgewogene Schussentscheidung.",
  "Ceza sahası dışından da dener.": "Versucht es auch aus der Distanz.",
  "Her fırsatta şut.": "Schießt bei jeder Gelegenheit.",
  "Maç içi değişiklikler": "Änderungen im Spiel",
  "Genel": "Allgemein",
  "Savunma": "Abwehr",
  "Disiplin": "Disziplin",
  "✓ Aktif": "✓ Aktiv",
  "Klasik denge": "Klassische Balance",
  "Alternatif": "Alternative",
  "Değişiklik maçın kalan dakikalarına etki eder.": "Die Änderung wirkt sich auf die restlichen Spielminuten aus.",
  "Zaten aktif": "Bereits aktiv",
  "uygula": "anwenden",
  "çıktı · giremez": "raus · kein Wiedereinsatz"
});

/* ─── 576 · Takımım › Diziliş (tasarım A) ─── */
Object.assign(window.I18N.de, {
  "Aktif strateji": "Aktive Strategie",
  "Çubuk: kondisyon": "Balken: Kondition",
  "🔒 Diziliş ve stratejiyi sadece kaptan ve yardımcı kaptan değiştirebilir. Sen sadece görüntülüyorsun.": "🔒 Nur der Kapitän und der Vizekapitän können Aufstellung und Strategie ändern. Du siehst nur zu."
});

/* ─── 578 · Gelen kutusu: fiş, maç kartı, liste ─── */
Object.assign(window.I18N.de, {
  "Bu hafta": "Diese Woche",
  "Daha eski": "Älter",
  "Kaybetti": "Verloren",
  "Cüzdanı aç": "Geldbörse öffnen",
  "Kasayı aç": "Vereinskasse öffnen",
  "Sözleşmem": "Mein Vertrag",
  "Milli takım": "Nationalmannschaft",
  "Maaş bordrosu": "Gehaltsabrechnung",
  "Ödenmedi": "Nicht bezahlt",
  "Kasa uyarısı": "Kassenwarnung",
  "Yetersiz": "Unzureichend",
  "Maç gelir fişi": "Beleg Spieleinnahmen",
  "Lig ödülü": "Ligaprämie",
  "Kazandı": "Gewonnen",
  "Pazar satış fişi": "Beleg Marktverkauf",
  "Satıldı": "Verkauft",
  "Yarış ödülü": "Wettbewerbsprämie",
  "Fiş": "Beleg",
  "kulüp kasası": "Vereinskasse",
  "Ödeyen": "Zahler",
  "Alan": "Empfänger",
  "cüzdan": "Geldbörse",
  "Bu taksit": "Diese Rate",
  "Borçlu": "Schuldner",
  "Ödenemeyen taksit": "Offene Rate",
  "Toplam borç": "Gesamtschuld",
  "taksit": "Rate(n)",
  "Bilet geliri": "Ticketeinnahmen",
  "Beraberlik primi": "Unentschieden-Prämie",
  "Galibiyet primi": "Siegprämie",
  "seyirci": "Zuschauer",
  "Prim": "Prämie",
  
  "Ürün": "Artikel",
  "Yarış": "Wettbewerb",
  "Sonraki ödeme": "Nächste Zahlung",
  "Elmas bakiyen": "Dein Diamantenguthaben",
  "Cüzdan bakiyen": "Dein Kontostand",
  "2 taksit borç birikti — sözleşmeni tek taraflı feshedip serbest kalabilirsin.": "2 Raten sind offen — du kannst deinen Vertrag kündigen und vereinslos werden.",
  "Senin maçın": "Dein Spiel",
  "Maçın adamı": "Spieler des Spiels"
});

/* ─── 580 · Kondisyon + sağlık kiti ─── */
Object.assign(window.I18N.de, {
  "Diamond": "Diamanten",
  "İtemler": "Gegenstände",
  "Sağlık": "Medizin",
  "Dinç": "Fit",
  "Bitkin": "Erschöpft",
  "Kondisyon": "Kondition",
  "bitkin (kondisyon %40 altı)": "erschöpft (Kondition unter 40 %)",
  "İlk 11 kondisyon": "Kondition Startelf",
  "yorgun": "müde",
  "kit": "Kits",
  "Dinlendir": "Erholen",
  "Kaptan ve yardımcılar": "Kapitän & Vize",
  "Hızlı dinlendirme": "Schnellerholung",
  "1 kit = +40 kondisyon · en fazla %100": "1 Kit = +40 Kondition · max. 100 %",
  "Stok": "Bestand",
  "Bugün kullanılan": "Heute genutzt",
  "Bugünkü 5 kit hakkı doldu · yarın yenilenir": "Heutiges Limit von 5 Kits erreicht · morgen wieder frei",
  "Kit kalmadı · kaptan mağazadan sağlık çantası alabilir": "Keine Kits mehr · der Kapitän kann im Shop eine Medizintasche kaufen",
  "Kadro dışı": "Nicht im Kader",
  "oyuncu": "Spieler",
  "Tüm oyuncular dinç · kit gerekmiyor": "Alle sind fit · keine Kits nötig",
  "oyuncu dinç": "Spieler fit",
  "%90 ve üstü, kit gerekmez": "90 % oder mehr, kein Kit nötig",
  "Oyuncu başına günde 1 kez": "1× pro Spieler und Tag",
  "Takım günde 5 kit": "Team: 5 Kits pro Tag",
  "Maç sırasında kullanılamaz": "Während eines Spiels nicht nutzbar",
  "Çanta al": "Tasche kaufen",
  "✓ Bugün dinlendi": "✓ Heute erholt",
  "1 kit": "1 Kit",
  "Oturum bulunamadı": "Sitzung nicht gefunden",
  "Bunu yalnızca kaptan ve yardımcılar yapabilir": "Nur der Kapitän und die Vize-Kapitäne können das",
  "Maç sürerken dinlendirme yapılamaz": "Während eines Spiels ist keine Erholung möglich",
  "Sağlık kiti kalmadı": "Keine Medi-Kits mehr",
  "Bugünkü 5 kit hakkı doldu": "Heutiges Limit von 5 Kits erreicht",
  "Bu oyuncu bugün zaten dinlendirildi": "Dieser Spieler hat sich heute schon erholt",
  "Oyuncu zaten dinç (%90+)": "Spieler ist bereits fit (90 %+)",
  "Dinlendirildi": "Erholt",
  "✓ Dinlendi": "✓ Erholt",
  "Hızlı dinlendir": "Schnellerholung",
  "Bugün dinlendirildi": "Heute erholt",
  "1 kit harcanır": "Verbraucht 1 Kit",
  "stok": "Bestand",
  "bugün": "heute",
  "Kondisyon toparlanma": "Konditionserholung",
  "sa": "Std.",
  "Sağlık kiti": "Medi-Kits",
  "Kaptan satın alır": "Kapitän kauft",
  "Takım kasası": "Teamkasse",
  "Kit stoğu": "Kit-Bestand",
  "Sağlık çantası takım için alınır · önce bir takıma katıl": "Medizintaschen werden fürs Team gekauft · tritt zuerst einem Team bei",
  "🩹 Sağlık kiti yorgun bir oyuncuyu anında +40 kondisyon dinlendirir. Çantayı kaptan takım kasasındaki elmasla alır, kitler takım deposuna eklenir. Kaptan ve yardımcılar kullanır.": "🩹 Ein Medi-Kit gibt einem müden Spieler sofort +40 Kondition. Der Kapitän kauft Taschen mit Diamanten aus der Teamkasse, die Kits landen im Teamlager. Kapitän und Vize-Kapitäne setzen sie ein.",
  "Takım gerekli": "Team nötig",
  "Kasadan al": "Aus der Kasse kaufen",
  "🔒 Yalnız kaptan": "🔒 Nur Kapitän",
  "En avantajlı": "Bester Preis",
  "Küçük çanta": "Kleine Tasche",
  "Standart çanta": "Standardtasche",
  "Büyük çanta": "Große Tasche",
  "Dev sandık": "Riesenkiste",
  "/ kit": "/ Kit",
  "Nasıl çalışır?": "Wie funktioniert es?",
  "1 kit = 1 dinlendirme": "1 Kit = 1 Erholung",
  "+40 kondisyon, en fazla %100": "+40 Kondition, bis 100 %",
  "Günlük sınır": "Tageslimit",
  "Aynı oyuncuya günde 1 · takım günde 5 kit": "Derselbe Spieler 1× am Tag · Team 5 Kits am Tag",
  "Yetki": "Berechtigung",
  "Kaptan satın alır · kaptan ve yardımcılar kullanır": "Kapitän kauft · Kapitän und Vize setzen ein",
  "Süresiz": "Unbefristet",
  "Kitler takımın; kaptan değişse de kalır, başka takıma aktarılmaz": "Die Kits gehören dem Team; sie bleiben beim Kapitänswechsel und lassen sich nicht übertragen",
  "sağlık kiti": "Medi-Kits",
  "Takım kasasından ödenir · kasa kaydına ve gelen kutusuna fiş düşer": "Wird aus der Teamkasse bezahlt · Eintrag im Kassenbuch, Beleg im Posteingang",
  "Takım kasasında yeterli elmas yok · üyeler kasaya bağış yapabilir": "Nicht genug Diamanten in der Teamkasse · Mitglieder können spenden",
  "Kasadan al ✓": "Aus der Kasse kaufen ✓",
  "Kasa yetersiz": "Nicht genug Guthaben",
  "Çantayı yalnızca kaptan alabilir": "Nur der Kapitän kann Taschen kaufen",
  "Takım kasasında yeterli elmas yok": "Nicht genug Diamanten in der Teamkasse",
  "Geçersiz paket": "Ungültiges Paket",
  "Bu işlem zaten yapıldı": "Dieser Kauf wurde bereits ausgeführt",
  "Satın alma yapılamadı": "Kauf fehlgeschlagen",
  "Sağlık çantası alındı": "Medizintasche gekauft",
  "Sağlık çantası takım deposuna eklendi.": "Die Medizintasche wurde ins Teamlager gelegt.",
  "Maç gücü": "Spielstärke",
  "tam": "voll",
  "tam dolmasına": "voll in",
  "dk": "Min.",
  "Tam dinç": "Voll fit",
  "Sağlık çantası": "Medizintasche",
  "Teslim edildi": "Geliefert",
  "kaptan": "Kapitän",
  "Adet": "Menge",
  "Kasa bakiyesi": "Kassenstand",
  "Kitler takım deposunda. Diziliş ekranında Dinlendir ile kullanılır.": "Die Kits liegen im Teamlager. Einsatz über „Erholen“ im Aufstellungs-Bildschirm."
});

/* ─── 582 · Milli takım kuralları (i) ─── */
Object.assign(window.I18N.de, {
  "Milli takım kuralları": "Regeln der Nationalmannschaft",
  "Kimler oynar?": "Wer darf spielen?",
  "Uyruğu bu ülke olan tüm oyuncular çağrılabilir; oynadıkları kulübün ülkesi fark etmez.": "Jeder Spieler mit der Staatsangehörigkeit dieses Landes kann berufen werden; das Land seines Vereins spielt keine Rolle.",
  "Federasyon başkanı milli takımın teknik direktörüdür: kadroyu ve dizilişi belirler, en fazla 3 yardımcı seçer. Oyuna 20 gün girmeyen başkan görevden alınır.": "Der Verbandspräsident ist Nationaltrainer: Er bestimmt Kader und Aufstellung und wählt bis zu 3 Co-Trainer. Ein Präsident, der sich 20 Tage nicht einloggt, wird abgesetzt.",
  "18 oyuncu: 2 kaleci, 6 defans, 6 orta saha, 4 forvet. Kaptan (pazubandı) ilk 11’in en güçlü oyuncusudur.": "18 Spieler: 2 Torhüter, 6 Verteidiger, 6 Mittelfeldspieler, 4 Stürmer. Kapitän (Binde) ist der stärkste Spieler der Startelf.",
  "Boş yerlere maç günü sunucu aynı mevkiden en güçlü uygun oyuncuyu koyar. Kadro hiç kurulmadıysa maçlarda en güçlü 18 oyuncu oynar.": "Am Spieltag besetzt der Server freie Plätze mit dem stärksten verfügbaren Spieler derselben Position. Wurde kein Kader aufgestellt, spielen die 18 stärksten Spieler.",
  "Sakat ve cezalı": "Verletzt und gesperrt",
  "Sakat ya da milli maç cezalı oyuncunun yerine maçta aynı mevkiden oyuncu oynar.": "Für einen verletzten oder für Länderspiele gesperrten Spieler spielt im Spiel ein Spieler derselben Position.",
  "Kulüpteki kart cezaları milli maçı etkilemez. Milli maçta kırmızı kart gören oyuncu bir sonraki milli maçta oynayamaz; milli maç kartları kulübe yansımaz.": "Kartensperren im Verein gelten nicht für Länderspiele. Wer in einem Länderspiel Rot sieht, fehlt im nächsten Länderspiel; Karten aus Länderspielen zählen nicht im Verein.",
  "EURO Nations Cup": "EURO Nations Cup",
  "32 ülke, 4’erli 8 grup. Kura sezonun 17. günü çekilir; grup maçları 34–36. günlerde oynanır ve her gruptan ilk iki Son 16’ya çıkar. Son 16, çeyrek final, yarı final ve final (37–40. gün) tek maçtır; beraberlikte uzatma ve penaltılar oynanır.": "32 Länder in 8 Vierergruppen. Die Auslosung findet am 17. Tag der Saison statt; die Gruppenspiele laufen an den Tagen 34–36, die zwei Besten jeder Gruppe erreichen das Achtelfinale. Achtelfinale, Viertelfinale, Halbfinale und Finale (Tage 37–40) sind Einzelspiele; bei Unentschieden gibt es Verlängerung und Elfmeterschießen.",
  "Tarafsız saha": "Neutraler Platz",
  "Milli maçlarda ev sahibi avantajı yoktur.": "In Länderspielen gibt es keinen Heimvorteil.",
  "Oyuncunun kondisyonu kulübüyle ortaktır; milli maçlar da yorar. Sağlık kitini yalnız oyuncunun kulüp kaptanı ve yardımcıları kullanabilir.": "Die Kondition eines Spielers gilt auch für seinen Verein, daher ermüden auch Länderspiele. Medi-Kits können nur der Vereinskapitän und die Vize-Kapitäne des Spielers einsetzen."
});

/* ─── 583 · Milli takım 20 kişilik esnek kadro ─── */
Object.assign(window.I18N.de, {
  "En fazla 20 oyuncu: 2 kaleci, 6 defans, 6 orta saha, 6 forvet; en az 12. Maç günü sahaya 18 kişi çıkar: ilk 11 ve 7 yedek. Kaptan (pazubandı) ilk 11’in en güçlü oyuncusudur.": "Bis zu 20 Spieler: 2 Torhüter, 6 Verteidiger, 6 Mittelfeldspieler, 6 Stürmer; mindestens 12. Am Spieltag stehen 18 Spieler im Aufgebot: die Startelf und 7 Ersatzspieler. Kapitän (Binde) ist der stärkste Spieler der Startelf.",
  "Kadrodan çıkardığın oyuncunun yeri boş kalır. Kadro 12’nin altına inecekse ya da son kaleci çıkarsa, yerine aynı mevkiden en güçlü uygun oyuncu otomatik gelir. Kadro hiç kurulmadıysa en güçlü 20 oyuncu otomatik seçilir.": "Der Platz eines gestrichenen Spielers bleibt frei. Würde der Kader unter 12 fallen oder der letzte Torhüter gestrichen, rückt automatisch der stärkste verfügbare Spieler derselben Position nach. Wurde kein Kader aufgestellt, werden automatisch die 20 stärksten Spieler gewählt.",
  "Milli takım kadrosu en fazla 20 kişi olabilir": "Der Nationalkader darf höchstens 20 Spieler haben",
  "Maçlarda bu otomatik kadro (en güçlü 20 oyuncu) kullanılır. Analiz sekmesinden oyuncu çağırarak ya da buradan çıkararak kendi kadronu kurabilirsin.": "In den Spielen wird dieser automatische Kader (die 20 stärksten Spieler) eingesetzt. Stelle deinen eigenen zusammen, indem du im Analyse-Tab Spieler berufst oder sie hier streichst.",
  "Milli takıma 20 kişilik kadro seçimi (başkan ve yardımcıları)": "Auswahl des 20-köpfigen Nationalkaders (Präsident und Co-Trainer)",
  "✓ Milli takım kadrosunu seçer (12–20 kişi)": "✓ Wählt den Nationalkader (12–20 Spieler)",
  "✗ Kadroyu kurmazsa en güçlü 20 oyuncu otomatik seçilir": "✗ Ohne eigenen Kader werden automatisch die 20 stärksten Spieler gewählt",
  "Bu oyuncu kadroyu 12’ye tamamlamak için otomatik geldi.": "Dieser Spieler kam automatisch, um den Kader auf 12 aufzufüllen.",
  "Yerine Analiz sekmesinden başka birini çağırabilirsin.": "Du kannst stattdessen im Analyse-Tab einen anderen berufen.",
  "Kadro en az 12 kişi olmalı.": "Der Kader muss mindestens 12 Spieler haben.",
  "Yerine gelecek uygun oyuncu yok — önce başka birini çağır.": "Kein verfügbarer Ersatz — berufe zuerst einen anderen Spieler.",
  "Bu oyuncu çıkarılırsa yerine aynı mevkiden en güçlü uygun oyuncu otomatik gelir:": "Wird dieser Spieler gestrichen, rückt automatisch der stärkste verfügbare Spieler derselben Position nach:",
  "Yerine gelecek": "Nachrücker",
  "milli takımdan çıkarılacak.": "wird aus der Nationalmannschaft gestrichen.",
  "Yeri boş kalır; istersen Analiz sekmesinden başka birini çağırabilirsin.": "Sein Platz bleibt frei; wenn du willst, kannst du im Analyse-Tab einen anderen berufen.",
  "· en az 12": "· mindestens 12",
  "Bu oyuncu kadroyu 12’ye tamamlamak için otomatik geldi — yerine başka birini çağırabilirsin": "Dieser Spieler kam automatisch, um den Kader auf 12 aufzufüllen — du kannst stattdessen einen anderen berufen",
  "Kadro en az 12 kişi olmalı ve yerine gelecek uygun oyuncu yok — önce başka birini çağır": "Der Kader braucht mindestens 12 Spieler und es gibt keinen Ersatz — berufe zuerst einen anderen"
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.unshift(
    [/^🔁 (.+?) çıkarıldı · yerine (.+?) otomatik geldi \(kadro en az (\d+)\)$/, "🔁 $1 gestrichen · $2 automatisch nachgerückt (Kader mind. $3)"],
    [/^(.+?) kadrodan çıkarıldı · kadro (\d+)\/(\d+)$/, "$1 wurde aus dem Kader gestrichen · Kader $2/$3"]
  );
})();

/* ─── 584 · Canlı maç taktiği + Diziliş kilidi ─── */
Object.assign(window.I18N.de, {
  "Maç oynanıyor": "Spiel läuft",
  "Milli maç oynanıyor": "Länderspiel läuft",
  "Diziliş ve taktik maç bitene kadar kilitli. Maç içi değişiklikleri Maç Merkezi'nden yap, yalnız bu maçı etkiler.": "Aufstellung und Taktik sind bis Spielende gesperrt. Änderungen während des Spiels machst du im Match-Center; sie gelten nur für dieses Spiel.",
  "Kadro ve diziliş maç bitene kadar kilitli. Maç içi değişiklikleri Maç Merkezi'nden yap, yalnız bu maçı etkiler.": "Kader und Aufstellung sind bis Spielende gesperrt. Änderungen während des Spiels machst du im Match-Center; sie gelten nur für dieses Spiel.",
  "Maça git ›": "Zum Spiel ›",
  "🔴 Maç oynanıyor — diziliş ve taktik maç bitince değiştirilebilir. Maç içi değişiklik için Maç Merkezi'ne git.": "🔴 Spiel läuft — Aufstellung und Taktik kannst du nach dem Spiel ändern. Für Änderungen im Spiel geh ins Match-Center.",
  "🔴 Milli maç oynanıyor — kadro ve taktik maç bitince değiştirilebilir": "🔴 Länderspiel läuft — Kader und Taktik kannst du nach dem Spiel ändern",
  "Maç bitti — Diziliş yeniden düzenlenebilir": "Spiel vorbei — die Aufstellung ist wieder änderbar",
  "Milli maç bitti — kadro ve diziliş yeniden düzenlenebilir": "Länderspiel vorbei — Kader und Aufstellung sind wieder änderbar",
  "Maç taktiği · yalnız bu maç": "Spieltaktik · nur dieses Spiel",
  "Buradaki değişiklikler yalnız bu maçı etkiler ve bir sonraki dakikadan geçerli olur. Maç bitince Takımım'daki maç öncesi taktiğe dönülür.": "Änderungen hier gelten nur für dieses Spiel und ab der nächsten Minute. Nach dem Spiel gilt wieder deine Taktik aus Mein Team.",
  "Oyun stili": "Spielstil",
  "Hücum yönü": "Angriffsrichtung",
  "Savunma hattı": "Abwehrlinie",
  "Pres": "Pressing",
  "Şut tercihi": "Schussverhalten",
  "Maç bitti — taktik değiştirilemez": "Spiel vorbei — Taktik kann nicht mehr geändert werden",
  "Maç henüz başlamadı — taktiği Takımım sayfasından kur": "Das Spiel hat noch nicht begonnen — stelle die Taktik unter Mein Team ein",
  "Bu maçta taktik yetkin yok": "Du hast in diesem Spiel keine Taktikrechte",
  "Değişiklik yok": "Keine Änderungen",
  "Taktik gönderilemedi — tekrar dene": "Taktik konnte nicht gesendet werden — versuch es erneut",
  "Taktik gönderilemedi — bağlantını kontrol et": "Taktik konnte nicht gesendet werden — prüfe deine Verbindung"
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.unshift(
    [/^✓ Taktik (\d+)\. dakikadan itibaren geçerli$/, "✓ Taktik gilt ab Minute $1"]
  );
})();

/* ─── 585 · Formasyon seçici ─── */
Object.assign(window.I18N.de, {
  "Takımım · Diziliş": "Mein Team · Aufstellung",
  "Milli takım · Diziliş": "Nationalmannschaft · Aufstellung",
  "Seçili": "Ausgewählt",
  "Genişlik": "Breite",
  "Merkez": "Zentrum",
  "Kadrona uygunluk": "Passt zu deinem Kader",
  "Çift ön libero savunmayı korur, pres için ideal": "Doppel-Sechs schützt die Abwehr, ideal zum Pressing",
  "Tek forvet yalnız kalabilir": "Die einzige Spitze kann allein sein",
  "Kanat genişliği, yüksek pres": "Breite über die Flügel, hohes Pressing",
  "Bek arkası boşluk, tek ön libero": "Raum hinter den Außenverteidigern, nur ein Sechser",
  "Tüm genişliği korur, 2 forvetle kontra": "Deckt die ganze Breite, kontert mit 2 Stürmern",
  "Merkezde 3 orta sahaya sayıca az": "Gegen 3 Mittelfeldspieler in Unterzahl",
  "4-4-2 sağlamlığı ve forvet arkasında 10 numara": "Stabilität des 4-4-2 plus Zehner hinter der Spitze",
  "Forvet çoğu zaman yalnız": "Die Spitze ist oft allein",
  "Orta blok, merkez kalabalık": "Mittleres Pressing, volles Zentrum",
  "Gol üretmek zor, forvet yalnız": "Schwer, Tore zu erzielen, Spitze allein",
  "Merkezde üstünlük, 2 forvet": "Überzahl im Zentrum, 2 Stürmer",
  "Kanatlar açık kalır": "Die Flügel bleiben offen",
  "Kontra-pres, merkezde 4 hücumcu": "Gegenpressing, 4 Angreifer im Zentrum",
  "Genişlik yalnız beklerden gelir": "Breite kommt nur von den Außenverteidigern",
  "Hücumda 5 kişi, iç koridorlarda 2 on numara": "5 Spieler im Angriff, zwei Zehner in den Halbräumen",
  "Kanat bekinin arkası, 2 kişilik orta saha": "Raum hinter den Schienenspielern, Mittelfeld zu zweit",
  "En geniş ve en kalabalık hücum": "Der breiteste und zahlreichste Angriff",
  "Orta saha 2 kişi, kontraya açık": "Nur 2 im Mittelfeld, anfällig für Konter",
  "Orta saha kontrolü, 2 forvetle kontra": "Kontrolle im Mittelfeld, Konter mit 2 Stürmern",
  "3 forvetli prese karşı zorlanır, kanat bekleri yorulur": "Probleme gegen Pressing mit 3 Stürmern, Schienenspieler ermüden",
  "Sağlam blok, hızlı kontra": "Stabiler Block, schnelle Konter",
  "Pasif, topu rakibe bırakır": "Passiv, überlässt dem Gegner den Ball",
  "Otobüsü park et: en kapalı blok": "Bus parken: der engste Block",
  "Gol üretmek çok zor": "Sehr schwer, Tore zu erzielen"
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.unshift(
    [/^Şu an ([0-9-]{3,12})$/, "Aktuell $1"],
    [/^Tümü (\d+)$/, "Alle $1"],
    [/^✓ ([0-9-]{3,12}) ile devam$/, "✓ Weiter mit $1"]
  );
})();

/* ─── 586 · Oyun planı + milli analiz ─── */
Object.assign(window.I18N.de, {
  "Oyun planı": "Spielplan",
  "Kalıcı": "Gespeichert",
  "Yalnız bu maç": "Nur dieses Spiel",
  "Takımım · maç öncesi taktik": "Mein Team · Taktik vor dem Spiel",
  "Milli takım · maç öncesi taktik": "Nationalmannschaft · Taktik vor dem Spiel",
  "Maç · anlık taktik": "Spiel · Live-Taktik",
  "Özel plan — hazır stillerden farklı": "Eigener Plan — weicht von den Vorlagen ab",
  "Bu planın etkisi": "Wirkung dieses Plans",
  "Dengeli: belirgin bir artı ya da bedel yok": "Ausgeglichen: kein klarer Vor- oder Nachteil",
  "Özel": "Eigener",
  "Mentalite": "Mentalität",
  "Savunma yaklaşımı": "Defensivansatz",
  "Pas stili": "Passspiel",
  "şut sıklığı dahil": "inkl. Schusshäufigkeit",
  "pres ve savunma hattı": "Pressing und Abwehrlinie",
  "faul ve kart": "Fouls und Karten",
  "Yön": "Richtung",
  "Gegenpres": "Gegenpressing",
  "Kontra atak": "Konter",
  "Kanat oyunu": "Flügelspiel",
  "Otobüsü park et": "Bus parken",
  "Alçak blok": "Tiefer Block",
  "Orta blok": "Mittlerer Block",
  "Yüksek pres": "Hohes Pressing",
  "Kısa": "Kurz",
  "Karışık": "Gemischt",
  "Direkt": "Direkt",
  "Kanatlar": "Flügel",
  "Sabırlı": "Geduldig",
  "Hızlı": "Schnell",
  "Dikkatli": "Vorsichtig",
  "Sert": "Hart",
  "Daha çok şut": "Mehr Schüsse",
  "Rakibe kontra fırsatı": "Konterchancen für den Gegner",
  "Rakibe az pozisyon": "Wenige Chancen für den Gegner",
  "Daha az şut": "Weniger Schüsse",
  "İleride top kazanma": "Ballgewinne weit vorne",
  "Kısa pasa karşı etkili": "Wirksam gegen Kurzpassspiel",
  "Kondisyon hızlı düşer": "Kondition sinkt schnell",
  "Direkt oynayan rakibe karşı zayıf": "Schwach gegen direktes Spiel",
  "Arkada boşluk yok": "Kein Raum hinter der Abwehr",
  "Direkt oyuna karşı etkili": "Wirksam gegen direktes Spiel",
  "Top rakipte kalır": "Der Gegner hat den Ball",
  "Kısa pas ve sabırlı rakibe karşı zayıf": "Schwach gegen geduldiges Kurzpassspiel",
  "Top hakimiyeti": "Ballbesitz",
  "Alçak bloğa karşı etkili": "Wirksam gegen einen tiefen Block",
  "Yüksek prese karşı zayıf": "Schwach gegen hohes Pressing",
  "Forvete hızlı top": "Schneller Ball zur Spitze",
  "Yüksek prese karşı etkili": "Wirksam gegen hohes Pressing",
  "Pas isabeti düşer": "Passquote sinkt",
  "Alçak bloğa karşı zayıf": "Schwach gegen einen tiefen Block",
  "Kanat ve orta": "Flügel und Flanken",
  "Dar dizilişe (Elmas, Kutu) karşı etkili": "Wirksam gegen enge Formationen (Raute, Box)",
  "Kanat oyuncusu yoksa etkisiz": "Wirkungslos ohne Flügelspieler",
  "5'li savunmaya karşı zayıf": "Schwach gegen eine Fünferkette",
  "10 numara ve forvet": "Zehner und Spitze",
  "Merkezi zayıf dizilişe karşı etkili": "Wirksam gegen ein dünnes Zentrum",
  "Hızlı hücum": "Schnelle Angriffe",
  "Hücuma çıkan rakibe karşı etkili": "Wirksam gegen einen offensiven Gegner",
  "Pas isabeti ve kondisyon düşer": "Passquote und Kondition sinken",
  "Kapanan rakibi açar": "Knackt tiefstehende Gegner",
  "Daha az pozisyon": "Weniger Chancen",
  "Top kazanma": "Ballgewinne",
  "Kart ve sakatlık riski": "Karten- und Verletzungsrisiko",
  "Az faul ve kart": "Wenige Fouls und Karten",
  "Rakibe biraz daha alan": "Etwas mehr Raum für den Gegner",
  "Her mevkiden en iyi 20": "Top 20 je Position"
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.unshift(
    [/^(.+?) uyruklu · (\d+) oyuncu havuzu · Her mevkiden en iyi (\d+)$/, m => (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' Staatsangehörigkeit · ' + m[2] + ' Spieler im Pool · Top ' + m[3] + ' je Position']
  );
})();

/* ─── 587 · Canlı maç ─── */
Object.assign(window.I18N.de, {
  "Özel plan": "Eigener Plan"
});

Object.assign(window.I18N.de, {
  "Eski takımı": "Ehemaliger Verein",
  "Tüm zamanlar": "Gesamt",
  "Milli ceza": "Nationalmannschafts-Sperre",
  "Sakat": "Verletzt"
});

/* ─── 589 · Serbest oyuncular kartı ─── */
Object.assign(window.I18N.de, {
  "Takıma Al": "Verpflichten",
  "Gerçek oyuncu": "Echter Spieler",
  "Gerçek oyuncular": "Echte Spieler",
  "Botlar": "Bots",
  "Kadro dolu": "Kader voll",
  "Kadroya yalnız kaptan alabilir": "Nur der Kapitän kann verpflichten",
  "Boşta oyuncu yok.": "Keine vereinslosen Spieler.",
  "teklifi oyuncu kabul eder": "der Spieler nimmt das Angebot an",
  "takımdan çıkan botlar · kaptan doğrudan alır": "von Vereinen abgegebene Bots · der Kapitän verpflichtet direkt"
});

/* ─── 590 · Takıma katılım: forma töreni · sohbet CSC satırları ─── */
Object.assign(window.I18N.de, {
  "İmza atıldı": "Vertrag unterschrieben",
  "İmzalandı": "Unterschrieben",
  "Artık bu takımdasın!": "Du bist jetzt im Team!",
  "Rol": "Rolle",
  "Takımıma Git": "Zu meinem Team",
  "Sohbette Merhaba De": "Im Chat Hallo sagen",
  "Takım sohbetinde ona merhaba demeyi unutma!": "Vergiss nicht, im Team-Chat Hallo zu sagen!"
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.unshift(
    [/^(.+?) takıma katıldı\. Merhaba de!$/, "$1 ist dem Team beigetreten. Sag Hallo!"],
    [/^(.+?) takımın yeni kaptanı oldu\. Merhaba de!$/, "$1 ist der neue Kapitän des Teams. Sag Hallo!"],
    [/^(.+?) takımdan kovuldu\.$/, "$1 wurde aus dem Team geworfen."],
    [/^(.+?) sözleşmesi bitti, takımdan ayrıldı\.$/, "Der Vertrag von $1 ist ausgelaufen, er hat das Team verlassen."],
    [/^(.+?) takımdan ayrıldı\. Yeni kaptan: (.+)$/, "$1 hat das Team verlassen. Neuer Kapitän: $2"],
    [/^(.+?) takımdan ayrıldı\.$/, "$1 hat das Team verlassen."],
    [/^(.+?) transfer oldu, yeni takımı: (.+)$/, "$1 ist zu $2 gewechselt."],
    [/^(.+?) transfer teklifini kabul etti ve (.+?) kadrosuna katıldı\.$/, "$1 hat das Transferangebot angenommen und ist dem Kader von $2 beigetreten."],
    [/^• Forma numarası: #(\d+)$/, "• Rückennummer: #$1"],
    [/^• Sözleşme: (\d+) sezon$/, "• Vertrag: $1 Saison(en)"]
  );
})();

/* ─── 591 · Maç sonu ekranı · serbest oyuncular listesi ─── */
Object.assign(window.I18N.de, {
  "Maç İstatistikleri": "Spielstatistik",
  "Kasaya Giren": "In die Kasse",
  "Kadrolar ve Reytingler": "Aufstellungen & Noten",
  "Sahaya çıkan herkes": "Alle Eingesetzten",
  "Oyuna Girenler": "Eingewechselt",
  "Ort.": "Ø",
  "Şutlar": "Schüsse",
  "Ana Menüye Dön": "Zurück zum Hauptmenü",
  "Kadro bilgisi yok": "Keine Aufstellungsdaten",
  "çıktı": "ausgewechselt",
  "girdi": "eingewechselt",
  "kafa golü": "Kopfballtor",
  "korner golü": "Tor nach Ecke",
  "frikik golü": "Freistoßtor",
  "uzaktan gol": "Distanztor",
  "kendi kalesine": "Eigentor",
  "gol attı": "Tor",
  "kırmızı kart": "Rote Karte",
  "kafa": "Kopfball",
  "korner": "Ecke",
  "frikik": "Freistoß",
  "penaltı": "Elfmeter",
  "uzaktan": "aus der Distanz",
  "k.k.": "ET",
  "gündür serbest": "Tage vereinslos",
  "kaptan doğrudan alır": "der Kapitän verpflichtet direkt"
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.push(
    [/^(.+) kazandı$/, "$1 hat gewonnen"],
    [/^(.+) Stadyumu$/, "$1-Stadion"]
  );
})();

/* ─── 592 · Sözleşme süresi (sezon bazlı) · teklif/katılma/ayrılma kuralları ─── */
Object.assign(window.I18N.de, {
  "süresi doldu": "abgelaufen",
  "Bu sezon yenileme kararı zaten verildi.": "Über die Verlängerung wurde in dieser Saison bereits entschieden.",
  "Bu teklif eski sürümde gönderildi. Kulüpten yeniden teklif göndermesini iste.": "Dieses Angebot wurde mit einer älteren Version gesendet. Bitte den Verein um ein neues Angebot.",
  "Oyuncu artık serbest değil, başka bir takıma katılmış.": "Der Spieler ist nicht mehr vereinslos, er ist einem anderen Team beigetreten.",
  "Oyuncunun başka bir takımla sözleşmesi sürüyor": "Der Spieler steht bei einem anderen Team unter Vertrag",
  "Oyuncunun bu takıma bekleyen bir isteği yok (geri çekilmiş, onaylanmış ya da 14 günü geçmiş olabilir)": "Der Spieler hat keine offene Anfrage für dieses Team (evtl. zurückgezogen, angenommen oder älter als 14 Tage)",
  "Şartlar Değişmiş": "Bedingungen geändert",
  "İsteğin şartları değişmiş. Oyuncudan yeni istek göndermesini iste.": "Die Bedingungen der Anfrage wurden geändert. Bitte den Spieler um eine neue Anfrage.",
  "Oyuncunun bu sezon gönderdiği bir yenileme talebi yok.": "Der Spieler hat in dieser Saison keine Verlängerungsanfrage gesendet.",
  "Oyuncunun sözleşmesi henüz yenileme döneminde değil.": "Der Vertrag des Spielers ist noch nicht im Verlängerungszeitraum.",
  "Yenilenecek bir sözleşmen yok.": "Du hast keinen Vertrag, der verlängert werden kann.",
  "Yenileme talebi yalnız kendi takımının kaptanına gönderilebilir.": "Eine Verlängerungsanfrage kann nur an den Kapitän des eigenen Teams gehen.",
  "Sözleşme süresi 1-4 sezon arasında olmalı.": "Die Vertragslaufzeit muss 1–4 Saisons betragen.",
  "Sözleşmen henüz yenileme döneminde değil.": "Dein Vertrag ist noch nicht im Verlängerungszeitraum.",
  "Sözleşmen sürüyor, süresi bitmeden ayrılamazsın.": "Dein Vertrag läuft; vor seinem Ende kannst du nicht gehen.",
  "⛔ Sözleşmen sürüyor, süresi bitmeden ayrılamazsın.": "⛔ Dein Vertrag läuft; vor seinem Ende kannst du nicht gehen.",
  "Sözleşmen sürüyor; transfer için kulübünün onayı gerekir.": "Dein Vertrag läuft; für einen Transfer braucht es die Zustimmung deines Vereins.",
  "Sözleşmesi Sürüyor": "Unter Vertrag",
  "Teklif artık geçerli değil (teklifi yapan kulüpten ayrılmış ya da oyuncu takım değiştirmiş).": "Das Angebot ist nicht mehr gültig (der Absender hat den Verein verlassen oder der Spieler hat das Team gewechselt).",
  "Teklif okunamadı, biraz sonra tekrar dene.": "Das Angebot konnte nicht gelesen werden, versuche es gleich noch einmal.",
  "Transfer teklifini yalnız takım kaptanı ya da yardımcısı yapabilir.": "Nur Kapitän oder Vizekapitän können ein Transferangebot machen.",
  "Yenileme talebi işlenemedi.": "Die Verlängerungsanfrage konnte nicht bearbeitet werden.",
  "İstek Bulunamadı": "Anfrage nicht gefunden",
  "• Artık istediğin an takımdan ayrılabilirsin.": "• Du kannst das Team jetzt jederzeit verlassen.",
  "• Kalmak istiyorsan Sözleşmem ekranından yenileme talebi gönder.": "• Wenn du bleiben willst, sende über „Mein Vertrag“ eine Verlängerungsanfrage.",
  "• Takımda kalmaya devam ediyorsun, maaşın ödenmeye devam eder.": "• Du bleibst im Team, dein Gehalt wird weiter gezahlt.",
  "• Yenileme talebini Sözleşmem ekranından gönderebilirsin.": "• Über „Mein Vertrag“ kannst du eine Verlängerungsanfrage senden.",
  "• Yenilemezsen takımda kalırsın ama istediğin an ayrılabilirsin.": "• Ohne Verlängerung bleibst du im Team, kannst aber jederzeit gehen.",
  "• Yeniden ilk 11'de oynayabilir.": "• Kann wieder in der Startelf spielen.",
  "• Takımda kalabilirsin; artık istediğin an ayrılabilirsin": "• Du kannst im Team bleiben; ab jetzt kannst du jederzeit gehen",
  "✅ Sözleşmen yenilendi": "✅ Dein Vertrag wurde verlängert",
  "❌ Yenileme reddedildi": "❌ Verlängerung abgelehnt",
  "Sözleşme Süresi (1-4 sezon)": "Vertragslaufzeit (1–4 Saisons)",
  "Sözleşmesiz: oyuncu istediği zaman ayrılır. Sözleşmeli: süre (1-4 sezon) bitene dek ayrılamaz. İkisinde de oyuncu sistem maaşını alır.": "Ohne Vertrag kann der Spieler jederzeit gehen. Mit Vertrag kann er bis zum Ende der Laufzeit (1–4 Saisons) nicht gehen. In beiden Fällen erhält er das Systemgehalt."
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.push(
    [/^(\d+)\. sezon sonu · (\d{2}\/\d{2}\/\d{4})$/, "Ende von Saison $1 · $2"],
    [/^• Bitiş: (\d+)\. sezon sonu$/, "• Ende: Ende von Saison $1"],
    [/^• Sözleşme uzatılmadı, bitiş: (\d+)\. sezon sonu$/, "• Vertrag nicht verlängert; Ende: Ende von Saison $1"],
    [/^(.+) Cezasını Tamamladı$/, "$1 hat die Sperre abgesessen"],
    [/^(.+) kart cezasını tamamladı ve yeniden maçlarda oynayabilir\.$/, "$1 hat die Kartensperre abgesessen und darf wieder spielen."],
    [/^(.+) Sakatlığı Atlattı$/, "$1 ist wieder fit"],
    [/^⚠️ Sözleşmen (\d+)\. sezon sonunda sona erdi$/, "⚠️ Dein Vertrag ist am Ende von Saison $1 ausgelaufen"],
    [/^• Pozisyon: (.+)$/, "• Position: $1"],
    [/^• Reyting: (\d+)$/, "• Wertung: $1"]
  );
})();

/* ─── 595 · Kariyer sekmesi (yeniden tasarım) ─── */
Object.assign(window.I18N.de, {
  "M. Adamı": "Spieler d. Spiels",
  "reyting": "Note",
  "En yüksek": "Höchstwert",
  "Henüz resmi maç yok": "Noch keine Pflichtspiele",
  "Sezon Sezon": "Saison für Saison",
  "satıra dokun → turnuvalar": "Zeile antippen → Wettbewerbe",
  "Kulübe ayrılamadı": "Nicht nach Verein aufteilbar",
  "Reyting ortalaması yalnız bütün maçlarının reytingi kayıtlı olan satırlarda gösterilir.": "Die Durchschnittsnote wird nur in Zeilen gezeigt, in denen für jedes Spiel eine Note gespeichert ist.",
  "Değer geçmişi bu güncellemeyle kaydedilmeye başladı. Değer değiştikçe grafik oluşur.": "Der Wertverlauf wird seit diesem Update gespeichert. Die Grafik entsteht, sobald sich der Wert ändert.",
  "Kulüp Kariyeri": "Vereinskarriere",
  "Henüz kulüp kaydı yok": "Noch keine Vereinsdaten",
  "Transfer Geçmişi": "Transferhistorie",
  "Kayıtlı kulüp değişikliği yok": "Keine gespeicherten Vereinswechsel",
  "tarih kaydı yok": "Datum nicht gespeichert",
  "Serbest oyuncu olarak katıldı": "Als vereinsloser Spieler gekommen",
  "Katıldı": "Beigetreten",
  "Kariyer yükleniyor…": "Karriere wird geladen…",
  "Kariyer verisi yüklenemedi": "Karrieredaten konnten nicht geladen werden"
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.push(
    [/^son (\d+) maç$/, "letzte $1 Spiele"],
    [/^(\d+) sezon · (\d+) kulüp$/, "$1 Saisons · $2 Vereine"],
    [/^(\d+)\. gün$/, "Tag $1"],
    [/^Değer (.+) tarihinden beri değişmedi\.$/, "Der Wert hat sich seit $1 nicht geändert."],
    [/^Tabloda resmi maçlar var\. Kariyer toplamındaki diğer (\d+) maç \(sezon kaydı tutulmadan önceki maçlar\) tabloda yer almıyor\.$/, "Die Tabelle zeigt Pflichtspiele. Nicht enthalten aus der Karrieresumme: $1 (Spiele aus der Zeit vor den Saisonaufzeichnungen)."],
    [/^Kulübü kayıtlı olmayan (\d+) maç kulüp toplamlarına eklenmedi \((.+)\)\.$/, "$1 Spiele ohne gespeicherten Verein sind in den Vereinssummen nicht enthalten ($2)."]
  );
})();

/* ─── 596 · Cüzdan hareketleri (sunucu kayıtları) ─── */
Object.assign(window.I18N.de, {
  "Harcama": "Ausgabe",
  "İmza parası": "Handgeld",
  "Başlangıç bakiyesi": "Startguthaben",
  "Mağaza alımı": "Shop-Kauf",
  "Mağaza iadesi": "Shop-Erstattung",
  "Pazar yeri alımı": "Marktplatz-Kauf",
  "Pazar yeri iadesi": "Marktplatz-Erstattung",
  "Pazar yeri satışı": "Marktplatz-Verkauf",
  "Mevki değişimi": "Positionswechsel",
  "Mevki değişimi iadesi": "Erstattung Positionswechsel",
  "Takım satın alma": "Teamkauf",
  "Takım satışı": "Teamverkauf",
  "Takım satın alma iadesi": "Erstattung Teamkauf",
  "Takım iadesi": "Team-Erstattung",
  "Haftalık yarış ödülü": "Preis des Wochenrennens",
  "Hareketler yükleniyor…": "Buchungen werden geladen…",
  "Hareketler yüklenemedi": "Buchungen konnten nicht geladen werden"
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.push(
    [/^Maaş \((\d+)\. taksit\)$/, "Gehalt ($1. Rate)"]
  );
})();

/* ─── 597 · Takım kasası (bağış tek işlem) ─── */
Object.assign(window.I18N.de, {
  "Bağış yapılamadı.": "Die Spende konnte nicht ausgeführt werden.",
  "Cüzdanında yeterli elmas yok.": "Du hast nicht genug Diamanten in deiner Geldbörse.",
  "Cüzdanında yeterli euro yok.": "Du hast nicht genug Euro in deiner Geldbörse."
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.push(
    [/^Bağış: (.+)$/, "Spende: $1"]
  );
})();

/* ─── 598 · Güvenlik (katılma, antrenman, tesis, slot, ilan) ─── */
Object.assign(window.I18N.de, {
  "⛔ Bu takıma katılmak için kaptan onayı gerekiyor.": "⛔ Für den Beitritt zu diesem Team ist die Zustimmung des Kapitäns nötig.",
  "⛔ Takımın katılım şartlarını karşılamıyorsun.": "⛔ Du erfüllst die Beitrittsbedingungen dieses Teams nicht.",
  "⛔ Takım kadrosu dolu.": "⛔ Der Kader des Teams ist voll.",
  "⛔ Önce mevcut takımından ayrılmalısın.": "⛔ Du musst zuerst dein aktuelles Team verlassen.",
  "Bu antrenmanın enerjisi sunucuya ulaşmamış; antrenman iptal edildi.": "Die Energie für dieses Training ist nie beim Server angekommen; das Training wurde abgebrochen.",
  "Antrenman toplanamadı.": "Das Training konnte nicht abgeholt werden.",
  "🏁 Bu tesis en üst seviyede.": "🏁 Diese Einrichtung ist bereits auf der höchsten Stufe.",
  "❌ İlan verilemedi, tekrar dene.": "❌ Das Angebot konnte nicht erstellt werden, bitte versuche es erneut.",
  "❌ En fazla 20 açık ilanın olabilir.": "❌ Du kannst höchstens 20 offene Angebote haben."
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.push(
    [/^Slot (\d+) kilidi açıldı!$/, "Slot $1 freigeschaltet!"],
    [/^Yetersiz Diamond! Gerekli: (.+) 💎 · Mevcut: (.+) 💎$/, "Nicht genug Diamanten! Benötigt: $1 💎 · Aktuell: $2 💎"],
    [/^✅ (.+) Seviye (\d+)! \(-(\S+) 💎 kasadan\) ⚡\+(\d+) bonus enerji takıma eklendi!$/, "✅ $1 Stufe $2! (-$3 💎 aus der Kasse) ⚡+$4 Bonusenergie für das Team!"]
  );
})();

/* ─── 599 · Oyuncum hero (item bonusu ipucu) ─── */
(function () {
  var P = window.I18N_PATTERNS.de;
  P.push(
    [/^Taban (\d+) · Itemden \+(\d+)$/, "Basis $1 · Gegenstand +$2"]
  );
})();

/* ─── 600 · Ekipman (Kart Koleksiyonu) ─── */
Object.assign(window.I18N.de, {
  "Aktif Slotlar": "Aktive Slots",
  "Dolap": "Spind",
  "Mağaza İtemler": "Shop-Gegenstände",
  "Aktif bonuslar": "Aktive Boni",
  "Dolaptan item sürükleyip slota bırak · slottan dolaba sürükleyince çıkar": "Ziehe einen Gegenstand aus dem Spind auf einen Slot · zurück in den Spind ziehen, um ihn abzulegen"
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.push(
    [/^maçlarda geçerli · yetenek başına en fazla %(\d+)$/, "gilt in Spielen · max. $1% pro Fähigkeit"]
  );
})();

/* ─── 604 · Lig sayfası (Karbon Kupa) ─── */
Object.assign(window.I18N.de, {
  "Takımın": "Dein Team",
  "Sezon başlamadı": "Saison nicht gestartet",
  "Ara transfer": "Wintertransfers",
  "Sezon sonu": "Saisonende",
  "1. Devre": "Hinrunde",
  "2. Devre": "Rückrunde",
  "CHM Play-off": "CHM Play-off",
  "ELI Play-off": "ELI Play-off",
  "CON Play-off": "CON Play-off",
  "Küme Düşme": "Abstieg",
  "Alt Lige Düşme": "Abstieg",
  "Üst Lige Yükselme": "Aufstieg",
  "Gol Kralı": "Torschützenkönig",
  "Asist Kralı": "Vorlagenkönig",
  "Sezon Reytingi": "Saisonnote",
  "Senin sıralaman": "Dein Rang"
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.push(
    [/^H(\d+) · M(\d+)$/, "ST$1 · S$2"]
  );
})();

/* ─── 607 · Turnuvalar (Karbon Ağaç) ─── */
Object.assign(window.I18N.de, {
  "Play-Off": "Play-off",
  "Play-Off 2": "Play-off 2",
  "Gruplar": "Gruppen",
  "Belirleniyor": "Wird ermittelt",
  "Elenir": "Ausgeschieden",
  "Tamamlandı": "Abgeschlossen",
  "Rakip bekleniyor": "Gegner steht noch aus",
  "PEN": "i.E.",
  "1.M": "Hin",
  "2.M": "Rück",
  "tur atladı ·": "ist weiter ·",
  "Turnuva Reytingi": "Turniernote",
  "Turnuvada atılan toplam gol": "Tore im Turnier",
  "Turnuvada yapılan toplam asist": "Vorlagen im Turnier",
  "Turnuva ortalama maç reytingi": "Durchschnittsnote im Turnier",
  "Ortalama maç reytingi (en az 2 maç)": "Durchschnittsnote (mind. 2 Spiele)",
  "Elite Son 32'ye düşer": "Wechselt ins Elite-Sechzehntelfinale",
  "Convergence Son 32'ye düşer": "Wechselt ins Convergence-Sechzehntelfinale",
  "Gruplar Play-Off maçları bitince kurulur.": "Die Gruppen werden nach den Play-off-Spielen ausgelost.",
  "Kura sezonun 17. gününde çekilir.": "Die Auslosung findet am 17. Tag der Saison statt.",
  "Play-Off eşleşmeleri sezon başında çekilir.": "Die Play-off-Paarungen werden zu Saisonbeginn ausgelost.",
  "Play-Off 2 eşleşmeleri Play-Off maçları bitince belirlenir.": "Die Play-off-2-Paarungen stehen nach den Play-off-Spielen fest.",
  "Turnuvada henüz gol atılmadı.": "Im Turnier ist noch kein Tor gefallen.",
  "Turnuvada henüz asist yapılmadı.": "Im Turnier gab es noch keine Vorlage.",
  "Turnuvada henüz maç oynanmadı.": "Im Turnier wurde noch kein Spiel ausgetragen.",
  "16 maç · Liglerin 2.'leri kendi aralarında eşleşir. Kazanan gruplara yükselir, kaybeden Elite Play-Off 2'ye düşer. Beraberlikte uzatma ve penaltı.": "16 Spiele · Die Tabellenzweiten der Ligen treffen aufeinander. Der Sieger erreicht die Gruppen, der Verlierer wechselt in die Elite-Play-off-2-Runde. Bei Remis Verlängerung und Elfmeterschießen.",
  "16 maç · Liglerin 4.'leri kendi aralarında eşleşir. Kazanan Play-Off 2'ye yükselir, kaybeden Convergence Play-Off 2'ye düşer. Beraberlikte uzatma ve penaltı.": "16 Spiele · Die Tabellenvierten der Ligen treffen aufeinander. Der Sieger erreicht die Play-off-2-Runde, der Verlierer wechselt in die Convergence-Play-off-2-Runde. Bei Remis Verlängerung und Elfmeterschießen.",
  "16 maç · Liglerin 6.'ları kendi aralarında eşleşir. Kazanan Play-Off 2'ye yükselir, kaybeden elenir. Beraberlikte uzatma ve penaltı.": "16 Spiele · Die Tabellensechsten der Ligen treffen aufeinander. Der Sieger erreicht die Play-off-2-Runde, der Verlierer scheidet aus. Bei Remis Verlängerung und Elfmeterschießen.",
  "16 maç · Elite Play-Off galipleri ile Championship Play-Off'tan düşenler eşleşir. Kazanan gruplara yükselir, kaybeden elenir. Beraberlikte uzatma ve penaltı.": "16 Spiele · Die Sieger der Elite-Play-offs treffen auf die Verlierer der Championship-Play-offs. Der Sieger erreicht die Gruppen, der Verlierer scheidet aus. Bei Remis Verlängerung und Elfmeterschießen.",
  "16 maç · Convergence Play-Off galipleri ile Elite Play-Off'tan düşenler eşleşir. Kazanan gruplara yükselir, kaybeden elenir. Beraberlikte uzatma ve penaltı.": "16 Spiele · Die Sieger der Convergence-Play-offs treffen auf die Verlierer der Elite-Play-offs. Der Sieger erreicht die Gruppen, der Verlierer scheidet aus. Bei Remis Verlängerung und Elfmeterschießen.",
  "8 grubun 1. ve 2.'leri Son 16'da çapraz eşleşir (A1–B2, B1–A2 …). Aynı gruptan iki takım ancak finalde karşılaşabilir. Final hariç turlar çift maç.": "Die ersten beiden der 8 Gruppen treffen im Achtelfinale über Kreuz aufeinander (A1–B2, B1–A2 …). Zwei Teams aus derselben Gruppe können sich erst im Finale begegnen. Alle Runden außer dem Finale mit Hin- und Rückspiel.",
  "Elite gruplarının 1-2.'leri ile Championship gruplarının 3-4.'leri Son 32'de eşleşir. Yan yana iki eşleşmenin galipleri bir sonraki turda karşılaşır. Final hariç turlar çift maç.": "Die ersten beiden der Elite-Gruppen treffen im Sechzehntelfinale auf die Dritten und Vierten der Championship-Gruppen. Die Sieger zweier benachbarter Duelle treffen in der nächsten Runde aufeinander. Alle Runden außer dem Finale mit Hin- und Rückspiel.",
  "Convergence gruplarının 1-2.'leri ile Elite gruplarının 3-4.'leri Son 32'de eşleşir. Yan yana iki eşleşmenin galipleri bir sonraki turda karşılaşır. Final hariç turlar çift maç.": "Die ersten beiden der Convergence-Gruppen treffen im Sechzehntelfinale auf die Dritten und Vierten der Elite-Gruppen. Die Sieger zweier benachbarter Duelle treffen in der nächsten Runde aufeinander. Alle Runden außer dem Finale mit Hin- und Rückspiel.",
  "8 grubun ilk 2'si Son 16'ya yükselir. Tüm turlar tek maç; beraberlikte uzatma ve penaltı.": "Die ersten beiden der 8 Gruppen erreichen das Achtelfinale. Jede Runde ist ein Einzelspiel; bei Remis Verlängerung und Elfmeterschießen."
});
(function () {
  var P = window.I18N_PATTERNS.de;
  P.unshift(
    [/^(\d+) takım · (\d+) maç günü$/, "$1 Teams · $2 Spieltage"],
    [/^\/(\d+) oynandı$/, "/$1 gespielt"],
    [/^Grup (\d+)\. Maç Günü$/, "Gruppenspieltag $1"],
    [/^(Championship|Elite|Convergence|EURO Nations Cup) · Play-Off( 2)?$/, "$1 · Play-off$2"],
    [/^Toplam (\d+)-(\d+) ·$/, "Gesamt $1-$2 ·"]
  );
})();

/* ─── 611 · Ana sayfa maç önizleme (Gece Bileti) ─── */
Object.assign(window.I18N.de, {
  "Başlama saati": "Anstoßzeit",
  "Sıradaki maç": "Nächstes Spiel",
  "Başlamaya": "Anstoß in",
  "Takım bekleniyor": "Warte auf ein Team",
  "Henüz bir takımın yok": "Du hast noch kein Team",
  "Bir takıma katıldığında sıradaki maçın, rakip karşılaştırması ve geri sayım burada görünecek.": "Sobald du einem Team beitrittst, erscheinen hier dein nächstes Spiel, der Gegnervergleich und der Countdown.",
  "Takım bul": "Team finden",
  "Turnuva Maçı": "Turnierspiel"
});

/* ─── 617 · Avatar seçimi Erkek / Kadın sekmeleri ─── */
Object.assign(window.I18N.de, {
  "Erkek": "Männlich",
  "Kadın": "Weiblich"
});

/* ─── 618 · Mevki / Avatar Değiştir modalları ─── */
Object.assign(window.I18N.de, {
  "Aynı grupta alt mevki değişimi": "Wechsel der Unterposition innerhalb derselben Gruppe",
  "500 Diamond": "500 Diamanten",
  "Mevcut": "Aktuell"
});
// 622 — CSC Media (Gece Akışı)
Object.assign(window.I18N.de, {
  "Takiptesin": "Du folgst"
});

// 623 — Ekonomi: elmasla takım satışı, antrenman sunucuda, mevki değişimi, stadyum bileti
Object.assign(window.I18N.de, {
  "Antrenman başlatılamadı.": "Training konnte nicht gestartet werden.",
  "Takımlar yalnız elmasla satılır.": "Teams können nur gegen Diamanten verkauft werden.",
  "İlan fiyatı en düşük fiyatın altında.": "Der Angebotspreis liegt unter dem Mindestpreis.",
  "Önce kendi takımının kaptanlığını devretmelisin.": "Du musst zuerst das Kapitänsamt deines eigenen Teams übergeben.",
  "Takım satılınca elmaslar cüzdanına geçer ve takımdan ayrılırsın.": "Wird das Team verkauft, gehen die Diamanten in deine Geldbörse und du verlässt das Team.",
  "Fiyatı sen belirlersin; satılınca elmaslar cüzdanına geçer.": "Du legst den Preis fest; nach dem Verkauf gehen die Diamanten in deine Geldbörse.",
  "Alternatif: Takımı Sat — fiyatı sen belirlersin, satılınca elmaslar cüzdanına geçer.": "Alternative: Team verkaufen — du legst den Preis fest, nach dem Verkauf gehen die Diamanten in deine Geldbörse.",
  "Ev sahibi maçlarda bilet geliri sağlayan taraftar kapasitesi. Süper Lig'de €14/bilet, alt liglerde daha az.": "Die Zuschauerkapazität, die bei Heimspielen Ticketeinnahmen bringt. In der Superliga 14 € pro Ticket, in den unteren Ligen weniger."
});
(function () {
  window.I18N_PATTERNS.de.unshift(
    [/^✅ Mevki (.+?)'e değiştirildi!\s+Tüm yeteneklerin olduğu gibi korundu\.$/, "✅ Position auf $1 geändert!\nAlle deine Fähigkeiten bleiben unverändert erhalten."]
  );
})();

// 625 — Canlı maç: kırmızı kartın boş yuvası, sakat oyuncu, değişiklik bağlantısı
Object.assign(window.I18N.de, {
  "❌ Bu oyuncu için bekleyen bir değişiklik var": "❌ Für diesen Spieler ist bereits ein Wechsel ausstehend",
  "❌ Bağlantı yavaş — değişiklik iletilemedi, tekrar dene": "❌ Langsame Verbindung — der Wechsel konnte nicht gesendet werden, versuche es erneut"
});
window.I18N_PATTERNS.de.unshift(
  [/^🚑 (.+?) sakatlandı — yerine yedekten oyuncu al$/, "🚑 $1 ist verletzt — wechsle einen Spieler von der Bank ein"],
  [/^🟥 (.+?) oyundan atıldı — sahadan bir oyuncuyu bu boşluğa kaydırabilirsin$/, "🟥 $1 wurde vom Platz gestellt — du kannst einen Spieler vom Feld in diese Lücke ziehen"]
);

// 625 — Takım finansı: bot oyuncuların maaşı (sunucu 623'ten beri öder)
Object.assign(window.I18N.de, {
  ". Bot oyuncular da aynı hesapla takım kasasından maaş alır.": ". Bot-Spieler erhalten ihr Gehalt nach derselben Formel aus der Teamkasse.",
  "Bot": "Bot"
});
window.I18N_PATTERNS.de.unshift(
  [/^Maaş Ödemesi: (.+?) · bot \(Sezon (\d+) Gün (\d+)\)$/, "Gehaltszahlung: $1 · Bot (Saison $2, Tag $3)"]
);

// 626 — Mağaza: Ekipman / Takımlar alt sekmeleri, sistem takımları; Transfer: Serbest / Satış Listesinde
Object.assign(window.I18N.de, {
  "Satış Listesinde": "Zum Verkauf",
  "Mağazanın kendi stoğu — fiyat ve stok sistemden.": "Eigener Bestand des Shops — Preis und Bestand legt das System fest.",
  "Oyuncuların satışa çıkardığı itemler — dolabından item satmak için + Sat.": "Von Spielern angebotene Gegenstände — um einen Gegenstand aus deinem Spind zu verkaufen, tippe auf + Verkaufen.",
  "Oyuncuların satışa koyduğu takımlar — yalnız 💎 ile satılır.": "Von Spielern zum Verkauf gestellte Teams — nur für 💎.",
  "Takımı olmayan oyuncular — oyuncuya teklif sunulur, botu kaptan doğrudan alır.": "Spieler ohne Team — dem Spieler wird ein Angebot gemacht, Bots verpflichtet der Kapitän direkt.",
  "Takımların transfer listesine koyduğu oyuncular — bonservis teklifiyle alınır.": "Von Teams auf die Transferliste gesetzte Spieler — werden per Ablöseangebot verpflichtet.",
  "Takım ara": "Team suchen",
  "Bütçen": "Dein Budget",
  "Sırala": "Sortieren",
  "Bütçeme uygun": "In meinem Budget",
  "Güç": "Stärke",
  "Durum": "Status",
  "Satıcı takım": "Verkaufendes Team",
  "İlan": "Angebot",
  "Senin": "Deins",
  "Senin ilanın": "Dein Angebot",
  "Takımının ilanı": "Angebot deines Teams",
  "Liste yüklenemedi.": "Die Liste konnte nicht geladen werden.",
  "Şu anda satışta takım yok.": "Derzeit stehen keine Teams zum Verkauf.",
  "Daha fazla": "Mehr anzeigen",
  "Takım gücü": "Teamstärke",
  "Tesis ortalaması": "Anlagendurchschnitt",
  "Şehir nüfusu": "Einwohner der Stadt",
  "Stadyum kapasitesi": "Stadionkapazität",
  "Tesisler": "Anlagen",
  "İlan fiyatı": "Angebotspreis",
  "Fiyat · kaptan olarak katılırsın": "Preis · du trittst als Kapitän bei",
  "🔒 Satın alınamaz": "🔒 Nicht kaufbar",
  "Bütçe yetersiz": "Budget reicht nicht",
  "🔒 Teklif sunabilmek için takıma katıl veya takım satın al.": "🔒 Um Angebote zu machen, tritt einem Team bei oder kaufe eins."
});
window.I18N_PATTERNS.de.unshift(
  [/^([\d.,]+) 💎 daha gerekli\.$/, "Noch $1 💎 nötig."],
  [/^(\d+) \/ (\d+) takım gösteriliyor$/, "$1 von $2 Teams angezeigt"],
  [/^Zaten bir takımdasın \((.+?)\)\. Takım satın almak için önce takımından ayrılmalısın — listeyi inceleyebilirsin\.$/, "Du bist bereits in einem Team ($1). Um ein Team zu kaufen, musst du zuerst dein Team verlassen — die Liste kannst du dir trotzdem ansehen."],
  [/^🔒 Zaten bir takımdasın \((.+?)\)\. Takım satın almak için önce takımından ayrılmalısın\.$/, "🔒 Du bist bereits in einem Team ($1). Um ein Team zu kaufen, musst du zuerst dein Team verlassen."],
  [/^(\d+) bot$/, m => m[1] + (m[1] === '1' ? ' Bot' : ' Bots')]
);

// 627 — Mağaza: kaptanı bot olan takımlar satılır; Ülke / Lig / Sırala seçim penceresi
Object.assign(window.I18N.de, {
  "Kaptanı bot olan takımlar — sistemden 💎 ile alınır, kaptan olursun; takımdaki gerçek oyuncular kadroda kalır.": "Teams mit Bot-Kapitän — werden vom System mit 💎 gekauft; du wirst Kapitän, die echten Spieler des Teams bleiben im Kader.",
  "Şu anda kaptanı bot olan takım yok.": "Derzeit gibt es keine Teams mit Bot-Kapitän.",
  "Ülke ara": "Land suchen"
});
window.I18N_PATTERNS.de.unshift(
  [/^Yeni Kaptan — (.+)$/, "Neuer Kapitän — $1"],
  [/^(.+?) takımı sistemden satın aldı ve yeni kaptan oldu\.$/, "$1 hat das Team vom System gekauft und ist der neue Kapitän."],
  [/^(.+?) takımında kalmaya devam ediyorsun\. Kadro, taktik ve kasa yetkileri artık yeni kaptanda\.$/, "Du bleibst im Team $1. Kader-, Taktik- und Kassenrechte liegen jetzt beim neuen Kapitän."]
);

/* ── 630 · Arşiv yeni görünüm, vekil federasyon başkanı ── */
Object.assign(window.I18N.de, {
  "FİNAL": "FINALE",
  "Final henüz oynanmadı.": "Das Finale wurde noch nicht gespielt.",
  "TÜM TURNUVA DETAYLARI": "ALLE TURNIERDETAILS",
  "Turnuva Şampiyonları": "Turniersieger",
  "tüm sezonlar · tüm turnuvalar": "alle Saisons · alle Turniere",
  "Vekil başkan": "Kommissarischer Präsident",
  "Federasyon başkanlığı sana devredildi": "Die Verbandspräsidentschaft wurde dir übertragen"
});
window.I18N_PATTERNS.de.push(
  [/^(.+?)'[ae] yükseldi$/, m => "Aufgestiegen in " + _icD(m[1])],
  [/^(.+?)'[ae] düştü$/, m => "Abgestiegen in " + _icD(m[1])],
  [/^(.+?)'[dt][ae] kaldı$/, m => "Verblieben in " + _icD(m[1])],
  [/^(.+?)'[ae] yükselenler$/, m => "Aufsteiger in " + _icD(m[1])],
  [/^(.+?)'[ae] düşenler$/, m => "Absteiger in " + _icD(m[1])],
  [/^Avrupa kupası katılım hakkı · Sezon (\d+)$/, "Qualifikation für den Europapokal · Saison $1"],
  [/^Ligde (\d+)\.$/, 'Platz $1 in der Liga']
);
window.I18N_PATTERNS.de.unshift(
  [/^Kulüp kaptanlığın sona erdiği için (.+?) federasyon başkanlığı ve milli takım teknik direktörlüğü görevin de sona erdi\.$/, m => "Da deine Kapitänsrolle im Verein beendet wurde, sind auch deine Präsidentschaft im Verband " + _icD(m[1]) + " und dein Amt als Nationaltrainer beendet."],
  [/^(.+?) federasyon başkanlığı ve milli takım teknik direktörlüğü bir sonraki başkanlık seçimine kadar sana devredildi\.$/, m => "Die Präsidentschaft im Verband " + _icD(m[1]) + " und das Amt des Nationaltrainers wurden dir bis zur nächsten Präsidentenwahl übertragen."]
);

/* ── 633 · Elmas satın alma fişi ── */
Object.assign(window.I18N.de, {
  "ELMAS SATIN ALMA": "DIAMANTENKAUF",
  "Paket": "Paket",
  "Bonus": "Bonus",
  "HESABA GEÇTİ": "GUTGESCHRIEBEN"
});

/* ── 635 · Oyuncu kartı ── */
Object.assign(window.I18N.de, {
  "Ort. puan": "Ø-Note",
  "Kaptan · Sen": "Kapitän · Du"
});
window.I18N_PATTERNS.de.push(
  [/^(\d+) kupa$/, m => m[1] + (m[1] === '1' ? ' Trophäe' : ' Trophäen')]
);

/* ── 637 · EURO Cup kadro kilidi ── */
Object.assign(window.I18N.de, {
  "🔒 EURO Cup sürüyor — turnuva bitene kadar milli kadroya yeni oyuncu alınamaz": "🔒 Der EURO Cup läuft — bis zum Turnierende können keine neuen Spieler in den Nationalkader berufen werden"
});

/* ── 639 · Takım ve oyuncu sözleşmesi, pasif kaptan bildirimleri ── */
Object.assign(window.I18N.de, {
  "Takım Satın Alma Sözleşmesi": "Teamkaufvertrag",
  "Kaptanlık Sözleşmesi": "Kapitänsvertrag",
  "Oyuncu Sözleşmesi": "Spielervertrag",
  "Maddeler": "Bedingungen",
  "Toplam Bedel": "Gesamtpreis",
  "İmza": "Unterschrift",
  "İmzala ve Satın Al": "Unterschreiben und kaufen",
  "İmzala": "Unterschreiben",
  "İmzalanıyor…": "Wird unterschrieben…",
  "Takıma Git": "Zum Team",
  "Kabul Et": "Akzeptieren",
  "Kabul Edildi": "Akzeptiert",
  "Hadi Başlayalım": "Los geht's",
  "Sözleşme imzalanamadı.": "Der Vertrag konnte nicht unterschrieben werden.",
  "Önce mevcut takımından ayrılmalısın.": "Du musst zuerst dein aktuelles Team verlassen.",
  "Takımda üye olarak kalmaya devam ediyorsun.": "Du bleibst als Mitglied im Team.",
  "Takımın **kaptanı** olursun; kadro, taktik, transfer ve kasa yetkisi sende.": "Du wirst **Kapitän** des Teams; Kader, Taktik, Transfers und Kasse liegen bei dir.",
  "**21 gün** üst üste oyuna girmezsen kaptanlığın düşer, takımda **üye** olarak kalırsın. 14. ve 20. günde uyarılırsın.": "Wenn du dich **21 Tage** in Folge nicht einloggst, verlierst du die Kapitänsrolle und bleibst als **Mitglied** im Team. Am 14. und 20. Tag wirst du gewarnt.",
  "Kaptanlık **aktif yardımcılarından** birine geçer. Aktif yardımcı yoksa kadroyu otomatik kuran **bot kaptan** olur ve takım yeniden satışa çıkar.": "Die Kapitänsrolle geht an einen deiner **aktiven Vize-Kapitäne**. Gibt es keinen aktiven Vize, übernimmt ein **Bot-Kapitän**, der die Aufstellung automatisch macht, und das Team steht wieder zum Verkauf.",
  "Ödenen elmas iade edilmez.": "Bezahlte Diamanten werden nicht erstattet.",
  "**21 gün** üst üste oyuna girmezsen **pasif oyuncu** olursun.": "Wenn du dich **21 Tage** in Folge nicht einloggst, wirst du ein **inaktiver Spieler**.",
  "Pasif kaldığın her gün yeteneklerin, antrenmanla yükselme hızının **dörtte biri** kadar yavaş düşer. Hiçbir yetenek **10**'un altına inmez.": "An jedem inaktiven Tag sinken deine Fähigkeiten langsam – mit einem **Viertel** des Tempos, mit dem sie durch Training steigen. Keine Fähigkeit fällt unter **10**.",
  "Hoş Geldin": "Willkommen",
  "Bu takımın yabancı oyuncu kontenjanı dolu (12/12).": "Das Ausländerkontingent dieses Teams ist voll (12/12).",
  "Takımının yabancı oyuncu kontenjanı dolu (12/12).": "Das Ausländerkontingent deines Teams ist voll (12/12).",
  "Alıcı takımın yabancı oyuncu kontenjanı dolu (12/12).": "Das Ausländerkontingent des kaufenden Teams ist voll (12/12).",
  "Yabancı Kontenjanı Dolu": "Ausländerkontingent voll",
  "Şehrini Temsil Et": "Vertritt deine Stadt",
  "Oyuncun": "Dein Spieler",
  "Takımını Bul": "Finde dein Team",
  "Avrupa Kupaları": "Europapokale",
  "Ülkeni Temsil Et": "Vertritt dein Land",
  "Başla": "Los geht’s",
  "Dünya Sıralaması": "Weltrangliste",
  "En İyi 50": "Top 50",
  "Katıl": "Beitreten",
  "32 ülke · 8 grup": "32 Länder · 8 Gruppen",
  "Milli kadroyu kurar · Kaptanlar aday olur": "Stellt den Nationalkader auf · Kapitäne können kandidieren",
  "{ulke} milli takım kadrosuna çağrıldın.": "Du wurdest in die Nationalmannschaft von {ulke} berufen.",
  "Her gün aktifim. Kadrosu eksik takım var mı?": "Ich bin jeden Tag aktiv. Hat ein Team noch einen Platz frei?",
  "Burada her kulüp bir **şehir**. Şehrinin formasını giy; onu ligde, Avrupa'da ve dünyada temsil et.": "Hier ist jeder Verein eine **Stadt**. Trag das Trikot deiner Stadt und vertritt sie in der Liga, in Europa und weltweit.",
  "Gücün (**OVR**), mevkin ve **45 yeteneğin** burada. Geliştikçe **dünyanın en iyi 50** oyuncusu sıralamasına girersin.": "Deine Stärke (**OVR**), Position und **45 Fähigkeiten** findest du hier. Wirst du besser, schaffst du es in die Rangliste der **50 besten Spieler der Welt**.",
  "Günlük **enerjini** antrenmana harca, yeteneklerini yükselt. Enerjin her gece yenilenir, kullanmadığın enerji ertesi güne kalmaz.": "Setze deine tägliche **Energie** im Training ein und steigere deine Fähigkeiten. Sie füllt sich jede Nacht auf, ungenutzte Energie verfällt.",
  "**Şehrinin** ya da istediğin bir takıma katıl, maçlara çık ve maaş al. Lideri olmayan bir takımı satın alıp **kaptan** da olabilirsin.": "Tritt dem Team deiner **Stadt** oder einem beliebigen Team bei, spiel und verdiene Gehalt. Du kannst auch ein Team ohne Anführer kaufen und **Kapitän** werden.",
  "Her ülkede kademeli ligler var; ilk 4 üst lige çıkar, son 4 düşer. Gol, asist ve reyting listelerinde **ülkenin en iyisi** ol.": "Jedes Land hat mehrere Ligen: Die ersten 4 steigen auf, die letzten 4 ab. Werde in den Tor-, Vorlagen- und Bewertungslisten **der Beste deines Landes**.",
  "Süper Lig'in ilk 6'sı Championship, Elite ve Convergence'ta yarışır. Gol ve asist listelerinde **Avrupa'nın en iyisi** ol.": "Die Top 6 der Superliga spielen in Championship, Elite und Convergence. Werde in den Tor- und Vorlagenlisten **Europas Bester**.",
  "Uyruğunun en iyileri arasına gir, **milli takıma** seçil ve EURO Cup'ta 32 ülke arasında **ülkeni** temsil et.": "Gehöre zu den Besten deiner Nationalität, werde für die **Nationalmannschaft** berufen und vertritt **dein Land** beim EURO Cup unter 32 Nationen.",
  "Oyunun sosyal ağı. Paylaşım yap, oyuncuları takip et; takım ya da futbolcu ararken buradan **duyur**.": "Das soziale Netzwerk des Spiels. Poste, folge Spielern und **verkünde** hier, wenn du ein Team oder einen Spieler suchst.",
  "Oyuna girmediğin **22. günde** ve sonra her **10 günde** bir eşyalarından biri geri alınır ve mağazaya döner. Önce dolabındaki en değersiz eşyan, en son da takılı en değerli eşyan alınır.": "An deinem **22. Tag** ohne Login und danach alle **10 Tage** wird dir ein Gegenstand abgenommen und geht zurück in den Shop. Zuerst der Gegenstand mit dem geringsten Wert in deinem Spind, zuletzt dein wertvollster angelegter Gegenstand.",
  "Takımdaysan maçlara çıkmaya devam edersin ama **maaş alamazsın**; maaşın takım kasasından düşer ve yanar.": "Bist du in einem Team, spielst du weiter Spiele, erhältst aber **kein Gehalt**; dein Gehalt wird von der Teamkasse abgezogen und verfällt.",
  "Oyuna döndüğün an pasifliğin biter.": "Deine Inaktivität endet, sobald du ins Spiel zurückkehrst."
});
window.I18N_PATTERNS.de.push(
  [/^([\d.,]+) daha gerek$/, "$1 mehr benötigt"],
  [/^Kaptanlığın Tehlikede — (.+)$/, "Deine Kapitänsrolle ist in Gefahr — $1"],
  [/^Kaptanlığın Düştü — (.+)$/, "Kapitänsrolle verloren — $1"],
  [/^(\d+) gündür oyuna girmedin\.$/, "Du hast dich seit $1 Tagen nicht eingeloggt."],
  [/^(\d+) gün içinde girmezsen (.+?) takımının kaptanlığı düşer ve takımda üye olarak kalırsın\.$/, "Wenn du dich nicht innerhalb von $1 Tagen einloggst, verlierst du die Kapitänsrolle bei $2 und bleibst als Mitglied im Team."],
  [/^(\d+) gün üst üste oyuna girmediğin için (.+?) takımının kaptanlığı düştü\.$/, "Du hast die Kapitänsrolle bei $2 verloren, weil du dich $1 Tage in Folge nicht eingeloggt hast."],
  [/^(.+?) (\d+) gün üst üste oyuna girmediği için kaptanlığı düştü\.$/, "$1 hat die Kapitänsrolle verloren, weil er sich $2 Tage in Folge nicht eingeloggt hat."],
  [/^Yeni kaptan: (.+)$/, "Neuer Kapitän: $1"]
);

/* ── 641 · Federasyon (yeni tasarım) ── */
Object.assign(window.I18N.de, {
  "Rolün": "Deine Rolle",
  "Kadro + Diziliş": "Kader + Aufstellung",
  "3 Yardımcı": "3 Assistenten",
  "Boş yuva": "Freier Platz",
  "Oy hakkı olan": "Stimmberechtigt",
  "Bot kaptan": "Bot-Kapitän",
  "Adaylık": "Kandidatur",
  "Sezon boyunca": "Ganze Saison",
  "Oylama": "Abstimmung",
  "Oylamanın bitmesine": "Abstimmung endet in",
  "İzleyicisin": "Du bist Zuschauer",
  "Oy vermek ve aday olmak için kulüp kaptanı olmalısın.": "Um abzustimmen und zu kandidieren, musst du Kapitän eines Vereins sein.",
  "Oyunu kullandın": "Du hast abgestimmt",
  "Oyunu kullan": "Gib deine Stimme ab",
  "kulüp oy kullandı": "Vereine haben abgestimmt",
  "Adaysın; oylama başladığı için çekilemezsin.": "Du kandidierst; die Abstimmung läuft, du kannst nicht mehr zurückziehen.",
  "Yeni adaylık başvuruları kapalı.": "Neue Kandidaturen sind geschlossen.",
  "Oylama başlayana kadar çekilebilirsin.": "Du kannst bis zum Beginn der Abstimmung zurückziehen.",
  "Görevdesin; yeniden seçilmek için başvur.": "Du bist im Amt; bewirb dich zur Wiederwahl.",
  "Başvurun, sonraki seçimde aday listesine eklenir.": "Deine Bewerbung kommt auf die Kandidatenliste der nächsten Wahl.",
  "Tek aday · oylamasız": "Einziger Kandidat · ohne Abstimmung",
  "oy": "Stimmen",
  "Son Seçim Sonuçları": "Letzte Wahlergebnisse",
  "Oy Ver": "Abstimmen",
  "Oyum": "Meine Stimme",
  "aday": "Kandidaten",
  "Henüz aday yok — ilk başvuran sen ol.": "Noch keine Kandidaten — bewirb dich als Erster.",
  "Oy hakkı:": "Stimmrecht:",
  "kulüp kaptanları, her kulübe 1 oy. Adaylar da oy verir.": "Vereinskapitäne, 1 Stimme pro Verein. Kandidaten stimmen auch ab.",
  "Gizli oy:": "Geheime Wahl:",
  "kimin kime verdiği görünmez, yalnız toplamlar.": "wer wen gewählt hat, bleibt verborgen; nur Summen werden gezeigt.",
  "en çok oy alan başkan olur; eşitlikte güçlü kulüp kazanır. Tek aday varsa oylamasız seçilir.": "die meisten Stimmen gewinnen; bei Gleichstand der stärkere Verein. Ein einziger Kandidat wird ohne Abstimmung gewählt.",
  "bot kaptanlı en güçlü kulüp atanır.": "der stärkste Verein mit Bot-Kapitän wird ernannt.",
  "oyuna 20 gün girmeyen başkan görevden alınır.": "ein Präsident, der sich 20 Tage nicht einloggt, wird abgesetzt.",
  "Başkanlar": "Präsidenten",
  "Otomatik": "Automatisch",
  "Seçildi": "Gewählt",
  "Oy": "Stimmen",
  "Oylar gizlidir; yalnız toplamlar gösterilir.": "Die Wahl ist geheim; nur Summen werden gezeigt.",
  "Milli takım uyruğa göre kurulur; başka ülkede oynayan oyuncular da kendi ülkelerinin milli takımına çağrılabilir.": "Die Nationalmannschaft richtet sich nach der Staatsangehörigkeit; auch Spieler im Ausland können von ihrem Land berufen werden.",
  "Milli Takımı Yönet": "Nationalmannschaft verwalten",
  "Diziliş ve taktiği belirler": "Legt Aufstellung und Taktik fest",
  "En fazla 3 yardımcı seçer": "Wählt bis zu 3 Co-Trainer",
  "Kadroyu kurmazsa en güçlü 20 oyuncu otomatik seçilir": "Ohne eigenen Kader werden automatisch die 20 stärksten Spieler gewählt",
  "Kadroya oyuncu çağırır / çıkarır": "Beruft Spieler ein / streicht sie",
  "Diziliş ve taktiği düzenler": "Bearbeitet Aufstellung und Taktik",
  "Yardımcı atayamaz (yalnız başkan)": "Kann keine Co-Trainer ernennen (nur der Präsident)",
  "Başkan seçiminde kulübü adına 1 oy": "1 Stimme für den Verein bei der Präsidentenwahl",
  "Başkanlığa aday olabilir": "Kann für das Präsidentenamt kandidieren",
  "Kadroya doğrudan müdahale yok": "Kein direkter Einfluss auf den Kader",
  "Federasyonu ve milli takımı görüntüler": "Sieht Verband und Nationalmannschaft",
  "Oy hakkı yok": "Kein Stimmrecht",
  "Aday olamaz": "Kann nicht kandidieren",
  "Milli takım kadrosunu seçer (12–20 kişi)": "Wählt den Nationalkader (12–20 Spieler)"
});
window.I18N_PATTERNS.de.push(
  [/^Sezon (\d+) seçimine$/, "Bis zur Wahl der Saison $1:"],
  [/^Sezon (\d+) seçimine adaysın$/, "Du kandidierst für die Wahl der Saison $1"],
  [/^Sezon (\d+) seçimine aday ol$/, "Kandidiere bei der Wahl der Saison $1"],
  [/^Sezon (\d+) Sonucu$/, "Ergebnis Saison $1"],
  [/^Sezon (\d+) Adayları$/, "Kandidaten Saison $1"]
);

/* ── 642 · Haftalık yarış saatleri oyuncunun kendi saatiyle ── */
(function () {
  const TR = ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
  const G = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  const N = ["Nächster Sonntag", "Nächster Montag", "Nächster Dienstag", "Nächster Mittwoch", "Nächster Donnerstag", "Nächster Freitag", "Nächster Samstag"];
  const g = x => G[TR.indexOf(x)];
  window.I18N_PATTERNS.de.push(
    [/^(Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi) (\d{2}:\d{2})$/, m => g(m[1]) + ' ' + m[2]],
    [/^Bir sonraki (Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi) (\d{2}:\d{2})$/, m => N[TR.indexOf(m[1])] + " " + m[2]],
    [/^(Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi) (\d{2}:\d{2}) — (?:(Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi) )?(\d{2}:\d{2}) \(10 saat\)$/,
      m => g(m[1]) + ' ' + m[2] + ' — ' + (m[3] ? g(m[3]) + ' ' : '') + m[4] + ' (10 Stunden)']
  );
})();

/* ── 643 · Şikayet · Engelleme ── */
Object.assign(window.I18N.de, {
  "Gönderiyi şikayet et": "Beitrag melden",
  "Mesajı şikayet et": "Nachricht melden",
  "Profili şikayet et": "Profil melden",
  "Engeli kaldır": "Blockierung aufheben",
  "Neden şikayet ediyorsun?": "Warum meldest du das?",
  "Küfür veya hakaret": "Schimpfwörter oder Beleidigungen",
  "Taciz veya zorbalık": "Belästigung oder Mobbing",
  "Spam veya reklam": "Spam oder Werbung",
  "Uygunsuz içerik": "Unangemessene Inhalte",
  "Şikayetin alındı.": "Deine Meldung ist eingegangen.",
  "Şikayet gönderilemedi.": "Meldung konnte nicht gesendet werden.",
  "Engellensin mi?": "Blockieren?",
  "Engelle": "Blockieren",
  "Engellendi.": "Blockiert.",
  "Engellenemedi.": "Blockieren fehlgeschlagen.",
  "Engel kaldırıldı.": "Blockierung aufgehoben.",
  "Engel kaldırılamadı.": "Blockierung konnte nicht aufgehoben werden.",
  "Engellenen Kullanıcılar": "Blockierte Nutzer",
  "Engellediğin kimse yok.": "Du hast niemanden blockiert.",
  "Bu oyuncuya mesaj gönderemezsin.": "Du kannst diesem Spieler keine Nachrichten senden.",
  "Küfür, hakaret, taciz ve uygunsuz içeriğe **izin verilmez**. Şikayet edilen içerik kaldırılır, hesabın kapatılabilir.": "Schimpfwörter, Beleidigungen, Belästigung und unangemessene Inhalte sind **nicht erlaubt**. Gemeldete Inhalte werden entfernt, dein Konto kann gesperrt werden.",
  "Uygunsuz içeriğe ve taciz eden kullanıcılara hiçbir şekilde izin verilmez. Gönderileri ve mesajları şikayet edebilir, kullanıcıları engelleyebilirsin. Şikayetler 24 saat içinde incelenir; kurala aykırı içerik kaldırılır ve hesap kapatılabilir.": "Unangemessene Inhalte und belästigende Nutzer werden in keiner Weise geduldet. Du kannst Beiträge und Nachrichten melden und Nutzer blockieren. Meldungen werden innerhalb von 24 Stunden geprüft; regelwidrige Inhalte werden entfernt und das Konto kann gesperrt werden."
});
window.I18N_PATTERNS.de.push(
  [/^(.+)'y?[ıiuü] engelle$/, "$1 blockieren"],
  [/^(.+)'n?[ıiuü]n gönderilerini ve mesajlarını artık görmezsin, sana mesaj gönderemez\.$/, "Du siehst die Beiträge und Nachrichten von $1 nicht mehr, und $1 kann dir keine Nachrichten senden."]
);

/* ── 659 · Penaltı Düellosu ── */
Object.assign(window.I18N.de, {
  'Penaltı Düellosu': 'Elfmeter-Duell',
  '5 atış · eşitlikte seri penaltılar': '5 Schüsse · bei Gleichstand Sudden Death',
  'G · B · M': 'S · U · N',
  'G 3 · B 2 · M 1': 'S 3 · U 2 · N 1',
  'Günlük Hak': 'Duelle heute',
  'Rakip Seç': 'Gegner wählen',
  'Davetler': 'Einladungen',
  'Son Düellolar': 'Letzte Duelle',
  'Bu hafta henüz düello yok': 'Diese Woche noch keine Duelle',
  'Penaltı Ustası Sıralaması': 'Elfmeter-Meister-Rangliste',
  'Bekleniyor': 'Ausstehend',
  'Kabul': 'Annehmen',
  'Oyuncu ara': 'Spieler suchen',
  'Şu an çevrim içi rakip yok': 'Gerade sind keine Gegner online',
  'Gönderildi': 'Gesendet',
  'Düelloda': 'Im Duell',
  'Bugün oynadın': 'Heute gespielt',
  'Davet Et': 'Einladen',
  'Penaltı Düellosu Daveti': 'Elfmeter-Duell-Einladung',
  'Kura': 'Münzwurf',
  'İlk atış': 'Erster Schuss',
  'Sende': 'Du',
  'Rakibin gelmesi bekleniyor': 'Warte auf den Gegner',
  'Rakip gelmedi': 'Gegner ist nicht erschienen',
  'Ücretin iade edildi': 'Deine Gebühr wurde erstattet',
  'Seri Penaltılar': 'Sudden Death',
  'Atış Sende': 'Du schießt',
  'Kaledesin': 'Du stehst im Tor',
  'Köşeni seç': 'Wähle deine Ecke',
  'Atlayacağın yeri seç': 'Wähle, wohin du springst',
  'Rakip seçiyor': 'Gegner wählt',
  'Süre doldu': 'Zeit abgelaufen',
  'Sola vurdun': 'Du hast links geschossen',
  'Ortaya vurdun': 'Du hast in die Mitte geschossen',
  'Sağa vurdun': 'Du hast rechts geschossen',
  'Sola atladın': 'Du bist nach links gesprungen',
  'Ortada kaldın': 'Du bist in der Mitte geblieben',
  'Sağa atladın': 'Du bist nach rechts gesprungen',
  'Kurtardı!': 'Gehalten!',
  'Kazandın': 'Gewonnen',
  'Berabere': 'Unentschieden',
  'Kaybettin': 'Verloren',
  'Seri penaltılarda': 'Im Sudden Death',
  'Penaltı Ustası': 'Elfmeter-Meister',
  'PENALTI USTASI': 'ELFMETER-MEISTER',
  'Puanı': 'Punkte',
  'Yeni Rakip': 'Neuer Gegner',
  'Davet gönderildi': 'Einladung gesendet',
  'Davetin reddedildi': 'Deine Einladung wurde abgelehnt',
  'Davetin yanıtlanmadı · ücretin iade edildi': 'Keine Antwort auf deine Einladung · Gebühr erstattet',
  'Düello': 'Duell',
  'Bakiyen yetersiz': 'Guthaben reicht nicht',
  'Bugünkü düello hakkın doldu': 'Deine Duelle für heute sind aufgebraucht',
  'Rakibin bugünkü hakkı doldu': 'Dein Gegner hat heute keine Duelle mehr',
  'Bu oyuncuyla bugün düello yaptın': 'Gegen diesen Spieler hast du heute schon gespielt',
  'Takım arkadaşınla düello yapamazsın': 'Gegen Teamkollegen kannst du nicht antreten',
  'Oyuncu çevrim dışı': 'Spieler ist offline',
  'Oyuncu şu an düelloda': 'Spieler ist gerade in einem Duell',
  'Devam eden bir düellon var': 'Du hast ein laufendes Duell',
  'Bekleyen bir davetin var': 'Du hast schon eine offene Einladung',
  'Bu oyuncu seni zaten davet etti': 'Dieser Spieler hat dich bereits eingeladen',
  'Bu oyuncuyla düello yapamazsın': 'Gegen diesen Spieler kannst du nicht antreten',
  'Hesabın kısıtlı': 'Dein Konto ist eingeschränkt',
  'Davet artık geçerli değil': 'Diese Einladung ist nicht mehr gültig',
  'Düello bulunamadı': 'Duell nicht gefunden',
  'Bağlantı hatası, tekrar dene': 'Verbindungsfehler, versuch es noch einmal',
  'Penaltı düellosu': 'Elfmeter-Duell',
  'Penaltı düellosu iadesi': 'Erstattung Elfmeter-Duell',
  'Bu yarışmada her hafta penaltı düellolarından en çok puan toplayan oyuncular yarışır. Galibiyet 3, beraberlik 2, mağlubiyet 1 puan getirir.': 'In diesem Wettbewerb treten jede Woche die Spieler an, die in Elfmeter-Duellen die meisten Punkte sammeln. Ein Sieg bringt 3 Punkte, ein Unentschieden 2 und eine Niederlage 1.',
  'Günde en fazla 10 düello oynayabilir, aynı rakiple günde bir kez karşılaşabilirsin. Takım arkadaşınla düello yapamazsın.': 'Du kannst bis zu 10 Duelle pro Tag spielen und jeden Gegner einmal täglich herausfordern. Gegen Teamkollegen kannst du nicht antreten.',
  'Her gün düello yap — mağlubiyet bile 1 puan getirir.': 'Spiele jeden Tag Duelle – selbst eine Niederlage bringt 1 Punkt.',
  'Hep aynı köşeyi seçme; rakibin seni okumasın.': 'Wähle nicht immer dieselbe Ecke, sonst durchschaut dich dein Gegner.',
  'Atışta süre dolarsa penaltın gol olmaz, kararını zamanında ver.': 'Läuft beim Schuss die Zeit ab, wird dein Elfmeter kein Tor – entscheide rechtzeitig.',
  'Düello ücreti seviyenle birlikte artar.': 'Die Duellgebühr steigt mit deinem Level.',
  'Çevrim içi bir oyuncuya meydan oku: sırayla şut çek, kalede kal. Kazandıkça haftalık **Penaltı Ustası** yarışında yüksel.': 'Fordere einen Online-Spieler heraus: abwechselnd schießen und im Tor stehen. Jeder Sieg bringt dich im wöchentlichen **Elfmeter-Meister**-Rennen nach oben.',
  '3. Penaltı Düellosu': '3. Elfmeter-Duell',
  
  '9. Üçüncü taraf içerikler': '9. Inhalte Dritter',
  'Penaltı düellosundaki kale modeli, romullus tarafından hazırlanan “Football Goal” modelinden (Sketchfab) uyarlanmıştır ve CC BY-SA 4.0 lisansıyla kullanılır; değiştirilmiş hâli de aynı lisansa tabidir.': 'Das Tormodell im Elfmeter-Duell basiert auf „Football Goal“ von romullus (Sketchfab) und wird unter der Lizenz CC BY-SA 4.0 verwendet; die bearbeitete Fassung steht unter derselben Lizenz.',
  'Kaleci modeli: “Football player” (Sketchfab, Standart lisans). 3B görüntüleme: three.js (MIT lisansı).': 'Torwartmodell: „Football player“ (Sketchfab, Standardlizenz). 3D-Darstellung: three.js (MIT-Lizenz).',
  'takım, kadro, yetenek seviyeleri, maç istatistikleri, kupalar, cüzdan bakiyesi (oyun içi € ve 💎), penaltı düellosu kayıtları, envanter.': 'Team, Kader, Fähigkeitslevel, Spielstatistiken, Trophäen, Geldbörsenguthaben (spielinterne € und 💎), Elfmeter-Duell-Daten und Inventar.',
  'Cüzdanın (€ ve 💎) ve envanterin silinir': 'Deine Geldbörse (€ und 💎) und dein Inventar werden gelöscht',
  'Antrenman, mağaza ve penaltı düellosu ile gelişimine devam et': 'Entwickle dich mit Training, Shop und Elfmeter-Duellen weiter',
  '⚽ Penaltı düellosunda rakiplerine meydan oku': '⚽ Fordere Gegner im Elfmeter-Duell heraus',
});

/* ── 660 · Etkinlik Akışı ── */
Object.assign(window.I18N.de, {
  "Düello Daveti": "Duell-Einladung",
  "Şut çek, kurtar": "Schießen und halten",
  "Tam liste — Penaltı Ustası": "Vollständige Liste — Elfmeter-Meister",
  "Penaltı Ustası tam listesi": "Elfmeter-Meister — vollständige Liste",
});

/* ── 661 · Düello kuralları ── */
Object.assign(window.I18N.de, {
  "Düello Kuralları": "Duellregeln",
  "Puan ve Hak": "Punkte und Limits",
  "2 dk": "2 Min.",
  "30 sn": "30 Sek.",
  "10 sn": "10 Sek.",
  "5 tur": "5 Runden",
  "Davet bu süre içinde yanıtlanmazsa düşer ve ücretin iade edilir.": "Wird die Einladung in dieser Zeit nicht beantwortet, verfällt sie und deine Gebühr wird erstattet.",
  "Aynı anda gönderebileceğin davet sayısı. Yalnız çevrim içi oyuncular davet edilebilir.": "So viele Einladungen kannst du gleichzeitig senden. Nur Spieler, die online sind, können eingeladen werden.",
  "Takım arkadaşınla, engellediğin ya da seni engelleyen oyuncuyla düello yapılmaz. Takımsız oyuncular herkesle oynayabilir.": "Keine Duelle mit Teamkollegen, mit Spielern, die du blockiert hast, oder mit Spielern, die dich blockiert haben. Spieler ohne Team können gegen alle spielen.",
  "Senin düello ücretin: (seviye + 4) × 20 €, en az 100 €. Davet eden davet ederken, kabul eden kabul ederken öder.": "Deine Duellgebühr: (Level + 4) × 20 €, mindestens 100 €. Der Einladende zahlt beim Einladen, der andere beim Annehmen.",
  "Kabulden sonra iki oyuncu da bu sürede düelloya girmeli; giremeyen olursa düello iptal olur ve iki ücret de iade edilir.": "Nach der Annahme müssen beide Spieler in dieser Zeit das Duell betreten; schafft es einer nicht, wird das Duell abgebrochen und beide Gebühren werden erstattet.",
  "Reddedilen, iptal edilen ya da süresi dolan davetin ücreti iade edilir. Oynanan düellonun ücreti oyuna gider; düellodan € kazanılmaz.": "Bei abgelehnten, abgebrochenen oder abgelaufenen Einladungen wird die Gebühr erstattet. Die Gebühr eines gespielten Duells geht an das Spiel; Duelle bringen kein €.",
  "Her oyuncunun atış sayısı. Kura ile ilk atan belirlenir, sonra sırayla şut çekilir; rakip artık yetişemiyorsa düello erken biter.": "Schüsse pro Spieler. Ein Münzwurf entscheidet, wer zuerst schießt, danach wird abwechselnd geschossen; kann eine Seite nicht mehr aufholen, endet das Duell vorzeitig.",
  "6 sn": "6 Sek.",
  "Her seçim için süren. Şut çekerken köşeyi, kalede atlayacağın köşeyi seçersin: köşeler farklıysa gol, aynıysa kurtarış. Atışta seçmezsen penaltın gol olmaz, kalede seçmezsen kaleci rastgele atlar.": "Deine Zeit für jede Wahl. Als Schütze wählst du die Ecke, im Tor die Ecke, in die du springst: verschiedene Ecken bedeuten Tor, dieselbe Ecke eine Parade. Wählst du beim Schuss nicht, wird dein Elfmeter kein Tor; wählst du im Tor nicht, springt der Torwart zufällig.",
  "Eşitlikte seri penaltılar: turu farkla bitiren kazanır. 5 turdan sonra da eşitlik bozulmazsa düello berabere biter.": "Bei Gleichstand Sudden Death: Wer eine Runde mit Vorsprung beendet, gewinnt. Steht es nach 5 Runden noch gleich, endet das Duell unentschieden.",
  "Galibiyet, beraberlik ve mağlubiyet puanı. Puanlar haftalık Penaltı Ustası yarışına yazılır.": "Punkte für Sieg, Unentschieden und Niederlage. Die Punkte zählen für das wöchentliche Rennen Elfmeter-Meister.",
  "Bir günde oynayabileceğin en fazla düello.": "Höchstzahl an Duellen pro Tag.",
  "Aynı rakiple bir günde oynayabileceğin düello.": "Duelle gegen denselben Gegner pro Tag.",
  "Günlük hakların her gün bu saatte yenilenir.": "Deine täglichen Duelle werden jeden Tag zu dieser Uhrzeit erneuert.",
});

/* ── 663 · Rehber pencereleri ── */
Object.assign(window.I18N.de, {
  "{takim} senin olabilir": "{takim} kann dir gehören",
  "Bu takımı şu an sistem yönetiyor.": "Dieses Team wird gerade vom System geführt.",
  "Kaptanlık bu oyunun kalbi. Takımın bir bota kalmasın!": "Das Kapitänsamt ist das Herz des Spiels. Überlass dein Team keinem Bot!",
  "Teklife bak": "Angebot ansehen",
  "Kadro ve taktik": "Kader und Taktik",
  "İlk 11, formasyon ve oyun planı senin": "Startelf, Formation und Spielplan bestimmst du",
  "Canlı maç": "Live-Spiel",
  "Maç sırasında değişiklik yap, taktiği çevir": "Wechsle während des Spiels, ändere die Taktik",
  "Transfer ve kasa": "Transfers und Kasse",
  "Oyuncu al-sat, kasayı ve tesisleri yönet": "Spieler kaufen und verkaufen, Kasse und Anlagen verwalten",
  "Takımına hoş geldin": "Willkommen im Team",
  "Artık {takim} kadrosundasın.": "Du stehst jetzt im Kader von {takim}.",
  "Takım bir aile. Sohbette kendini tanıt, kaptanına destek ol!": "Ein Team ist eine Familie. Stell dich im Chat vor, unterstütz den Kapitän!",
  "Kaptan ilk 11’i seçer; güçlendikçe şansın artar": "Der Kapitän wählt die Startelf; je stärker du bist, desto besser deine Chancen",
  "Takım sohbeti": "Team-Chat",
  "Kaptan ve takım arkadaşlarınla konuş": "Sprich mit Kapitän und Mitspielern",
  "Takım kasasından sezonda 4 taksit maaş alırsın": "Du bekommst pro Saison 4 Gehaltsraten aus der Teamkasse",
  "{takim} artık senin": "{takim} gehört jetzt dir",
  "Kadro, taktik ve kasa artık sende.": "Kader, Taktik und Kasse liegen jetzt bei dir.",
  "Artık patron sensin! Transfer günlerini kaçırma, takvime göz at.": "Jetzt bist du der Boss! Verpass die Transfertage nicht, schau in den Kalender.",
  "Takvime bak": "Zum Kalender",
  "Transfer dönemi": "Transferfenster",
  "Sezonun 16–18. ve 34–40. günleri": "Saisontage 16–18 und 34–40",
  "Yardımcı kaptan": "Vize-Kapitän",
  "En fazla 3 yardımcı atayabilirsin": "Du kannst bis zu 3 Vize-Kapitäne ernennen",
  "21 gün kuralı": "21-Tage-Regel",
  "21 gün üst üste girmezsen kaptanlık düşer": "Bist du 21 Tage am Stück weg, verlierst du das Kapitänsamt",
  "Başkanlığa aday ol": "Kandidiere als Präsident",
  "Kulüp kaptanları federasyon başkanı olabilir.": "Vereinskapitäne können Verbandspräsident werden.",
  "Bir kulübü yönetiyorsun. Sırada bütün ülke var!": "Du führst einen Verein. Als Nächstes das ganze Land!",
  "Federasyona git": "Zum Verband",
  "Başvuru sezon boyunca açık": "Bewerbung die ganze Saison möglich",
  "Sezonun 1.–3. günü kaptanlar oy verir": "Die Kapitäne stimmen an den Saisontagen 1–3 ab",
  "Başkan milli kadroyu ve dizilişi kurar": "Der Präsident stellt Nationalkader und Aufstellung",
  "Takımını bul": "Finde dein Team",
  "Maçlara çıkmak için bir takıma katıl.": "Tritt einem Team bei, um Spiele zu bestreiten.",
  "Şehrinin formasını giy! Her şey bir takımla başlar.": "Trag das Trikot deiner Stadt! Alles beginnt mit einem Team.",
  "Her oyuncu sezonda 4 taksit maaş alır": "Jeder Spieler erhält 4 Gehaltsraten pro Saison",
  "Kendini geliştir": "Werde besser",
  "Antrenmanla yeteneklerini tek tek yükselt.": "Steigere deine Fähigkeiten einzeln durch Training.",
  "Her antrenman seni bir adım öne taşır. İlk 11’e güçlü olan çıkar!": "Jedes Training bringt dich weiter. Die Stärksten spielen von Anfang an!",
  "Antrenmana git": "Zum Training",
  "Şut, pas, hız… her yeteneği ayrı çalış": "Schuss, Pass, Tempo … jede Fähigkeit einzeln trainieren",
  "OVR ve değer": "OVR und Marktwert",
  "OVR arttıkça değerin ve maaşın büyür": "Mit steigendem OVR wachsen Marktwert und Gehalt",
  "Ekipmanla daha da güçlen": "Mit Ausrüstung noch stärker werden",
  "Ekipmanla güçlen": "Rüste dich aus",
  "Taktığın ekipman yeteneklerine bonus verir.": "Ausrüstung gibt deinen Fähigkeiten einen Bonus.",
  "İyi ekipman sahada fark yaratır. OVR’ni bir anda yükseltebilir!": "Gute Ausrüstung macht den Unterschied. Sie kann dein OVR sofort steigern!",
  "Mağazaya git": "Zum Shop",
  "Yetenek bonusu": "Fähigkeitsbonus",
  "Her ekipman yeteneklerini yüzde olarak artırır": "Jedes Teil steigert deine Fähigkeiten prozentual",
  "5 slot": "5 Slots",
  "İlk slot ücretsiz, diğerleri elmasla açılır": "Slot 1 gratis, weitere mit Diamanten",
  "Pazar yeri": "Marktplatz",
  "Ekipman al, kullanmadığını sat": "Kauf Ausrüstung, verkauf, was du nicht nutzt",
  "Enerjin bitti": "Energie leer",
  "Bugünlük antrenman enerjin tükendi.": "Deine Trainingsenergie ist für heute aufgebraucht.",
  "Bugün iyi çalıştın! Dinlen, yarın daha güçlü dön.": "Starkes Training heute! Ruh dich aus, komm morgen stärker zurück.",
  "Görevlere git": "Zu den Aufgaben",
  "Gece yenilenir": "Lädt über Nacht auf",
  "Her gece yarısı enerjin yeniden dolar": "Deine Energie füllt sich jede Mitternacht auf",
  "Giriş hediyesi": "Login-Geschenk",
  "Günlük giriş hediyesi enerji de verir": "Das tägliche Login-Geschenk gibt auch Energie",
  "Performans merkezi": "Leistungszentrum",
  "Takım tesisi enerji tavanını artırır": "Diese Teamanlage erhöht dein Energielimit",
  "Biraz daha çalış": "Trainier weiter",
  "Milli takıma seçilme adayısın.": "Du bist Kandidat für die Nationalmannschaft.",
  "Bayrağını göğsünde taşımaya az kaldı. Bırakma!": "Bald trägst du die Flagge auf der Brust. Bleib dran!",
  "Antrenmana devam": "Weiter trainieren",
  "Milli kadro": "Nationalkader",
  "20 kişi, uyruğunun en iyileri arasından": "20 Spieler aus den Besten deiner Nationalität",
  "Federasyon başkanı": "Verbandspräsident",
  "Milli kadroyu ve dizilişi başkan kurar": "Der Präsident stellt Kader und Aufstellung",
  "32 ülke, 8 grup; ülkeni temsil et": "32 Länder, 8 Gruppen: vertritt dein Land",
  "Günlük hediye": "Tagesgeschenk",
  "Her gün gir, ödülünü topla.": "Log dich täglich ein und hol deine Belohnung.",
  "Küçük adımlar büyük ödüller getirir. Hediyeni almayı unutma!": "Kleine Schritte, große Belohnungen. Vergiss dein Geschenk nicht!",
  "7 günlük seri": "7-Tage-Serie",
  "Ödül her gün büyür, 7. gün en büyüğü": "Die Belohnung wächst täglich, Tag 7 ist die größte",
  "Başarılar": "Erfolge",
  "100 görev; € ve elmas ödüllü": "100 Aufgaben mit €- und Diamanten-Belohnungen",
  "Pro görevler": "Pro-Aufgaben",
  "Şampiyonluk ve milli takım gibi büyük zaferler": "Große Erfolge wie Meistertitel und Nationalteam",
  "Saygılı ol": "Sei respektvoll",
  "Oyuncularla konuş, birlikte kazan.": "Sprich mit Spielern, gewinnt gemeinsam.",
  "Burada herkes bir takım arkadaşı. Saygı göster, saygı gör!": "Hier sind alle Teamkollegen. Zeig Respekt, bekomm Respekt!",
  "Küfür filtresi": "Schimpfwortfilter",
  "Yasaklı kelimeler otomatik gizlenir": "Verbotene Wörter werden automatisch ausgeblendet",
  "Rahatsız eden mesajı yönetime bildir": "Melde störende Nachrichten an die Moderation",
  "Engellediğin oyuncu sana özel mesaj atamaz": "Blockierte Spieler können dir nicht privat schreiben",
  "Maçları canlı izle": "Spiele live verfolgen",
  "Takımının maçı şu an canlı.": "Das Spiel deines Teams läuft gerade live.",
  "Bütün maçlar Sonuçlar sayfasında.": "Alle Spiele findest du unter Ergebnisse.",
  "Maç başlayınca tribündeki yerini al, her golü canlı yaşa!": "Bei Anpfiff ab auf die Tribüne – erlebe jedes Tor live!",
  "Canlı izle": "Live ansehen",
  "Sonuçlara git": "Zu den Ergebnissen",
  "Canlı skorlar": "Live-Ergebnisse",
  "Bütün liglerin maçları anlık": "Spiele aller Ligen in Echtzeit",
  "Maça dokun": "Tippe auf ein Spiel",
  "Sahayı ve maç olaylarını canlı takip et": "Verfolge Spielfeld und Ereignisse live",
  "Gol anı": "Tormoment",
  "Gol olduğunda sesli haberin olur": "Ein Ton sagt dir, wenn ein Tor fällt",
  "Çevrim içi bir oyuncuya meydan oku.": "Fordere einen Online-Spieler heraus.",
  "Hem golcü hem kaleci sensin. Rakibini oku, köşeyi seç!": "Du bist Stürmer und Torwart. Lies den Gegner, wähl die Ecke!",
  "Düelloya git": "Zum Duell",
  "5 atış": "5 Schüsse",
  "Sırayla şut çek, kalede kal": "Abwechselnd schießen und halten",
  "Canlı rakip": "Live-Gegner",
  "Çevrim içi oyunculara davet gönder": "Lade Online-Spieler ein",
  "Galibiyet 3, beraberlik 2, mağlubiyet 1 puan": "Sieg 3, Remis 2, Niederlage 1 Punkt",
  "Haftalık yarış": "Wochenrennen",
  "Her hafta üç yarış, herkese ödül.": "Drei Rennen pro Woche, Belohnung für alle.",
  "Birinciye 75 elmas! Katılan herkes en az 1 elmas alır.": "75 Diamanten für Platz 1! Jeder Teilnehmer bekommt mindestens 1.",
  "Yarışa git": "Zum Rennen",
  "En yüksek maç reytingi ortalaması": "Höchster Spielnoten-Schnitt",
  "Antrenmana en çok enerji harcayan": "Meiste Energie ins Training gesteckt",
  "Düellolarda en çok puan toplayan": "Meiste Punkte in Duellen",
  "Avrupa kupaları": "Europapokale",
  "Süper Lig’in ilk 6’sı Avrupa’da yarışır.": "Die Top 6 der Superliga spielen in Europa.",
  "Avrupa gecelerinde heyecan bambaşka. Takımını oraya taşı!": "Europapokalnächte sind besonders. Bring dein Team dorthin!",
  "Turnuvalara git": "Zu den Turnieren",
  "Süper Lig 1. ve 2. sıra": "Superliga Platz 1 und 2",
  "Süper Lig 3. ve 4. sıra": "Superliga Platz 3 und 4",
  "Süper Lig 5. ve 6. sıra": "Superliga Platz 5 und 6",
  "Oyunun sosyal ağı.": "Das soziale Netzwerk des Spiels.",
  "Takım mı arıyorsun, oyuncu mu? Buradan duyur!": "Suchst du Team oder Spieler? Verkünde es hier!",
  "CSC Media’ya git": "Zu CSC Media",
  "Maç yorumu, transfer haberi, ne istersen": "Spielkommentare, Transfernews, was du willst",
  "Global ve Ulusal": "Global und National",
  "En çok beğenilenler öne çıkar": "Die beliebtesten Beiträge stehen oben",
  "Takip et": "Folgen",
  "Oyuncuları takip et, akışını kur": "Folge Spielern und bau deinen Feed auf",
  "Sonra": "Später",
});

/* ── 667 · Federasyon üyeliği ── */
Object.assign(window.I18N.de, {
  "Bu ülke uyruklu kulüp kaptanları": "Vereinskapitäne dieser Nationalität",
  "Kaptan olmayanlar ve yabancı kaptanlar": "Nicht-Kapitäne und ausländische Kapitäne",
});

/* ── 668 · Tesis/Finans rehberleri · takım arkadaşı düellosu ── */
Object.assign(window.I18N.de, {
  "Takım tesisleri": "Team-Anlagen",
  "Altı tesis, her biri 10 seviye.": "Sechs Anlagen, je 10 Stufen.",
  "Kadro ve stadyum": "Kader und Stadion",
  "Daha geniş kadro, daha çok bilet geliri": "Größerer Kader, mehr Ticketeinnahmen",
  "Antrenman ve sağlık": "Training und Medizin",
  "Aynı anda daha çok antrenman, kısa sakatlık": "Mehr Trainings gleichzeitig, kürzere Verletzungen",
  "Performans ve finans": "Leistung und Finanzen",
  "Herkese günlük bonus enerji, bilet gelirine ek": "Täglich Bonusenergie für alle, mehr Ticketeinnahmen",
  "Tesisleri kaptan, kasadaki elmasla geliştirir. Güçlü tesis, güçlü takım!": "Der Kapitän baut sie mit Diamanten aus der Kasse aus. Starke Anlagen, starkes Team!",
  "Maç, lig ve turnuva gelirleri kasaya girer.": "Spiel-, Liga- und Turniereinnahmen fließen hierher.",
  "Kaptan cüzdanından kasaya € ve elmas koyar": "Der Kapitän legt € und Diamanten aus eigener Tasche ein",
  "Kaptan kasadaki euroyla oyuncu alır": "Der Kapitän kauft Spieler mit Euro aus der Kasse",
  "Kaptan kasadaki elmasla tesisleri geliştirir": "Der Kapitän baut Anlagen mit Diamanten aus der Kasse aus",
  "Maaşlar sezonda 4 taksit kasadan ödenir. Kasayı boş bırakma!": "Gehälter gehen pro Saison in 4 Raten aus der Kasse. Lass sie nie leer!",
  "Takım Arkadaşı Düellosu": "Duell unter Teamkollegen",
  "Penaltı Ustası puanı yazılmaz": "Keine Elfmeter-Meister-Punkte",
  "Günlük düello hakkından düşmez": "Zählt nicht zu deinen täglichen Duellen",
  "Takım arkadaşı": "Teamkollege",
  "Çevrim içi oyuncuya davet bu süre içinde yanıtlanmazsa düşer ve ücretin iade edilir.": "Eine Einladung an einen Online-Spieler verfällt, wenn sie nicht in dieser Zeit beantwortet wird; deine Gebühr wird erstattet.",
  "10 dk": "10 Min.",
  "Çevrim dışı oyuncuya davet bildirim olarak gider ve bu süre boyunca geçerlidir.": "Eine Einladung an einen Offline-Spieler kommt als Benachrichtigung an und gilt so lange.",
  "Aynı anda gönderebileceğin davet sayısı. Listede çevrim içi oyuncular var; herkesi oyuncu kartından davet edebilirsin.": "So viele Einladungen kannst du gleichzeitig senden. Die Liste zeigt Online-Spieler; über die Spielerkarte kannst du jeden einladen.",
  "Engellediğin ya da seni engelleyen oyuncuyla düello yapılmaz.": "Mit Spielern, die du blockiert hast oder die dich blockiert haben, gibt es kein Duell.",
  "Takım arkadaşınla düello yalnız eğlence içindir: puan yazılmaz ve günlük hakkından düşmez.": "Ein Duell mit einem Teamkollegen ist nur zum Spaß: keine Punkte, und es zählt nicht zu deinen täglichen Duellen.",
});

/* ── 669 · tesis haritası ── */
Object.assign(window.I18N.de, {
  "Kapasite": "Kapazität",
});

/* ── 670 · ziyaretçi tesis özeti ── */
window.I18N_PATTERNS.de.push(
  [/^Sv (\d+)$/, 'Lv $1'],
);

/* ── 671 · arşiv: tüm zamanlar en çok kupa ── */
Object.assign(window.I18N.de, { 'En Çok Kupa': 'Meiste Titel' });
window.I18N_PATTERNS.de.push(
  [/^(.+?) · tüm zamanlar · ilk (\d+)$/, m => (typeof _icD === 'function' ? _icD(m[1]) : m[1]) + ' · aller Zeiten · Top ' + m[2]],
);

/* ── 672 · CSC Media: arıyorum paylaşımı sınırı ── */
Object.assign(window.I18N.de, { 'Bu paylaşımı 24 saatte 1 kez yapabilirsin.': 'Du kannst das nur einmal alle 24 Stunden teilen.' });

/* ── 674 · Bizi Puanla ── */
Object.assign(window.I18N.de, { 'Bizi puanla': 'Bewerte uns', 'Google Play’deki yorumun yeni oyunculara yol gösterir.': 'Deine Bewertung bei Google Play hilft neuen Spielern.', 'Google Play’de puanla': 'Bei Google Play bewerten' });

/* ── 675 · arşiv açılır düğmeleri ── */
Object.assign(window.I18N.de, { 'DAHA ESKİ SEZONLAR ▾': 'ÄLTERE SAISONS ▾', 'TAM LİSTE ▾': 'GANZE LISTE ▾' });

/* ── 678 · transfer kabulü ── */
Object.assign(window.I18N.de, { 'Alıcı takımın kadrosu dolu.': 'Der Kader des kaufenden Teams ist voll.', 'Bu teklif zaten işleniyor.': 'Dieses Angebot wird bereits bearbeitet.' });

/* ── 679 · kovma hakedişi · takım ilanı fiyatı ── */
Object.assign(window.I18N.de, { 'Kalan maaş ödemesi': 'Restgehaltszahlung', 'Maaş borcu dahil': 'Gehaltsrückstand inklusive', 'Kasada kalan maaşı ödeyecek kadar para yok.': 'Die Kasse reicht für das Restgehalt nicht aus.', 'İlan fiyatı değişti. Yeni fiyatı görüp tekrar dene.': 'Der Angebotspreis hat sich geändert. Prüfe den neuen Preis und versuche es erneut.' });
window.I18N_PATTERNS.de.push([/^Kalan Maaş Ödemesi: (.+)$/, 'Restgehaltszahlung: $1']);

/* ── 680 · kaptan transferi · maaş iadesi ── */
Object.assign(window.I18N.de, { 'Kaptan transfer olamaz. Önce kaptanlığı bir takım arkadaşına devret.': 'Der Kapitän kann nicht wechseln. Übergib die Kapitänsbinde zuerst einem Mitspieler.' });
window.I18N_PATTERNS.de.push([/^Maaş İadesi: (.+?) \(Sezon (\d+) Gün (\d+)\)$/, 'Gehaltsrückerstattung: $1 (Saison $2 Tag $3)']);

/* ── 681 · maaş borcu ödemesi · kaydedilemedi · takıma katıldı ── */
Object.assign(window.I18N.de, { 'Maaş borcu ödemesi': 'Zahlung des Gehaltsrückstands', 'Kaydedilemedi, tekrar dene.': 'Konnte nicht gespeichert werden, versuche es erneut.' });
window.I18N_PATTERNS.de.push([/^• Maaş borcu ödemesi: (.+)$/, '• Zahlung des Gehaltsrückstands: $1'], [/^✅ (.+?) takıma katıldı!$/, '✅ $1 ist dem Team beigetreten!']);

/* ── 683 · destek talebine cevap ── */
Object.assign(window.I18N.de, { 'Cevapla': 'Antworten', 'Cevabın iletildi': 'Antwort gesendet', '✅ Cevabın gönderildi': '✅ Deine Antwort wurde gesendet', 'Bu cevaba zaten yanıt verdin.': 'Du hast auf diese Nachricht bereits geantwortet.', 'En az 2 karakter yaz.': 'Schreibe mindestens 2 Zeichen.' });
window.I18N_PATTERNS.de.push([/^(Şikayet|İste[kğ]|Tale[pb]|Bildirim)ine Yeni Cevap$/, m => 'Neue Antwort auf deine ' + ({ 'Şikayet':'Beschwerde', 'İstek':'Anfrage', 'Talep':'Eingabe', 'Bildirim':'Meldung' })[m[1].replace('ğ', 'k').replace(/b$/, 'p')]]);

/* ── 685 · destek talebi kapandı ── */
Object.assign(window.I18N.de, { 'Talep kapandı': 'Anfrage geschlossen' });

/* ── 686 · mevki kontenjanı ── */
Object.assign(window.I18N.de, {"Açılacak koltuk": "Nächster Kaderplatz", "Kaleci koltuğu açıldı": "Torwart-Platz freigeschaltet", "Defans koltuğu açıldı": "Abwehr-Platz freigeschaltet", "Orta Saha koltuğu açıldı": "Mittelfeld-Platz freigeschaltet", "Forvet koltuğu açıldı": "Sturm-Platz freigeschaltet", "Bu takımda kaleci kontenjanı dolu.": "Das Torwart-Kontingent dieses Teams ist voll.", "Bu takımda defans kontenjanı dolu.": "Das Abwehr-Kontingent dieses Teams ist voll.", "Bu takımda orta saha kontenjanı dolu.": "Das Mittelfeld-Kontingent dieses Teams ist voll.", "Bu takımda forvet kontenjanı dolu.": "Das Sturm-Kontingent dieses Teams ist voll.", "Mevki Kontenjanı Dolu": "Positionskontingent voll"});

/* ── 688 · taraftar ── */
Object.assign(window.I18N.de, {"Taraftar": "Fans", "Kimi destekliyorsun?": "Wen unterstützt du?", "Destekle": "Unterstützen", "Tarafsız": "Neutral"});

/* ── 692 · finans sekmeleri ── */
Object.assign(window.I18N.de, {"İşlemler": "Transaktionen", "Bağışla": "Spenden", "Bağışlar geri alınamaz.": "Spenden können nicht rückgängig gemacht werden.", "Kasa nasıl işler?": "Wie funktioniert die Kasse?", "Gelir ve gider": "Einnahmen und Ausgaben"});

/* ── 696 · kayıt: cinsiyet ve isim kuralı ── */
Object.assign(window.I18N.de, {"Cinsiyet": "Geschlecht", "Cinsiyet seçin.": "Wähle dein Geschlecht.", "Adın ve soyadın": "Dein Vor- und Nachname", "Soyisim zorunlu.": "Ein Nachname ist erforderlich.", "Ad ve soyaddaki her kelime en az 2 harf olmalı.": "Jedes Wort deines Namens muss mindestens 2 Buchstaben haben."});

/* ── 699 · Takımı Al etiketi · takım satışı ── */
Object.assign(window.I18N.de, {"TAKIMI AL": "TEAM KAUFEN", "KAPTAN SEN OL": "WERDE KAPITÄN", "Takımı sen yönet": "Führe das Team selbst", "Kadro & Taktik": "Kader & Taktik", "Diziliş, taktik": "Aufstellung, Taktik", "Oyuncu al, sat": "Spieler kaufen, verkaufen", "Tesis & Kasa": "Anlagen & Kasse", "Tesisleri büyüt": "Anlagen ausbauen", "Yardımcı ata": "Vize-Kapitäne ernennen", "Başkanlığa aday ol": "Kandidiere als Präsident", "Formanı tasarla": "Trikot gestalten", "Elmasla sat": "Für Diamanten verkaufen", "İlk satın alan kaptan olur": "Wer zuerst kauft, wird Kapitän", "FİYAT": "PREIS", "BAKİYEN": "DEIN GUTHABEN", "ELMAS AL": "DIAMANTEN HOLEN", "Takım satılınca elmaslar cüzdanına geçer. Takım arkadaşın alırsa üye olarak kalırsın, dışarıdan biri alırsa takımdan ayrılırsın.": "Wird das Team verkauft, gehen die Diamanten in deine Geldbörse. Kauft es ein Teamkollege, bleibst du als Mitglied; kauft es jemand von außen, verlässt du das Team.", "Takım Pazarı": "Teammarkt", "• Elmaslar cüzdanına geçti.": "• Die Diamanten sind in deiner Geldbörse.", "• Takımdan ayrıldın; yeni bir takıma katılabilir ya da takım satın alabilirsin.": "• Du hast das Team verlassen; du kannst einem neuen Team beitreten oder eines kaufen."});
window.I18N_PATTERNS.de.push([/^([\d.,]+) elmas eksik$/, "Es fehlen $1 Diamanten"], [/^(.+?) takımın ([\d.,]+) 💎 karşılığında satıldı\.$/, "Dein Team $1 wurde für $2 💎 verkauft."], [/^• Takım arkadaşın (.+?) yeni kaptan oldu; sen takımda üye olarak kalıyorsun\.$/, "• Dein Teamkollege $1 ist der neue Kapitän; du bleibst als Mitglied im Team."], [/^(.+?) Satıldı$/, "$1 verkauft"]);
/* ── 699 · uzatma ve penaltılar canlı ── */
Object.assign(window.I18N.de, {"Uzatmalarda": "Nach Verlängerung", "1. UZATMA": "1. VERLÄNGERUNG", "2. UZATMA": "2. VERLÄNGERUNG", "UZATMA ARASI": "VERLÄNGERUNGSPAUSE", "NORMAL SÜRE BİTTİ": "ENDE DER REGULÄREN SPIELZEIT", "Direkte!": "Pfosten!", "Dışarı!": "Daneben!", "TURU GEÇTİ": "WEITER"});
/* ── 711 · Ana sayfa Futbolcu Odası ── */
Object.assign(window.I18N.de, {"Futbolcu Odası": "Spielerraum", "Milliyet": "Nationalität", "Futbolcu": "Spieler"});
/* ── 715 · Futbolcu Odası Ev/Dep forma ── */
Object.assign(window.I18N.de, { "Ev": "Heim", "Dep": "Ausw." });
/* ── 716 · Forma ücreti ── */
Object.assign(window.I18N.de, { "Ücretsiz Kaydet": "Kostenlos speichern", "İlk değişim ücretsiz · sonrakiler 25 elmas, kasadan düşülür": "Erste Änderung kostenlos · danach 25 Diamanten aus der Kasse", "✅ Forma renkleri güncellendi": "✅ Trikotfarben aktualisiert" });

/* ── 719 · Hesap engeli: giriş mesajı · engel sebepleri · sohbet satırı ── */
Object.assign(window.I18N.de, { "Hakaret / küfür / kötü dil": "Beleidigung / Fluchen / Schimpfwörter", "Hile / bug istismarı": "Betrug / Ausnutzen von Fehlern", "Spam / reklam": "Spam / Werbung", "Çoklu hesap kullanımı": "Nutzung mehrerer Konten", "Uygunsuz isim / avatar / içerik": "Unangemessener Name / Avatar / Inhalt", "Takım & sohbet tacizi": "Belästigung im Team & Chat", "Şike / adil olmayan oyun": "Spielmanipulation / unfaires Spiel" });
(function () {
  var D = window.I18N.de, P = window.I18N_PATTERNS.de;
  var S = function (x) { return D[x] || x; };
  var K = function (x) { return x ? ' Neuer Kapitän: ' + x : ''; };
  P.unshift(
    [/^Bu hesap (.+?) tarihine kadar engellidir\. Sebep: (.+)$/, function (m) { return 'Dieses Konto ist bis ' + m[1] + ' gesperrt. Grund: ' + S(m[2]); }],
    [/^Bu hesap süresiz engellidir\. Sebep: (.+)$/, function (m) { return 'Dieses Konto ist dauerhaft gesperrt. Grund: ' + S(m[1]); }],
    [/^(.+?) sistem tarafından süresiz engellendi\.(?: Yeni kaptan: (.+))?$/, function (m) { return m[1] + ' wurde vom System dauerhaft gesperrt.' + K(m[2]); }],
    [/^(.+?) sistem tarafından (\d+) gün engellendi\.(?: Yeni kaptan: (.+))?$/, function (m) { return m[1] + ' wurde vom System für ' + m[2] + (m[2] === '1' ? ' Tag' : ' Tage') + ' gesperrt.' + K(m[3]); }]
  );
})();

/* ─── 727 · Mevki Değiştir: 150 elmas, yetenekler korunur ─── */
Object.assign(window.I18N.de, {
  "ödenir; yeteneklerin olduğu gibi korunur.": "und deine Fähigkeiten bleiben unverändert.",
  "150 Diamond": "150 Diamanten",
  "Yetersiz Diamond! Mevki değişimi 150 💎.": "Nicht genug Diamanten! Ein Positionswechsel kostet 150 💎."
});

/* ─── 730 · Başlangıç Paketi ─── */
Object.assign(window.I18N.de, {
  "BAŞLANGIÇ PAKETİ": "STARTERPAKET",
  "Sınırlı süre": "Begrenzte Zeit",
  "150 Elmas + Hafif Krampon": "150 Diamanten + Leichte Schuhe",
  "Hafif Krampon dolabına eklendi!": "Leichte Schuhe wurden deinem Spind hinzugefügt!",
  "Hafif Krampon yerine 110 elmas eklendi.": "Statt Leichte Schuhe wurden 110 Diamanten gutgeschrieben."
});

/* ─── 734 · CSC Media paylaşım kartı tuşu ─── */
Object.assign(window.I18N.de, {
  "Oyuncu Kartı": "Spielerkarte"
});

/* ─── 744 · Forma numarası modalı (sade) ─── */
Object.assign(window.I18N.de, {
  "Numara 1-99 arasında olmalı.": "Die Nummer muss zwischen 1 und 99 liegen."
});
window.I18N_PATTERNS.de.push(
  [/^Bu numara (.+) oyuncusunda zaten kullanılıyor\.$/, "Diese Nummer wird bereits von $1 genutzt."]
);

/* ─── 747 · CSC News ─── */
Object.assign(window.I18N.de, {
  "GLOBAL": "GLOBAL",
  "ULUSAL": "NATIONAL",
  "SON DAKİKA": "EILMELDUNG",
  "SON HABERLER": "NEUESTE NACHRICHTEN",
  "SATIŞ LİSTESİNDE ÖNE ÇIKANLAR": "TOP-SPIELER ZUM VERKAUF",
  "TURNUVA": "TURNIER",
  "ŞAMPİYON": "MEISTER",
  "KULÜP SATIŞI": "VEREINSVERKAUF",
  "MİLLİ TAKIM": "NATIONALTEAM",
  "Henüz haber yok": "Noch keine Nachrichten",
  "TOPLAM": "GES.",
  "Play-Off": "Play-Off",
  "Play-Off 2": "Play-Off 2",
  "Son 16 eşleşmeleri belli oldu": "Achtelfinal-Paarungen stehen fest",
  "Çeyrek final eşleşmeleri belli oldu": "Viertelfinal-Paarungen stehen fest",
  "Yarı final eşleşmeleri belli oldu": "Halbfinal-Paarungen stehen fest",
  "Final eşleşmesi belli oldu": "Das Finale steht fest"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.de, x)) ? window.I18N.de[x] : x;
  window.I18N_PATTERNS.de.push(
  [/^(.+) şampiyon!$/, m => "$1 ist Meister!".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (Championship|Elite|Convergence|EURO Cup)'[ae] veda etti$/, m => "$1 scheidet aus: $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) grup aşamasında$/, m => "$1 in der Gruppenphase".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) Play-Off 2\. turunda$/, m => "$1 in der 2. Play-Off-Runde".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) son 16'da$/, m => "$1 im Achtelfinale".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) çeyrek finalde$/, m => "$1 im Viertelfinale".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) yarı finalde$/, m => "$1 im Halbfinale".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) finalde$/, m => "$1 im Finale".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Finalde (.+) karşısında$/, m => "Finale gegen $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) karşısında$/, m => "gegen $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) transferini bitirdi$/, m => "$1 verpflichtet $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) ile anlaştı$/, m => "$1 holt $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) yeni sahibini buldu: (.+)$/, m => "$1 hat einen neuen Besitzer: $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) satışa çıktı$/, m => "$1 steht zum Verkauf".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Zirve el değiştirdi: (.+) lider$/, m => "Wechsel an der Spitze: $1 führt".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) zirvede$/, m => "$1 an der Spitze".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) şampiyon oldu$/, m => "$1 ist Meister".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) (\d+)–(\d+) (.+)$/, m => "$1 $2–$3 $4".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();

/* ─── 752 · CSC News: röportaj, krallık, ligler, yarışlar, federasyon, sezon sonu ─── */
Object.assign(window.I18N.de, {
  "KRALLIK": "BESTENLISTE",
  "SEZON SONU": "SAISONENDE",
  "TOPLULUK": "COMMUNITY",
  "Özel röportaj": "Exklusiv-Interview",
  "Oylama 3 gün sürecek": "Die Abstimmung dauert 3 Tage",
  "ort.": "Ø",
  "enerji": "Energie",
  "Liglerde zirve yarışı": "Titelrennen in den Ligen",
  "Alt liglerde liderler": "Spitzenreiter der unteren Ligen",
  "Süper Lig liderleri": "Tabellenführer der ersten Ligen",
  "Alt ligler": "Untere Ligen",
  "YENİ LİDER": "NEU VORN",
  "Kura çekildi": "Auslosung erfolgt",
  "EURO Cup grupları belli oldu": "Die EURO-Cup-Gruppen stehen fest",
  "İLK 3": "TOP 3",
  "İlk 3": "Top 3",
  "Haftalık yarışta liderler": "Spitzenreiter der Wochenrennen",
  "Haftanın kazananları belli oldu": "Die Wochensieger stehen fest",
  "AVRUPA'YA GİDENLER": "NACH EUROPA",
  "YÜKSELENLER": "AUFSTEIGER",
  "DÜŞENLER": "ABSTEIGER",
  "Soyunma odasına ilk adımını attın. Aklından neler geçiyor?": "Du hast gerade zum ersten Mal die Kabine betreten. Was geht dir durch den Kopf?",
  "İmzayı attığım an tüylerim diken diken oldu. Bir an önce sahaya çıkmak istiyorum.": "Als ich unterschrieben habe, hatte ich Gänsehaut. Ich will so schnell wie möglich auf den Platz.",
  "Kendimi evimde gibi hissediyorum. Takım arkadaşlarım beni çok sıcak karşıladı.": "Ich fühle mich wie zu Hause. Meine Mitspieler haben mich sehr herzlich empfangen.",
  "Bu transfer kariyerimin dönüm noktası. Bana güvenenleri mahcup etmeyeceğim.": "Dieser Wechsel ist ein Wendepunkt in meiner Karriere. Ich werde niemanden enttäuschen, der an mich glaubt.",
  "Görüşmeler başladığında hiç tereddüt etmedim. Kalbim zaten buradaydı.": "Als die Gespräche begannen, habe ich keine Sekunde gezögert. Mein Herz war schon hier.",
  "Hayalim gerçek oldu. Bu armayı göğsümde taşımak için çok çalıştım.": "Mein Traum ist wahr geworden. Ich habe hart gearbeitet, um dieses Wappen auf der Brust zu tragen.",
  "Atmosfer inanılmaz. Daha ilk günden kazanma hırsını hissettim.": "Die Atmosphäre ist unglaublich. Schon am ersten Tag habe ich den Siegeshunger gespürt.",
  "Bu formayı giymek büyük sorumluluk. Hazırım ve çok istekliyim.": "Dieses Trikot zu tragen ist eine große Verantwortung. Ich bin bereit und hochmotiviert.",
  "Buraya geldiğim için çok heyecanlıyım": "Ich freue mich riesig, hier zu sein",
  "İmzayı attığım an tüylerim diken diken oldu": "Als ich unterschrieben habe, hatte ich Gänsehaut",
  "Kendimi evimde gibi hissediyorum": "Ich fühle mich wie zu Hause",
  "Bu transfer kariyerimin dönüm noktası": "Dieser Wechsel ist ein Wendepunkt in meiner Karriere",
  "Görüşmeler başladığında hiç tereddüt etmedim": "Als die Gespräche begannen, habe ich keine Sekunde gezögert",
  "Hayalim gerçek oldu": "Mein Traum ist wahr geworden",
  "Atmosfer inanılmaz": "Die Atmosphäre ist unglaublich",
  "Bu formayı giymek büyük sorumluluk": "Dieses Trikot zu tragen ist eine große Verantwortung",
  "Taraftarlar senden gol bekliyor. Bu baskı seni etkiler mi?": "Die Fans erwarten Tore von dir. Macht dir dieser Druck etwas aus?",
  "Baskı beni besler. Ceza sahası dünyada en mutlu olduğum yer.": "Druck treibt mich an. Im Strafraum bin ich am glücklichsten.",
  "Gol atmak benim işim. Her maçta fileleri sarsmak için sahada olacağım.": "Tore schießen ist mein Job. In jedem Spiel will ich das Netz zappeln lassen.",
  "Gol krallığı yarışında iddialı mısın?": "Willst du Torschützenkönig werden?",
  "Rakam vermek istemem ama krallık yarışında adımı sık sık duyacaksınız.": "Ich nenne keine Zahl, aber im Rennen um die Torjägerkrone werdet ihr oft von mir hören.",
  "Takım kazansın yeter. Ama gol tacını da çok isterim.": "Hauptsache, die Mannschaft gewinnt. Aber die Torjägerkrone hätte ich auch gern.",
  "Orta sahada nasıl bir rol üstleneceksin?": "Welche Rolle wirst du im Mittelfeld übernehmen?",
  "Topu ayağımda tutup oyunun temposunu belirlemek istiyorum.": "Ich will den Ball halten und das Tempo des Spiels bestimmen.",
  "Hem savunmaya yardım edip hem de ileride fark yaratacağım.": "Ich werde hinten aushelfen und vorne den Unterschied machen.",
  "Oyunu yönlendirmeyi mi, gol atmayı mı seversin?": "Lenkst du lieber das Spiel oder schießt du lieber Tore?",
  "Oyunu kurmayı ve arkadaşlarımı gole hazırlamayı seviyorum. Bir asist benim için gol kadar değerli.": "Ich baue gern das Spiel auf und bereite Tore vor. Eine Vorlage ist mir so viel wert wie ein Tor.",
  "İkisini de. Ama en çok, attığımız her golde payım olmasını seviyorum.": "Beides. Aber am meisten liebe ich es, an jedem unserer Tore beteiligt zu sein.",
  "Savunmaya ne katacaksın?": "Was bringst du der Abwehr?",
  "Benim için en güzel skor, kalemizi gole kapattığımız maçtır.": "Das schönste Ergebnis ist für mich ein Spiel ohne Gegentor.",
  "Hava toplarında güçlüyüm. Duran toplarda gol de atarım, sürpriz yapabilirim.": "Ich bin kopfballstark. Bei Standards treffe ich auch, ich kann überraschen.",
  "Rakip forvetlere bir mesajın var mı?": "Hast du eine Botschaft an die gegnerischen Stürmer?",
  "Her ikili mücadeleye son topmuş gibi gireceğim. Kolay geçit yok.": "Ich gehe in jeden Zweikampf, als wäre es der letzte Ball. Hier kommt keiner leicht durch.",
  "Benim bölgemden geçmek isteyen iki kere düşünsün.": "Wer an mir vorbei will, sollte es sich zweimal überlegen.",
  "Kaleyi sana emanet ediyorlar. Hazır mısın?": "Man vertraut dir das Tor an. Bist du bereit?",
  "Eldivenlerimi giydim bile. Rakip forvetler işlerinin zor olduğunu bilsin.": "Die Handschuhe habe ich schon an. Die gegnerischen Stürmer sollen wissen, dass es schwer wird.",
  "Hazırım. Kalesini gole kapatan bir kaleci olarak hatırlanmak istiyorum.": "Ich bin bereit. Ich will als Torwart in Erinnerung bleiben, der zu null spielt.",
  "Bir kaleci için en önemli şey nedir?": "Was ist für einen Torwart am wichtigsten?",
  "Sakin kalmak. Konuşmayı kurtarışlarıma bırakıyorum.": "Ruhig bleiben. Meine Paraden sollen für mich sprechen.",
  "Konsantrasyon. Doksan dakika boyunca tek bir an bile kopmamak.": "Konzentration. Neunzig Minuten lang keinen Moment abschalten.",
  "Orada çok şey öğrendim. Şimdi bunu yeni takımımda sahaya yansıtacağım.": "Ich habe dort viel gelernt. Jetzt zeige ich das bei meinem neuen Team auf dem Platz.",
  "Bir süredir takımsızdın. Bu süreç nasıl geçti?": "Du warst eine Weile vereinslos. Wie war diese Zeit?",
  "Her gün antrenman yaptım, formumu korudum. Doğru teklifi bekliyordum ve geldi.": "Ich habe jeden Tag trainiert und mich fit gehalten. Ich habe auf das richtige Angebot gewartet – und es kam.",
  "Sabırlı oldum. Şimdi o sabrın karşılığını sahada vereceğim.": "Ich war geduldig. Jetzt zahle ich das auf dem Platz zurück.",
  "Bedel sadece bir rakam. Sahada bunun karşılığını fazlasıyla vereceğim.": "Die Ablöse ist nur eine Zahl. Auf dem Platz zahle ich sie mehr als zurück.",
  "Bana duyulan güven beni motive ediyor. Cevabımı sahada vereceğim.": "Das Vertrauen in mich motiviert mich. Meine Antwort gebe ich auf dem Platz.",
  "Bu sezon hedefin ne?": "Was ist dein Ziel in dieser Saison?",
  "Taraftarlara bir mesajın var mı?": "Hast du eine Botschaft an die Fans?",
  "Sezon sonunda nerede olmak istiyorsun?": "Wo willst du am Saisonende stehen?",
  "Hedefimiz şampiyonluk. Zirveden başka yere bakmıyoruz.": "Unser Ziel ist die Meisterschaft. Wir schauen nur nach ganz oben.",
  "Önce takıma uyum sağlamak, sonra kupaları kaldırmak istiyorum.": "Erst will ich mich ins Team einfügen, dann Pokale holen.",
  "Bu takımı üst lige taşımak için geldim. Sezon sonunda birlikte kutlayacağız.": "Ich bin gekommen, um mit diesem Team aufzusteigen. Am Saisonende feiern wir zusammen.",
  "Her maçı final gibi oynayıp ligi zirvede bitirmek istiyoruz.": "Wir wollen jedes Spiel wie ein Finale angehen und die Liga als Erster beenden.",
  "Avrupa'da da adımızdan söz ettirmek istiyoruz. Kupaya kadar yürüyebiliriz.": "Wir wollen auch in Europa von uns reden machen. Wir können bis zum Pokal marschieren.",
  "Tribünler bizi ittikçe sahada daha çok koşacağız. Hep birlikte başaracağız.": "Je mehr uns die Tribünen pushen, desto mehr laufen wir. Gemeinsam schaffen wir es.",
  "Bizi yalnız bırakmasınlar. Onların sesi bizim en büyük gücümüz.": "Lasst uns nicht allein. Ihre Stimme ist unsere größte Stärke.",
  "Formamı terletmeden sahadan çıkmayacağım. Bunu herkes bilsin.": "Ich verlasse den Platz nie, ohne für dieses Trikot geschwitzt zu haben. Das sollen alle wissen.",
  "HAFTANIN YILDIZI": "SPIELER DER WOCHE",
  "ANTRENMAN YILDIZI": "TRAININGSSTAR",
  "PENALTI USTASI": "ELFMETER-MEISTER"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.de, x)) ? window.I18N.de[x] : x;
  window.I18N_PATTERNS.de.unshift(
  [/^“(.+)”$/, m => "„$1“".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+): “(.+)”$/, m => "$1: „$2“".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) formasıyla ilk röportajın\. Nasıl hissediyorsun\?$/, m => "Dein erstes Interview im Trikot von $1. Wie fühlst du dich?".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Hoş geldin (.+)\. İmzayı attıktan sonra ilk hislerin neler\?$/, m => "Willkommen, $1. Wie hast du dich nach der Unterschrift gefühlt?".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), transferin günün en çok konuşulan haberi oldu\. Ne dersin\?$/, m => "$1, dein Wechsel ist das Gesprächsthema des Tages. Was sagst du dazu?".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Buraya geldiğim için çok heyecanlıyım\. (.+) formasını giymek benim için büyük bir onur\.$/, m => "Ich freue mich riesig, hier zu sein. Das Trikot von $1 zu tragen, ist eine große Ehre für mich.".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) ile yollarını ayırmak zor oldu mu\?$/, m => "War der Abschied von $1 schwer?".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) ailesine her şey için teşekkür ederim\. Ama yeni bir sayfa açma zamanıydı\.$/, m => "Ich danke allen bei $1 für alles. Aber es war Zeit für ein neues Kapitel.".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Bonservis bedelin (.+)\. Bu rakam üzerinde baskı yaratıyor mu\?$/, m => "Deine Ablöse betrug $1. Setzt dich diese Summe unter Druck?".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) seriye bağladı: (\d+) maçtır kazanıyor$/, m => "$1 in Serie: $2 Siege am Stück".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) (\d+) maçtır kazanamıyor$/, m => "$1 seit $2 Spielen sieglos".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(\d+)\. sıra$/, m => "Platz $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Federasyonun yeni başkanı (.+)$/, m => "Neuer Verbandspräsident: $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) Federasyonu'nun yeni başkanı (.+)$/, m => "Neuer Verbandspräsident in $1: $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Federasyon seçimi başladı: (\d+) aday$/, m => "Verbandswahl läuft: $1 Kandidaten".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) Federasyonu'nda seçim başladı: (\d+) aday$/, m => "Verbandswahl in $1: $2 Kandidaten".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^%(\d+) oyla seçildi$/, m => "Mit $1 % der Stimmen gewählt".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) gol krallığında zirvede$/, m => "$1 führt die Torjägerliste an".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) ve (.+)'[dt][ae] zirve değişti$/, m => "Führungswechsel: $1 und $2".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+)'[dt][ae] zirve değişti$/, m => "Führungswechsel: $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(\d+) ligde zirve değişti$/, m => "Führungswechsel in $1 Ligen".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(\d+) ülkede zirve değişti$/, m => "Führungswechsel in $1 Ländern".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+)'n?[ıiuü]n EURO Cup grubu belli oldu$/, m => "EURO-Cup-Gruppe steht fest: $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^GRUP ([A-H])$/, m => "GRUPPE $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Haftalık yarışlarda (.+)'n?[ıiuü]n en iyileri$/, m => "Wochenrennen – die Besten: $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) · İlk 3$/, m => "$1 · Top 3".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+)'[dt][ae] sezon tamamlandı$/, m => "Die Saison in der $1 ist vorbei".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 754 · CSC News: manşetteki Avrupa kupaları tablosu ─── */
Object.assign(window.I18N.de, {
  "Grup aşamasında": "Gruppenphase",
  "Play-Off 2. turunda": "Play-off-Runde 2",
  "Son 16'da": "Achtelfinale",
  "Çeyrek finalde": "Viertelfinale",
  "Yarı finalde": "Halbfinale",
  "Finalde": "Im Finale",
  "Elendi": "Ausgeschieden"
});
/* ─── 755 · CSC News: özel haber (kulüp satın alma) ─── */
Object.assign(window.I18N.de, {
  "ÖZEL HABER": "EXKLUSIV",
  "Kulüp satışı": "Vereinsverkauf",
  "YENİ SAHİBİ": "NEUER BESITZER"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.de, x)) ? window.I18N.de[x] : x;
  window.I18N_PATTERNS.de.unshift(
  [/^(\d+) kulübün yeni sahibi belli oldu$/, m => "$1 Vereine haben neue Besitzer".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+)'n?[ıiuü]n yeni sahibi belli oldu$/, m => "Neuer Besitzer für $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 756 · Haftanın Yıldızı: en az 5 maç kuralı ─── */
Object.assign(window.I18N.de, {
  "Bir hafta boyunca oynadığın tüm maçların (lig, kupa ve milli) reyting ortalaması alınır.": "Gewertet wird der Notendurchschnitt aller Spiele, die du in einer Woche bestreitest (Liga, Pokal und Nationalteam).",
  "Sıralamaya girmek için haftada en az 5 maç oynaman gerekir.": "Für die Wertung brauchst du mindestens 5 Spiele in der Woche.",
  "Hafta başında bu sayı, tamamlanan lig günü kadardır.": "Zu Wochenbeginn entspricht die Mindestzahl den bereits gespielten Ligatagen.",
  "Maç kaçırma — 5 maçı tamamlamadan sıralamaya giremezsin.": "Lass keine Spiele aus — ohne 5 Spiele kommst du nicht in die Wertung."
});
/* ─── 759 · Başarım mesajı detayı ─── */
Object.assign(window.I18N.de, {
  "Toplam ödül": "Gesamtbelohnung"
});
/* ─── 760 · Enerji ürünleri ─── */
Object.assign(window.I18N.de, {
  "Antrenmanı güçlendirir": "Verstärkt dein Training",
  "Enerji İçeceği": "Energydrink",
  "Tavuklu Pilav": "Hähnchen-Reis",
  "Donut": "Donut",
  "Antrenman süresini kısaltır": "Verkürzt die Trainingszeit",
  "Yetenek puanını artırır": "Erhöht die Fähigkeitspunkte",
  "Antrenman XP’sini artırır": "Erhöht die Trainings-XP",
  "Yeşil Şimşek": "Grüner Blitz",
  "Mavi Şimşek": "Blauer Blitz",
  "Altın Şimşek": "Goldener Blitz",
  "Bol Tavuklu": "Extra Hähnchen",
  "Izgara Tavuklu": "Gegrilltes Hähnchen",
  "Çilekli": "Erdbeere",
  "Çikolatalı": "Schokolade",
  "Böğürtlenli": "Brombeere",
  "Uzat": "Verlängern",
  "7 gün geçerli": "7 Tage gültig",
  "Süre dolunca ürün slottan kalkar, etkisi de biter": "Nach Ablauf verlässt das Produkt den Slot und die Wirkung endet",
  "Alınca hemen takılır": "Wird beim Kauf sofort eingesetzt",
  "Süre, yetenek ve XP slotları aynı antrenmanda birlikte çalışır": "Zeit-, Fähigkeits- und XP-Slot wirken im selben Training zusammen",
  "Aynı ürün süreyi uzatır": "Dasselbe Produkt verlängert die Laufzeit",
  "Başka model alırsan yenisi hemen geçer, eskisinin kalan süresi silinir": "Ein anderes Modell ersetzt es sofort, die Restzeit des alten verfällt",
  "7 günlük ürün": "7-Tage-Produkt",
  "Yeni bitiş": "Neues Ende",
  "Elmasın": "Deine Diamanten",
  "Aktif ürünün süresi 7 gün uzar": "Dein aktives Produkt wird um 7 Tage verlängert",
  "Mevcut ürün slottan kalkar, kalan süresi silinir": "Dein aktuelles Produkt verlässt den Slot, die Restzeit verfällt",
  "Alır almaz slotuna takılır, 7 gün sonra etkisiyle birlikte kalkar": "Wird sofort eingesetzt und nach 7 Tagen samt Wirkung entfernt",
  "En fazla 4 hafta ileriye uzatabilirsin": "Du kannst höchstens 4 Wochen im Voraus verlängern",
  "Süreyi uzat": "Verlängern",
  "Elmas yetersiz": "Nicht genug Diamanten",
  "Bu ürün şu an satışta değil": "Dieses Produkt ist gerade nicht erhältlich",
  "Süre 7 gün uzatıldı": "Um 7 Tage verlängert",
  "Enerji slota takıldı": "Energie eingesetzt"
});
/* ─── 762 · Enerji ürün bilgisi ─── */
Object.assign(window.I18N.de, {
  "Antrenmanların daha kısa sürer": "Deine Trainings dauern kürzer",
  "Antrenmandan kazandığın yetenek puanı artar": "Du bekommst mehr Fähigkeitspunkte aus dem Training",
  "Antrenmandan kazandığın XP artar": "Du bekommst mehr XP aus dem Training"
});
/* ─── 763 · Antrenman üst alanı ─── */
Object.assign(window.I18N.de, {
  "Enerjiyi değiştir": "Energie wechseln",
  "Şu an kullanıyorsun": "Aktuell aktiv",
  "Değiştirmek istediğine emin misin?": "Möchtest du wirklich wechseln?",
  "Eski enerjinin etkisi ve kalan süresi biter": "Wirkung und Restzeit der alten Energie enden"
});
/* ─── 767 · Federasyon yardımcıları ─── */
Object.assign(window.I18N.de, {
  "Federasyon Yardımcıları": "Verbandsvertreter",
  "Federasyon Yardımcısı Ata": "Verbandsvertreter ernennen",
  "Ata": "Ernennen",
  "Atanabilecek üye yok.": "Kein Mitglied kann ernannt werden.",
  "Yardımcıları başkan, federasyon üyesi kaptanlar arasından seçer (en fazla 3).": "Der Präsident wählt die Verbandsvertreter aus den Kapitänen der Mitgliedsklubs (höchstens 3).",
  "Yardımcıyı yalnız başkan atar": "Nur der Präsident ernennt Verbandsvertreter",
  "Bu kişi federasyon üyesi değil": "Diese Person ist kein Verbandsmitglied",
  "Kaydedilemedi, tekrar dene": "Speichern fehlgeschlagen, versuch es erneut",
  "Federasyon yardımcısı atandı": "Verbandsvertreter ernannt",
  "Yardımcılıktan çıkarıldı": "Als Verbandsvertreter entfernt",
  "Yardımcılıktan Çıkar": "Verbandsvertreter entfernen",
  "Federasyon yardımcılığından çıkarılsın mı?": "Als Verbandsvertreter entfernen?",
  "Kadrodan en fazla 3 milli takım yardımcısı seçer": "Wählt bis zu 3 Co-Trainer aus dem Kader",
  "Üyelerden en fazla 3 federasyon yardımcısı seçer": "Wählt bis zu 3 Verbandsvertreter aus den Mitgliedern",
  "En fazla 3 · başkan, üyelerden seçer": "Höchstens 3 · vom Präsidenten aus den Mitgliedern gewählt",
  "Federasyon yönetiminde yer alır": "Gehört zur Verbandsführung",
  "Üye hakları sürer (oy, adaylık)": "Behält Mitgliedsrechte (Stimme, Kandidatur)",
  "Bu görevle milli takıma karışamaz": "Darf in dieser Rolle nicht in die Nationalmannschaft eingreifen",
  "Milli Takım Yardımcısı": "Co-Trainer der Nationalmannschaft",
  "En fazla 3 · başkan, kadrodan seçer": "Höchstens 3 · vom Präsidenten aus dem Kader gewählt",
  "Federasyon yardımcısı sayılmaz": "Zählt nicht als Verbandsvertreter"
});
/* ─── 771 · Futbolcu Odası: Milli forma ─── */
Object.assign(window.I18N.de, {
  "Milli": "Nat."
});
/* ─── 773 · CSC News: milli takıma çağrılanlar ─── */
Object.assign(window.I18N.de, {
  "Milli takım kadrosu": "Nationalkader",
  "Milli takımlar": "Nationalteams"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.de, x)) ? window.I18N.de[x] : x;
  window.I18N_PATTERNS.de.unshift(
  [/^(.+) ve (.+) milli takıma çağrıldı$/, m => "$1 und $2 für die Nationalmannschaft nominiert".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) milli takımına çağrıldı$/, m => "$2 nominiert $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) milli takıma çağrıldı$/, m => "$1 für die Nationalmannschaft nominiert".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Milli takıma (\d+) yeni isim$/, m => "$1 neue Namen im Nationalkader".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Milli takımlara (\d+) yeni isim$/, m => "$1 neue Namen in den Nationalteams".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) milli takımına (\d+) yeni isim$/, m => "$2 neue Namen im Kader von $1".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 774 · Antrenman bitince bildirim ─── */
Object.assign(window.I18N.de, {
  "Antrenman bitince": "Training beendet"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.de, x)) ? window.I18N.de[x] : x;
  window.I18N_PATTERNS.de.unshift(
  [/^(.+) antrenmanın bitti\. Puanlarını topla!$/, m => "Training „$1“ ist fertig. Hol dir deine Punkte!".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 776 · CSC News: canlı maçlar ─── */
Object.assign(window.I18N.de, {
  "İY": "HZ",
  "ELİ": "ELI"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.de, x)) ? window.I18N.de[x] : x;
  window.I18N_PATTERNS.de.unshift(
  [/^UZT (\d+)'$/, m => "Verl. $1'".replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 778 · Toplu antrenman bildirimi ─── */
window.I18N_PATTERNS.de.unshift(
  [/^(\d+) antrenmanın bitti\. Puanlarını topla!$/, m => "$1 Trainings sind fertig. Hol dir deine Punkte!".replace(/\$(\d)/g, (_, n) => m[+n])]
);
/* ─── 782 · CSC News maç haberleri ─── */
Object.assign(window.I18N.de, {
  "İLK MAÇ": "HINSPIEL",
  "İlk maç": "Hinspiel",
  "Rövanş": "Rückspiel"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.de, x)) ? window.I18N.de[x] : x;
  const T = {"son 32 ilk": "im Sechzehntelfinal-Hinspiel", "son 16 ilk": "im Achtelfinal-Hinspiel", "çeyrek final ilk": "im Viertelfinal-Hinspiel", "yarı final ilk": "im Halbfinal-Hinspiel", "grup": "im Gruppenspiel"};
  window.I18N_PATTERNS.de.unshift(
  [/^Lider (.+), (.+) karşısında (\d+)–(\d+) yenildi$/, m => "Tabellenführer $1 verliert $3–$4 gegen $2".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Lider (.+), (.+) ile (\d+)–(\d+) berabere kaldı$/, m => "Tabellenführer $1 kommt gegen $2 nicht über ein $3–$4 hinaus".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Zirve maçında (.+), (.+) karşısında (\d+)–(\d+) kazandı$/, m => "Spitzenspiel: $1 schlägt $2 $3–$4".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Zirve maçında (.+) ile (.+) (\d+)–(\d+) berabere$/, m => "Spitzenspiel: $1 und $2 trennen sich $3–$4".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^Sürpriz sonuç: (.+), (.+) karşısında (\d+)–(\d+) kazandı$/, m => "Überraschung: $1 schlägt $2 $3–$4".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) karşısında (\d+)–(\d+) farklı kazandı$/, m => "$1 fegt $2 mit $3–$4 vom Platz".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (son 32 ilk|son 16 ilk|çeyrek final ilk|yarı final ilk|grup) maçında (.+) karşısında (\d+)–(\d+) kazandı$/, m => "$1 schlägt $3 {T} $4–$5".replace('{T}', (T[m[2]] || m[2])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (son 32 ilk|son 16 ilk|çeyrek final ilk|yarı final ilk|grup) maçında (.+) karşısında (\d+)–(\d+) yenildi$/, m => "$1 verliert {T} $4–$5 gegen $3".replace('{T}', (T[m[2]] || m[2])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) ile (.+), (son 32 ilk|son 16 ilk|çeyrek final ilk|yarı final ilk|grup) maçında (\d+)–(\d+) berabere kaldı$/, m => "$1 und $2 trennen sich {T} $4–$5".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+) ile (.+) (\d+)–(\d+) berabere kaldı$/, m => "$1 und $2 trennen sich $3–$4".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) karşısında (\d+)–(\d+) kazandı$/, m => "$1 schlägt $2 $3–$4".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))],
  [/^(.+), (.+) karşısında (\d+)–(\d+) yenildi$/, m => "$1 verliert $3–$4 gegen $2".replace('{T}', (T[m[3]] || m[3])).replace(/\$(\d)/g, (_, n) => _ad(m[+n]))]
  );
})();
/* ─── 784 · Beğeni ─── */
Object.assign(window.I18N.de, {
  "Biraz yavaş, birazdan tekrar dene": "Etwas langsamer, versuch es gleich nochmal"
});
/* ─── 787 · CSC News federasyon ─── */
Object.assign(window.I18N.de, {
  "Federasyon seçimleri başladı": "Die Verbandswahlen haben begonnen",
  "ADAY": "KANDIDATEN",
  "ÜLKE": "LÄNDER"
});
/* ─── 800 · Yönetim mesajı konuları ─── */
Object.assign(window.I18N.de, {
  "Uyarı": "Warnung",
  "İkaz": "Verwarnung",
  "Tebrik": "Glückwunsch",
  "Kampanya": "Aktion",
  "Güncelleme": "Update",
  "Bilgilendirme": "Info"
});
/* ─── 803 · Kullanıcı adıyla kayıt / giriş · e-posta ekle · giriş ekranı destek ─── */
Object.assign(window.I18N.de, {
  "Kullanıcı Adı veya E-posta": "Benutzername oder E-Mail",
  "kullaniciadi": "benutzername",
  "veya": "oder",
  "Bu kullanıcı adı alınmış": "Dieser Benutzername ist vergeben",
  "{k} daha önce alınmış.": "{k} ist bereits vergeben.",
  "{k} ile devam edebilir ya da düzenleyebilirsin.": "Du kannst mit {k} fortfahren oder ihn ändern.",
  "Başka bir kullanıcı adı yaz.": "Wähle einen anderen Benutzernamen.",
  "{k} ile devam et": "Weiter mit {k}",
  "Düzenle": "Ändern",
  "Kullanıcı adı ve şifre gerekli.": "Benutzername und Passwort erforderlich.",
  "Bu hesap Google ile açılmış. \"Google ile Giriş Yap\"a bas.": "Dieses Konto wurde mit Google erstellt. Tippe auf \"Mit Google anmelden\".",
  "Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar dene.": "Zu viele Versuche. Versuche es in ein paar Minuten erneut.",
  "Kullanıcı adı veya şifre hatalı.": "Benutzername oder Passwort falsch.",
  "Bağlantı hatası. Tekrar dene.": "Verbindungsfehler. Versuche es erneut.",
  "Kullanıcı adı / e-posta veya şifre hatalı.": "Benutzername / E-Mail oder Passwort falsch.",
  "E-posta adresin henüz onaylanmadı.": "Deine E-Mail-Adresse wurde noch nicht bestätigt.",
  "Bu e-posta ile zaten bir hesap var. Giriş Yap sekmesinden gir.": "Mit dieser E-Mail gibt es bereits ein Konto. Melde dich im Tab Anmelden an.",
  "Ad ve kullanıcı adı gerekli.": "Name und Benutzername erforderlich.",
  "E-posta ekle": "E-Mail hinzufügen",
  "E-postanı değiştir": "E-Mail ändern",
  "Şifreni unutursan sıfırlama bağlantısı bu adrese gelir.": "Wenn du dein Passwort vergisst, kommt der Link zum Zurücksetzen an diese Adresse.",
  "Bu e-posta başka bir hesapta kullanılıyor.": "Diese E-Mail wird von einem anderen Konto verwendet.",
  "E-posta kaydedildi.": "E-Mail gespeichert.",
  "Ekle ›": "Hinzufügen ›",
  "Hesap oluşturuldu ama oyuncu kaydın hazırlanamadı. Birkaç saniye sonra aynı kullanıcı adıyla GİRİŞ YAP. Sorun sürerse destekle iletişime geç.": "Dein Konto wurde erstellt, aber dein Spielerprofil konnte nicht vorbereitet werden. MELDE DICH in ein paar Sekunden mit demselben Benutzernamen AN. Wenn das Problem bleibt, kontaktiere den Support.",
  "Sıfırlama bağlantısı hesabına eklediğin e-postaya gönderilir. E-posta adresini yazıp tekrar bas. E-posta eklemediysen Destek'ten bize yaz.": "Der Link zum Zurücksetzen wird an die E-Mail gesendet, die du deinem Konto hinzugefügt hast. Gib diese E-Mail-Adresse ein und tippe erneut. Wenn du keine E-Mail hinzugefügt hast, schreib uns über Support.",
  "Bu e-posta bir hesaba ekliyse sıfırlama bağlantısı gönderildi. Gelen kutunu ve spam klasörünü kontrol et.": "Wenn diese E-Mail mit einem Konto verknüpft ist, wurde ein Link zum Zurücksetzen gesendet. Prüfe deinen Posteingang und Spam-Ordner.",
  "Hesabına giremiyorsan yaz, ekibimiz ilgilensin.": "Du kommst nicht in dein Konto? Schreib uns, unser Team hilft dir.",
  "Sorununu yaz": "Beschreibe dein Problem",
  "Adını ve soyadını yaz.": "Gib deinen Vor- und Nachnamen ein.",
  "Sorununu biraz daha ayrıntılı yaz.": "Beschreibe dein Problem bitte etwas genauer.",
  "Çok fazla talep gönderildi. Daha sonra tekrar dene.": "Zu viele Anfragen gesendet. Versuche es später erneut.",
  "Gönderilemedi. Bağlantını kontrol edip tekrar dene.": "Senden fehlgeschlagen. Prüfe deine Verbindung und versuche es erneut.",
  "Talebin iletildi": "Anfrage gesendet",
  "Ekibimiz en kısa sürede ilgilenecek.": "Unser Team kümmert sich so schnell wie möglich darum."
});
window.I18N_PATTERNS.de.push(
  [/^Giriş hatası: (.+)$/, m => "Anmeldefehler: " + (window.I18N.de[m[1]] || m[1])],
  [/^Kayıt hatası: (.+)$/, m => "Registrierungsfehler: " + (window.I18N.de[m[1]] || m[1])],
  [/^(\S+@\S+) adresine bir onay bağlantısı gönderildi\. Bağlantıya basınca e-postan kaydedilir\.$/, "Ein Bestätigungslink wurde an $1 gesendet. Sobald du darauf tippst, wird deine E-Mail gespeichert."]
);
/* ─── 809 · Kampanyalar ─── */
Object.assign(window.I18N.de, {
  "indirim": "Rabatt",
  "Kampanyada": "Im Angebot",
  "Kampanya sona erdi": "Aktion beendet"
});
/* ─── 810 · Kayıt akışı ─── */
Object.assign(window.I18N.de, {
  "Hesabını Oluştur": "Erstelle dein Konto",
  "Avatarını Seç": "Wähle deinen Avatar",
  "Mevkini Seç": "Wähle deine Position",
  "Futbolcu Kartın": "Deine Spielerkarte",
  "Zaten bir hesabım var": "Ich habe schon ein Konto",
  "Futbolcu İsmi": "Spielername",
  "Futbolcu ismin": "Dein Spielername",
  "Kullanıcı adı yaz": "Benutzernamen eingeben",
  "En az 3 karakter": "Mindestens 3 Zeichen",
  "Yalnız harf, rakam ve . _ -": "Nur Buchstaben, Zahlen und . _ -",
  "Şifre çok uzun": "Passwort ist zu lang",
  "Futbolcu ismini yaz": "Gib deinen Spielernamen ein",
  "Yalnız harf kullan": "Nur Buchstaben verwenden",
  "En fazla 3 kelime": "Höchstens 3 Wörter",
  "Her kelime en az 2 harf": "Mindestens 2 Buchstaben pro Wort",
  "Uyruk seç": "Wähle eine Nationalität"
});
/* ─── 812 · Uyruk seçimi ─── */
Object.assign(window.I18N.de, {
  "Önerilen": "Vorgeschlagen",
  "Sonuç yok": "Keine Ergebnisse"
});
/* ─── 821 · Milli takım sıralaması ─── */
Object.assign(window.I18N.de, {
  "Başarı Puanı": "Erfolgspunkte",
  "🌐 Milli Takım Sıralaması — kadronun yetenek ortalaması": "🌐 Nationalmannschafts-Rangliste — durchschnittliche Fähigkeit des Kaders",
  "Milli Takımlar": "Nationalmannschaften",
  "Ülkeler": "Länder"
});
/* ─── 822 · Sıralamalar ─── */
Object.assign(window.I18N.de, {
  "En İyi 50 Oyuncu — yetenek puanına göre": "Top 50 Spieler — nach Fähigkeitswert",
  "En İyi 50 Oyuncu — seviye (level) sırasıyla": "Top 50 Spieler — nach Level",
  "En İyi 50 Takım — küresel sıralama": "Top 50 Teams — weltweite Rangliste",
  "Milli Takım Sıralaması — EURO National Cup performansı": "Nationalmannschafts-Rangliste — Leistung im EURO National Cup",
  "Milli Takım Sıralaması — kadronun yetenek ortalaması": "Nationalmannschafts-Rangliste — durchschnittliche Fähigkeit des Kaders",
  "Ülke Puanı — 1. ve 2. kademe + Avrupa kupaları · son 5 sezon": "Länderpunkte — 1. & 2. Spielklasse + Europapokale · letzte 5 Saisons"
});
/* ─── 824 · Federasyon başkanı ataması (yönetim) ─── */
Object.assign(window.I18N.de, {
  "Federasyon Başkanı Oldun": "Du bist Verbandspräsident",
  "• Bir sonraki seçime kadar görevdesin.": "• Du bleibst bis zur nächsten Wahl im Amt."
});
window.I18N_PATTERNS.de.push(
  [/^(.+?) federasyon başkanlığına atandın\. 🏛️$/, m => 'Du wurdest zum Präsidenten des Verbands ' + (typeof window.T === 'function' ? window.T(m[1]) : m[1]) + ' ernannt. 🏛️']
);
/* ─── 828 · Katılma isteği: ilk karar geçerli (kaptan + yardımcılar) ─── */
Object.assign(window.I18N.de, {
  "Zaten Onaylandı": "Bereits angenommen",
  "Zaten Reddedildi": "Bereits abgelehnt",
  "Bu isteğe başka bir yönetici karar verdi.": "Ein anderer Teamleiter hat über diese Anfrage bereits entschieden."
});
window.I18N_PATTERNS.de.push(
  [/^(.+?) senden önce karar verdi\.$/, '$1 hat vor dir entschieden.']
);
/* ─── 829 · Transfer › Scout ─── */
Object.assign(window.I18N.de, {
  "Scout": "Scout",
  "Mevkileri seç, scout'unu gönder.": "Positionen wählen, Scout losschicken.",
  "Ligi seç, scout sana uygun takımı bulsun.": "Liga wählen, dein Scout findet ein passendes Team.",
  "Son rapor": "Letzter Bericht",
  "Aradığın mevkiler": "Gesuchte Positionen",
  "Aradığın lig": "Gesuchte Liga",
  "Ülkemde": "Mein Land",
  "Tüm dünya": "Ganze Welt",
  "Ücretsiz bot oyuncular": "Kostenlose Bot-Spieler",
  "Gözüm keskindir, sana bir isim getiririm.": "Ich habe ein scharfes Auge – ich bringe dir einen Namen.",
  "Sana uygun bir kulüp bulurum, söz.": "Ich finde einen passenden Verein für dich, versprochen.",
  "Aradığın oyuncuyu bulmak için George yanında.": "George hilft dir, den gesuchten Spieler zu finden.",
  "Aradığın takımı bulmak için George yanında.": "George hilft dir, das gesuchte Team zu finden.",
  "Jose bulamıyorsa, o oyuncu yok demektir.": "Wenn Jose ihn nicht findet, gibt es diesen Spieler nicht.",
  "Jose bulamıyorsa, o takım yok demektir.": "Wenn Jose es nicht findet, gibt es dieses Team nicht.",
  "Bu oyuncuda bir şey var.": "Dieser Spieler hat etwas.",
  "Bu kulüp tam sana göre.": "Dieser Verein passt perfekt zu dir.",
  "İşte bulduklarım, seçim senin.": "Das habe ich gefunden – du entscheidest.",
  "İşte sana uygun kulüpler.": "Hier sind passende Vereine für dich.",
  "Üç isim, üç fırsat. Kaçırma.": "Drei Namen, drei Chancen. Nicht verpassen.",
  "Üç kulüp, üç fırsat. Kaçırma.": "Drei Vereine, drei Chancen. Nicht verpassen.",
  "Yakın ligler taranıyor…": "Nahe Ligen werden durchsucht…",
  "Maç kayıtları inceleniyor…": "Spielberichte werden geprüft…",
  "Bir isim parladı…": "Ein Name sticht heraus…",
  "Yakın kulüpler taranıyor…": "Nahe Vereine werden durchsucht…",
  "Kadro ihtiyaçları inceleniyor…": "Kaderbedarf wird geprüft…",
  "Bir kulüp öne çıktı…": "Ein Verein sticht heraus…",
  "Avrupa sahaları taranıyor…": "Europäische Plätze werden durchsucht…",
  "İstatistikler karşılaştırılıyor…": "Statistiken werden verglichen…",
  "Adaylar daraltılıyor…": "Kandidaten werden eingegrenzt…",
  "Son kontroller…": "Letzte Prüfungen…",
  "Ligler taranıyor…": "Ligen werden durchsucht…",
  "Kaptanlarla görüşülüyor…": "Gespräche mit Kapitänen…",
  "Dünya taranıyor…": "Die Welt wird durchsucht…",
  "Gizli yetenekler aranıyor…": "Versteckte Talente werden gesucht…",
  "Form grafikleri okunuyor…": "Formkurven werden gelesen…",
  "Mevki eşleşmesi yapılıyor…": "Positionen werden abgeglichen…",
  "Kulüp formları okunuyor…": "Vereinsform wird gelesen…",
  "Araştır": "Suchen",
  "Taranıyor": "Suche",
  "Takım bulundu!": "Team gefunden!",
  "Oyuncu bulundu!": "Spieler gefunden!",
  "Uygun takım çıkmadı": "Kein passendes Team gefunden",
  "Bu sefer kimse çıkmadı": "Diesmal niemand gefunden",
  "Rapor": "Bericht",
  "Bu liglerde şu an sana uygun kulüp yok.": "In diesen Ligen passt gerade kein Verein zu dir.",
  "Bu mevkide şu an uygun kimse yok.": "Derzeit niemand Passendes auf dieser Position.",
  "Takım çıkmadı": "Kein Team gefunden",
  "Kimse çıkmadı": "Niemand gefunden",
  "Seçtiğin liglerde mevkine uygun takım bulunamadı.": "In den gewählten Ligen hat kein Team Platz für deine Position.",
  "Seçtiğin mevkilerde uygun gerçek oyuncu bulunamadı.": "Auf den gewählten Positionen wurde kein passender echter Spieler gefunden.",
  "Ücret alınmadı": "Keine Gebühr berechnet",
  "Yeni tarama": "Neue Suche",
  "sonuç yok": "keine Ergebnisse",
  "Bugün aktif": "Heute aktiv",
  "Dün aktif": "Gestern aktiv",
  "Takımında": "In deinem Team",
  "Takıma Kat": "Verpflichten",
  "Takımındasın": "Du bist in diesem Team",
  "İstek gönderildi": "Anfrage gesendet",
  "Katılma İsteği Gönder": "Beitrittsanfrage senden",
  "Direkt Katıl": "Direkt beitreten",
  "Bot kaptan": "Bot-Kapitän",
  "yer var": "Platz frei",
  "Kadron dolu. Tesisleri yükselt veya bir oyuncu kov.": "Dein Kader ist voll. Verbessere die Anlagen oder entlasse einen Spieler.",
  "Teklifsiz ve sözleşmesiz katılır.": "Kommt ohne Angebot und ohne Vertrag.",
  "Takım kasasında yeterli elmas yok.": "Nicht genug Diamanten in der Teamkasse.",
  "Kasaya bağış": "In die Kasse spenden",
  "Önce aradığın mevkiyi seç.": "Wähle zuerst die gesuchte Position.",
  "Önce aradığın ligi seç.": "Wähle zuerst die gesuchte Liga.",
  "Yeterli elmasın yok.": "Du hast nicht genug Diamanten.",
  "Bugünkü tarama hakkı doldu (10/10).": "Das heutige Suchlimit ist erreicht (10/10).",
  "Bu oyuncu scout raporunda yok.": "Dieser Spieler steht in keinem Scout-Bericht.",
  "Sadece kaptan ve yardımcı kaptan yapabilir.": "Nur Kapitän und Vizekapitäne können das.",
  "Bu mevkide kontenjan dolu.": "Diese Position ist voll besetzt.",
  "Bot yok": "Keine Bots",
  "Seçtiğin mevkilerde serbest bot yok.": "Auf den gewählten Positionen gibt es keine freien Bots.",
  "1 oyuncu": "1 Spieler",
  "1 takım": "1 Team"
});
window.I18N_PATTERNS.de.push(
  [/^(\d+) sn$/, '$1 s'],
  [/^(\d+) oyuncu aranıyor$/, 'Suche $1 Spieler'],
  [/^(\d+) takım aranıyor$/, m => m[1] === '1' ? 'Suche 1 Team' : 'Suche ' + m[1] + ' Teams'],
  [/^(\d+) oyuncu bulundu!$/, '$1 Spieler gefunden!'],
  [/^(\d+) takım bulundu!$/, '$1 Teams gefunden!'],
  [/^(\d+) gün önce$/, 'vor $1 Tagen'],
  [/^(Nicholas|George|Jose) seni (.+?)['’](?:a|e|ya|ye) transfer etti\.$/, '$1 hat dich zu $2 transferiert.'],
  [/^Scout transferi: (.+?) · (.+)$/, 'Scout-Transfer: $1 · $2'],
  [/^Scout transferi iadesi: (.+)$/, 'Scout-Transfer-Erstattung: $1']
);
/* ─── 830 · Scout: aranan yapı ve ünvanlar ─── */
Object.assign(window.I18N.de, {
  "Aranan yapı": "Spielertyp",
  "Gelecek Vaat Eden": "Vielversprechend",
  "Yetenekli": "Talentiert",
  "Tecrübeli": "Erfahren",
  "Umut Vaat Eden": "Hoffnungsträger",
  "Potansiyel Yıldız": "Kommender Star",
  "Wonderkid": "Wunderkind",
  "Teknisyen": "Techniker",
  "Maestro": "Maestro",
  "Fenomen": "Phänomen",
  "Kıdemli": "Routinier",
  "Saha Kurdu": "Alter Fuchs",
  "En fazla 3 mevki seçebilirsin.": "Du kannst bis zu 3 Positionen wählen."
});
/* ─── 837 · Antrenman: Hemen Bitir ─── */
Object.assign(window.I18N.de, {
  "Elmas düşülemedi, antrenman bitirilmedi.": "Diamanten konnten nicht abgebucht werden; das Training wurde nicht beendet."
});
/* ─── 838 · Sezon sonu: şampiyonluk kutlamaları, gol kralları, kupa finali ─── */
Object.assign(window.I18N.de, {
  "ŞAMPİYONLAR": "MEISTER",
  "Taraftarlar kutlamalar için sokaklara döküldü.": "Die Fans strömten zum Feiern auf die Straßen.",
  "Kupa töreninde kaptan kupayı havaya kaldırdı.": "Der Kapitän stemmte bei der Zeremonie den Pokal in die Höhe.",
  "Şehirde kutlamalar sabaha kadar sürdü.": "Die Feiern in der Stadt dauerten bis zum Morgen.",
  "Soyunma odasında şampanyalar patladı.": "In der Kabine knallten die Sektkorken.",
  "Takım gelecek sezon bir üst ligde mücadele edecek.": "Das Team spielt nächste Saison eine Liga höher.",
  "Süper liglerde şampiyonlar belli oldu": "Die Meister der Topligen stehen fest",
  "Gol kralları": "Torschützenkönige",
  "Süper ligler": "Topligen",
  "BU AKŞAM": "HEUTE ABEND"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.de, x)) ? window.I18N.de[x] : x;
  const _ru = (n, f) => { n = Math.abs(+n) || 0; const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? f[0] : a >= 2 && a <= 4 && (b < 12 || b > 14) ? f[1] : f[2]; };
  window.I18N_PATTERNS.de = window.I18N_PATTERNS.de || [];
  window.I18N_PATTERNS.de.unshift(
    [/^(.+) sezonu yenilgisiz tamamladı\.$/, m => _ad(m[1]) + " blieb die ganze Saison ungeschlagen."],
    [/^(.+) ligi (\d+) puan farkla domine etti\.$/, m => _ad(m[1]) + " dominierte die Liga mit " + _ad(m[2]) + " Punkten Vorsprung."],
    [/^(.+) sezonu (.+) takımının (\d+) puan önünde bitirdi\.$/, m => _ad(m[1]) + " beendete die Saison " + _ad(m[3]) + " Punkte vor " + _ad(m[2]) + "."],
    [/^(.+), nefes kesen yarışı (\d+) puan farkla kazandı\.$/, m => _ad(m[1]) + " gewann ein atemberaubendes Titelrennen mit " + _ad(m[2]) + " " + (+m[2] === 1 ? "Punkt" : "Punkten") + " Vorsprung."],
    [/^(.+), (.+) ile eşit puanda averajla şampiyon oldu\.$/, m => _ad(m[1]) + " wurde punktgleich mit " + _ad(m[2]) + " dank der Tordifferenz Meister."],
    [/^(.+), (.+) şampiyonu oldu$/, m => _ad(m[1]) + " holt den Titel in der " + _ad(m[2])],
    [/^(.+) gol kralı oldu$/, m => _ad(m[1]) + " ist Torschützenkönig"],
    [/^(.+), (\d+) golle Avrupa'nın en golcüsü$/, m => _ad(m[1]) + " ist mit " + _ad(m[2]) + " Toren Europas bester Torschütze"],
    [/^(Championship|Elite|Convergence|EURO Cup) finali bu akşam$/, m => "Das " + _ad(m[1]) + "-Finale steigt heute Abend"],
    [/^(Championship|Elite|Convergence|EURO Cup) finali bugün$/, m => "Das " + _ad(m[1]) + "-Finale steigt heute"],
    [/^(Championship|Elite|Convergence|EURO Cup) finali yarın$/, m => "Das " + _ad(m[1]) + "-Finale steigt morgen"],
    [/^(Championship|Elite|Convergence|EURO Cup) finalinde heyecan sürüyor$/, m => "Das " + _ad(m[1]) + "-Finale läuft"]
  );
})();
/* ─── 842 · Hediye gönderme ve canlı maç tepkileri ─── */
Object.assign(window.I18N.de, {
  "Hediye Gönder": "Geschenk senden",
  "Hediyeler": "Geschenke",
  "Elmas Al": "Diamanten holen",
  "Tepki": "Reaktionen",
  "Henüz hediye yok": "Noch keine Geschenke",
  "Yüklenemedi": "Konnte nicht geladen werden",
  "Hediye gönderilemedi": "Geschenk konnte nicht gesendet werden",
  "Kendine hediye gönderemezsin": "Du kannst dir selbst nichts schenken",
  "Bu oyuncuya hediye gönderilemez": "Diesem Spieler kann nichts geschenkt werden",
  "Canlı maçta tribüne tepki gönder. Kalp herkese ücretsiz.": "Schick in Live-Spielen Reaktionen auf die Tribüne. Das Herz ist für alle kostenlos.",
  "Sende·tepki": "Gekauft",
  "Sıradan": "Gewöhnlich",
  "Nadir": "Selten",
  "Epik": "Episch",
  "Efsanevi": "Legendär",
  "Gül": "Rose",
  "Kahve": "Kaffee",
  "Armut": "Birne",
  "Bira": "Bier",
  "Tavuk But": "Hähnchenkeule",
  "Saksafon": "Saxofon",
  "Cep Telefonu": "Handy",
  "At": "Pferd",
  "Araba": "Auto",
  "Uçak": "Flugzeug",
  "Kalp": "Herz",
  "Alkış": "Applaus",
  "Davul": "Trommel",
  "Borazan": "Tröte",
  "Kahkaha": "Lachen",
  "Nanik": "Ätsch",
  "Sinir": "Wut",
  "Kusma": "Kotzen",
  "Kaka": "Kacke"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.de, x)) ? window.I18N.de[x] : x;
  window.I18N_PATTERNS.de = window.I18N_PATTERNS.de || [];
  window.I18N_PATTERNS.de.unshift(
    [/^sana (.+) gönderdi$/, m => "hat dir geschickt: " + _ad(m[1])],
    [/^(.+) gönderdin$/, m => "Du hast geschickt: " + _ad(m[1])],
    [/^(.+) tepkisi artık sende$/, m => "Die Reaktion „" + _ad(m[1]) + "“ gehört jetzt dir"]
  );
})();
/* ─── 845 · Takım kitleri, moral, tesis euro, takas ─── */
Object.assign(window.I18N.de, {
  "Moral": "Moral",
  "İyileştir": "Heilen",
  "Moral ver": "Moral stärken",
  "1 kit = sakatlık süresi −10 saat": "1 Kit = Verletzungsdauer −10 Std.",
  "1 kit = +10 kondisyon": "1 Kit = +10 Kondition",
  "1 kit = +10 moral": "1 Kit = +10 Moral",
  "Sakat oyuncuyu süre beklemeden iyileştirir": "Heilt verletzte Spieler ohne Wartezeit",
  "Yorgun oyuncuyu dinlendirir": "Erholt müde Spieler",
  "Kaybeden takımın moralini toplar": "Baut die Moral nach Niederlagen wieder auf",
  "İstekli": "Motiviert",
  "Durgun": "Lustlos",
  "Moralsiz": "Demoralisiert",
  "Sakat oyuncu yok": "Keine verletzten Spieler",
  "Tüm oyuncular dinç": "Alle Spieler sind fit",
  "Tüm oyuncuların morali tam": "Die Moral aller Spieler ist voll",
  "Kit kalmadı": "Keine Kits mehr",
  "Kit al": "Kits kaufen",
  "Maç sürerken kit kullanılamaz": "Kits sind während eines Spiels nicht nutzbar",
  "Oyuncu zaten dolu": "Spieler ist bereits voll",
  "Oyuncu sakat değil": "Spieler ist nicht verletzt",
  "Kit kullanılamadı": "Kit konnte nicht verwendet werden",
  "Kitler takım için alınır · önce bir takıma katıl": "Kits werden für ein Team gekauft · tritt zuerst einem Team bei",
  "Kondisyon kiti": "Konditions-Kit",
  "Moral kiti": "Moral-Kit",
  "Kitleri kaptan ve yardımcılar alır": "Kits kaufen der Kapitän und die Vize-Kapitäne",
  "sakatlık": "Verletzung",
  "kondisyon": "Kondition",
  "moral": "Moral",
  "Takım kasasında yeterli euro yok": "Nicht genug Euro in der Teamkasse",
  "Kit alınamadı": "Kits konnten nicht gekauft werden",
  "Takım kiti alındı": "Team-Kits gekauft",
  "Kitler takıma eklendi.": "Die Kits wurden dem Team hinzugefügt.",
  "Takım kiti": "Team-Kit",
  "Kitler takımın · Tesis sayfasından kullanılır.": "Die Kits gehören dem Team · Nutzung auf der Seite Anlagen.",
  "Takas et": "Tauschen",
  "Elmas al": "Mehr holen",
  "Takas": "Tausch",
  "Takas yapılamadı": "Tausch fehlgeschlagen",
  "Takas edildi": "Getauscht",
  "Kasada yeterli elmas veya euro yok": "Nicht genug Diamanten oder Euro in der Kasse",
  "T.D.": "TR",
  "Sağlık kiti": "Medizin-Kit"
});
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.de, x)) ? window.I18N.de[x] : x;
  window.I18N_PATTERNS.de = window.I18N_PATTERNS.de || [];
  window.I18N_PATTERNS.de.unshift(
    [/^✅ (.+) Seviye (\d+)! \(-(\S+) 💎 \+ (€\S+) kasadan\) ⚡\+(\d+) bonus enerji takıma eklendi!$/, m => "✅ " + _ad(m[1]) + " Stufe " + m[2] + "! (-" + m[3] + " 💎 + " + m[4] + " aus der Kasse) ⚡+" + m[5] + " Bonusenergie für das Team!"],
    [/^✅ (.+) Seviye (\d+)! \(-(\S+) 💎 \+ (€\S+) kasadan\)$/, m => "✅ " + _ad(m[1]) + " Stufe " + m[2] + "! (-" + m[3] + " 💎 + " + m[4] + " aus der Kasse)"]
  );
})();
/* ─── 846 · Sözleşmesiz üyeye kişisel teklif ─── */
Object.assign(window.I18N.de, {
  "Durum: 📄 Sözleşmesiz (takımınla sözleşmen yok)": "Status: 📄 Vertragslos (kein Vertrag mit deinem Team)",
  "Kulüp onayı gerekmiyor — kabul edersen sözleşme imzalanır ve takımından ayrılırsın.": "Keine Vereinszustimmung nötig — wenn du annimmst, wird der Vertrag unterschrieben und du verlässt dein Team.",
  "❌ Teklif gönderilemedi": "❌ Das Angebot konnte nicht gesendet werden",
  "Oyuncularını tutmak için onlara sözleşme yapabilirsin.": "Gib deinen Spielern Verträge, um sie zu halten."
});
window.I18N_PATTERNS.de = window.I18N_PATTERNS.de || [];
window.I18N_PATTERNS.de.unshift(
    [/^(.+?) adlı sözleşmesiz oyuncuya kişisel teklif gönderdin\.$/, "Du hast dem vertragslosen Spieler $1 ein persönliches Angebot gesendet."],
    [/^(.+?) Takımdan Ayrıldı$/, "$1 hat das Team verlassen"],
    [/^(.+?) sözleşmesi olmadığı için (.+?) takımının transfer teklifini kabul etti ve kadrodan ayrıldı\.$/, "$1 hatte keinen Vertrag, hat das Transferangebot von $2 angenommen und den Kader verlassen."]
);
/* ─── 849 · Düello: PENALTI / FİSKE · Düello Ustası ─── */
Object.assign(window.I18N.de, {
  "Düello Ustası": "Duell-Meister",
  "DÜELLO USTASI": "DUELL-MEISTER",
  "Düello Ustası Sıralaması": "Duell-Meister-Rangliste",
  "Düello Ustası puanı yazılmaz": "Keine Duell-Meister-Punkte",
  "Tam liste — Düello Ustası": "Vollständige Liste — Duell-Meister",
  "Düello Ustası tam listesi": "Duell-Meister — vollständige Liste",
  "Bitiş Şekli": "Spielmodus",
  "3 GOL": "3 TORE",
  "5 DAKİKA": "5 MINUTEN",
  "İlk 3 golü atan kazanır": "Wer zuerst 3 Tore schießt, gewinnt",
  "Beraberlik olabilir": "Unentschieden möglich",
  "FİSKE Daveti": "FİSKE-Einladung",
  "FİSKE Kuralları": "FİSKE-Regeln",
  "15 sn": "15 Sek.",
  "5 dk": "5 Min.",
  "Yarısından fazlası kale çizgisini geçen taş kalede kalmaz; penaltı noktasına, orası doluysa en yakın boş yere çıkarılır.": "Eine Scheibe, die mehr als zur Hälfte über die Torlinie rutscht, bleibt nicht im Tor; sie wird auf den Elfmeterpunkt gesetzt oder, wenn er belegt ist, auf den nächsten freien Platz.",
  "DİZİLİŞİNİ SEÇ": "FORMATION WÄHLEN",
  "HAZIR": "BEREIT",
  "Kilidi bir kez açılır, sonraki maçlarda hep açık kalır.": "Einmal freischalten, danach bleibt sie in allen Spielen offen.",
  "Diziliş açıldı": "Formation freigeschaltet",
  "Taş ekranın kenarındaysa taşa dokunup seç, sonra sahanın boş bir yerinden geri çek. Bir parmağını taşta tutup ikinci parmağınla da çekebilirsin.": "Liegt eine Scheibe am Bildschirmrand, tippe sie an und zieh dann von einer freien Stelle des Feldes zurück. Du kannst die Scheibe auch mit einem Finger halten und mit einem zweiten ziehen.",
  "Maç başlamadan dizilişini seçersin; rakibinin dizilişi maç başlayınca görünür. Klasik herkese açık, ötekilerin kilidi elmasla bir kez açılır ve hep açık kalır.": "Vor dem Spiel wählst du deine Formation; die des Gegners siehst du erst bei Spielbeginn. Klassisch ist für alle offen, die übrigen werden einmal mit Diamanten freigeschaltet und bleiben offen.",
  "Katkılar": "Beiträge",
  "Bağış yok": "Keine Spenden",
  "Her oyuncunun 5 taşı var. Sıra sendeyken taşını parmağınla geri çek ve bırak: ne kadar çekersen o kadar sert gider. Topu rakip kaleye sok.": "Jeder Spieler hat 5 Scheiben. Bist du dran, zieh eine Scheibe mit dem Finger zurück und lass los: je weiter du ziehst, desto härter der Schuss. Bring den Ball ins gegnerische Tor.",
  "Her atış için süren. Süre dolarsa sıra rakibine geçer; üst üste 3 sırasını kaçıran maçı kaybeder.": "Deine Zeit für jeden Schuss. Läuft sie ab, ist dein Gegner dran; wer 3 Züge hintereinander verpasst, verliert das Spiel.",
  "Bitiş şeklini davet ederken sen seçersin: ilk 3 golü atan kazanır.": "Den Spielmodus wählst du beim Einladen: Wer zuerst 3 Tore schießt, gewinnt.",
  "Ya da süreli maç: süre bitince skor ne ise o; eşitlikte berabere. Gol sevincinde saat durur.": "Oder ein Spiel auf Zeit: Ist die Zeit um, zählt der Spielstand; bei Gleichstand Unentschieden. Beim Torjubel steht die Uhr.",
  "Başlama vuruşundan doğrudan gol olmaz. Gol olunca golü yiyen taraf başlar.": "Ein Tor direkt vom Anstoß zählt nicht. Nach einem Tor stößt die Seite an, die das Tor kassiert hat.",
  "Maçtan çıkan oyuncu maçı kaybeder.": "Wer das Spiel verlässt, verliert es.",
  "Aynı anda gönderebileceğin FİSKE daveti.": "So viele FİSKE-Einladungen kannst du gleichzeitig senden.",
  "Engellediğin ya da seni engelleyen oyuncuyla oynanmaz.": "Gegen Spieler, die du blockiert hast oder die dich blockiert haben, kannst du nicht spielen.",
  "Senin ücretin penaltı düellosuyla aynı: (seviye + 4) × 20 €, en az 100 €. Davet eden davet ederken, kabul eden kabul ederken öder.": "Deine Gebühr ist dieselbe wie beim Elfmeter-Duell: (Level + 4) × 20 €, mindestens 100 €. Der Einladende zahlt beim Einladen, der andere beim Annehmen.",
  "Kabulden sonra iki oyuncu da bu sürede maça girmeli; giremeyen olursa maç iptal olur ve iki ücret de iade edilir.": "Nach der Annahme müssen beide Spieler in dieser Zeit das Spiel betreten; schafft es einer nicht, wird das Spiel abgebrochen und beide Gebühren werden erstattet.",
  "Reddedilen, iptal edilen ya da süresi dolan davetin ücreti iade edilir. Oynanan maçın ücreti oyuna gider; FİSKE'den € kazanılmaz.": "Bei abgelehnten, abgebrochenen oder abgelaufenen Einladungen wird die Gebühr erstattet. Die Gebühr eines gespielten Spiels geht an das Spiel; FİSKE bringt kein €.",
  "Galibiyet, beraberlik ve mağlubiyet puanı. Puanlar penaltı düellosu puanlarıyla birlikte haftalık Düello Ustası yarışına yazılır.": "Punkte für Sieg, Unentschieden und Niederlage. Die Punkte zählen zusammen mit den Elfmeter-Duell-Punkten für das wöchentliche Rennen Duell-Meister.",
  "Galibiyet, beraberlik ve mağlubiyet puanı. Puanlar FİSKE puanlarıyla birlikte haftalık Düello Ustası yarışına yazılır.": "Punkte für Sieg, Unentschieden und Niederlage. Die Punkte zählen zusammen mit den FİSKE-Punkten für das wöchentliche Rennen Duell-Meister.",
  "Takım arkadaşınla FİSKE yalnız eğlence içindir: puan yazılmaz ve günlük hakkından düşmez. Taşlar ev ve deplasman formasıyla ayrılır.": "FİSKE mit einem Teamkollegen ist nur zum Spaß: keine Punkte, und es zählt nicht zu deinem Tageslimit. Die Scheiben tragen Heim- und Auswärtstrikot.",
  "Bir günde oynayabileceğin en fazla FİSKE maçı (penaltı düellosundan ayrı).": "Höchstzahl an FİSKE-Spielen pro Tag (getrennt vom Elfmeter-Duell).",
  "Aynı rakiple bir günde oynayabileceğin FİSKE maçı.": "FİSKE-Spiele gegen denselben Gegner pro Tag.",
  "Bugünkü FİSKE hakkın doldu": "Deine FİSKE-Spiele für heute sind aufgebraucht",
  "Bu oyuncuyla bugün FİSKE oynadın": "Gegen diesen Spieler hast du heute schon FİSKE gespielt",
  "Bitiş şeklini seç": "Wähle den Spielmodus",
  "Takım arkadaşı · puansız": "Teamkollege · ohne Punkte",
  "Maç iptal edildi · ücretin iade edildi": "Spiel abgebrochen · Gebühr erstattet",
  "GOL SAYILMAZ": "KEIN TOR",
  "KAYBETTİN": "VERLOREN",
  "BERABERE": "UNENTSCHIEDEN",
  "Rakip maçtan çekildi": "Dein Gegner hat das Spiel verlassen",
  "Maçtan çekildin": "Du hast das Spiel verlassen",
  "Rakip üst üste 3 sırasını kaçırdı": "Dein Gegner hat 3 Züge hintereinander verpasst",
  "Üst üste 3 sıranı kaçırdın": "Du hast 3 Züge hintereinander verpasst",
  "Düelloya Dön": "Zurück zum Duell",
  "Maçtan çık": "Spiel verlassen",
  "Maç iptal olur, ücretler iade edilir.": "Das Spiel wird abgebrochen, die Gebühren werden erstattet.",
  "Çıkarsan maçı kaybedersin.": "Wenn du gehst, verlierst du das Spiel.",
  "Çık": "Verlassen",
  "Ses": "Ton",
  "3. Düello: Penaltı ve FİSKE": "3. Duell: Elfmeter und FİSKE",
  "Penaltı düellosu ve FİSKE iki oyuncu arasında oynanan, beceri temalı mini oyunlardır. Katılım ücreti yalnızca oyun içi sanal para (€) ile ödenir ve oyuna gider; düellodan para ödülü kazanılmaz. Haftalık Düello Ustası sıralamasında yalnızca oyun içi 💎 ödülü verilir. Gerçek para ile oynanmaz ve gerçek para karşılığı yoktur.": "Das Elfmeter-Duell und FİSKE sind Minispiele zwischen zwei Spielern rund um Geschick. Die Teilnahmegebühr wird nur mit virtueller Spielwährung (€) bezahlt und geht an das Spiel; aus einem Duell gibt es keinen Geldgewinn. In der wöchentlichen Duell-Meister-Rangliste werden nur spielinterne 💎 vergeben. Es wird nicht mit echtem Geld gespielt und hat keinen Echtgeldwert.",
  "Çevrim içi bir oyuncuya meydan oku: sırayla şut çek, kalede kal. Kazandıkça haftalık **Düello Ustası** yarışında yüksel.": "Fordere einen Online-Spieler heraus: abwechselnd schießen und im Tor stehen. Jeder Sieg bringt dich im wöchentlichen **Duell-Meister**-Rennen nach oben."
});
/* ─── 851 · Stadyum ve federasyon adlarında ülke adı da çevrilir ("İspanya Stadyumu", "İspanya Futbol Federasyonu") ─── */
(function () {
  const _ad = x => (x != null && Object.prototype.hasOwnProperty.call(window.I18N.de, x)) ? window.I18N.de[x] : x;
  const _stad = x => x + '-Stadion', _fed = x => 'Fußballverband ' + x;
  window.I18N_PATTERNS.de.unshift(
    [/^(📍\s*)?(.+) Stadyumu$/u, m => (m[1] || '') + _stad(_ad(m[2]))],
    [/^(.+) Futbol Federasyonu$/, m => _fed(_ad(m[1]))]
  );
})();
/* ─── 853 · Canlı maç › Taktik › Diziliş ─── */
Object.assign(window.I18N.de, {
  "ÇIKTI": "RAUS"
});
/* ─── 854 · Transfer pazarı (Satın Al), Sözleşme Öner, sözleşmenin düşmesi ─── */
Object.assign(window.I18N.de, {
  "Sözleşme Öner": "Vertrag anbieten",
  "€ oyuncunun piyasa değeri, 💎 satıcının istediği. Satın aldığın an satıcı kasasına aktarılır.": "€ ist der Marktwert des Spielers, 💎 die Forderung des Verkäufers. Beim Kauf geht es sofort in die Kasse des Verkäufers.",
  "Satıcı onayı beklenmez. Onayladığın an bedel kasandan ödenir, oyuncu takımına geçer.": "Keine Zustimmung des Verkäufers nötig. Sobald du bestätigst, wird die Ablöse aus deiner Kasse bezahlt und der Spieler wechselt in dein Team.",
  "Oyuncu kabul ederse sözleşmeli olur.": "Nimmt der Spieler an, steht er unter Vertrag.",
  "Bonservis (💎)": "Ablöse (💎)",
  "Takımların satışa çıkardığı sözleşmeli oyuncular — ilan fiyatıyla hemen satın alınır.": "Vertragsspieler, die ihre Vereine zum Verkauf anbieten — sofort zum Angebotspreis kaufbar.",
  "Satın almak için kaptan/yardımcı olmalısın": "Zum Kaufen musst du Kapitän/Vize sein",
  "İlanı yalnız kaptan kaldırabilir": "Nur der Kapitän kann das Angebot entfernen",
  "Kaptana teklif yapılamaz.": "Für einen Kapitän kann kein Angebot abgegeben werden.",
  "Botlar satışa çıkarılamaz.": "Bots können nicht zum Verkauf angeboten werden.",
  "Sözleşmesiz oyuncu satışa çıkarılamaz.": "Ein Spieler ohne Vertrag kann nicht zum Verkauf angeboten werden.",
  "Sistem belirler — oyuncunun piyasa değeri.": "Vom System festgelegt — der Marktwert des Spielers.",
  "Satış listesindeki oyuncuyu alıcı bu fiyatla hemen satın alır.": "Ein Käufer kann den Spieler sofort zu diesem Preis kaufen.",
  "Fiyat güncellendi — kontrol edip yeniden onayla.": "Der Preis wurde aktualisiert — prüfe ihn und bestätige erneut.",
  "Transfer tamamlandı. Oyuncu takımına katıldı.": "Transfer abgeschlossen. Der Spieler ist deinem Team beigetreten.",
  "Sözleşme teklifi gönderildi": "Vertragsangebot gesendet",
  "Oyuncunun sözleşmesi zaten var.": "Der Spieler hat bereits einen Vertrag.",
  "Sözleşme Teklifi": "Vertragsangebot",
  "Artık sözleşmelisin!": "Jetzt stehst du unter Vertrag!",
  "Sözleşmen sürüyor; bu kişisel teklif geçersiz.": "Dein Vertrag läuft noch; dieses persönliche Angebot ist ungültig.",
  "Sözleşmen zaten var.": "Du hast bereits einen Vertrag.",
  "Oyuncunun sözleşmesi var; teklif kulübüne gönderilmeli.": "Der Spieler steht unter Vertrag; das Angebot muss an seinen Verein gehen.",
  "Satışa çıkarılamadı.": "Konnte nicht zum Verkauf angeboten werden.",
  "İlan kaldırılamadı.": "Das Angebot konnte nicht entfernt werden.",
  "Satın alma tamamlanamadı.": "Der Kauf konnte nicht abgeschlossen werden.",
  "Sözleşme teklifi gönderilemedi.": "Das Vertragsangebot konnte nicht gesendet werden.",
  "Kadroda en az 12 oyuncu kalmalı.": "Im Kader müssen mindestens 12 Spieler bleiben.",
  "Kasa işlemi yapılamadı, biraz sonra tekrar dene.": "Die Kassenbuchung ist fehlgeschlagen, versuche es gleich noch einmal.",
  "Bu oyuncu artık satışta değil.": "Dieser Spieler steht nicht mehr zum Verkauf.",
  "Bu oyuncu zaten satışta.": "Dieser Spieler steht bereits zum Verkauf.",
  "Kendi takımının oyuncusunu satın alamazsın.": "Du kannst keinen Spieler aus deinem eigenen Team kaufen.",
  "Bu işlem için yetkin yok.": "Dafür hast du keine Berechtigung.",
  "Kadron dolu.": "Dein Kader ist voll.",
  "Satıcı takımın kadrosu 12 oyuncunun altına düşer.": "Der Kader des Verkäufers würde unter 12 Spieler fallen.",
  "Elmas fiyatı çok yüksek.": "Der Diamantenpreis ist zu hoch.",
  "Bu oyuncuya gönderdiğin teklif yanıt bekliyor.": "Dein Angebot an diesen Spieler wartet auf Antwort.",
  "Oyuncu artık takımında değil.": "Der Spieler ist nicht mehr in deinem Team.",
  "Sözleşmen Düştü — Maaş Ödenemedi": "Dein Vertrag ist erloschen — Gehalt nicht gezahlt",
  "🔓 2 taksit ödenmediği için sözleşmen düştü. Artık sözleşmesizsin: istediğin zaman takımdan ayrılabilir, başka takımların tekliflerini kabul edebilirsin.": "🔓 Da 2 Raten nicht gezahlt wurden, ist dein Vertrag erloschen. Du bist jetzt ohne Vertrag: Du kannst das Team jederzeit verlassen und Angebote anderer Teams annehmen.",
  "🔓 2 taksit borç birikti — istediğin zaman takımdan ayrılabilirsin.": "🔓 2 Raten sind offen — du kannst das Team jederzeit verlassen.",
  "Borç 2 taksite ulaşırsa sözleşmen düşer.": "Erreicht die Schuld 2 Raten, erlischt dein Vertrag.",
  "Oyuncu artık sözleşmesiz: istediği zaman ayrılabilir, başka takımların tekliflerini kabul edebilir, satış listesine konulamaz.": "Der Spieler ist jetzt ohne Vertrag: Er kann jederzeit gehen, Angebote anderer Teams annehmen und kann nicht zum Verkauf angeboten werden.",
  "Takımda tutmak için ona yeniden sözleşme önerebilirsin.": "Um ihn zu halten, kannst du ihm erneut einen Vertrag anbieten.",
  "• 2 taksiti ödenmeyen oyuncunun sözleşmesi düşer, oyuncu sözleşmesiz kalır.": "• Bei 2 unbezahlten Raten erlischt der Vertrag des Spielers, er ist dann ohne Vertrag."
});
window.I18N_PATTERNS.de.unshift(
  [/^Transfer Oldun — (.+)$/, "Du wurdest transferiert — $1"],
  [/^(.+?) seni satış listesinden satın aldı\.$/, "$1 hat dich von der Transferliste gekauft."],
  [/^Oyuncu Satıldı — (.+)$/, "Spieler verkauft — $1"],
  [/^(.+?) satış listesinden (.+?) takımına satıldı\.$/, "$1 wurde von der Transferliste an $2 verkauft."],
  [/^• Bonservis: (.+?) \(kulüp kasasına yattı\)$/, "• Ablöse: $1 (in die Vereinskasse eingezahlt)"],
  [/^• Bonservis: (.+)$/, "• Ablöse: $1"],
  [/^(.+?) satış listesinden satın alındı ve (.+?) kadrosuna katıldı\.$/, "$1 wurde von der Transferliste gekauft und ist dem Kader von $2 beigetreten."],
  [/^• İmza parası: (\d+) 💎$/, "• Handgeld: $1 💎"],
  [/^Sözleşme Teklifi — (.+)$/, "Vertragsangebot — $1"],
  [/^(.+?) kaptanı (.+?) sana sözleşme teklif etti\. Kabul edersen sözleşmeli oyuncu olursun\.$/, "$2, Kapitän von $1, hat dir einen Vertrag angeboten. Nimmst du an, stehst du unter Vertrag."],
  [/^(.+?) Sözleşme İmzaladı$/, "$1 hat einen Vertrag unterschrieben"],
  [/^(.+?) sözleşme teklifini kabul etti ve artık sözleşmeli oyuncu\.$/, "$1 hat das Vertragsangebot angenommen und steht jetzt unter Vertrag."],
  [/^(.+?) Sözleşmeyi Reddetti$/, "$1 hat den Vertrag abgelehnt"],
  [/^(.+?) sözleşme teklifini kabul etmedi ve sözleşmesiz olarak devam ediyor\.$/, "$1 hat das Vertragsangebot nicht angenommen und bleibt ohne Vertrag."],
  [/^(.+?) Sözleşmesiz Kaldı$/, "$1 ist jetzt ohne Vertrag"],
  [/^2 maaş taksiti ödenemediği için (.+?) ile sözleşme düştü\.$/, "Da 2 Gehaltsraten nicht gezahlt werden konnten, ist der Vertrag mit $1 erloschen."]
);

/* ─── 859 · Kadro sözleşme yazısı, sözleşme formu (Sözleşme Öner / Katılma İsteği), € imza parası ─── */
Object.assign(window.I18N.de, {
  "Sözleşme süresince takımda kalırsın.": "Du bleibst für die Vertragsdauer im Team.",
  "İstediğin zaman ayrılabilirsin.": "Du kannst jederzeit gehen.",
  "Bu takım sözleşmesiz oyuncu almıyor.": "Dieses Team nimmt keine Spieler ohne Vertrag auf.",
  "Sezonluk maaş": "Saisongehalt",
  "Sistem belirler": "Vom System festgelegt",
  "isteğe bağlı": "optional",
  "Euro": "Euro",
  "Kaptan onaylarsa takım kasasından cüzdanına geçer.": "Stimmt der Kapitän zu, geht es aus der Teamkasse in deine Geldbörse.",
  "Oyuncu kabul ederse takım kasasından cüzdanına geçer.": "Nimmt der Spieler an, geht es aus der Teamkasse in seine Geldbörse.",
  "Evet, gönder": "Ja, senden",
  "Bitiş sezonu": "Letzte Saison",
  "Bitiş tarihi": "Enddatum",
  "Tür": "Art",
  "İmza Talebi €": "Handgeldforderung €",
  "Sözleşmesiz katılır; istediği zaman ayrılabilir.": "Tritt ohne Vertrag bei; kann jederzeit gehen.",
  "✅ Onaylandı — Takıma katıldı": "✅ Genehmigt — dem Team beigetreten",
  "• Tür: Sözleşmeli": "• Art: unter Vertrag",
  "• Tür: Sözleşmesiz": "• Art: ohne Vertrag",
  "Kaptan veya yardımcı kaptan onaylarsa takıma katılacaksın. Yanıt geldiğinde bilgilendirileceksin.": "Stimmt der Kapitän oder Vize-Kapitän zu, trittst du dem Team bei. Du wirst über die Antwort informiert.",
  "İmza Parası € (oyuncuya)": "Handgeld € (an den Spieler)",
  "Sözleşmeli Takım": "Team nur mit Vertrag",
  "Hata": "Fehler"
});
window.I18N_PATTERNS.de.unshift(
  [/^Sözleşme süresince \((\d+) sezon\) kaptan seni çıkarmadıkça takımdan ayrılamazsın\.$/, "Während der Vertragsdauer ($1 Saisons) kannst du das Team nicht verlassen, außer der Kapitän entlässt dich."],
  [/^(\d+)\. Sezon$/, "Saison $1"],
  [/^• İmza parası: ([\d.]+) €$/, "• Handgeld: $1 €"]
);

/* ─── 860 · Yardımcı kaptan yetkileri, bekleyen sözleşme teklifi (geri çekme) ─── */
Object.assign(window.I18N.de, {
  "Mevcut teklif var": "Angebot offen",
  "Teklifi Geri Çek": "Angebot zurückziehen",
  "Teklif geri çekildi.": "Angebot zurückgezogen.",
  "Teklif artık beklemede değil.": "Das Angebot ist nicht mehr offen.",
  "Teklif geri çekilemedi.": "Das Angebot konnte nicht zurückgezogen werden.",
  "↩️ Teklif geri çekildi": "↩️ Angebot zurückgezogen",
  "Kulüp bu teklifi geri çekti.": "Der Verein hat dieses Angebot zurückgezogen.",
  "🔒 Sadece kaptan ve yardımcı kaptanlar oyuncu kovabilir.": "🔒 Nur Kapitän und Vize-Kapitäne können Spieler entfernen.",
  "🔒 Yardımcı kaptan yalnız üyeleri kovabilir.": "🔒 Ein Vize-Kapitän kann nur Mitglieder entfernen.",
  "Yardımcı Yetkileri": "Vize-Rechte",
  "Bu talebe karar verme yetkin yok.": "Du darfst über diese Anfrage nicht entscheiden.",
  "Sözleşme süresi": "Vertragslaufzeit",
  "✅ Onaylandı": "✅ Genehmigt"
});
window.I18N_PATTERNS.de.unshift(
  [/^Yardımcı kaptan (.+?) sözleşme yenileme talebini ONAYLADI\.$/, "Vize-Kapitän $1 hat deine Vertragsverlängerung GENEHMIGT."],
  [/^Yardımcı kaptan (.+?) sözleşme yenileme talebini REDDETTİ\.$/, "Vize-Kapitän $1 hat deine Vertragsverlängerung ABGELEHNT."]
);

/* ─── 861 · Ana sayfa kartı: maç yokken (yeni sezon / lig haftası), takımsız oyuncu sloganları ─── */
Object.assign(window.I18N.de, {
  "Yeni sezon": "Neue Saison",
  "Takımın sahibi ol, kuralları sen koy.": "Hol dir den Verein, mach die Regeln.",
  "Kadroya katıl, hemen sahaya çık.": "Ab in den Kader, sofort aufs Feld."
});
window.I18N_PATTERNS.de.unshift(
  [/^Lig (\d+)\. hafta$/, "Liga · Spieltag $1"]
);

/* ─── 863 · Ekipman alımı seviye sınırı, pazar ilanı en düşük fiyat ─── */
window.I18N_PATTERNS.de.unshift(
  [/^Seviye (\d+) Gerekli$/, "Level $1 erforderlich"],
  [/^Ekipman satın almak için (\d+)\. seviyeye ulaşmalısın\. Şu anki seviyen: (\d+)\.$/, "Du musst Level $1 erreichen, um Ausrüstung zu kaufen. Dein aktuelles Level: $2."],
  [/^(❌ )?Ekipman satın almak için (\d+)\. seviyeye ulaşmalısın\.$/, "$1Du musst Level $2 erreichen, um Ausrüstung zu kaufen."],
  [/^Satış Fiyatı \(en az (\d+) 💎\)$/, "Verkaufspreis (mind. $1 💎)"],
  [/^(❌ )?En düşük fiyat (\d+) 💎\.$/, "$1Mindestpreis: $2 💎."]
);

/* ─── 864 · Takım değişikliği cezası (24 saat) ─── */
Object.assign(window.I18N.de, {
  "Takım değişikliği cezası": "Teamwechsel-Sperre",
  "Takım değişikliği cezası · resmi maçlarda oynayamaz": "Teamwechsel-Sperre · darf keine Pflichtspiele bestreiten"
});
window.I18N_PATTERNS.de.unshift(
  [/^(.+?) takımından ayrılmak istediğine emin misin\?\s+İstediğin zaman tekrar bir takıma katılabilirsin veya satın alabilirsin\.\s+Ayrıldıktan sonra 24 saat resmi maçlarda oynayamazsın\.$/, "Willst du $1 wirklich verlassen?\n\nDu kannst jederzeit wieder einem Team beitreten oder eins kaufen.\n\nNach dem Verlassen darfst du 24 Stunden lang keine Pflichtspiele bestreiten."],
  [/^🟪 (.+?) takım değişikliği cezalı — (.+?) sonra oynayabilir$/, "🟪 $1 hat eine Teamwechsel-Sperre — darf in $2 wieder spielen"]
);

/* ─── 878 · Ayarlar › E-posta ─── */
Object.assign(window.I18N.de, {
  "Ekle": "Hinzufügen",
  "Bu e-posta adresi geçerli değil. Kontrol edip tekrar yaz.": "Diese E-Mail-Adresse ist ungültig. Prüfe sie und versuche es erneut.",
  "Bunu mu demek istedin?": "Meintest du das?",
  "Şu an e-posta gönderilemiyor. Daha sonra tekrar dene.": "E-Mails können gerade nicht gesendet werden. Versuche es später erneut.",
  "Bu zaten kayıtlı e-postan.": "Das ist bereits deine gespeicherte E-Mail.",
  "Teklifi Gönder": "Angebot senden",
  "Sözleşme süresince takımda kalır.": "Bleibt für die Vertragslaufzeit im Team.",
  "İstediği zaman ayrılabilir.": "Kann jederzeit gehen.",
  "Transfer dönemi kapalı. Sözleşmeli oyuncu yalnız transfer günlerinde alınabilir (16–18 ve 34–40. gün).": "Das Transferfenster ist geschlossen. Spieler mit Vertrag können nur an Transfertagen verpflichtet werden (Tag 16–18 und 34–40).",
  "Satıcı takım kasasına": "In die Kasse des abgebenden Vereins",
  "Onay bağlantısı yeni adresine gönderildi.": "Ein Bestätigungslink wurde an deine neue Adresse gesendet.",
  // 894 — oyun tarzı
  "Oyun Tarzı": "Spielstil",
  "Sakin": "Besonnen",
  "Agresif": "Aggressiv",
  "Teknik": "Technisch",
  "Yüksek Tempo": "Hohes Tempo",
  "Güçlü": "Kraftvoll",
  "Baskı altında karar": "Entscheidungen unter Druck",
  "Faul riski": "Foulrisiko",
  "Sakatlık riski": "Verletzungsrisiko",
  "Yorulma": "Ermüdung",
  "Kilit pas / asist": "Schlüsselpass / Vorlage",
  "İlk dokunuş": "Ballannahme",
  "İkili mücadele": "Zweikämpfe",
  "Topsuz koşu / kontra": "Laufwege / Konter",
  "Şut fırsatı": "Schusschancen",
  "Maç içi yorulma": "Ermüdung im Spiel",
  "Maç sonrası yorgunluk": "Ermüdung nach dem Spiel",
  "Topu koruma": "Ballabschirmung",
  "Patlayıcı hız / çalım": "Antritt / Dribbling",
  "Bir sonraki maçtan itibaren geçerli olur": "Gilt ab dem nächsten Spiel",
  "Oyun tarzı kaydedildi": "Spielstil gespeichert",
  // 896 — CSC News yeni sezon
  "YENİ SEZON": "NEUE SAISON"
});

/* 900 — açık artırma */
Object.assign(window.I18N.de, {
  "Açık Artırma": "Auktion",
  "Açık artırma": "Auktion",
  "Süre dolunca en yüksek teklifi veren takımı alır ve kaptan olur.": "Wenn die Zeit abläuft, erhält der Höchstbietende das Team und wird Kapitän.",
  "Kaptanlar açık artırmaya katılamaz — açık artırmaları izleyebilirsin.": "Kapitäne können nicht an Auktionen teilnehmen – du kannst sie aber verfolgen.",
  "Sözleşmeli oyuncular açık artırmaya katılamaz — açık artırmaları izleyebilirsin.": "Spieler mit Vertrag können nicht an Auktionen teilnehmen – du kannst sie aber verfolgen.",
  "Hesabın engelli.": "Dein Konto ist gesperrt.",
  "Şu anda teklif veremezsin.": "Du kannst gerade nicht bieten.",
  "Teklif vermek için giriş yapmalısın.": "Melde dich an, um zu bieten.",
  "Öndesin": "Du führst",
  "Teklifin geçildi": "Überboten",
  "İncele": "Ansehen",
  "İzle": "Verfolgen",
  "Teklif ver": "Bieten",
  "Henüz teklif yok — ilk teklifi sen ver": "Noch keine Gebote – biete als Erster",
  "Teklif": "Gebote",
  "Son 5 teklif": "Letzte 5 Gebote",
  "Önde": "Führt",
  "Henüz teklif yok. Başlangıç fiyatıyla ilk teklifi verebilirsin.": "Noch keine Gebote. Du kannst das erste Gebot zum Startpreis abgeben.",
  "Teklifin": "Dein Gebot",
  "Teklif ettiğin elmas ayrılır; teklifin geçilirse hemen iade edilir. Son 2 dakikada gelen teklif süreyi 2 dakika uzatır.": "Die gebotenen Diamanten werden reserviert; wirst du überboten, bekommst du sie sofort zurück. Ein Gebot in den letzten 2 Minuten verlängert die Zeit um 2 Minuten.",
  "Teklif ettiğin elmas ayrılır; teklifin geçilirse hemen iade edilir.": "Die gebotenen Diamanten werden reserviert; wirst du überboten, bekommst du sie sofort zurück.",
  "Teklif verilemez": "Bieten nicht möglich",
  "Kaptanlar açık artırmaya katılamaz.": "Kapitäne können nicht an Auktionen teilnehmen.",
  "Sözleşmeli oyuncular açık artırmaya katılamaz.": "Spieler mit Vertrag können nicht an Auktionen teilnehmen.",
  "Bu açık artırma sona erdi.": "Diese Auktion ist beendet.",
  "En yüksek teklif zaten senin.": "Du hast bereits das höchste Gebot.",
  "Teklif çok yüksek.": "Das Gebot ist zu hoch.",
  "Bağlantı hatası, tekrar dene.": "Verbindungsfehler, versuche es erneut.",
  "Teklifin verildi — öndesin!": "Gebot abgegeben – du führst!",
  "Bu takım açık artırmada.": "Dieses Team wird versteigert."
});
window.I18N_PATTERNS.de.unshift(
  [/^Zaten (.+?) açık artırmasında öndesin\.$/, "Du führst bereits bei der Auktion von $1."],
  [/^([\d.]+) teklif$/, "$1 Gebote"],
  [/^En az ([\d.]+) 💎 teklif verebilirsin\.$/, "Mindestgebot: $1 💎."],
  [/^Teklifin Geçildi — (.+)$/, "Überboten — $1"],
  [/^Teklifin Düştü — (.+)$/, "Gebot entfallen — $1"],
  [/^Yeniden Öndesin — (.+)$/, "Wieder vorn — $1"],
  [/^Açık Artırmayı Kazandın — (.+)$/, "Auktion gewonnen — $1"],
  [/^Açık Artırma İptal Edildi — (.+)$/, "Auktion abgesagt — $1"],
  [/^Takımdan Çıkarıldın — (.+)$/, "Aus dem Team entfernt — $1"],
  [/^(.+?) açık artırmasında teklifin geçildi\.$/, "Dein Gebot in der Auktion von $1 wurde überboten."],
  [/^• ([\d.]+) 💎 cüzdanına iade edildi\.$/, "• $1 💎 wurden deinem Konto gutgeschrieben."],
  [/^• En yüksek teklif artık ([\d.]+) 💎\.$/, "• Das höchste Gebot liegt jetzt bei $1 💎."],
  [/^Kaptan olduğun için (.+?) açık artırmasındaki teklifin düştü\.$/, "Da du Kapitän geworden bist, ist dein Gebot in der Auktion von $1 entfallen."],
  [/^Sözleşme imzaladığın için (.+?) açık artırmasındaki teklifin düştü\.$/, "Da du einen Vertrag unterschrieben hast, ist dein Gebot in der Auktion von $1 entfallen."],
  [/^(.+?) açık artırmasındaki teklifin düştü\.$/, "Dein Gebot in der Auktion von $1 ist entfallen."],
  [/^Öndeki teklif düştü; ([\d.]+) 💎 teklifinle (.+?) açık artırmasında yeniden öndesin\.$/, "Das Höchstgebot ist entfallen; mit deinem Gebot von $1 💎 führst du wieder bei der Auktion von $2."],
  [/^• ([\d.]+) 💎 cüzdanından ayrıldı; teklifin geçilirse iade edilir\.$/, "• $1 💎 wurden in deinem Konto reserviert; wirst du überboten, bekommst du sie zurück."],
  [/^(.+?) artık senin! Açık artırmayı ([\d.]+) 💎 teklifle kazandın ve takımın kaptanı oldun\.$/, "$1 gehört dir! Du hast die Auktion mit einem Gebot von $2 💎 gewonnen und bist Kapitän des Teams."],
  [/^• Kadro, taktik ve kasa yetkileri artık sende\.$/, "• Kader-, Taktik- und Kassenrechte liegen jetzt bei dir."],
  [/^(.+?) açık artırmayı kazandı ve yeni kaptan oldu\.$/, "$1 hat die Auktion gewonnen und ist der neue Kapitän."],
  [/^(.+?) açık artırması iptal edildi\.$/, "Die Auktion von $1 wurde abgesagt."],
  [/^(.+?) takımı yeni kaptana satıldı; kadroda yer açmak için takımdan çıkarıldın\.$/, "$1 wurde an einen neuen Kapitän verkauft; du wurdest aus dem Team genommen, um Platz im Kader zu schaffen."],
  [/^• Sözleşmen sona erdi\.$/, "• Dein Vertrag ist beendet."],
  [/^• Serbest oyuncusun, hemen yeni bir takıma katılabilirsin\.$/, "• Du bist vereinslos und kannst sofort einem neuen Team beitreten."],
  [/^(.+?) yeni kaptana yer açmak için takımdan çıkarıldı\.$/, "$1 wurde aus dem Team genommen, um Platz für den neuen Kapitän zu schaffen."],
  [/^(.+?) açık artırmada (.+?) takımını aldı, takımdan ayrıldı\.$/, "$1 hat $2 ersteigert und das Team verlassen."],
  [/^(.+?) açık artırmayı kazandı ve takımın yeni kaptanı oldu\.$/, "$1 hat die Auktion gewonnen und ist der neue Kapitän des Teams."],
  [/^Takımın Açık Artırmada — (.+)$/, "Dein Team wird versteigert — $1"],
  [/^(\d+) gün üst üste oyuna girmediğin için (.+?) takımın 3 gün boyunca açık artırmaya çıktı\.$/, "Da du dich $1 Tage hintereinander nicht angemeldet hast, wird dein Team $2 3 Tage lang versteigert."],
  [/^• Alan olursa yeni kaptan o olur; alan olmazsa kaptanlığın düşer\.$/, "• Gewinnt jemand, wird er neuer Kapitän; sonst verlierst du die Kapitänsrolle."],
  [/^• Her iki durumda da takımda üye olarak kalırsın\.$/, "• In beiden Fällen bleibst du als Mitglied im Team."],
  [/^Kaptan (.+?) (\d+) gün üst üste oyuna girmediği için (.+?) 3 gün boyunca açık artırmada\.$/, "Kapitän $1 war $2 Tage hintereinander nicht online, daher wird $3 3 Tage lang versteigert."],
  [/^• Sözleşmeli olsan da kendi takımın için teklif verebilirsin\.$/, "• Auch mit Vertrag kannst du für dein eigenes Team bieten."],
  [/^• Alan olmazsa kaptanlık kurala göre devredilir\.$/, "• Gewinnt niemand, geht die Kapitänsrolle nach der üblichen Regel über."],
  [/^(\d+) gün içinde girmezsen (.+?) takımın 3 gün boyunca açık artırmaya çıkar; alan olmazsa kaptanlığın düşer\.$/, "Wenn du dich nicht innerhalb von $1 Tagen anmeldest, wird dein Team $2 3 Tage lang versteigert; gewinnt niemand, verlierst du die Kapitänsrolle."],
  [/^Takımın Satıldı — (.+)$/, "Dein Team wurde verkauft — $1"],
  [/^Oyuna girmediğin için açık artırmaya çıkan (.+?) takımını (.+?) aldı ve yeni kaptan oldu\.$/, "$1 wurde versteigert, weil du nicht online warst; $2 hat es gewonnen und ist der neue Kapitän."],
  [/^• Takımda üye olarak kalmaya devam ediyorsun\.$/, "• Du bleibst als Mitglied im Team."]
);

/* 901 — kalan maaş */
window.I18N_PATTERNS.de.unshift(
  [/^• Kalan maaşın ([\d.]+) € takım kasasından ödendi\.$/, "• Dein restliches Gehalt von $1 € wurde aus der Teamkasse bezahlt."]
);

/* 903 — enerji paketi */
Object.assign(window.I18N.de, {
  "Enerji Paketi": "Energiepaket",
  "Günlük enerjine eklenir": "Wird deiner Tagesenergie hinzugefügt",
  "Doldu": "Voll",
  "Enerjin": "Deine Energie",
  "Bugünlük hakkın doldu": "Tageslimit erreicht"
});
window.I18N_PATTERNS.de.unshift(
  [/^1 paket$/, "1 Paket"],
  [/^(\d+) paket$/, "$1 Pakete"],
  [/^\+(\d+) Enerji$/, "+$1 Energie"],
  [/^\+(\d+) enerji eklendi$/, "+$1 Energie hinzugefügt"],
  [/^Günlük hak ve kalan enerji (.+) sonra yenilenir$/, "Tageslimit und Restenergie werden in $1 zurückgesetzt"]
);

/* 909 — koltuk seçimi + mevki ücreti */
Object.assign(window.I18N.de, {
  "Yeni koltuk hangi mevkiye açılsın?": "Für welche Position soll der neue Platz sein?",
  "Açılmış koltukları düzenle": "Freigeschaltete Plätze bearbeiten",
  "Koltukları Düzenle": "Plätze bearbeiten",
  "Açılan koltuk": "Freigeschaltete Plätze",
  "❌ Bu mevkide koltuk sınırına ulaşıldı.": "❌ Diese Position hat ihr Platzlimit erreicht.",
  "❌ Bu mevkide oyuncu oturan koltuk kaldırılamaz.": "❌ Ein Platz, auf dem ein Spieler sitzt, kann nicht entfernt werden.",
  "Geçiş ücreti mevki uzaklığına göre": "Die Gebühr richtet sich nach dem Abstand der Positionen:",
  ". Yeteneklerin olduğu gibi korunur.": ". Deine Fähigkeiten bleiben erhalten.",
  "✅ Koltuklar güncellendi": "✅ Plätze aktualisiert"
});
window.I18N_PATTERNS.de.unshift(
  [/^(\d+) Diamond$/, "$1 Diamanten"],
  [/^Yetersiz Diamond! Mevki değişimi (\d+) 💎\.$/, "Nicht genug Diamanten! Ein Positionswechsel kostet $1 💎."]
);

/* 910 — takım adı uzantısı */
Object.assign(window.I18N.de, {
  "Takım Adı": "Teamname",
  "Takım adı": "Teamname",
  "Şu anki ad:": "Aktueller Name:",
  "Kelime": "Wort",
  "Kısaltma": "Kürzel",
  "İlk seçim ücretsiz": "Erste Wahl kostenlos",
  "kasadan": "aus der Kasse",
  "✅ Takım adı güncellendi": "✅ Teamname aktualisiert",
  "❌ Takım kasasında yeterli Diamond yok.": "❌ Nicht genug Diamanten in der Teamkasse.",
  "⚠️ Takım adını yalnız kaptan değiştirebilir.": "⚠️ Nur der Kapitän kann den Teamnamen ändern.",
  "❌ Kaydedilemedi, tekrar dene.": "❌ Speichern fehlgeschlagen, versuch es erneut."
});

/* 911 — Kaptanlık Puanı */
Object.assign(window.I18N.de, {
  "Kaptanlık Puanı": "Kapitänspunkte",
  "KAPTANLIK PUANI": "KAPITÄNSPUNKTE",
  "Kaptanlık puanı": "Kapitänspunkte",
  "Kaptanlık puanın": "Deine Kapitänspunkte",
  "Ödeme:": "Zahlung:",
  "Bu gece sıfırlanır": "Wird heute Nacht zurückgesetzt",
  "Sezon sonunda sıfırlanır.": "Wird am Saisonende zurückgesetzt.",
  "Hesaba eklendi": "Gutgeschrieben",
  "Ödenen elmas ve kaptanlık puanı iade edilmez.": "Gezahlte Diamanten und Kapitänspunkte werden nicht erstattet.",
  "Haftalık yarışlar": "Wöchentliche Rennen",
  "Sezon sonu sıfırlama": "Zurücksetzung zum Saisonende",
  "Takım satın alma (sistem)": "Teamkauf (System)",
  "Haftalık yarışlardan kaptanlık puanı kazandın.": "Du hast in den Wochenrennen Kapitänspunkte verdient.",
  "Her yarışta sıralamadaki yerine göre 100 puana kadar kaptanlık puanı kazanırsın; birinci 100 alır. Üç yarışın puanı toplanır, haftada en fazla 300.": "In jedem Rennen bekommst du je nach Platz bis zu 100 Kapitänspunkte; Platz 1 erhält 100. Die drei Rennen werden addiert, höchstens 300 pro Woche.",
  "Puan yarış bitince kendiliğinden hesabına yazılır.": "Die Punkte werden nach dem Rennen automatisch gutgeschrieben.",
  "Sistemin yönettiği takımları alırken 1 puan 1 elmas yerine geçer; yetmeyen kısım elmasla tamamlanır.": "Beim Kauf systemgeführter Teams zählt 1 Punkt wie 1 Diamant; der Rest wird mit Diamanten bezahlt.",
  "Kullanılmayan kaptanlık puanları sezonun 40. günü bitince, yeni sezon başlarken sıfırlanır.": "Nicht genutzte Kapitänspunkte werden nach Tag 40 der Saison zurückgesetzt, wenn die neue Saison beginnt."
});
window.I18N_PATTERNS.de.unshift(
  [/^Sezon sonunda sıfırlanır · (\d+) gün$/, "Zurücksetzung zum Saisonende · $1 Tage"],
  [/^Bakiye ([\d.]+)$/, "Guthaben $1"],
  [/^Kaptanlık Puanı — \+(\d+)$/, "Kapitänspunkte — +$1"],
  [/^Kaptanlık Puanı · (.+)$/, "Kapitänspunkte · $1"]
);

/* 912 — kupa müzesi + kaptanlık puanı bilgisi */
Object.assign(window.I18N.de, {
  "KUPA MÜZESİ": "TROPHÄENMUSEUM",
  "Her yarışta ilk 100 sıraya kaptanlık puanı verilir: birinci 100, ikinci 90, üçüncü 80, dördüncü 70 … yüzüncü 10 puan alır. Üç yarışın puanı toplanır, haftada en fazla 300.": "In jedem Rennen bekommen die Top 100 Kapitänspunkte: Platz 1 erhält 100, Platz 2 90, Platz 3 80, Platz 4 70 … Platz 100 10 Punkte. Die drei Rennen werden addiert, höchstens 300 pro Woche."
});

/* 913 — kaptanlar sıralaması */
Object.assign(window.I18N.de, {
  "Kaptanlar": "Kapitäne",
  "KAPTANLAR": "KAPITÄNE",
  "Liderler ve kupalar": "Anführer und Pokale",
  "Kaptan Puanı": "Kapitänswertung",
  "Kupa Sayısı": "Pokale",
  "kupa": "Pokale",
  "En İyi 100 Kaptan — kaptanken kazanılanlar": "Top 100 Kapitäne — als Kapitän erreicht",
  "Henüz sıralamada kaptan yok": "Noch keine Kapitäne in der Wertung",
  "Kaptan Sıralaması — Kurallar": "Kapitänsrangliste — Regeln",
  "Lig Sıralaması — Kurallar": "Ligarangliste — Regeln",
  "Kaptanlık yarışı": "Kapitänsrennen",
  "Championship · EURO": "Championship · EURO",
  "Kaptanken (milli takımda teknik direktörken) kazanılanlar kariyer boyunca birikir; takım değişince silinmez.": "Alles, was als Kapitän (bzw. Nationaltrainer) erreicht wird, summiert sich über die Karriere und bleibt beim Teamwechsel erhalten.",
  "Avrupa kupalarında ve EURO'da Son 32, Son 16, Çeyrek Final, Yarı Final ve Final'e her çıkış, o kupanın bir galibiyeti kadar puan verir.": "In den Europapokalen und bei der EURO bringt jeder Einzug ins Sechzehntel-, Achtel-, Viertel-, Halbfinale und Finale so viele Punkte wie ein Sieg in diesem Wettbewerb.",
  "Kaptanken kazanılan kaptanlık puanının onda biri eklenir.": "Ein Zehntel der als Kapitän verdienten Kapitänspunkte wird hinzugerechnet.",
  "Sıralama 30 dakikada bir güncellenir.": "Die Rangliste wird alle 30 Minuten aktualisiert."
});

/* 917 — Pro görevler notu (emojisiz) */
Object.assign(window.I18N.de, {
  "Pro görevler oyunun en büyük zaferleri — şampiyonluklar ve milli takım. Tek seferlik, kalıcı.": "Pro-Aufgaben sind die größten Erfolge des Spiels — Titel und Nationalmannschaft. Einmalig und dauerhaft."
});

/* 923 — Ayarlar: emojisiz düğme adı, kısaltılmış destek notu */
Object.assign(window.I18N.de, {
  "Şikayet Bildir": "Problem melden",
  "Şikayet, istek ve taleplerin admine iletilir.": "Deine Beschwerden, Anfragen und Wünsche gehen an den Administrator."
});

/* 931 — kulüp mevki kontenjanı kalktı: dolu bot kaptanlı takım uyarısı */
Object.assign(window.I18N.de, {
  "Bu takımda yer yok, sadece satın alınabilir.": "In diesem Team ist kein Platz frei, es kann nur gekauft werden.",
  "⛔ Bu takımda yer yok, sadece satın alınabilir.": "⛔ In diesem Team ist kein Platz frei, es kann nur gekauft werden."
});

/* 932 — Transfer: Takım Arıyorum / Futbolcu Arıyorum ilanları, ana sayfa İlan Ver */
Object.assign(window.I18N.de, {
  "Takım Arıyorum": "Suche ein Team",
  "Futbolcu Arıyorum": "Suche Spieler",
  "Takım arayan oyuncular.": "Spieler, die ein Team suchen.",
  "Oyuncu arayan takımlar.": "Teams, die Spieler suchen.",
  "Oyuncu ara...": "Spieler suchen...",
  "Takım ara...": "Teams suchen...",
  "İlan Ver": "Anzeige aufgeben",
  "İlanın": "Deine Anzeige",
  "Takımının ilanı": "Anzeige deines Teams",
  "Aranan": "Gesucht",
  "En az OVR": "Min. OVR",
  "Boş koltuk": "Freie Plätze",
  "İlan yok.": "Keine Anzeigen.",
  "Takım Arıyorum İlanı": "Anzeige: Suche ein Team",
  "Futbolcu Arıyorum İlanı": "Anzeige: Suche Spieler",
  "Aranan mevki": "Gesuchte Positionen",
  "İlanı Yayınla": "Anzeige veröffentlichen",
  "Kaptan takıma katarsa takım kasasından cüzdanına geçer.": "Nimmt dich ein Kapitän auf, geht es aus der Teamkasse in deine Geldbörse.",
  "Öde ve Kat": "Zahlen & holen",
  "İlan yayınlandı": "Anzeige veröffentlicht",
  "İlan kaldırıldı": "Anzeige entfernt",
  "Geçersiz değer.": "Ungültiger Wert.",
  "Bu ilan artık yok.": "Diese Anzeige gibt es nicht mehr.",
  "Şartı karşılamıyorsun.": "Du erfüllst die Bedingung nicht.",
  "Takım kasasında yeterli bakiye yok.": "Nicht genug Guthaben in der Teamkasse.",
  "İlan ver, takımlar seni bulsun.": "Gib eine Anzeige auf, Teams finden dich.",
  "Oyunun sosyal ağı. Paylaşım yap, oyuncuları takip et.": "Das soziale Netzwerk des Spiels. Poste und folge Spielern."
});

/* 934 — CSC Media: yorumlar, ⋯ menü Profil, paylaşım kutusu */
Object.assign(window.I18N.de, {
  "Aklından ne geçiyor?": "Was denkst du gerade?",
  "Yorumlar": "Kommentare",
  "Henüz yorum yok.": "Noch keine Kommentare.",
  "Yorum ekle…": "Kommentar hinzufügen…",
  "Bu gönderiye zaten yorum yaptın.": "Du hast diesen Beitrag bereits kommentiert.",
  "Yorum gönderilemedi": "Kommentar konnte nicht gesendet werden",
  "Yorum silinemedi": "Kommentar konnte nicht gelöscht werden",
  "Yorumu şikayet et": "Kommentar melden",
  "Yorumu sil": "Kommentar löschen",
  "Bağlantı hatası": "Verbindungsfehler",
  "Profil": "Profil"
});
window.I18N_PATTERNS.de.push([/^(\d+) yorumun tümünü gör$/, "Alle $1 Kommentare ansehen"]);

/* 934e — takım kasasına bağış 10. seviyeden itibaren */
Object.assign(window.I18N.de, {
  "Bağış için 10. seviye gerekli.": "Zum Spenden ist Level 10 erforderlich.",
  "10. seviye gerekli": "Level 10 erforderlich",
  "Oyuncular cüzdanından kasaya € ve elmas koyar": "Spieler zahlen € und Diamanten aus ihrer Geldbörse in die Kasse ein"
});

/* 937 — gelen kutusu: haftalık yarışlar ve maç sonu tek mesaj */
Object.assign(window.I18N.de, {
  "Sonuçlandı": "Beendet",
  "Katılmadın": "Nicht teilgenommen",
  "Elmas ödülü": "Diamantenbelohnung",
  "Haftalık Yarışlar": "Wochenrennen",
  "Haftalık yarışlar sonuçlandı": "Die Wochenrennen sind beendet",
  "Bir sonraki lig maçında oynayamazsın": "Du darfst im nächsten Ligaspiel nicht spielen",
  "Bir sonraki milli maçta oynayamazsın": "Du darfst im nächsten Länderspiel nicht spielen",
  "İyileşene kadar maçlarda oynayamazsın": "Du kannst bis zur Genesung nicht spielen",
  "Haftalık yarışlarda sıran, kaptanlık puanın ve elmas ödülün.": "Deine Platzierung, Kapitänspunkte und Diamantenbelohnung in den Wochenrennen."
});

// 939 — Sonuçlar sayfası (emojisiz metinler)
Object.assign(window.I18N.de, { "Ülke Seç": "Land wählen", "Klasman Seç": "Liga wählen", "Turnuva Seç": "Turnier wählen", "Oyuncu Reytingleri": "Spielernoten", "Canlı Olaylar": "Live-Ereignisse", "Henüz önemli olay yok": "Noch keine wichtigen Ereignisse", "Devre arası — oyuncular dinleniyor.": "Halbzeit — die Spieler erholen sich.", "Maç başlamayı bekliyor...": "Warten auf den Anpfiff...", "Maç yeni başladı, takımlar tempoyu yakalıyor.": "Das Spiel hat gerade begonnen, die Teams finden ihren Rhythmus.", "İlk yarı — temkin ve gözlem dönemi.": "Erste Halbzeit — eine vorsichtige, abwartende Phase.", "İlk yarı sonu yaklaşıyor, baskılar artıyor.": "Das Ende der ersten Halbzeit naht, der Druck wächst.", "İkinci yarı — taktiksel hamleler yapılıyor.": "Zweite Halbzeit — es werden taktische Wechsel vorgenommen.", "Son düzlük — her saniye değerli.": "Die Schlussphase — jede Sekunde zählt.", "Önceki gün": "Vorheriger Tag", "Sonraki gün": "Nächster Tag" });

// 940b — düello enerji ödülü (kurallar, antrenman bilgisi)
Object.assign(window.I18N.de, { "Puan, Enerji ve Hak": "Punkte, Energie und Limits", "Galibiyet, beraberlik ve mağlubiyet enerjisi. Düello bitince enerjine eklenir ve günlük enerji sınırını aşabilir. Hiçbir seçim yapmayan oyuncu enerji almaz.": "Energie für Sieg, Unentschieden und Niederlage. Sie wird nach dem Duell deiner Energie gutgeschrieben und kann dein tägliches Energielimit überschreiten. Wer keine einzige Wahl trifft, bekommt keine Energie.", "Galibiyet, beraberlik ve mağlubiyet enerjisi. Maç bitince enerjine eklenir ve günlük enerji sınırını aşabilir. Maçtan çıkan ya da üst üste 3 sırasını kaçıran oyuncu enerji almaz.": "Energie für Sieg, Unentschieden und Niederlage. Sie wird nach dem Spiel deiner Energie gutgeschrieben und kann dein tägliches Energielimit überschreiten. Wer das Spiel verlässt oder 3 Züge in Folge verpasst, bekommt keine Energie.", "Takım arkadaşınla düello yalnız eğlence içindir: puan ve enerji verilmez, günlük hakkından düşmez.": "Ein Duell mit einem Teamkollegen ist nur zum Spaß: keine Punkte und keine Energie, und es zählt nicht zu deinen täglichen Duellen.", "Takım arkadaşınla FİSKE yalnız eğlence içindir: puan ve enerji verilmez, günlük hakkından düşmez. Taşlar ev ve deplasman formasıyla ayrılır.": "FİSKE mit einem Teamkollegen ist nur zum Spaß: keine Punkte und keine Energie, und es zählt nicht zu deinem Tageslimit. Die Scheiben tragen Heim- und Auswärtstrikot.", "Düello oynayarak da enerji kazanırsın: galibiyet 3, beraberlik 2, mağlubiyet 1. Bu enerji günlük tavanın üstüne de eklenir.": "Auch Duelle bringen Energie: 3 für einen Sieg, 2 für ein Unentschieden, 1 für eine Niederlage. Diese Energie kann dein Tageslimit überschreiten." });

/* 943 — Gelişim: Mevki Çalış · Özel Yetenek */
Object.assign(window.I18N.de, {
  "Mevki Çalış": "Positionstraining",
  "Özel Yetenek": "Spezialfähigkeit",
  "Mevkilerin": "Deine Positionen",
  "Ana": "Haupt",
  "2. mevki": "2. Position",
  "3. mevki": "3. Position",
  "Ana mevki": "Hauptposition",
  "Çalışılabilir": "Trainierbar",
  "mevkisi açıldı.": "Position freigeschaltet.",
  "Dizilişte bu mevkide cezasız oynarsın.": "In der Aufstellung spielst du hier ohne Abzug.",
  "2. mevki çalışılıyor": "2. Position im Training",
  "3. mevki çalışılıyor": "3. Position im Training",
  "Hemen Bitir": "Sofort beenden",
  "2. mevki · çalışılabilir": "2. Position · trainierbar",
  "3. mevki · çalışılabilir": "3. Position · trainierbar",
  "Önce yanındaki mevkiyi aç": "Zuerst die benachbarte Position freischalten",
  "Özel Yeteneklerin": "Deine Spezialfähigkeiten",
  "1. yetenek": "1. Fähigkeit",
  "2. yetenek": "2. Fähigkeit",
  "3. yetenek": "3. Fähigkeit",
  "1. yetenek · çalışılabilir": "1. Fähigkeit · trainierbar",
  "2. yetenek · çalışılabilir": "2. Fähigkeit · trainierbar",
  "3. yetenek · çalışılabilir": "3. Fähigkeit · trainierbar",
  "1. yetenek çalışılıyor": "1. Fähigkeit im Training",
  "2. yetenek çalışılıyor": "2. Fähigkeit im Training",
  "3. yetenek çalışılıyor": "3. Fähigkeit im Training",
  "edinildi": "freigeschaltet",
  "Önce mevkisini aç": "Zuerst die Position freischalten",
  "Nasıl çalışır": "So funktioniert’s",
  "Ne kazandırır": "Was du bekommst",
  "Bilmen gerekenler": "Gut zu wissen",
  "Yeterli paran yok! Gerekli: 2.500 €": "Nicht genug Geld! Benötigt: 2.500 €",
  "Zaten devam eden bir çalışman var.": "Du hast bereits eine laufende Einheit.",
  "Çalışma başlatılamadı.": "Einheit konnte nicht gestartet werden.",
  "Bitirilemedi.": "Konnte nicht beendet werden.",
  "Özel Yetenekler": "Spezialfähigkeiten",
  "Her çalışma 10 dakika sürer ve barı 1 doldurur.": "Jede Einheit dauert 10 Minuten und füllt den Balken um 1.",
  "2. mevki 100 bar, 3. mevki 200 bar. Bar dolunca mevki senin olur.": "2. Position 100 Balken, 3. Position 200 Balken. Ist der Balken voll, gehört dir die Position.",
  "Çalışmayı başlatmak 2.500 €.": "Eine Einheit zu starten kostet 2.500 €.",
  "Hemen Bitir ile kalan her dakika 1": "Sofort beenden: 1 pro verbleibender Minute",
  "Sadece sahip olduğun bir mevkiye komşu mevki açılabilir.": "Du kannst nur eine Position neben einer bereits vorhandenen freischalten.",
  "Ana mevkin dahil en fazla 3 mevki.": "Bis zu 3 Positionen einschließlich deiner Hauptposition.",
  "Edindiğin mevkide dizilişte cezasız oynarsın.": "Auf einer freigeschalteten Position spielst du ohne Abzug.",
  "Edindiğin her yeni mevki piyasa değerini ve maaşını artırır.": "Jede neue Position erhöht deinen Marktwert und dein Gehalt.",
  "Antrenmanla aynı anda çalışabilirsin, enerji harcamaz.": "Läuft parallel zum Training und kostet keine Energie.",
  "Mevki Değiştir yapsan da edindiğin mevkiler kalır.": "Freigeschaltete Positionen bleiben auch bei einem Positionswechsel.",
  "Kaleciler mevki çalışamaz.": "Torhüter können keine Positionen trainieren.",
  "1. yetenek 150 bar, 2. yetenek 200 bar, 3. yetenek 250 bar.": "1. Fähigkeit 150 Balken, 2. 200 Balken, 3. 250 Balken.",
  "Sadece sahip olduğun mevkilerin yeteneklerini alabilirsin. Mevki Çalış ile yeni mevki açtıkça yeni yetenekler gelir.": "Du kannst nur Fähigkeiten deiner Positionen nehmen. Neue Positionen aus dem Positionstraining bringen neue Fähigkeiten.",
  "En fazla 3 yetenek.": "Bis zu 3 Fähigkeiten.",
  "Yetenek maçta ilgili an geldiğinde devreye girer.": "Die Fähigkeit greift im Spiel, wenn der passende Moment kommt.",
  "Edindiğin her yetenek piyasa değerini ve maaşını artırır.": "Jede Fähigkeit erhöht deinen Marktwert und dein Gehalt.",
  "Penaltı Avcısı": "Elfmeterkiller",
  "Penaltı kurtarma +%15": "Elfmeterparaden +15 %",
  "Penaltıda kurtarış şansın artar, seri penaltılar dahil.": "Deine Chance, Elfmeter zu halten, steigt – auch im Elfmeterschießen.",
  "Refleks Ustası": "Reflexmeister",
  "Yakın kurtarış +%10": "Paraden aus kurzer Distanz +10 %",
  "Yakın mesafeden atılan şutlarda kurtarış şansın artar.": "Deine Chance, Schüsse aus kurzer Distanz zu halten, steigt.",
  "Bire Bir Ustası": "Eins-gegen-eins-Meister",
  "Bire bir kurtarış +%12": "Paraden im Eins-gegen-eins +12 %",
  "Bire bir pozisyonlarda kurtarış şansın artar.": "Deine Chance, Eins-gegen-eins-Situationen zu entschärfen, steigt.",
  "Hava Hakimi": "Luftherrscher",
  "Hava topu +%12": "Hohe Bälle +12 %",
  "Orta ve kornerlerde topu alma şansın artar.": "Deine Chance, Flanken und Ecken abzufangen, steigt.",
  "Libero Kaleci": "Mitspielender Torwart",
  "Kontra başlatma +%10": "Konter einleiten +10 %",
  "Uzun degaj ve oyun kurmayla kontra başlatma şansın artar.": "Mit weiten Abschlägen und Spielaufbau leitest du öfter Konter ein.",
  "Duvar": "Die Mauer",
  "Şut bloklama +%12": "Schussblocks +12 %",
  "Rakip şutlarını bloklama şansın artar.": "Deine Chance, gegnerische Schüsse zu blocken, steigt.",
  "Hava Kulesi": "Kopfballturm",
  "Kafa topları +%12": "Kopfbälle +12 %",
  "Savunmada ve kornerde hücumda kafa toplarında daha etkilisin.": "Du gewinnst mehr Kopfbälle in der Abwehr und bei offensiven Ecken.",
  "Temiz Müdahale": "Sauberer Zweikämpfer",
  "Müdahale +%8 · Faul −%25": "Zweikämpfe +8 % · Fouls −25 %",
  "Müdahalelerin daha başarılı, faul yapma riskin azalır.": "Deine Zweikämpfe gelingen öfter und du foulst seltener.",
  "Markaj Ustası": "Manndecker",
  "Rakip şutu −%8": "Gegnerische Schüsse −8 %",
  "Markaj yaptığın oyuncunun şut fırsatı azalır.": "Der Spieler, den du deckst, kommt seltener zum Abschluss.",
  "Bindiren Bek": "Offensiver Außenverteidiger",
  "Orta / asist +%10": "Flanken / Vorlagen +10 %",
  "Kanattan bindirmelerde orta ve asist şansın artar.": "Bei Vorstößen über außen kommen mehr Flanken und Vorlagen.",
  "Kilit Pas": "Schlüsselpass",
  "Gol pası +%10": "Torvorlagen +10 %",
  "Gol pası verme şansın artar.": "Deine Chance auf Torvorlagen steigt.",
  "Pres Makinesi": "Pressingmaschine",
  "Top kapma +%10": "Ballgewinne +10 %",
  "Pres yaparak top kapma şansın artar.": "Dein Pressing erobert den Ball öfter.",
  "Uzaktan Füze": "Fernschuss-Rakete",
  "Uzaktan gol +%15": "Fernschusstore +15 %",
  "Ceza sahası dışından gol şansın artar.": "Deine Chance auf Tore von außerhalb des Strafraums steigt.",
  "Dinamo": "Dynamo",
  "Yorulma −%15": "Ermüdung −15 %",
  "Maç içinde daha az yorulursun.": "Du ermüdest im Spiel weniger.",
  "Çalım Kralı": "Dribbelkönig",
  "Çalım +%10": "Dribblings +10 %",
  "Çalım başarın artar.": "Deine Dribblings gelingen öfter.",
  "Frikik Ustası": "Freistoßexperte",
  "Frikik golü +%20": "Freistoßtore +20 %",
  "Takımın frikiklerini sen kullanırsın, frikik golü şansın artar.": "Du schießt die Freistöße deines Teams und triffst öfter.",
  "Penaltı golü +%12": "Elfmetertore +12 %",
  "Takımın penaltılarını sen kullanırsın, penaltı golü şansın artar.": "Du schießt die Elfmeter deines Teams und verwandelst öfter.",
  "Gizli Forvet": "Hängende Spitze",
  "Şut fırsatı +%10": "Torchancen +10 %",
  "Ceza sahasına arkadan sızarsın, şut fırsatın artar.": "Du stößt aus dem Rückraum in den Strafraum und kommst öfter zum Abschluss.",
  "Bitirici": "Vollstrecker",
  "Bire bir gol +%12": "Tore im Eins-gegen-eins +12 %",
  "Bire bir pozisyonlarda gol şansın artar.": "Deine Chance, im Eins-gegen-eins zu treffen, steigt.",
  "Kafa Golcüsü": "Kopfballspezialist",
  "Kafa golü +%12": "Kopfballtore +12 %",
  "Kafa vuruşlarında gol şansın artar.": "Deine Chance auf Kopfballtore steigt."
});

/* 944 — Özel Yetenek dolabı · Mevki Çalış kilidi */
Object.assign(window.I18N.de, {
  "En fazla 3 yetenek kullanabilirsin.": "Du kannst höchstens 3 Fähigkeiten nutzen.",
  "Kaydedilemedi.": "Konnte nicht gespeichert werden.",
  "Önce başladığın mevkiyi tamamla.": "Schließe zuerst die begonnene Position ab.",
  "Her yetenek 200 bar. Bar dolunca yetenek senin olur.": "Jede Fähigkeit braucht 200 Balken. Ist der Balken voll, gehört sie dir.",
  "Sahip olduğun mevkilere uyan tüm yetenekleri alabilirsin. Mevki Çalış ile yeni mevki açtıkça yeni yetenekler gelir.": "Du kannst alle Fähigkeiten bekommen, die zu deinen Positionen passen. Neue Positionen aus dem Positionstraining bringen neue Fähigkeiten.",
  "Aynı anda 3 yetenek kullanırsın. Diğerleri dolapta durur, istediğin zaman değiştirebilirsin.": "Du nutzt gleichzeitig 3 Fähigkeiten. Die anderen bleiben im Spind, du kannst jederzeit tauschen.",
  "Dolaptan yeteneği sürükleyip slota bırak, slottan dolaba sürükleyince çıkar. Dokunarak da taşıyabilirsin.": "Zieh eine Fähigkeit aus dem Spind auf einen Slot, zurück in den Spind nimmt sie heraus. Antippen verschiebt sie auch.",
  "Sadece Aktif Slotlardaki yetenekler maçta devreye girer.": "Nur Fähigkeiten in den aktiven Slots wirken im Spiel.",
  "Diğer oyuncular profilinde kullandığın yetenekleri görür.": "Andere Spieler sehen in deinem Profil die Fähigkeiten, die du nutzt.",
  "Edindiğin ilk 3 yetenek piyasa değerini ve maaşını artırır.": "Deine ersten 3 Fähigkeiten erhöhen Marktwert und Gehalt.",
  "Başladığın mevki tamamlanmadan başka bir mevkiye çalışamazsın.": "Du kannst keine andere Position trainieren, bevor die begonnene fertig ist.",
  "4. yetenek · çalışılabilir": "4. Fähigkeit · trainierbar",
  "4. yetenek çalışılıyor": "4. Fähigkeit im Training",
  "5. yetenek · çalışılabilir": "5. Fähigkeit · trainierbar",
  "5. yetenek çalışılıyor": "5. Fähigkeit im Training",
  "6. yetenek · çalışılabilir": "6. Fähigkeit · trainierbar",
  "6. yetenek çalışılıyor": "6. Fähigkeit im Training",
  "7. yetenek · çalışılabilir": "7. Fähigkeit · trainierbar",
  "7. yetenek çalışılıyor": "7. Fähigkeit im Training",
  "8. yetenek · çalışılabilir": "8. Fähigkeit · trainierbar",
  "8. yetenek çalışılıyor": "8. Fähigkeit im Training",
  "9. yetenek · çalışılabilir": "9. Fähigkeit · trainierbar",
  "9. yetenek çalışılıyor": "9. Fähigkeit im Training",
  "10. yetenek · çalışılabilir": "10. Fähigkeit · trainierbar",
  "10. yetenek çalışılıyor": "10. Fähigkeit im Training",
  "11. yetenek · çalışılabilir": "11. Fähigkeit · trainierbar",
  "11. yetenek çalışılıyor": "11. Fähigkeit im Training",
  "12. yetenek · çalışılabilir": "12. Fähigkeit · trainierbar",
  "12. yetenek çalışılıyor": "12. Fähigkeit im Training",
  "13. yetenek · çalışılabilir": "13. Fähigkeit · trainierbar",
  "13. yetenek çalışılıyor": "13. Fähigkeit im Training",
  "14. yetenek · çalışılabilir": "14. Fähigkeit · trainierbar",
  "14. yetenek çalışılıyor": "14. Fähigkeit im Training",
  "15. yetenek · çalışılabilir": "15. Fähigkeit · trainierbar",
  "15. yetenek çalışılıyor": "15. Fähigkeit im Training",
  "16. yetenek · çalışılabilir": "16. Fähigkeit · trainierbar",
  "16. yetenek çalışılıyor": "16. Fähigkeit im Training",
  "17. yetenek · çalışılabilir": "17. Fähigkeit · trainierbar",
  "17. yetenek çalışılıyor": "17. Fähigkeit im Training",
  "18. yetenek · çalışılabilir": "18. Fähigkeit · trainierbar",
  "18. yetenek çalışılıyor": "18. Fähigkeit im Training",
  "19. yetenek · çalışılabilir": "19. Fähigkeit · trainierbar",
  "19. yetenek çalışılıyor": "19. Fähigkeit im Training",
  "20. yetenek · çalışılabilir": "20. Fähigkeit · trainierbar",
  "20. yetenek çalışılıyor": "20. Fähigkeit im Training"
});

/* 945 — Mevki Değiştir: ek mevki */
Object.assign(window.I18N.de, {
  "Sadece komşu mevkiye geçebilirsin.": "Du kannst nur auf eine benachbarte Position wechseln.",
  "Bu mevkiye şu an çalışıyorsun.": "Du trainierst diese Position gerade.",
  "Mevkin değiştirildi.": "Deine Position wurde geändert."
});

/* 947 — tek çalışma · çalışmayı iptal et */
Object.assign(window.I18N.de, {
  "Çalışmayı iptal et": "Training abbrechen",
  "İptal ederseniz tüm çalışma kaybolur, geri alınamaz.": "Wenn du abbrichst, geht der gesamte Fortschritt verloren und kann nicht rückgängig gemacht werden.",
  "Çalışma iptal edildi.": "Training abgebrochen.",
  "Çalışma iptal edilemedi.": "Training konnte nicht abgebrochen werden.",
  "Önce başladığın mevkiyi bitir ya da iptal et.": "Beende oder brich zuerst die begonnene Position ab.",
  "Önce başladığın yeteneği bitir ya da iptal et.": "Beende oder brich zuerst die begonnene Fähigkeit ab.",
  "Kilitli": "Gesperrt"
});

/* 946 · 948 — maç akışı sahası */
Object.assign(window.I18N.de, {
  "Blokladı": "Geblockt",
  "Büyük fırsat": "Großchance",
  "Dışarı": "Vorbei",
  "Faul kazandı": "Foul gezogen",
  "Frikik Golü": "Freistoßtor",
  "Kafa Golü": "Kopfballtor",
  "Kilit pas": "Schlüsselpass",
  "Korner Golü": "Tor nach Ecke",
  "Kritik müdahale": "Entscheidendes Tackling",
  "Müthiş kurtarış": "Glanzparade",
  "Ofsayt · gol iptal": "Abseits · Tor aberkannt",
  "Oyun dışı": "Platzverweis",
  "Pas arası": "Ballgewinn",
  "Penaltı Golü": "Elfmetertor",
  "Penaltı kurtardı!": "Elfmeter gehalten!",
  "Senin golün": "Dein Tor",
  "Top kaptı": "Ball erobert",
  "Uzaklaştırdı": "Geklärt",
  "Uzaktan Gol": "Fernschusstor",
  "İkiliyi kazandı": "Zweikampf gewonnen"
});

/* 955 — Şifremi Unuttum */
Object.assign(window.I18N.de, {
  "Kayıtlı e-posta adresini gir.": "Gib deine registrierte E-Mail-Adresse ein."
});

/* 960 — Kayıt olmadan giriş (misafir) */
Object.assign(window.I18N.de, {
  "Kayıt Olmadan Giriş": "Ohne Registrierung fortfahren",
  "Kariyerini Başlat": "Starte deine Karriere",
  "Hesap Oluştur": "Konto erstellen",
  "Hesabın var mı?": "Schon ein Konto?",
  "Misafir": "Gast"
});

/* 961 — Takım Mesajı */
Object.assign(window.I18N.de, {
  "Takım Mesajı": "Teamnachricht",
  "Mesajını yaz…": "Schreib deine Nachricht…",
  "Mesaj gönderildi": "Nachricht gesendet",
  "Bugün en fazla 5 takım mesajı gönderebilirsin.": "Du kannst pro Tag höchstens 5 Teamnachrichten senden.",
  "Takım mesajını yalnız kaptan ve yardımcılar gönderebilir.": "Nur der Kapitän und die Vizekapitäne können Teamnachrichten senden.",
  "Mesaj gönderilemedi. Tekrar dene.": "Nachricht konnte nicht gesendet werden. Versuch es erneut."
});

/* 963 — Sözleşme sistemi kalktı */
Object.assign(window.I18N.de, {
  "Önerdiği şartlar": "Angebotene Bedingungen",
  "Bu takıma hemen katılabilirsin. İstediğin zaman ayrılabilirsin (sistem maaşını alırsın).": "Du kannst diesem Team sofort beitreten. Du kannst jederzeit gehen (du erhältst das Systemgehalt).",
  "Bu takımın katılım şartlarını (min yetenek/seviye) karşılamıyorsun. Kaptan onayı için katılım isteği gönder.": "Du erfüllst die Aufnahmekriterien dieses Teams nicht (min. Fähigkeit/Level). Sende eine Beitrittsanfrage zur Bestätigung durch den Kapitän.",
  "🔄 Ara Dönem": "🔄 Zwischenphase",
  "Bu günlerde lig maçları oynanmaz. Kadronu güçlendirmek, sakat veya formdan düşen oyuncularını toparlamak için sezon ortasında iyi bir fırsattır.": "An diesen Tagen finden keine Ligaspiele statt. Eine gute Gelegenheit zur Saisonmitte, deinen Kader zu verstärken und verletzte oder formschwache Spieler wieder aufzubauen.",
  "Lig sezonu sona erdi. Bu dönemde milli takımların katıldığı": "Die Ligasaison ist beendet. Jetzt startet das Turnier der Nationalmannschaften,",
  "Oyuncular istediği zaman katılır, ayrılır": "Spieler kommen und gehen, wann sie wollen",
  "Artık patron sensin! Kadronu kur, takvime göz at.": "Jetzt bist du der Boss! Stell deinen Kader zusammen und wirf einen Blick in den Kalender.",
  "Kasa yeterli olduğunda biriken maaşın sonraki maaş gününde ödenir.": "Sobald genug Geld in der Kasse ist, wird dein ausstehendes Gehalt am nächsten Zahltag ausgezahlt.",
  "Gelir artırmak için tesisleri yükselt veya bağış topla.": "Um die Einnahmen zu steigern, bau die Anlagen aus oder sammle Spenden.",
  "Teklifsiz katılır.": "Tritt ohne Angebot bei."
});

/* 965 — Takım sohbeti · rol satırları */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de; if (!P) return;
  P.unshift(
    [/^(.+?), (.+?)'(?:y?[ıiuü]) yardımcı kaptan yaptı\.$/, "$1 hat $2 zum Vizekapitän ernannt."],
    [/^(.+?), (.+?)'(?:y?[ıiuü]) yardımcılıktan aldı\.$/, "$1 hat $2 als Vizekapitän abgesetzt."],
    [/^(.+?), (.+?)'(?:y?[ıiuü]) kaptan yaptı\.$/, "$1 hat $2 zum Kapitän ernannt."]
  );
})();

/* 967 — Kasa bilgisi · gelir ve gider */
Object.assign(window.I18N.de, {
  "eklenir. Oyuncu maaşları, takım kitleri ve tesis geliştirmeleri finanstan ödenir. Bağış yaparak finansa kişisel destek verebilirsin.": "hinzugefügt. Spielergehälter, Teamkits und Anlagen-Upgrades werden aus den Finanzen bezahlt. Mit einer Spende kannst du die Finanzen persönlich unterstützen."
});

/* 968 — Takım kampı · Çalışkan Takım · maç primi · maaş avansı */
Object.assign(window.I18N.de, {
 "Kamp": "Lager",
 "Takım Kampı": "Trainingslager",
 "Milli Kamp": "Nationales Lager",
 "Başlatma": "Startfenster",
 "Kapanmasına": "Schließt in",
 "Açılmasına": "Öffnet in",
 "Bugünkü kamp kaçırıldı": "Das heutige Lager wurde verpasst",
 "Yarın": "Morgen",
 "Bugünkü maç": "Heutiges Spiel",
 "Bugünkü milli maç": "Heutiges Länderspiel",
 "Bugün resmi maç yok": "Heute kein Pflichtspiel",
 "Bugün milli maç yok": "Heute kein Länderspiel",
 "Kampı Başlat": "Lager starten",
 "Kamp sürüyor": "Lager läuft",
 "Kamp tamamlandı": "Lager beendet",
 "Kampa katıldın": "Du bist dabei",
 "Bugünkü maçlara": "Für die heutigen Spiele",
 "3 puan": "3 Punkte",
 "2 puan": "2 Punkte",
 "1 puan": "1 Punkt",
 "İlk saat": "Erste Stunde",
 "2. saat": "2. Stunde",
 "Son saat": "Letzte Stunde",
 "kişi": "Spieler",
 "şimdi": "jetzt",
 "Bu Hafta": "Diese Woche",
 "sıra": "Platz",
 "Ödül": "Belohnung",
 "Milli Kadro": "Nationalkader",
 "Kamp bilgisi alınamadı": "Lagerdaten nicht geladen",
 "Kamp başladı": "Lager gestartet",
 "Kampı günde bir kez kaptan veya yardımcılar başlatır. Ücret takım kasasından ödenir.": "Kapitän oder Vize starten das Lager einmal täglich. Die Gebühr zahlt die Teamkasse.",
 "Kamp, takımın ülkesinin saatiyle 05:00'te açılır ve günün ilk maçına en az 4 saat kala başlatılmalıdır. Başlatılmazsa o günün kampı kaçırılır.": "Das Lager öffnet um 05:00 Uhr in der Ortszeit des Teams und muss mindestens 4 Stunden vor dem ersten Spiel des Tages starten. Sonst verfällt es.",
 "Kamp 3 saat sürer. Katılan oyuncu o günün maç veya maçlarına yetenek bonusuyla çıkar: ilk saatte +%6, ikinci saatte +%4, son saatte +%2.": "Das Lager dauert 3 Stunden. Teilnehmer spielen die Spiele des Tages mit Fähigkeitsbonus: +6 % in der ersten, +4 % in der zweiten, +2 % in der letzten Stunde.",
 "Kamp az da olsa yorar: kondisyon biraz düşer. Dayanıklılığı yüksek oyuncu daha az etkilenir.": "Das Lager ermüdet etwas: Die Kondition sinkt leicht. Spieler mit hoher Ausdauer sind weniger betroffen.",
 "Haftalık yarışta ilk saatte katılan 3, ikinci saatte 2, son saatte 1 puan kazandırır. Puan kamp bitince yazılır.": "Im Wochenrennen bringt ein Teilnehmer der ersten Stunde 3 Punkte, der zweiten 2, der letzten 1. Punkte zählen, wenn das Lager endet.",
 "Haftanın ilk 100 takımına euro ödülü takım kasasına yatar. Birinci takım bir hafta boyunca rozeti taşır.": "Die Top 100 der Woche erhalten eine Euro-Belohnung in die Teamkasse. Der Sieger trägt eine Woche das Abzeichen.",
 "Milli kampı T.D. başlatır. Kamp ücretsizdir.": "Der Nationaltrainer startet das Lager. Es ist kostenlos.",
 "Kamp, ülkenin kendi saatiyle 05:00'te açılır ve günün ilk milli maçına en az 4 saat kala başlatılmalıdır. Başlatılmazsa o günün kampı kaçırılır.": "Das Lager öffnet um 05:00 Uhr in der Ortszeit des Landes und muss mindestens 4 Stunden vor dem ersten Länderspiel des Tages starten. Sonst verfällt es.",
 "Kamp 3 saat sürer. Katılan oyuncu o günün milli maçına yetenek bonusuyla çıkar: ilk saatte +%6, ikinci saatte +%4, son saatte +%2.": "Das Lager dauert 3 Stunden. Teilnehmer spielen das Länderspiel mit Bonus: +6 % erste, +4 % zweite, +2 % letzte Stunde.",
 "Kampa milli kadrodaki oyuncular katılabilir. T.D. kimlerin katıldığını görür.": "Spieler im Nationalkader können teilnehmen. Der Trainer sieht, wer dabei ist.",
 "Çalışkan Takım": "Fleißigstes Team",
 "ÇALIŞKAN TAKIM": "FLEISSIGSTES TEAM",
 "Birlikte çalış, kazan": "Gemeinsam trainieren, gewinnen",
 "Takımının sırası": "Platz deines Teams",
 "Geçen haftanın en çalışkanı": "Fleißigstes der Vorwoche",
 "Bu hafta henüz kamp yapılmadı": "Diese Woche noch kein Lager",
 "kamp": "Lager",
 "Avans": "Vorschuss",
 "Prim yok": "Keine Prämie",
 "Kupa": "Pokal",
 "Prim Koy": "Prämie setzen",
 "Prim iptal edildi": "Prämie storniert",
 "Kaptan bu maça prim koymadı": "Der Kapitän hat keine Prämie gesetzt",
 "Oyuna girenler": "Eingesetzte Spieler",
 "Maç kadrosu": "Spieltagskader",
 "Tüm kadro": "Ganzer Kader",
 "en fazla": "bis zu",
 "Prim bilgisi alınamadı": "Prämiendaten nicht geladen",
 "Maç Primi": "Spielprämie",
 "Para birimi": "Währung",
 "Kişi başı prim": "Prämie pro Spieler",
 "Kimler alır": "Wer erhält sie",
 "İlk 11 + oyuna giren yedekler": "Startelf + eingewechselte Spieler",
 "İlk 11 + yedekler": "Startelf + Bank",
 "Maç kadrosunda olmayanlar dahil": "Auch Spieler außerhalb des Kaders",
 "En fazla ödeme": "Maximale Auszahlung",
 "Kasa bu primi karşılamıyor": "Die Kasse deckt diese Prämie nicht",
 "Kişi başı tavanı aştın": "Du hast das Limit pro Spieler überschritten",
 "Vazgeç": "Abbrechen",
 "Prim kaydedildi": "Prämie gespeichert",
 "Prim kaldırıldı": "Prämie entfernt",
 "TALEP EDİLEBİLİR": "VERFÜGBAR",
 "günlük maaş": "Tageslöhne",
 "SONRAKİ MAAŞ": "NÄCHSTES GEHALT",
 "Günlük maaş": "Tageslohn",
 "Biriken gün": "Angesammelte Tage",
 "Bu dönem alınan avans": "Vorschuss in dieser Periode",
 "Avans İste": "Vorschuss anfordern",
 "Talebin kaptanda": "Deine Anfrage liegt beim Kapitän",
 "onay bekliyor": "wartet auf Freigabe",
 "Talebi Geri Çek": "Anfrage zurückziehen",
 "Bu dönemin avansını aldın": "Du hast den Vorschuss dieser Periode erhalten",
 "Henüz biriken maaşın yok": "Noch kein Lohn angesammelt",
 "Avanslarım": "Meine Vorschüsse",
 "Henüz avans yok": "Noch keine Vorschüsse",
 "Bekleyen talepler": "Offene Anfragen",
 "Bekleyen talep yok": "Keine offenen Anfragen",
 "Reddet": "Ablehnen",
 "Onayla": "Genehmigen",
 "Avans geçmişi": "Vorschussverlauf",
 "Onaylandı": "Genehmigt",
 "Reddedildi": "Abgelehnt",
 "Maaştan kesildi": "Vom Gehalt abgezogen",
 "Düştü": "Verfallen",
 "maaşından": "Gehalt",
 "Avans bilgisi alınamadı": "Vorschussdaten nicht geladen",
 "Avans talebin kaptana gitti": "Deine Vorschussanfrage ging an den Kapitän",
 "Avans onaylandı": "Vorschuss genehmigt",
 "Avans reddedildi": "Vorschuss abgelehnt",
 "Maaş günü geçtiği için talep düştü": "Die Anfrage ist verfallen, der Zahltag ist vorbei",
 "Maç primi": "Spielprämie",
 "Maaş avansı": "Gehaltsvorschuss",
 "Sonuç": "Ergebnis",
 "Kapsam": "Umfang",
 "Prim alan": "Empfänger",
 "Onaylayan": "Genehmigt von",
 "Biriken maaş": "Angesammelter Lohn",
 "Kesinti": "Abzug",
 "Taksit tutarı": "Rate",
 "Avans kesintisi": "Vorschussabzug",
 "Sezon maaşı": "Saisongehalt",
 "Maaş borcu ödemesi": "Nachzahlung Gehalt",
 "Bunu yalnız kaptan yapabilir": "Nur der Kapitän kann das",
 "Milli kampı T.D. başlatır": "Der Nationaltrainer startet das Lager",
 "Maç başladı, prim kilitlendi": "Das Spiel hat begonnen, Prämie gesperrt",
 "Tutar gir": "Betrag eingeben",
 "Talep edilebilir tutarı aştın": "Du hast den verfügbaren Betrag überschritten",
 "Bekleyen bir talebin var": "Du hast bereits eine offene Anfrage",
 "Kaptan avans alamaz": "Der Kapitän kann keinen Vorschuss nehmen",
 "Talep bulunamadı": "Anfrage nicht gefunden",
 "Milli kadroda değilsin": "Du bist nicht im Nationalkader",
 "Kamp henüz başlatılamaz": "Das Lager kann noch nicht starten",
 "Bugün kamp yok": "Heute kein Lager",
 "Kamp zaten sürüyor": "Das Lager läuft bereits",
 "Kamp zaten başladı": "Das Lager hat bereits begonnen",
 "Prim kilitlendi": "Prämie gesperrt"
});
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de; if (!P) return;
  P.unshift(
    [/^(.+?) takım kampını başlattı\. İlk saatte katılan maça \+%6 güçle çıkar\.$/, "$1 hat das Trainingslager gestartet. Wer in der ersten Stunde mitmacht, spielt mit +6 %."],
    [/^Takım kampı tamamlandı: (\d+) oyuncu katıldı, (\d+) puan\.$/, "Trainingslager beendet: $1 Spieler dabei, $2 Punkte."],
    [/^Çalışkan Takım yarışını birinci bitirdik! (.+?) kasaya yattı, rozet bir hafta bizde\.$/, "Wir haben das Rennen „Fleißigstes Team“ gewonnen! $1 in die Kasse, das Abzeichen gehört eine Woche uns."],
    [/^Çalışkan Takım yarışını (\d+)\. sırada bitirdik: (.+?) kasaya yattı\.$/, "Platz $1 im Rennen „Fleißigstes Team“: $2 in die Kasse."],
    [/^(.+?), (.+?) maçının primini kaldırdı\.$/, "$1 hat die Prämie für das Spiel gegen $2 entfernt."],
    [/^(.+?) maçının primi kasa yetmediği için iptal edildi\.$/, "Die Prämie für das Spiel gegen $1 wurde storniert: zu wenig Geld in der Kasse."],
    [/^(.+?) maçının primi ödenmedi: primi alacak en az 5 oyuncu yok\.$/, "Die Prämie für das Spiel gegen $1 wurde nicht gezahlt: weniger als 5 berechtigte Spieler."],
    [/^(.+?) maçı primi ödendi: (\d+) oyuncuya (.+?) \(toplam (.+?)\)\.$/, "Prämie für das Spiel gegen $1 gezahlt: $3 an $2 Spieler (gesamt $4)."],
    [/^Maç Primi — (.+)$/, "Spielprämie — $1"],
    [/^Maaş Avansı — (.+)$/, "Gehaltsvorschuss — $1"],
    [/^Avans Talebin Reddedildi$/, "Dein Vorschuss wurde abgelehnt"],
    [/^(.+?) ([\d.]+) € avans talebini onaylamadı\.$/, "$1 hat deinen Vorschuss über $2 € nicht genehmigt."],
    [/^(.+?), (.+?) maçına prim koydu: (.+?) · (oyuna girenler|maç kadrosu|tüm kadro)\.$/, function (m) { var w = { 'galibiyete': "Sieg", 'beraberliğe': "Remis", 'mağlubiyete': "Niederlage" }, kp = {"oyuna girenler": "eingesetzte Spieler", "maç kadrosu": "Spieltagskader", "tüm kadro": "ganzer Kader"}; return "$1 hat eine Prämie für das Spiel gegen $2 gesetzt: ".replace('$1', m[1]).replace('$2', m[2]) + m[3].split(', ').map(function (x) { var s = x.indexOf(' '); return (w[x.slice(0, s)] || x.slice(0, s)) + ' ' + x.slice(s + 1); }).join(', ') + ' · ' + (kp[m[4]] || m[4]) + '.'; }]
  );
})();

/* 968b — prim: sıradaki maçlar */
Object.assign(window.I18N.de, { "Yaklaşan resmi maç yok": "Kein anstehendes Pflichtspiel" });

/* 969 — takım hero bar prim baloncuğu */
Object.assign(window.I18N.de, { "Yaklaşan maçlarda prim yok": "Keine Prämien für die nächsten Spiele" });

/* 970 — kampa katılanlar baloncuğu */
Object.assign(window.I18N.de, { "Kampa Katılanlar": "Lagerteilnehmer" });

/* 971 — Katılım Şartları: talepsiz / talepli giriş */
Object.assign(window.I18N.de, { "Giriş şekli": "Beitrittsart", "Talepsiz": "Offen", "Talepli": "Auf Anfrage", "Oyuncular direkt katılır": "Spieler treten direkt bei", "Oyuncular katılma talebi gönderir": "Spieler senden eine Beitrittsanfrage", "Minimum şartlar": "Mindestanforderungen", "Takıma Gir": "Team beitreten", "🚀 Takıma Gir": "🚀 Team beitreten", "📨 Katılma Talebi Gönder": "📨 Beitrittsanfrage senden", "Bu takıma katılma talebiyle girilir. Kaptan onaylarsa takıma katılırsın.": "Diesem Team trittst du per Beitrittsanfrage bei. Wenn der Kapitän zustimmt, bist du im Team.", "✓ Kaydedildi": "✓ Gespeichert" });

/* 972 — kamp: takıma yeni gelen 24 saat */
Object.assign(window.I18N.de, { "Katılım": "Teilnahme", "Takım değiştirme cezan bitene kadar kampa katılamazsın": "Du kannst erst nach Ablauf deiner Wechselsperre am Lager teilnehmen", "Kendi isteğiyle ayrılan ya da sözleşmesizken takım değiştiren oyuncu 24 saat kampa katılamaz.": "Wer freiwillig geht oder ohne Vertrag das Team wechselt, kann 24 Stunden nicht am Lager teilnehmen." });

/* 974 — transfer: Takımlar · Futbolcular · transfer durumu · scout */
Object.assign(window.I18N.de, {"Futbolcular": "Spieler", "Talep ile": "Mit Anfrage", "Şu an hemen girebileceğin takım yok": "Gerade kein Team, dem du sofort beitreten kannst", "Takım bulunamadı": "Kein Team gefunden", "Min OVR": "Min. OVR", "Min seviye": "Min. Level", "Talep Gönderildi": "Anfrage gesendet", "Takıma katıldı": "Ins Team aufgenommen", "Transfer Durumun": "Dein Transferstatus", "Teklif gelirse?": "Wenn ein Angebot kommt?", "Hemen giderim": "Ich gehe sofort", "Muhtemelen giderim": "Ich gehe wahrscheinlich", "Bunu düşünürüm": "Ich denke darüber nach", "Gitme ihtimalim var": "Ich könnte wechseln", "Çok zayıf ihtimal": "Sehr unwahrscheinlich", "Takımımda mutluyum": "Glücklich in meinem Team", "Bu seçimi senden başka kimse göremez.": "Niemand außer dir sieht diese Auswahl.", "Kaydedildi": "Gespeichert", "Scout'u kaptan ve yardımcılar kullanır.": "Scout wird von Kapitänen und Vize-Kapitänen genutzt.", "İhtimal": "Wahrscheinlichkeit"});

/* 975 — kayıtta takım · ilk 11 şansı · Ligini Seç · transfer tebriği */
Object.assign(window.I18N.de, {"Ligini Seç": "Wähle deine Liga", "Kariyerine bu ülkenin liginde başlarsın.": "Du startest deine Karriere in der Liga dieses Landes.", "Uyruğun": "Deine Nationalität", "İlk 11 şansın": "Deine Startelf-Chance", "Çok aranıyor": "Gefragt", "Kalabalık": "Überfüllt", "Öneri": "Tipp", "Yeni transfer": "Neuzugang", "seni transfer etti!": "hat dich verpflichtet!", "Güçlen, ilk 11'e gir, kariyerinde yüksel!": "Werde stärker, kämpf dich in die Startelf, steig in deiner Karriere auf!", "Kaptansın. Başka bir takıma geçmek için önce takımını devret ya da sat.": "Du bist Kapitän. Um zu einem anderen Team zu wechseln, übergib oder verkaufe zuerst dein Team.", "Teklif Gönderildi": "Angebot gesendet", "Antrenmanla güçlen, ilk 11'e gir, takımınla birlikte yüksel. Üst ligler, Avrupa kupaları ve milli takım seni bekliyor!": "Trainiere, werde stärker, kämpf dich in die Startelf und steig mit deinem Team auf. Höhere Ligen, Europapokale und die Nationalmannschaft warten auf dich!", "Takım sohbetine uğra, yeni takım arkadaşlarına merhaba de!": "Schau im Team-Chat vorbei und sag deinen neuen Teamkollegen Hallo!"});
window.I18N_PATTERNS.de.push(
  [/^Hoş geldin (.+)! Scout ekibimiz seni keşfetti ve (.+) kadrosuna kattı\.$/, "Willkommen $1! Unsere Scouts haben dich entdeckt und $2 hat dich verpflichtet."]
);

/* 975d — teklif / istek 24 saat · red mesajı */
Object.assign(window.I18N.de, {"Kalan süre": "Verbleibende Zeit", "Süresi doldu": "Abgelaufen", "Teklifin süresi doldu (24 saat).": "Das Angebot ist abgelaufen (24 Stunden)."});
window.I18N_PATTERNS.de.push(
  [/^Teklif Reddedildi — (.+)$/, "Angebot abgelehnt — $1"],
  [/^(.+), (.+) için yaptığın transfer teklifini reddetti\.$/, "$1 hat dein Transferangebot für $2 abgelehnt."]
);

/* 976 — Düello › Hızlı Eşleş (lobi) */
Object.assign(window.I18N.de, {"Hızlı Eşleş": "Schnelles Match", "Rakip Aranıyor": "Gegner wird gesucht", "Rakip Bulundu": "Gegner gefunden", "Başlıyor": "Start in"});
window.I18N_PATTERNS.de.push(
  [/^Lobide (\d+) oyuncu$/, "$1 in der Lobby"],
  [/^Lobide (\d+) oyuncu bekliyor$/, "$1 Spieler warten in der Lobby"],
  [/^Çevrimiçi (\d+)$/, "Online $1"]
);

/* 977 — kayıt adımları */
Object.assign(window.I18N.de, {"Avatar seç": "Avatar wählen"});


/* 978 — Takımdan Ayrıl: kalan maaş */
window.I18N_PATTERNS.de.unshift(
  [/^(.+?) takımından ayrılmak istediğine emin misin\?\s+İstediğin zaman tekrar bir takıma katılabilirsin veya satın alabilirsin\.\s+Ayrıldıktan sonra 24 saat resmi maçlarda oynayamazsın\.\s+Kalan maaşın yanar\.$/, "Willst du $1 wirklich verlassen?\n\nDu kannst jederzeit wieder einem Team beitreten oder eins kaufen.\n\nNach dem Verlassen darfst du 24 Stunden lang keine Pflichtspiele bestreiten.\n\nDein restliches Gehalt verfällt."]
);

/* 980 — sadakat */
Object.assign(window.I18N.de, {"Sadakat": "Treue", "Sadakat puanı": "Treuepunkte", "Kazandırır": "Bringt Punkte", "Kaybettirir": "Kostet Punkte", "Takımında geçen her gün": "Jeder Tag in deinem Team", "Takımınla oynadığın her resmi maç": "Jedes Pflichtspiel für dein Team", "Sezonu aynı takımda bitirmek": "Die Saison im selben Team beenden", "Takımdan kendi isteğinle ayrılmak": "Das Team freiwillig verlassen", "10 gün dolmadan ayrılmak": "Vor 10 Tagen gehen", "5'e iner": "Sinkt auf 5", "3 günden uzun oyuna girmemek": "Länger als 3 Tage nicht spielen", "−1 / gün": "−1 / Tag", "Maaşa sadakat primi": "Treuebonus aufs Gehalt", "Takımlara yalnız katılma isteğiyle girer": "Teams nur per Beitrittsanfrage", "En fazla 150 puan": "Höchstens 150 Punkte", "Sadakat primi": "Treuebonus", "⛔ Sadakatin E: takımlara yalnız katılma isteğiyle girebilirsin.": "⛔ Deine Treue ist E: Du kannst Teams nur per Beitrittsanfrage beitreten.", "⛔ Sadakatin E: bu takıma giremezsin. Kaptanlı bir takıma katılma isteği gönder.": "⛔ Deine Treue ist E: Du kannst diesem Team nicht beitreten. Sende einem Team mit Kapitän eine Beitrittsanfrage.", "Vefalı": "Treu", "Aynı takımda 1 sezon kal": "Bleib 1 Saison im selben Team", "Kulüp Efsanesi": "Vereinslegende", "Aynı takımda 5 sezon bitir": "Beende 5 Saisons im selben Team"});
window.I18N_PATTERNS.de.unshift(
  [/^(.+?) takımından ayrılmak istediğine emin misin\?\s+İstediğin zaman tekrar bir takıma katılabilirsin veya satın alabilirsin\.\s+Ayrıldıktan sonra 24 saat resmi maçlarda oynayamazsın\.\s+Kalan maaşın yanar\.\s+Sadakat puanın (\d+) → (\d+) olur\.$/, "Willst du $1 wirklich verlassen?\n\nDu kannst jederzeit wieder einem Team beitreten oder eins kaufen.\n\nNach dem Verlassen darfst du 24 Stunden lang keine Pflichtspiele bestreiten.\n\nDein restliches Gehalt verfällt.\n\nDeine Treuepunkte sinken von $2 auf $3."],
  [/^(A\+|A|B|C|D) için (\d+) puan$/, "Noch $2 Punkte bis $1"],
  [/^Aynı takımda (\d+) gün kal$/, "Bleib $1 Tage im selben Team"],
  [/^• Sadakat primi \((.+?) · \+%(\d+)\): (.+)$/, "• Treuebonus ($1 · +$2 %): $3"]
);

/* 980b — sadakat kartı 5. seviye */
Object.assign(window.I18N.de, {"5. seviyede açılır": "Ab Level 5 freigeschaltet", "Sadakat Kartın Açıldı": "Deine Treuekarte ist freigeschaltet", "5. seviyeye ulaştın, sadakat kartın açıldı. Başlangıç puanın 20 (D).": "Du hast Level 5 erreicht, deine Treuekarte ist freigeschaltet. Dein Startwert ist 20 (D).", "• Takımında geçen her gün +1": "• Jeder Tag in deinem Team +1", "• Takımınla oynadığın her resmi maç +1": "• Jedes Pflichtspiel für dein Team +1", "• Sezonu aynı takımda bitirmek +10": "• Die Saison im selben Team beenden +10", "• Kendi isteğinle ayrılırsan puanın düşer; 10 gün dolmadan ayrılırsan 5'e iner.": "• Freiwilliges Verlassen senkt deine Punkte; wer vor 10 Tagen geht, fällt auf 5.", "• B ve üstünde maaşına sadakat primi eklenir.": "• Ab B gibt es einen Treuebonus aufs Gehalt.", "Kuralların tamamı için profilindeki Sadakat kutusuna dokun.": "Tippe in deinem Profil auf das Treue-Feld, um alle Regeln zu sehen."});

/* 982 — Takım sohbeti · forma numarası satırı */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de; if (!P) return;
  P.unshift(
    [/^(.+?), (.+?)'(?:n?[ıiuü]n) forma numarasını değiştirdi: (\d+)\s→\s(\d+)$/, "$1 hat die Rückennummer von $2 geändert: $3 → $4"],
    [/^(.+?) forma numarasını değiştirdi: (\d+)\s→\s(\d+)$/, "$1 hat die eigene Rückennummer geändert: $2 → $3"]
  );
})();

/* 984 — Antrenman Takımı */
Object.assign(window.I18N.de, {"ANTRENMAN TAKIMI": "TRAININGSTEAM", "Takımca çalış, kazan": "Gemeinsam trainieren, gewinnen", "Bu hafta henüz antrenman yapılmadı": "Diese Woche wurde noch nicht trainiert", "İlk yarış Cuma başlıyor": "Das erste Rennen startet am Freitag", "Geçen haftanın Antrenman Takımı": "Trainingsteam der letzten Woche", "Bu ödül zaten toplandı.": "Diese Belohnung wurde bereits eingesammelt.", "Ödülü yalnız kaptan ya da yardımcı kaptan toplayabilir.": "Nur der Kapitän oder ein Vizekapitän kann die Belohnung einsammeln.", "Takımın ilk 100 içinde değil, bu hafta ödül yok.": "Dein Team ist nicht in den Top 100, diese Woche keine Belohnung.", "Ödül alınamadı, tekrar dene.": "Belohnung konnte nicht eingesammelt werden, versuch es erneut.", "Takımlar yarışır. Takımdaki oyuncuların bu hafta antrenmana harcadığı enerji takımın puanına eklenir.": "Teams treten gegeneinander an. Die Energie, die die Spieler des Teams diese Woche ins Training stecken, zählt zur Punktzahl des Teams.", "Takıma sonradan katılan oyuncunun yalnız katıldıktan sonra yaptığı antrenmanlar sayılır; eski takımında yaptıkları eski takımında kalır.": "Bei einem später beigetretenen Spieler zählt nur das Training nach dem Beitritt; Training beim alten Team bleibt beim alten Team.", "Haftanın birincisi, bir sonraki hafta boyunca Antrenman Takımı rozetini taşır; rozet her hafta yeni birinciye geçer.": "Der Wochensieger trägt das Trainingsteam-Abzeichen die ganze nächste Woche; das Abzeichen geht jede Woche an den neuen Sieger.", "Rozeti taşıyan takımın oyuncuları antrenmanlardan %5 fazla yetenek puanı kazanır.": "Spieler des Teams mit dem Abzeichen erhalten im Training 5 % mehr Fähigkeitspunkte.", "Ödül, ödül penceresi içinde toplanmazsa iptal olur.": "Wird die Belohnung nicht im Belohnungsfenster eingesammelt, verfällt sie.", "Ödülü takımın kaptanı ya da yardımcı kaptanı toplar; elmaslar takım kasasına eklenir. Sonuç, kaptan ve yardımcılara gelen kutusuyla bildirilir.": "Der Kapitän oder ein Vizekapitän sammelt die Belohnung ein; die Diamanten gehen in die Teamkasse. Das Ergebnis erhalten Kapitän und Vizes per Posteingang.", "Antrenman Takımı": "Trainingsteam", "Harcanan enerji": "Verbrauchte Energie", "Katkı veren oyuncu": "Beitragende Spieler", "Kasaya": "In die Kasse", "Kaptan ya da yardımcı toplar": "Sammelt Kapitän oder Vize ein", "Toplandı": "Eingesammelt", "Antrenman Takımı sonuçlandı": "Trainingsteam abgeschlossen", "Takımında aktif": "In deinem Team aktiv", "Antrenman Takımı rozeti": "Trainingsteam-Abzeichen", "Çalışkan Takım rozeti": "Fleißiges-Team-Abzeichen", "Rozeti taşıyan takımın oyuncuları antrenmanlardan %5 fazla XP kazanır.": "Spieler des Teams mit dem Abzeichen erhalten im Training 5 % mehr XP."});
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de; if (!P) return;
  P.unshift(
    [/^💎 \+(\d+) elmas takım kasasına eklendi$/, "💎 +$1 Diamanten in die Teamkasse"],
    [/^(.+?), Antrenman Takımı ödülünü topladı: (\d+) 💎 kasaya eklendi$/, "$1 hat die Trainingsteam-Belohnung eingesammelt: $2 💎 in die Kasse"],
    [/^Takımın Antrenman Takımı yarışını (\d+)\. sırada bitirdi\. Ödülü, ödül penceresi kapanmadan kaptan ya da yardımcı kaptan toplamalı; toplanmazsa yanar\.$/, "Dein Team hat das Trainingsteam-Rennen auf Platz $1 beendet. Kapitän oder Vizekapitän müssen die Belohnung vor Ende des Belohnungsfensters einsammeln, sonst verfällt sie."],
    [/^Takımın Antrenman Takımı yarışını (\d+)\. sırada bitirdi\.$/, "Dein Team hat das Trainingsteam-Rennen auf Platz $1 beendet."]
  );
})();

/* 985 — Reddedilen teklif / talep beklemesi */
Object.assign(window.I18N.de, {"Teklif Gönderilemez": "Angebot nicht möglich", "Bu oyuncu teklifinizi zaten reddetti. 48 saat boyunca tekrar teklif gönderilemez.": "Dieser Spieler hat euer Angebot bereits abgelehnt. 48 Stunden lang kann kein neues Angebot gesendet werden.", "Talep Gönderilemez": "Anfrage nicht möglich", "Bu takım talebini reddetti. 24 saat boyunca tekrar talep gönderemezsin.": "Dieses Team hat deine Anfrage abgelehnt. 24 Stunden lang kannst du keine neue Anfrage senden.", "48 saat boyunca bu oyuncuya yeni teklif gönderilemez.": "Diesem Spieler kann 48 Stunden lang kein neues Angebot gesendet werden.", "Bu takıma 24 saat boyunca yeni istek gönderemezsin; başka takımlara başvurabilirsin.": "Diesem Team kannst du 24 Stunden lang keine neue Anfrage senden; du kannst dich bei anderen Teams bewerben."});

/* 986 — Takım › Kamp › Antrenman Performansı */
Object.assign(window.I18N.de, {"Antrenman Performansı": "Trainingsleistung", "antrenman": "Trainings", "Tümünü gör": "Alle anzeigen", "Daha az göster": "Weniger anzeigen", "Liste, takımdaki oyuncuların bu hafta antrenmanlara harcadığı enerjiyi gösterir.": "Die Liste zeigt, wie viel Energie jeder Spieler des Teams diese Woche ins Training gesteckt hat.", "Harcanan her enerji, Antrenman Takımı yarışında takımın puanına eklenir. Takımlar toplam enerjiye göre sıralanır.": "Jede verbrauchte Energie zählt im Trainingsteam-Rennen für die Punkte des Teams. Die Teams werden nach Gesamtenergie gereiht.", "Oyuncunun yalnız takıma katıldıktan sonra yaptığı antrenmanlar sayılır; eski takımında yaptıkları orada kalır.": "Es zählen nur Trainings nach dem Beitritt zum Team; Trainings im alten Team bleiben dort.", "Haftanın ilk 100 takımı elmas ödülü kazanır. Ödülü kaptan veya yardımcılar toplar, elmaslar takım kasasına eklenir. Süresinde toplanmayan ödül iptal olur.": "Die 100 besten Teams der Woche erhalten Diamanten. Der Kapitän oder ein Vize holt die Belohnung ab, die Diamanten gehen in die Teamkasse. Nicht rechtzeitig abgeholte Belohnungen verfallen.", "Birinci takım bir hafta boyunca Antrenman Takımı rozetini taşır; oyuncuları antrenmanlardan %5 fazla yetenek puanı kazanır.": "Das Siegerteam trägt eine Woche lang das Trainingsteam-Abzeichen; seine Spieler erhalten im Training 5 % mehr Fähigkeitspunkte."});

/* 988 — Kaptanlar sekmesi ilk 50 */
Object.assign(window.I18N.de, {"En İyi 50 Kaptan — kaptanken kazanılanlar": "Top 50 Kapitäne — als Kapitän erreicht"});

/* 990 — Takım › Alt Yapı */
Object.assign(window.I18N.de, {"Alt Yapı": "Akademie", "yeni": "neu", "Yeni katılım yok": "Keine Neuzugänge", "Alt yapıda oyuncu yok": "Keine Spieler in der Akademie", "Alt yapıya katılış": "In der Akademie seit", "Son giriş": "Letzter Login", "Son 14 gün antrenman": "Training (letzte 14 Tage)", "A Takıma Çıkar": "In die erste Mannschaft", "Alt Yapıdan Gönder": "Aus der Akademie entlassen", "Oyuna yeni katılan oyuncular gerçek kaptanlı takımlarda önce alt yapıya katılır.": "In Teams mit echtem Kapitän beginnen neue Spieler in der Akademie.", "Alt yapı oyuncusu takımın tüm haklarından yararlanır: tesisler, takım sohbeti, kamp ve haftalık yarışlar.": "Akademiespieler haben alle Rechte im Team: Einrichtungen, Teamchat, Trainingslager und Wochenrennen.", "Kaptan ve yardımcılar oyuncuyu A takıma çıkarabilir ya da alt yapıdan gönderebilir.": "Kapitän und Vizes können einen Spieler in die erste Mannschaft holen oder aus der Akademie entlassen.", "Alt yapı oyuncusu maaş almaz; A takıma çıkınca maaşı başlar. İstediği zaman cezasız ayrılabilir.": "Akademiespieler erhalten kein Gehalt; es beginnt mit dem Aufstieg. Sie können jederzeit ohne Strafe gehen.", "Katıldıktan sonra 2 gün hiç girmeyen alt yapı oyuncusu, yeni gelen oyuncuya yerini bırakır.": "Ein Akademiespieler, der sich nach dem Beitritt 2 Tage nicht einloggt, macht Platz für einen Neuzugang.", "Yabancı oyuncu kontenjanı dolu": "Ausländerkontingent voll", "Bu mevkide yer yok": "Kein Platz auf dieser Position", "A takıma çıkarıldı": "In die erste Mannschaft geholt", "Alt yapıdan gönderildi": "Aus der Akademie entlassen", "Bu oyuncu alt yapıdan gönderilsin mi?": "Diesen Spieler aus der Akademie entlassen?", "Alt yapıya katıldın": "Du bist der Akademie beigetreten", "alt yapısına yerleştin!": "hat dich in die Akademie aufgenommen!", "Kendini burada geliştirebilir veya başka takımlar arayabilirsin.": "Du kannst dich hier entwickeln oder andere Teams suchen.", "A takımda": "Erste Mannschaft"});
window.I18N_PATTERNS.de.unshift(
  [/^(.+?) alt yapıya katıldı\. Merhaba de!$/, "$1 ist der Akademie beigetreten. Sag Hallo!"],
  [/^(.+?) A takıma çıktı\.$/, "$1 wurde in die erste Mannschaft geholt."],
  [/^(.+?) alt yapıdan gönderildi\.$/, "$1 wurde aus der Akademie entlassen."],
  [/^(.+?) alt yapıdan ayrıldı, yerini yeni gelen oyuncuya bıraktı\.$/, "$1 hat die Akademie verlassen und Platz für einen Neuzugang gemacht."],
  [/^(.+?) alt yapıdan ayrıldı\.$/, "$1 hat die Akademie verlassen."]
);

/* 990b — otomatik gelen kutusu mesajları · alt yapıdan ayrılma onayı */
Object.assign(window.I18N.de, {"Kendini burada geliştirebilir veya başka takımlar arayabilirsin. Kaptan ve yardımcıları seni A takıma çıkarabilir; maaşın A takımda başlar.": "Du kannst dich hier entwickeln oder andere Teams suchen. Kapitän und Vizes können dich in die erste Mannschaft holen; dein Gehalt beginnt in der ersten Mannschaft.", "• Maaşın A takımda başlar.": "• Dein Gehalt beginnt in der ersten Mannschaft.", "Ceza yok; hemen yeni bir takıma katılabilirsin.": "Keine Strafe; du kannst sofort einem neuen Team beitreten."});
window.I18N_PATTERNS.de.unshift(
  [/^Alt Yapıya Katıldın — (.+)$/, "Akademie beigetreten — $1"],
  [/^Hoş geldin (.+?)! Scout ekibimiz seni keşfetti ve (.+) alt yapısına yerleştirdi\.$/, "Willkommen $1! Unsere Scouts haben dich entdeckt und in die Akademie von $2 aufgenommen."],
  [/^A Takıma Çıktın — (.+)$/, "In die erste Mannschaft — $1"],
  [/^Tebrikler! (.+?) seni (.+) A takımına çıkardı\.$/, "Glückwunsch! $1 hat dich in die erste Mannschaft von $2 geholt."],
  [/^Alt Yapıdan Ayrıldın — (.+)$/, "Akademie verlassen — $1"],
  [/^(.+) yönetimi seni alt yapıdan gönderdi\.$/, "Die Leitung von $1 hat dich aus der Akademie entlassen."],
  [/^2 gündür oyuna girmediğin için (.+) alt yapısındaki yerini yeni gelen bir oyuncuya bıraktın\.$/, "Weil du 2 Tage nicht gespielt hast, hast du deinen Platz in der Akademie von $1 einem Neuzugang überlassen."],
  [/^(.+?) alt yapısından ayrılmak istediğine emin misin\?\s+Ceza yok; hemen yeni bir takıma katılabilirsin\.$/, "Willst du die Akademie von $1 wirklich verlassen?\n\nKeine Strafe; du kannst sofort einem neuen Team beitreten."]
);

/* 997 — Pasif kaptan açık artırması 24 saat */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de; if (!P) return;
  P.unshift(
    [/^(\d+) gün üst üste oyuna girmediğin için (.+?) takımın 24 saat boyunca açık artırmaya çıktı\.$/, "Da du dich $1 Tage hintereinander nicht angemeldet hast, wird dein Team $2 24 Stunden lang versteigert."],
    [/^Kaptan (.+?) (\d+) gün üst üste oyuna girmediği için (.+?) 24 saat boyunca açık artırmada\.$/, "Kapitän $1 war $2 Tage hintereinander nicht online, daher wird $3 24 Stunden lang versteigert."],
    [/^(\d+) gün içinde girmezsen (.+?) takımın 24 saat boyunca açık artırmaya çıkar; alan olmazsa kaptanlığın düşer\.$/, "Wenn du dich nicht innerhalb von $1 Tagen anmeldest, wird dein Team $2 24 Stunden lang versteigert; gewinnt niemand, verlierst du die Kapitänsrolle."]
  );
})();

/* 999 — Takım sohbeti bağış satırı · Kariyer › Takım Geçmişi */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de; if (!P) return;
  var N = function (x) { return Number(String(x).replace(/\./g, '')) || 0; };
  var S = function (x) { return N(x).toLocaleString('de-DE'); };
  var D = function (x) { var n = N(x); return S(x) + ' ' + (n === 1 ? 'Diamant' : 'Diamanten'); };
  P.unshift(
    [/^(.+?) takıma ([\d.]+) € ve ([\d.]+) elmas bağışladı\.$/, function (m) { return m[1] + " hat dem Team " + S(m[2]) + " € und " + D(m[3]) + " gespendet."; }],
    [/^(.+?) takıma ([\d.]+) elmas bağışladı\.$/, function (m) { return m[1] + " hat dem Team " + D(m[2]) + " gespendet."; }],
    [/^(.+?) takıma ([\d.]+) € bağışladı\.$/, function (m) { return m[1] + " hat dem Team " + S(m[2]) + " € gespendet."; }]
  );
  if (window.I18N && window.I18N.de) Object.assign(window.I18N.de, {"Takım Geçmişi": "Team-Historie", "Henüz takım kaydı yok": "Noch keine Team-Historie"});
})();

/* 1000 — Rezerv Takım */
(function () {
  if (window.I18N && window.I18N.de) Object.assign(window.I18N.de, {"Rezerv": "Reserve", "Boş koltuk": "Freier Platz", "Kontenjanı Artır": "Kontingent erhöhen", "Rezerv Kontenjanı": "Reserve-Kontingent", "koltuk": "Plätze", "Takım kasası": "Teamkasse", "Rezerve Çıkar": "In die Reserve", "Rezervden Gönder": "Aus der Reserve entlassen", "Rezerve katılış": "In der Reserve seit", "Rezerve Gönder": "In die Reserve schicken", "Rezerv dolu": "Reserve voll", "A takımdan": "Aus der ersten Mannschaft", "Alt yapıdan": "Aus der Akademie", "Rezerve çıkarıldı": "In die Reserve versetzt", "Rezerv takıma gönderildi": "In die Reserve geschickt", "Rezervden gönderildi": "Aus der Reserve entlassen", "Kontenjan artırıldı": "Kontingent erhöht", "Kasada yeterli elmas ya da euro yok": "Nicht genug Diamanten oder Euro in der Kasse", "Bu oyuncu rezerv takıma gönderilsin mi?": "Diesen Spieler in die Reserve schicken?", "Bu oyuncu rezervden gönderilsin mi?": "Diesen Spieler aus der Reserve entlassen?", "Rezerv takım: kaptan ve yardımcılar alt yapıdan ya da A takımdan oyuncu alabilir. Rezerv oyuncusu maça çıkmaz, maaş almaz; istediği zaman cezasız ayrılabilir.": "Reserve: Kapitän und Vizes können Spieler aus der Akademie hoch- oder aus der ersten Mannschaft herunterholen. Reservespieler spielen keine Spiele, bekommen kein Gehalt und können jederzeit ohne Strafe gehen.", "Rezerv kontenjanı 1 ile başlar; takım kasasından 5'e kadar artırılır.": "Das Reserve-Kontingent beginnt bei 1 und kann über die Teamkasse auf 5 erhöht werden.", "• Rezervde maça çıkmazsın; maaşın A takıma dönünce başlar.": "• In der Reserve spielst du keine Spiele; dein Gehalt beginnt wieder, wenn du in die erste Mannschaft zurückkehrst."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de; if (!P) return;
  P.unshift(
    [/^(.+?) alt yapıdan rezerv takıma çıktı\.$/, "$1 ist aus der Akademie in die Reserve aufgestiegen."],
    [/^(.+?) rezerv takıma alındı\.$/, "$1 wurde in die Reserve versetzt."],
    [/^(.+?) rezerv takımdan gönderildi\.$/, "$1 wurde aus der Reserve entlassen."],
    [/^Rezerv takım kontenjanı (\d+) oldu\.$/, "Das Reserve-Kontingent beträgt jetzt $1."],
    [/^Rezerv Takıma Çıktın — (.+)$/, "In die Reserve aufgestiegen — $1"],
    [/^Rezerv Takıma Alındın — (.+)$/, "In die Reserve versetzt — $1"],
    [/^Rezerv Takımdan Ayrıldın — (.+)$/, "Reserve verlassen — $1"],
    [/^Tebrikler! (.+?) seni (.+) rezerv takımına çıkardı\.$/, "Glückwunsch! $1 hat dich in die Reserve von $2 geholt."],
    [/^(.+?) seni (.+) rezerv takımına aldı\.$/, "$1 hat dich in die Reserve von $2 versetzt."],
    [/^• Hak ettiğin maaş ödendi: ([\d.]+) €$/, "• Dein verdientes Gehalt wurde ausgezahlt: $1 €"],
    [/^(.+) yönetimi seni rezerv takımdan gönderdi\.$/, "Die Leitung von $1 hat dich aus der Reserve entlassen."],
    [/^(.+?) rezerv takımından ayrılmak istediğine emin misin\?\s+Ceza yok; hemen yeni bir takıma katılabilirsin\.$/, "Willst du die Reserve von $1 wirklich verlassen?\n\nKeine Strafe; du kannst sofort einem neuen Team beitreten."]
  );
})();

/* 1001 — Alt Yapı kontenjanı · rezerv maaş */
(function () {
  if (window.I18N && window.I18N.de) Object.assign(window.I18N.de, {"Alt Yapı Kontenjanı": "Akademie-Kontingent", "Yeni kayıtlar boş koltuklara yerleşir": "Neue Spieler besetzen die freien Plätze", "Dolu · 2 gün girmeyenin yeri yeni gelene verilir": "Voll · 2 Tage inaktiv: Platz geht an Neue", "Rezerv takım: kaptan ve yardımcılar alt yapıdan ya da A takımdan oyuncu alabilir. Rezerv oyuncusu maça çıkmaz ama maaş alır; istediği zaman cezasız ayrılabilir.": "Reserve: Kapitän und Vizes können Spieler aus der Akademie hoch- oder aus der ersten Mannschaft herunterholen. Reservespieler spielen keine Spiele, bekommen aber Gehalt und können jederzeit ohne Strafe gehen.", "• Rezervde maaşın başlar; maçlara A takıma çıkınca oynarsın.": "• In der Reserve bekommst du Gehalt; Spiele bestreitest du, sobald du in die erste Mannschaft aufsteigst.", "• Rezervde maça çıkmazsın; maaşın devam eder.": "• In der Reserve spielst du keine Spiele; dein Gehalt läuft weiter."});
})();

/* 1005 — rezerv bilgi satırı */
(function () {
  if (window.I18N && window.I18N.de) Object.assign(window.I18N.de, {"Rezervdekiler maça çıkmaz, maaş alır": "Reserve spielt nicht, bekommt aber Gehalt"});
})();

/* 1006 — tesis sıralaması */
(function () {
  if (window.I18N && window.I18N.de) Object.assign(window.I18N.de, {"tesis": "Anlagen"});
})();

/* 1011 — National Cup */
(function () {
  var S = window.I18N && window.I18N.de, P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (S) Object.assign(S, {"Ülkenin kupası": "Der Pokal des Landes", "National Cup 6. sezonda başlıyor · Kura": "National Cup startet in Saison 6 · Auslosung", "Kura sezonun ilk günü çekilir": "Die Auslosung findet am ersten Tag der Saison statt", "1. Tur": "1. Runde", "2. Tur": "2. Runde", "Bay": "Freilos", "Tur atladı": "Weiter", "Ulusal kupa": "Nationaler Pokal", "• Kupa takım vitrinine eklendi.": "• Der Pokal wurde der Vitrine des Teams hinzugefügt."});
  if (P) P.unshift(
    [/^(.+?) National Cup Şampiyonu!$/, function (m) { return 'National-Cup-Sieger: ' + m[1] + '!'; }],
    [/^(.+?) (\d+)\. sezon National Cup şampiyonu oldu\.$/, function (m) { return m[1] + ' hat den National Cup der Saison ' + m[2] + ' gewonnen.'; }],
    [/^National Cup · (.+)$/, function (m) { return 'National Cup · ' + ((S && S[m[1]]) || m[1]); }]
  );
})();

/* 1016 — Avrupa kontenjanı */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Ülke Puanı — Avrupa kupaları · son 5 sezon": "Länderpunkte — Europapokale · letzte 5 Saisons", "Kupa Şampiyonu · CON Doğrudan": "Pokalsieger · CON direkt", "Avrupa Kontenjanı": "Europa-Kontingent", "Ülke puanına yalnız Avrupa kupası maçları (Championship, Elite, Convergence) sayılır; lig maçları sayılmaz.": "Für die Länderpunkte zählen nur Europapokalspiele (Championship, Elite, Convergence); Ligaspiele zählen nicht.", "Galibiyet 2, beraberlik 1 puan; play-off maçlarında yarısı. Gruba kalma: Championship +4, Elite +2, Convergence +1. Her eleme turuna çıkış +1.": "Sieg 2 Punkte, Unentschieden 1; in Play-off-Spielen die Hälfte. Erreichen der Gruppenphase: Championship +4, Elite +2, Convergence +1. Jede erreichte K.-o.-Runde +1.", "Ülkenin sezon puanı, kulüplerinin topladığı puanın o sezon Avrupa'da oynayan kulüp sayısına bölünmesiyle bulunur.": "Die Saisonpunkte eines Landes sind die Punkte seiner Klubs geteilt durch die Zahl seiner Klubs, die in dieser Saison in Europa gespielt haben.", "Sezon sonundaki sıralama, ülkenin gelecek sezon Avrupa kupalarına kaç takım göndereceğini belirler. Lig tablosundaki renkler de buna göredir.": "Die Rangliste am Saisonende bestimmt, wie viele Teams das Land in der nächsten Saison in die Europapokale schickt. Auch die Farben in der Ligatabelle richten sich danach.", "Her çubuk bir takımdır: koyu renk gruba doğrudan, açık renk play-off'tan katılır. Mavi Championship, yeşil Elite, turuncu Convergence.": "Jeder Balken ist ein Team: dunkle Farbe zieht direkt in die Gruppenphase ein, helle Farbe über die Play-offs. Blau Championship, grün Elite, orange Convergence.", "Ulusal Kupa şampiyonu ligden Avrupa'ya giremezse Convergence'a doğrudan katılır; bu durumda ligden giren son takım dışarıda kalır.": "Qualifiziert sich der National-Cup-Sieger nicht über die Liga für Europa, startet er direkt in der Convergence; dann fällt das letzte über die Liga qualifizierte Team heraus.", "Yalnızca son 5 sezonun puanı sayılır; her yeni sezonda en eski sezon düşer. Sezonların puanını görmek için satıra dokun.": "Es zählen nur die letzten 5 Saisons; mit jeder neuen Saison fällt die älteste weg. Tippe auf eine Zeile, um die Punkte pro Saison zu sehen."});
})();

/* 1017 — çubuk renkleri */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Her çubuk bir takımdır: koyu renk gruba doğrudan, açık renk play-off'tan katılır. Mavi Championship, turuncu Elite, yeşil Convergence.": "Jeder Balken ist ein Team: dunkle Farbe zieht direkt in die Gruppenphase ein, helle Farbe über die Play-offs. Blau Championship, orange Elite, grün Convergence."});
})();

/* 1018 — CSC Media sınırı · teklif uyarıları */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"CSC Media'da 3 saatte bir paylaşım yapabilirsin.": "Du kannst auf CSC Media alle 3 Stunden einen Beitrag veröffentlichen.", "CSC Media'da paylaşım ve yorum yapman engellendi.": "Du wurdest für Beiträge und Kommentare auf CSC Media gesperrt.", "Bu oyuncu teklifinizi zaten reddetti. 24 saat boyunca tekrar teklif gönderilemez.": "Dieser Spieler hat dein Angebot bereits abgelehnt. 24 Stunden lang kann kein neues Angebot gesendet werden.", "Takımınızın bu oyuncuya bekleyen bir teklifi var. Oyuncu yanıt verene kadar yeni teklif gönderilemez.": "Dein Team hat diesem Spieler bereits ein offenes Angebot gemacht. Bis der Spieler antwortet, kann kein neues Angebot gesendet werden."});
})();

/* 1020 — CSC Media engel etiketi */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Engelli": "Gesperrt"});
})();

/* 1024 — Sıralama Özeti › Ligler alt yazısı */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Ülke puanı": "Länderpunkte"});
})();

/* 1025 — Süper Lig lejantı › Ulusal Kupa galibi */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de; if (P) P.unshift([/^Kupa galibi ilk (\d+) dışındaysa: (\d+)\. CON Play-off'a iner, (\d+)\. hakkını kaybeder\.$/, function (m) { return 'Ist der Pokalsieger nicht unter den Top ' + m[1] + ': Platz ' + m[2] + ' rutscht in die CON Play-off, Platz ' + m[3] + ' verliert den Startplatz.'; }]);
  if (window.I18N && window.I18N.de) Object.assign(window.I18N.de, {"Ulusal Kupa Galibi · CON Doğrudan": "National-Cup-Sieger · CON direkt"});
})();

/* 1026 — misafir tanıtım afişleri · Futbolcu Oluştur */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Seni bir takım bekliyor": "Ein Team wartet auf dich", "Kayıt ol, mevkini seç; seni hemen gerçek oyuncuların olduğu bir takıma yerleştirelim.": "Registriere dich, wähle deine Position – wir bringen dich sofort in ein Team mit echten Spielern.", "Güç antrenmandan gelir": "Stärke kommt vom Training", "Her gün antrenman yap, OVR'in yükselsin. İlk 11'e giden yol buradan geçer.": "Trainiere jeden Tag und steigere deine OVR. Der Weg in die Startelf beginnt hier.", "Takımınla omuz omuza": "Seite an Seite mit deinem Team", "Arkadaşlarınla aynı formayı giy. İstersen kendi takımını al, kuralları sen koy.": "Trag dasselbe Trikot wie deine Mitspieler. Oder kauf dein eigenes Team und mach die Regeln.", "Kupalar seni bekliyor": "Pokale warten auf dich", "Ligde zirveye oyna; Avrupa kupalarında ve National Cup'ta kupa kaldır.": "Spiel um die Tabellenspitze und hol Pokale in den Europapokalen und im National Cup.", "Manşette sen ol": "Mach Schlagzeilen", "Golün, transferin, kupan… CSC News her gün yazıyor. Sıradaki manşet senin olsun.": "Deine Tore, Transfers, Pokale… CSC News berichtet täglich. Die nächste Schlagzeile gehört dir.", "Saha dışı da senin": "Deine Bühne abseits des Platzes", "CSC Media'da paylaş, takipçi topla. Maçtan sonra son sözü sen söyle.": "Poste auf CSC Media und sammle Follower. Nach dem Spiel hast du das letzte Wort.", "Futbolcu Oluştur": "Spieler erstellen"});
})();

/* 1029 — ana sayfa kartı afişleri (takımsız · maç yok) */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Takıma katıl": "Tritt einem Team bei", "Kadroya katıl, hemen sahaya çık. Kapısı açık takımlar seni bekliyor.": "Tritt einem Kader bei und geh sofort auf den Platz. Offene Teams warten auf dich.", "Takımın sahibi ol": "Werde Teambesitzer", "Takımını satın al, kaptan sen ol, kuralları sen koy.": "Kauf dein Team, werde Kapitän und mach die Regeln.", "Maç yok, gelişme var": "Kein Spiel, Zeit zum Wachsen", "Antrenman yap, OVR'ini yükselt; sıradaki maçta ilk 11'de sen ol.": "Trainiere, steigere deine OVR und steh im nächsten Spiel in der Startelf.", "Gündemi kaçırma": "Verpass keine News", "Ligde, kupada, transferde neler oluyor? Hepsi CSC News'te.": "Was passiert in Liga, Pokal und auf dem Transfermarkt? Alles auf CSC News.", "Taraftarına seslen": "Mobilisiere deine Fans", "CSC Media'da paylaş, maç öncesi takımına destek topla.": "Poste auf CSC Media und hol dir vor dem Spiel Unterstützung für dein Team.", "Kupa yolunu izle": "Verfolge den Weg zum Pokal", "Turnuva tablolarına göz at, rakiplerini önceden tanı.": "Schau dir die Turniertabellen an und lerne deine Gegner vorher kennen."});
})();


/* 1035 — Görev Hattı */
(function () {
  var S = window.I18N && window.I18N.de, P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (S) Object.assign(S, {"GİRİŞ ÖDÜLÜ": "LOGIN-BONUS", "GÖREV HATTI": "MISSIONSPFAD", "HER GÜN": "JEDEN TAG", "ÖDÜL YOLU": "BELOHNUNGSPFAD", "KAMP": "CAMP", "DÜELLO": "DUELL", "Takım kampına katıl": "Nimm am Teamcamp teil", "Takım maçını izle": "Schau das Teamspiel", "200 → 450 enerji": "200 → 450 Energie", "1 → 10 düello": "1 → 10 Duelle", "Her gün gir, günün görevlerini bitir.": "Komm jeden Tag und erledige die Tagesaufgaben.", "Bir gün kaçarsa hat baştan başlar.": "Verpasst du einen Tag, beginnt der Pfad von vorn.", "Hat yalnız takımdayken ilerler.": "Der Pfad läuft nur weiter, solange du in einem Team bist.", "Ödülleri 10. gün bitmeden topla.": "Sammle die Belohnungen vor Ende von Tag 10 ein.", "HATTI BAŞLAT": "PFAD STARTEN", "10 GÜN · 10 ÖDÜL": "10 TAGE · 10 BELOHNUNGEN", "KAZANILAN": "VERDIENT", "Kampa katıl": "Am Camp teilnehmen", "Takım kampı": "Teamcamp", "Maçı izle": "Spiel ansehen", "Takımının maçı · 1 dk": "Spiel deines Teams · 1 Min.", "Antrenman yap": "Trainieren", "Düello oyna": "Duelle spielen", "GÜN ÖDÜLÜ": "TAGES-BONUS", "TOPLA": "HOLEN", "10. GÜN · BÜYÜK ÖDÜL": "TAG 10 · HAUPTPREIS", "25 + Sürpriz Çanta": "25 + Überraschungstasche", "HAT TAMAMLANAMADI": "PFAD NICHT GESCHAFFT", "Takımdan ayrıldığın için hat durdu.": "Der Pfad wurde gestoppt, weil du dein Team verlassen hast.", "SONLANDIR": "BEENDEN", "BÜYÜK ÖDÜL": "HAUPTPREIS", "Sürpriz Çanta": "Überraschungstasche", "BÜYÜK ÖDÜLÜ AL": "HAUPTPREIS HOLEN", "SÜRPRİZ ÇANTA": "ÜBERRASCHUNGSTASCHE", "Enerji eşyası": "Energie-Item", "TEPKİ": "REAKTION", "HAT DURDU": "PFAD GESTOPPT", "HAT DURAKLADI": "PFAD PAUSIERT", "Takıma katılınca hat kaldığı yerden devam eder.": "Tritt einem Team bei, dann geht der Pfad dort weiter, wo er stand.", "Enerji barına eklendi": "Zur Energieleiste hinzugefügt", "Süresi uzatıldı": "Dauer verlängert", "Tepkilerine eklendi": "Zu deinen Reaktionen hinzugefügt", "Dolabına eklendi": "Zu deinem Schrank hinzugefügt", "TAMAM": "OK", "BAŞLA": "START", "Önce bir takıma katıl.": "Tritt zuerst einem Team bei.", "Zaten bir hattın var.": "Du hast bereits einen Pfad.", "Bu görev henüz tamamlanmadı.": "Diese Aufgabe ist noch nicht erledigt.", "Çanta açılıyor, biraz bekle.": "Die Tasche wird geöffnet, kurz warten.", "Büyük ödül için 10 günü tamamla.": "Schließe alle 10 Tage für den Hauptpreis ab.", "Bir sorun oldu, tekrar dene.": "Etwas ist schiefgelaufen, versuch es erneut.", "Hattı Sonlandır": "Pfad beenden", "Hat kapanır, her şey başa döner. Toplanmayan ödüller yanar.": "Der Pfad wird geschlossen und alles beginnt von vorn. Nicht eingesammelte Belohnungen verfallen.", "Sonlandır": "Beenden"});
  if (P) P.unshift(
    [/^(\d+)\. GÜN$/, 'TAG $1'],
    [/^(\d+)\. GÜN ·$/, 'TAG $1 ·'],
    [/^(\d+)sa (\d+)dk$/, '$1 Std. $2 Min.'],
    [/^(\d+) enerji$/, '$1 Energie'],
    [/^(\d+) düello$/, function (m) { return m[1] + (m[1] === '1' ? ' Duell' : ' Duelle'); }],
    [/^(\d+)\. günün görevleri bitmedi\.$/, 'Die Aufgaben von Tag $1 wurden nicht erledigt.'],
    [/^\+(\d+) elmas olarak eklendi$/, 'Als +$1 Diamanten hinzugefügt'],
    [/^%(\d+),(\d+)$/, '$1,$2 %']
  );
})();


/* 1037 — Görev Hattı bilgi */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Her görev euro kazandırır, ödüller gün gün artar.": "Jede Aufgabe bringt Euro, die Belohnungen steigen von Tag zu Tag.", "Günün görevleri bitince gün ödülünü topla.": "Sind die Tagesaufgaben erledigt, hol dir den Tages-Bonus.", "10 günü bitirince büyük ödülü al: 25 elmas + Sürpriz Çanta.": "Schließe alle 10 Tage ab und hol dir den Hauptpreis: 25 Diamanten + Überraschungstasche.", "O gün kamp ya da maç yoksa o görev aranmaz.": "Gibt es an dem Tag kein Camp oder Spiel, entfällt diese Aufgabe.", "Takımsız kalırsan hat durur, takıma katılınca ertesi gün devam eder.": "Ohne Team pausiert der Pfad; trittst du einem Team bei, geht er am nächsten Tag weiter.", "Takımdan kendin ayrılırsan hat bozulur; transfer döneminde bozulmaz.": "Verlässt du dein Team selbst, bricht der Pfad ab – außer während der Transferphase."});
})();


/* 1045 — Duran Top */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Duran Top": "Standards", "Frikik": "Freistoß", "Sağ Korner": "Ecke rechts", "Sol Korner": "Ecke links", "1. Atıcı": "1. Schütze", "2. Atıcı": "2. Schütze", "Otomatik oyuncu değişikliği": "Automatische Wechsel", "Yorgunluk ve sakatlık riski artar · dinlenme uzar": "Müdigkeit und Verletzungsrisiko steigen · Erholung dauert länger"});
})();


/* 1050 — Görev Hattı pasif / milli */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Bugün maç yok": "Heute kein Spiel", "Kulüp ya da milli maç · 1 dk": "Vereins- oder Länderspiel · 1 Min."});
})();


/* 1051 — Kullanım Koşulları onayı / Şikayet Et */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Kullanım Koşulları (EULA)": "Nutzungsbedingungen (EULA)", "SIFIR TOLERANS": "NULL TOLERANZ", "Uygunsuz içeriğe ve taciz eden kullanıcılara hiçbir şekilde izin verilmez. Şikayet edilen içerik 24 saat içinde incelenir; kurala aykırı içerik kaldırılır ve paylaşan kullanıcının hesabı kapatılır.": "Anstößige Inhalte und missbräuchliche Nutzer werden in keiner Weise toleriert. Gemeldete Inhalte werden innerhalb von 24 Stunden geprüft; regelwidrige Inhalte werden entfernt und das Konto des Verfassers wird geschlossen.", "Kabul Ediyorum": "Ich stimme zu", "Devam etmek için Kullanım Koşulları'nı kabul etmelisin.": "Um fortzufahren, musst du die Nutzungsbedingungen akzeptieren.", "Şikayet Et": "Melden", "Engelleme yönetime de bildirilir.": "Die Blockierung wird auch der Spielleitung gemeldet."});
})();


/* 1052 — yeni formasyon kartları */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Merkezde 3 orta saha pas ve pres gücü verir": "Drei zentrale Mittelfeldspieler bringen Pass- und Pressingstärke", "Ön libero yok, savunma önü açık kalabilir": "Kein Sechser, der Raum vor der Abwehr kann offen sein", "Çift ön libero savunma önünü kapatır, kanatlardan kontra": "Doppelsechs schützt die Abwehr, Konter über die Flügel", "Orta saha ile forvet arası kopuk kalabilir": "Mittelfeld und Angriff können den Anschluss verlieren", "Çift ön libero arkayı korur, 10 numara 2 forveti besler": "Doppelsechs sichert hinten ab, der Zehner bedient zwei Stürmer", "Kanat oyuncusu yok, genişlik beklerden gelir": "Keine Flügelspieler, Breite kommt nur von den Außenverteidigern", "Ön hatta 4 hücumcu, rakip savunmayı genişe yayar": "Vier Angreifer ziehen die gegnerische Abwehr in die Breite", "Orta saha 2 kişi, merkezde sayıca az": "Nur zwei Mittelfeldspieler, im Zentrum in Unterzahl", "Arkada 5 kişi, 10 numara ve 2 forvetle kontra": "Fünferkette hinten, Konter mit Zehner und zwei Stürmern", "Orta saha ince, kanatlar yalnız beklere kalır": "Dünnes Mittelfeld, die Flügel bleiben allein den Außenverteidigern", "Arkada 5 kişi, önde 3 forvetle hızlı kontra": "Fünferkette hinten, schnelle Konter mit drei Stürmern", "Orta saha 2 kişi, topa sahip olmak zor": "Nur zwei Mittelfeldspieler, Ballbesitz ist schwer"});
})();


/* 1054 — sözleşme 2.0 */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Sezon Sonu Transferi": "Sommertransferfenster", "Transfer dönemi kapalı": "Transferfenster geschlossen", "Bu işlem için kaptan ya da yardımcı kaptan olmalısın.": "Dafür musst du Kapitän oder Vizekapitän sein.", "Bot kaptanlı takım sözleşme yapamaz.": "Ein Team mit Bot-Kapitän kann keine Verträge abschließen.", "Oyuncunun sözleşmesi sürüyor. Kulübüne transfer ya da kiralık teklifi yap.": "Der Spieler steht unter Vertrag. Mach seinem Verein ein Transfer- oder Leihangebot.", "Oyuncunun sözleşmesi yok. Ona doğrudan teklif sun.": "Der Spieler hat keinen Vertrag. Mach ihm direkt ein Angebot.", "Oyuncu şu an kiralık.": "Der Spieler ist derzeit ausgeliehen.", "Oyuncu teklifini reddetti. 24 saat yeni teklif gönderilemez.": "Der Spieler hat dein Angebot abgelehnt. 24 Stunden lang kein neues Angebot möglich.", "Bu oyuncuya bekleyen teklifin var.": "Du hast für diesen Spieler bereits ein offenes Angebot.", "Rezerv dolu.": "Die Reserve ist voll.", "Yabancı oyuncu kontenjanı dolu (12/12).": "Das Ausländerkontingent ist voll (12/12).", "Alıcı takımın kasasında yeterli bakiye yok.": "Das kaufende Team hat nicht genug Geld.", "Kiralık koltukları dolu (5/5).": "Die Leihplätze sind voll (5/5).", "Sözleşmesi bu dönem bitiyor; kiralanamaz.": "Sein Vertrag endet in diesem Fenster; keine Leihe möglich.", "Oyuncu zaten listede.": "Der Spieler ist bereits gelistet.", "Sözleşmesiz oyuncu listeye konamaz.": "Ein Spieler ohne Vertrag kann nicht gelistet werden.", "İlan artık geçerli değil.": "Dieses Angebot ist nicht mehr gültig.", "Fiyat değişti, tekrar dene.": "Der Preis hat sich geändert, versuch es erneut.", "Bu senin ilanın.": "Das ist dein Angebot.", "Kiradan dönen oyuncuyu Alt Yapı › Kiralık sekmesinden A takıma çıkar.": "Befördere einen von der Leihe zurückgekehrten Spieler über Nachwuchs › Leihe in die erste Mannschaft.", "Oyuncu zaten rezervde.": "Der Spieler ist bereits in der Reserve.", "Sadakat E: takımlara yalnız katılma isteğiyle girilir.": "Treue E: Teams nur per Beitrittsanfrage.", "Bu takıma katılmak için kaptan onayı gerekiyor.": "Für dieses Team ist die Zustimmung des Kapitäns nötig.", "Takımın katılım şartlarını karşılamıyorsun.": "Du erfüllst die Beitrittsbedingungen des Teams nicht.", "Zaten bir takımdasın.": "Du bist bereits in einem Team.", "Kiralıktasın; dönüşe kadar ayrılamazsın.": "Du bist ausgeliehen; bis zur Rückkehr kannst du nicht gehen.", "Bekleyen teklif yok.": "Kein offenes Angebot.", "Bu teklife karar verildi.": "Über dieses Angebot wurde bereits entschieden.", "Serbest oyuncuya da teklif sunulur.": "Auch vereinslosen Spielern wird ein Angebot gemacht.", "Uygulamayı güncelle: teklifler yeni sistemle gönderilir.": "Aktualisiere die App: Angebote laufen über das neue System.", "Satıcı takımda karar verecek yönetici yok.": "Im verkaufenden Team gibt es niemanden, der entscheidet.", "Bu oyuncu zaten senin takımında.": "Dieser Spieler ist bereits in deinem Team.", "Sözleşmen yok, Takımdan Ayrıl ile ayrılabilirsin.": "Du hast keinen Vertrag; du kannst über Team verlassen gehen.", "Hesabın şu an engelli.": "Dein Konto ist derzeit gesperrt.", "İşlem yapılamadı.": "Die Aktion konnte nicht ausgeführt werden.", "A Takım": "Erste Mannschaft", "A takım": "Erste Mannschaft", "Sözleşme imzalarsan": "Wenn du unterschreibst", "Sözleşme bitene kadar takımdan kendi isteğinle ayrılamazsın.": "Bis Vertragsende kannst du das Team nicht aus eigenem Wunsch verlassen.", "Takımın seni transfer günlerinde satabilir ya da kiralayabilir; onayın sorulmaz.": "Dein Team kann dich an Transfertagen verkaufen oder verleihen; du wirst nicht gefragt.", "Ayrılmak istersen transfer günlerinde sözleşme bedelini ödeyip ayrılırsın; sadakat puanın düşer.": "Willst du gehen, zahlst du an Transfertagen die Vertragssumme; deine Treuepunkte sinken.", "2 maaş ödenmezse ya da kaptan ve yardımcılar 7 gün oyuna girmezse sözleşmen düşer, cezasız ayrılabilirsin.": "Bleiben 2 Gehälter aus oder sind Kapitän und Vizes 7 Tage inaktiv, endet dein Vertrag und du kannst straffrei gehen.", "Rezervdeyken resmi maça çıkmazsın. İstediğin zaman ayrılabilirsin, ayrılırsan sadakat puanın düşer.": "In der Reserve spielst du keine Pflichtspiele. Du kannst jederzeit gehen; dann sinken deine Treuepunkte.", "Kadro dolu · önce A takımda yer aç": "Kader voll · zuerst Platz in der ersten Mannschaft schaffen", "Rezerv dolu · önce rezervde yer aç": "Reserve voll · zuerst Platz in der Reserve schaffen", "Kiralık": "Leihe", "kasadan kasaya": "von Kasse zu Kasse", "Kiralama bedeli": "Leihgebühr", "Kiralama süresi": "Leihdauer", "sözleşmesi": "Vertrag", "Dönüş:": "Rückkehr:", "Dönüş": "Rückkehr", "Maaşı sen ödersin": "Du zahlst sein Gehalt", "Kiralama süresince": "Während der Leihe", "kaptanı ya da yardımcısı onaylarsa oyuncu hemen gelir.": "– stimmt der Kapitän oder ein Vize zu, kommt der Spieler sofort.", "kaptanı ya da yardımcısı onaylarsa transfer hemen tamamlanır.": "– stimmt der Kapitän oder ein Vize zu, ist der Transfer sofort fertig.", "Mevcut sözleşme": "Aktueller Vertrag", "Yeni süre": "Neue Laufzeit", "Yeni bitiş:": "Neues Ende:", "Oyuncu sözleşmeyi imzalarsa A takıma çıkar.": "Unterschreibt der Spieler, rückt er in die erste Mannschaft auf.", "Sözleşme Yenile": "Vertrag verlängern", "Teklif gönderildi": "Angebot gesendet", "Teklif için kaptan ya da yardımcı kaptan olmalısın.": "Für ein Angebot musst du Kapitän oder Vizekapitän sein.", "Botlara teklif yapılamaz.": "Bots können keine Angebote erhalten.", "Gönderen": "Gesendet von", "Teklif Bekliyor": "Angebot offen", "Teklif geri çekildi": "Angebot zurückgezogen", "Onayladığın an bedel kasandan ödenir, oyuncu takımına geçer.": "Sobald du bestätigst, wird die Summe aus deiner Kasse gezahlt und der Spieler wechselt zu dir.", "Kirala": "Ausleihen", "Oyuncu kiralandı": "Spieler ausgeliehen", "Oyuncu satın alındı": "Spieler gekauft", "Listeden Kaldır": "Von der Liste nehmen", "Oyuncu listeden kaldırılsın mı?": "Spieler von der Liste nehmen?", "Listeden kaldırıldı": "Von der Liste genommen", "kasana girer": "geht in deine Kasse", "Maaşı": "Gehalt", "Kiralayan öder": "Zahlt der Leihverein", "Kiralık koltuk": "Leihplätze", "Kiralığa Çıkar": "Zur Leihe anbieten", "Listeye Koy": "Auf die Liste setzen", "Listeye konuldu": "Auf die Liste gesetzt", "Sözleşme ve Transfer": "Vertrag & Transfer", "Sözleşme Teklif Et": "Vertrag anbieten", "Kiralık Listesinde": "Zur Leihe", "Tüm Futbolcular": "Alle Spieler", "Kiralık listesinde oyuncu yok": "Keine Spieler auf der Leihliste", "Satış listesinde oyuncu yok": "Keine Spieler auf der Verkaufsliste", "Geçersiz": "Ungültig", "Kiralık teklifi": "Leihangebot", "Transfer teklifi": "Transferangebot", "Rezerv · sözleşmesiz": "Reserve · ohne Vertrag", "Sözleşme yenileme": "Vertragsverlängerung", "Yeni sözleşmesi": "Sein neuer Vertrag", "Kabul edersen oyuncu hemen kiralanır, bedel kasana girer.": "Nimmst du an, wird der Spieler sofort verliehen und die Gebühr geht in deine Kasse.", "Kabul edersen oyuncu hemen satılır, bonservis kasana girer.": "Nimmst du an, wird der Spieler sofort verkauft und die Ablöse geht in deine Kasse.", "Yer": "Platz", "✓ İmzala": "✓ Unterschreiben", "Sahibi": "Besitzer", "dönüş": "Rückkehr", "Sözleşmen düştü": "Dein Vertrag ist aufgelöst", "Sözleşme düştü": "Vertrag aufgelöst", "Kaptan ve yardımcılar 7 gün oyuna girmedi": "Kapitän und Vizes 7 Tage inaktiv", "Takımın kaptanı bot": "Der Teamkapitän ist ein Bot", "2 maaş ödenmedi": "2 Gehälter nicht gezahlt", "artık sadakat cezası almadan ayrılabilirsin": "du kannst jetzt ohne Treuestrafe gehen", "sadakat cezası almadan ayrılabilir": "kann ohne Treuestrafe gehen", "Sözleşme bitiyor": "Vertrag läuft aus", "yenilenmezse cezasız ayrılabilir": "ohne Verlängerung kann er straffrei gehen", "Kiralıktasın": "Du bist ausgeliehen", "Sözleşme bedeli": "Vertragssumme", "Bakiyen": "Dein Guthaben", "Sözleşmelisin": "Du stehst unter Vertrag", "Bedeli ödersen hemen ayrılırsın.": "Zahlst du die Summe, gehst du sofort.", "Bedeli Öde, Ayrıl": "Zahlen & gehen", "Rezerve Katıl": "Der Reserve beitreten", "Bu takıma rezerv olarak (sözleşmesiz) katılırsın. Rezervdeyken resmi maça çıkmazsın; kaptan sana A takım için sözleşme teklif edebilir. Ayrılırsan sadakat puanın düşer.": "Du trittst der Reserve dieses Teams bei (ohne Vertrag). In der Reserve spielst du keine Pflichtspiele; der Kapitän kann dir einen Vertrag für die erste Mannschaft anbieten. Gehst du, sinken deine Treuepunkte.", "Rezerv dolu, bu takıma şu an giremezsin.": "Die Reserve ist voll; du kannst diesem Team gerade nicht beitreten.", "Rezerv takıma katıldın": "Du bist der Reserve beigetreten", "Kiralık listesinde": "Auf der Leihliste", "Kiralık ilanı aktif": "Leihangebot aktiv", "✅ Rezerv takıma katıldın": "✅ Du bist der Reserve beigetreten", "✅ Oyuncu kiralandı": "✅ Spieler verliehen", "✅ Oyuncu satıldı": "✅ Spieler verkauft", "Rezerv Dolu": "Reserve voll", "Rezervde yer yok (5/5)": "Kein Platz in der Reserve (5/5)", "Oyuncu artık başka bir takımda": "Der Spieler ist jetzt in einem anderen Team", "Yer aç": "Platz schaffen", "Giden": "Verliehen", "Dönen": "Zurück", "Kiradan döndü": "Von der Leihe zurück", "Kiralık Kontenjanı": "Leihkontingent", "Koltuk, oyuncu dönüp A takıma geçince boşalır": "Ein Platz wird frei, wenn der Spieler zurückkehrt und in die erste Mannschaft geht", "Kiralık gittiği takım": "Ausgeliehen an", "A takımda yer aç": "Platz in der ersten Mannschaft schaffen", "Takımdan Gönder": "Aus dem Team entlassen", "Takımdan gönderildi": "Aus dem Team entlassen", "Bu oyuncu takımdan gönderilsin mi?": "Diesen Spieler aus dem Team entlassen?", "Rezerv takım (sözleşmesiz): kaptan ve yardımcılar alt yapıdan ya da A takımdan oyuncu alabilir. Rezerv oyuncusu maça çıkmaz ama maaş alır; ayrılırsa sadakat puanı düşer.": "Reserve (ohne Vertrag): Kapitän und Vizes können Spieler aus dem Nachwuchs oder der ersten Mannschaft holen. Reservespieler spielen nicht, bekommen aber Gehalt; gehen sie, sinken ihre Treuepunkte.", "Rezerv kontenjanı 5. A takıma çıkan oyuncu sözleşme imzalar.": "Das Reservekontingent beträgt 5. Wer in die erste Mannschaft aufrückt, unterschreibt einen Vertrag.", "Kiralık: kiralık giden ve kiradan dönen oyuncular 5 koltuğu paylaşır. Dönen oyuncu A takımda yer yoksa burada bekler; 24 saat içinde yer açılmazsa ayrılabilir.": "Leihe: verliehene und zurückkehrende Spieler teilen sich 5 Plätze. Ein Rückkehrer wartet hier, wenn die erste Mannschaft voll ist; wird binnen 24 Stunden kein Platz frei, darf er gehen."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.push([/^(\d+)\. sezon ara transfer$/, "Saison $1, Winterfenster"], [/^(\d+)\. gün açılır$/, "öffnet an Tag $1"]);
})();


/* 1062 — imza ödemesi */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Kasana geçer": "Geht in deine Kasse", "Oyuncuya imza ödemesi": "Unterschriftsprämie für den Spieler", "Max 2.000 elmas": "Max. 2.000 Diamanten", "Satılırsan bonservisten imza ödemesi alırsın; euro ve elmas cüzdanına geçer.": "Wirst du verkauft, erhältst du aus der Ablöse eine Unterschriftsprämie; Euro und Diamanten gehen in deine Geldbörse.", "En fazla 2.000 elmas yazabilirsin.": "Du kannst höchstens 2.000 Diamanten eingeben.", "Kabul edersen oyuncu hemen satılır.": "Wenn du annimmst, wird der Spieler sofort verkauft.", "İmza ödemesi": "Unterschriftsprämie"});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.unshift(
    [/^İmza Ödemesi — (.+)$/, "Unterschriftsprämie — $1"],
    [/^(.+?) → (.+?) transferinden imza ödemen cüzdanına geçti\.$/, "Deine Unterschriftsprämie aus dem Transfer $1 → $2 ist in deiner Geldbörse."],
    [/^• Euro: (.+)$/, "• Euro: $1"],
    [/^• Elmas: (.+)$/, "• Diamanten: $1"],
    [/^• Oyuncuya imza ödemesi: (.+)$/, "• Unterschriftsprämie für den Spieler: $1"],
    [/^• Kasana geçen: (.+)$/, "• In deine Kasse: $1"]);
})();


/* 1064 — yenileme imza ödemesi */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Takım kasasında imza ödemesi için yeterli euro yok.": "Die Teamkasse hat nicht genug Euro für die Unterschriftsprämie."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.unshift(
    [/^• İmza ödemesi: (.+)$/, "• Unterschriftsprämie: $1"],
    [/^(.+?) ile sözleşmeni yeniledin; imza ödemen cüzdanına geçti\.$/, "Du hast deinen Vertrag bei $1 verlängert; deine Unterschriftsprämie ist in deiner Geldbörse."]);
})();


/* 1066 — kısa Çalış */
(function () { var S = window.I18N && window.I18N.de; if (S) S['Çalış'] = "Training"; })();


/* 1069 — sözleşme yenileme talebi */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Yanıt Bekleniyor": "Antwort ausstehend", "Yanıt bekleniyor": "Antwort ausstehend"});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.unshift(
    [/^(.+?) Sözleşme Yenilemeyi Reddetti$/, "$1 hat die Vertragsverlängerung abgelehnt"],
    [/^(.+?), (.+?) ile sözleşme yenileme talebini kabul etmedi\.$/, "$1 hat die Anfrage zur Vertragsverlängerung von $2 nicht angenommen."],
    [/^• Mevcut sözleşme bitişi: (\d+)\. sezon sonu · (.+)$/, "• Aktueller Vertrag endet: Ende von Saison $1 · $2"],
    [/^• Mevcut sözleşme bitişi: (\d+)\. sezon ara transfer · (.+)$/, "• Aktueller Vertrag endet: Saison $1, Winterfenster · $2"],
    [/^• Talebi gönderen: (.+)$/, "• Angefragt von: $1"]);
})();


/* 1070 — alt yapı / rezerv teklif reddi */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.unshift(
    [/^(.+?) A Takım Teklifini Reddetti$/, "$1 hat das Angebot für die erste Mannschaft abgelehnt"],
    [/^(.+?) Rezerv Teklifini Reddetti$/, "$1 hat das Reserve-Angebot abgelehnt"],
    [/^(.+?), (.+?) A takımı sözleşme teklifini kabul etmedi\.$/, "$1 hat das Vertragsangebot der ersten Mannschaft von $2 nicht angenommen."],
    [/^(.+?), (.+?) rezerv takımı teklifini kabul etmedi\.$/, "$1 hat das Angebot der Reservemannschaft von $2 nicht angenommen."],
    [/^(.+?), (.+?) sözleşme teklifini kabul etmedi\.$/, "$1 hat das Vertragsangebot von $2 nicht angenommen."],
    [/^• Alt yapıda kalmaya devam ediyor$/, "• Bleibt in der Jugendakademie"],
    [/^• Rezervde kalmaya devam ediyor$/, "• Bleibt in der Reserve"],
    [/^• Sözleşmesiz devam ediyor$/, "• Spielt weiter ohne Vertrag"],
    [/^• Teklifi gönderen: (.+)$/, "• Angebot gesendet von: $1"]);
})();


/* 1076 — National Cup haberleri */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Son 32 eşleşmeleri belli oldu": "Die Paarungen der Runde der letzten 32 stehen fest", "2. tur eşleşmeleri belli oldu": "Die Paarungen der 2. Runde stehen fest", "Ulusal kupalarda şampiyonlar belli oldu": "Die National-Cup-Sieger stehen fest"});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.unshift(
    [/^(.+) 2\. turda$/, "$1 in der 2. Runde"],
    [/^(.+) son 32'de$/, "$1 in der Runde der letzten 32"],
    [/^Sürpriz! (.+), (.+) engelini geçti$/, "Überraschung! $1 wirft $2 raus"],
    [/^(.+), National Cup'a veda etti$/, "$1 scheidet aus: National Cup"],
    [/^National Cup finali bu akşam$/, "Das National-Cup-Finale steigt heute Abend"],
    [/^National Cup finali bugün$/, "Das National-Cup-Finale steigt heute"],
    [/^National Cup finali yarın$/, "Das National-Cup-Finale steigt morgen"],
    [/^National Cup finalinde heyecan sürüyor$/, "Das National-Cup-Finale läuft"]);
})();


/* 1087 — ana sayfa: yarış sonuçlandı kutusu */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Yeni yarışa": "Neues Rennen in", "Sonuçlara Bak": "Ergebnisse ansehen", "Toplanmayan ödüller kaybolur": "Nicht abgeholte Belohnungen verfallen"});
})();


/* 1088 — kupa vitrini başlığı */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"KUPA VİTRİNİ": "TROPHÄENSCHRANK"});
})();


/* 1093 — kadro çanı: ilan Düzenle · Kaldır */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"İlanı Düzenle": "Angebot bearbeiten", "Güncelle": "Aktualisieren", "İlan güncellendi": "Angebot aktualisiert", "Oyuncu listede değil": "Spieler ist nicht gelistet"});
})();

/* 1098 — verimlilik etiketi */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Verimlilik": "Effizienz", "VERİM": "EFF", "enerji": "Energie", "Günlük enerjinin antrenmana harcanan payı. Her gece yenilenir.": "Anteil der Tagesenergie, der ins Training fließt. Wird jede Nacht aktualisiert."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.unshift([/^Son (\d+) gün$/, "Letzte $1 Tage"]);
})();

/* 1105 — sözleşmesi son dönemde biten oyuncu */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Sözleşmesi bu transfer döneminde bitiyor; listeye konulamaz.": "Sein Vertrag endet in diesem Transferfenster; er kann nicht gelistet werden."});
})();

/* 1106 — tazminat */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Kalan süre": "Restlaufzeit", "sezon": "Saison", "Tazminat": "Entschädigung", "Ödenecek kulüp": "Zu zahlender Verein", "Tazminatı ödersen hemen ayrılırsın.": "Zahlst du die Entschädigung, verlässt du das Team sofort.", "Tazminatı Öde, Ayrıl": "Zahlen & Gehen", "Tazminat ile ayrılma": "Austritt gegen Entschädigung", "Sözleşme bitene kadar takımdan ancak tazminat ödeyerek ayrılabilirsin.": "Bis zum Vertragsende kannst du das Team nur gegen eine Entschädigung verlassen.", "Ayrılmak istersen istediğin zaman tazminatı ödeyip ayrılırsın; sadakat puanın düşer.": "Wenn du gehen willst, kannst du jederzeit die Entschädigung zahlen und gehen; deine Treuepunkte sinken.", "Sözleşmeli oyuncu takımdan istediği zaman tazminat ödeyerek ayrılabilir.": "Ein Spieler mit Vertrag kann das Team jederzeit gegen eine Entschädigung verlassen.", "Tazminat, takımın seni alırken ödediği bonservisin kalan sözleşmene düşen payıdır.": "Die Entschädigung ist der Anteil der Ablöse, die dein Team für dich gezahlt hat, der auf deine restliche Vertragszeit entfällt.", "Kalan süre yarım sezonlarla sayılır; başlamış yarım sezon tam sayılır.": "Die Restlaufzeit wird in halben Saisons gezählt; eine begonnene halbe Saison zählt voll.", "Bonservis ödenmeden geldiysen piyasa değerin ve sözleşme süren esas alınır.": "Bist du ohne Ablöse gekommen, zählen dein Marktwert und deine Vertragslaufzeit.", "Tazminat cüzdanından ödenir ve takımın kasasına gider; kiralıktaysan esas kulübünün kasasına gider.": "Die Entschädigung wird aus deiner Geldbörse bezahlt und geht in die Teamkasse; bist du ausgeliehen, geht sie in die Kasse deines Stammvereins.", "Sözleşmen bittiğinde tazminat ödemeden ayrılabilir ya da sözleşmeni yenileyebilirsin.": "Wenn dein Vertrag endet, kannst du ohne Entschädigung gehen oder deinen Vertrag verlängern.", "Satışta bonservis kalan süreye göre hesaplanır: 3 sezonda piyasa değeri kadardır, her yarım sezon fark için altıda biri eklenir ya da düşülür.": "Beim Verkauf hängt die Ablöse von der Restlaufzeit ab: bei 3 Saisons entspricht sie dem Marktwert; jede halbe Saison Unterschied fügt ein Sechstel hinzu oder zieht es ab."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.unshift([/^(.+) tazminat ödeyerek takımdan ayrıldı\.$/, "$1 hat das Team gegen eine Entschädigung verlassen."]);
})();

/* 1107 — pasif oyuncu Takıma Kat */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Takıma Kat": "Ins Team holen", "Sözleşmesiz katılır, yalnız maaşı ödenir.": "Kommt ohne Vertrag; nur das Gehalt wird gezahlt.", "Takımdan ayrılış": "Verlässt das Team", "Oyuncu dönerse cezasız ve tazminatsız ayrılabilir ya da sözleşme imzalayabilir.": "Kehrt der Spieler zurück, kann er ohne Strafe und Entschädigung gehen oder einen Vertrag unterschreiben.", "Oyuncu artık serbest değil.": "Der Spieler ist nicht mehr vereinslos.", "Oyuncu yeniden oyuna girdi; ona teklif sun.": "Der Spieler ist wieder aktiv; mach ihm ein Angebot.", "Oyuncunun hesabı engelli.": "Das Konto des Spielers ist gesperrt.", "Şu an yapılamıyor, biraz sonra tekrar dene.": "Das geht gerade nicht, versuch es etwas später noch einmal.", "İstersen cezasız ve tazminatsız ayrılabilir ya da sözleşme imzalayıp takımda kalabilirsin.": "Wenn du willst, kannst du ohne Strafe und Entschädigung gehen oder einen Vertrag unterschreiben und im Team bleiben."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.unshift(
    [/^(.+?) seni (.+) takımına sözleşmesiz olarak kattı\.$/, "$1 hat dich ohne Vertrag ins Team $2 geholt."],
    [/^• Takımdan ayrılış: (\d+)\. sezon (sonu|ara transfer)(.*)$/, function (m) { return "• Verlässt das Team: " + (m[2] === 'sonu' ? "Ende von Saison $1" : "Saison $1, Winterfenster").replace('$1', m[1]) + m[3]; }],
    [/^İstersen cezasız ve tazminatsız ayrılabilir ya da sözleşme imzalayıp takımda kalabilirsin\.$/, "Wenn du willst, kannst du ohne Strafe und Entschädigung gehen oder einen Vertrag unterschreiben und im Team bleiben."],
    [/^Takımdan Ayrıldın — (.+)$/, "Du hast das Team verlassen — $1"],
    [/^Sözleşmesiz katıldığın (.+) takımından transfer döneminin başlamasıyla ayrıldın\.$/, "Du hast $1, wo du ohne Vertrag warst, mit Beginn der Transferperiode verlassen."],
    [/^(.+) sözleşmesiz olduğu için transfer döneminin başlamasıyla takımdan ayrıldı\.$/, "$1 hat das Team mit Beginn der Transferperiode verlassen, da er keinen Vertrag hatte."],
    [/^✅ (.+) takıma katıldı \(#(\d+)\)\.$/, "✅ $1 ist dem Team beigetreten (#$2)."]);
})();

/* 1108 — transfer süreleri · sabit tazminat · biten sözleşme */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Tazminat, takıma girerken ödenen bonservisin kalan sözleşmene düşen payının yarısıdır; tutar sonradan değişmez.": "Die Entschädigung ist die Hälfte des Anteils der beim Wechsel gezahlten Ablöse, der auf deine restliche Vertragszeit entfällt; der Betrag ändert sich später nicht.", "Bonservis ödenmeden geldiysen imza anındaki sistem bonservisi esas alınır.": "Bist du ohne Ablöse gekommen, gilt die Systemablöse zum Zeitpunkt der Unterschrift.", "Transferde sözleşme 2 ile 3½ sezon arasıdır; bonservis 3 sezonda piyasa değeri kadardır, her yarım sezon fark için altıda biri eklenir ya da düşülür.": "Bei Transfers läuft der Vertrag 2 bis 3½ Saisons; die Ablöse entspricht bei 3 Saisons dem Marktwert, jede halbe Saison Unterschied fügt ein Sechstel hinzu oder zieht es ab."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.unshift(
    [/^Sözleşmen Bitti — (.+)$/, "Dein Vertrag ist ausgelaufen — $1"],
    [/^Sözleşmen sona erdi\. Transfer dönemi sonuna kadar takımda sözleşmesiz kalırsın; bu sürede cezasız ayrılabilir ya da sözleşmeni yenileyebilirsin\. Yenilenmezse dönem sonunda serbest kalırsın\.$/, "Dein Vertrag ist ausgelaufen. Bis zum Ende der Transferperiode bleibst du ohne Vertrag im Team; in dieser Zeit kannst du ohne Strafe gehen oder deinen Vertrag verlängern. Wird er nicht verlängert, bist du am Ende der Periode vereinslos."],
    [/^• Sözleşmeni tamamladığın için \+10 sadakat puanı$/, "• +10 Treuepunkte für die Erfüllung deines Vertrags"],
    [/^(.+) Sözleşmesi Bitti$/, "Vertrag von $1 ausgelaufen"],
    [/^(.+) ile sözleşme bitti\. Transfer dönemi sonuna kadar yenilemezsen oyuncu serbest kalır\.$/, "Der Vertrag mit $1 ist ausgelaufen. Verlängerst du ihn nicht bis zum Ende der Transferperiode, wird der Spieler vereinslos."],
    [/^Sözleşmen yenilenmediği için transfer dönemi sonunda (.+) takımından ayrıldın\.$/, "Dein Vertrag wurde nicht verlängert, daher hast du $1 am Ende der Transferperiode verlassen."],
    [/^(.+) sözleşmesi yenilenmediği için transfer dönemi sonunda takımdan ayrıldı\.$/, "$1 hat das Team am Ende der Transferperiode verlassen, da der Vertrag nicht verlängert wurde."]);
})();


/* 1113 — satılan takım 48 saat */
(function () { var S = window.I18N && window.I18N.de; if (S) S["Satın alınan takım 48 saat satışa çıkarılamaz."] = "Ein gekauftes Team kann 48 Stunden lang nicht zum Verkauf angeboten werden."; })();


/* 1115 — Luna */
(function () { var S = window.I18N && window.I18N.de; if (!S) return;
  S["Aklımda olacak"] = "Ich denke daran";
  S["Antrenmana git"] = "Zum Training";
  S["Artık hazırsın! Burada gerçek insanlarla takım arkadaşı olacak, gerçek rakiplerle yarışacak, dostluklar kuracak ve unutulmaz zaferler yaşayacaksın. İçimde güzel bir his var. Sanki şu anda geleceğin yıldızlarından biriyle konuşuyorum. Haydi şampiyon, sahne artık senin! Kendi hikâyeni yazmaya hazır mısın?"] = "Jetzt bist du bereit! Hier spielst du mit echten Menschen zusammen, misst dich mit echten Rivalen, schließt Freundschaften und erlebst unvergessliche Siege. Ich habe ein gutes Gefühl. Es ist, als würde ich mit einem der Stars von morgen sprechen. Los, Champion, die Bühne gehört dir! Bereit, deine eigene Geschichte zu schreiben?";
  S["Bakalım dünyanın en iyileri kimlermiş? Burada en başarılı futbolcuları ve takımları görebilirsin. Belki bir gün bu listenin zirvesinde senin adın yazar!"] = "Mal sehen, wer die Besten der Welt sind! Hier siehst du die erfolgreichsten Spieler und Teams. Vielleicht steht eines Tages dein Name ganz oben auf dieser Liste!";
  S["Başlangıç ödülü"] = "Startbelohnung";
  S["Belki de sen sadece futbolcu olmakla yetinmezsin! Bir kulüp sahibi olduğunda ülkenin futbol federasyonuna üye olabilir, seçimlerde adaylığını koyabilir ve hatta millî takımını yönetebilirsin."] = "Vielleicht reicht es dir nicht, nur Fußballer zu sein! Sobald dir ein Verein gehört, kannst du Mitglied im Fußballverband deines Landes werden, bei Wahlen kandidieren und sogar dein Nationalteam leiten.";
  S["Ben demiştim! Artık A takımdasın. Sahaya çıkma zamanı geldi, kaptanın sana güveniyor!"] = "Hab ich doch gesagt! Jetzt bist du in der ersten Mannschaft. Zeit, aufs Feld zu gehen – dein Kapitän zählt auf dich!";
  S["Ben sana inanıyorum, şimdi sıra sende!"] = "Ich glaube an dich, jetzt bist du dran!";
  S["Bu da benden! Seviye atlayana kadar Hemen Bitir ücretsiz."] = "Das geht auch auf mich! Sofort beenden ist kostenlos, bis du aufsteigst.";
  S["Bugünlük enerjin bitti şampiyon! Yarın enerjin dolu dolu gelecek. Beklemek istemezsen enerji paketlerine göz atabilirsin."] = "Deine Energie ist für heute aufgebraucht, Champion! Morgen ist sie wieder voll. Wenn du nicht warten willst, schau dir die Energiepakete an.";
  S["CSC Media’ya git"] = "Zu CSC Media";
  S["Daha fazlasını istiyorum"] = "Ich will mehr";
  S["Devam et"] = "Weiter";
  S["Devam etmek için dokun"] = "Tippen zum Fortfahren";
  S["Enerji paketleri"] = "Energiepakete";
  S["Enerjin yenilendi, şampiyon! Bu enerjiyi kullanmak için 24 saatin var; harcamadığın enerji ertesi gün kaybolur. Antrenmana ne dersin?"] = "Deine Energie ist wieder voll, Champion! Du hast 24 Stunden Zeit, sie zu nutzen; nicht verbrauchte Energie verfällt am nächsten Tag. Wie wär’s mit Training?";
  S["Federasyonu keşfet"] = "Verband entdecken";
  S["Fena değilsin! Ama seni bu kadar kolay bırakacağımı düşünmedin, değil mi? Birkaç antrenman daha yapalım."] = "Gar nicht schlecht! Aber du dachtest doch nicht, dass ich dich so leicht davonkommen lasse? Lass uns noch ein paar Einheiten machen.";
  S["Fişe bak"] = "Beleg ansehen";
  S["Futbol dünyasında neler oluyor? Maç sonuçları, önemli gelişmeler ve futbol gündemi burada. Rakiplerinden haberdar olmakta fayda var!"] = "Was passiert in der Fußballwelt? Ergebnisse, wichtige Neuigkeiten und alles Aktuelle findest du hier. Es lohnt sich, die Rivalen im Blick zu behalten!";
  S["Futbol dünyasını keşfet"] = "Fußballwelt entdecken";
  S["Futbol tek başına oynanmaz, şampiyon! Burada takım arkadaşlarını, kaptanını, tesislerini ve kulübünle ilgili tüm bilgileri bulabilirsin."] = "Fußball spielt man nicht allein, Champion! Hier findest du deine Teamkollegen, deinen Kapitän, die Anlagen und alles über deinen Verein.";
  S["Geliştirmek istediğin bir yeteneği seç ve ilk antrenmanına başla. Unutma, büyük yıldızlar da bir zamanlar senin olduğun yerdeydi."] = "Wähle eine Fähigkeit, die du verbessern willst, und starte dein erstes Training. Denk dran: Auch die großen Stars standen einmal genau dort, wo du jetzt stehst.";
  S["Geç"] = "Überspringen";
  S["Hadi bakalım!"] = "Los geht's!";
  S["Harika!"] = "Super!";
  S["Hayallerini gerçekleştirdin, şampiyon! Millî takıma seçildin. Ülkenin formasını gururla giy!"] = "Du hast dir deinen Traum erfüllt, Champion! Du wurdest in die Nationalmannschaft berufen. Trag das Trikot deines Landes mit Stolz!";
  S["Haydi başlayalım!"] = "Los geht's!";
  S["Hazırım!"] = "Ich bin bereit!";
  S["Her gün geleceğim"] = "Ich komme jeden Tag";
  S["Her gün uğra, ödülünü kap! Etkinlik bölümünde giriş ödüllerini, haftalık yarışları ve görev hattını bulabilirsin."] = "Schau jeden Tag vorbei und hol dir deine Belohnung! Unter Events findest du Login-Belohnungen, wöchentliche Rennen und die Missionsreihe.";
  S["Her takımın bir zirve hayali vardır. Liglerde mücadele et, takımının yükselmesine yardımcı ol ve şampiyonluk kupasını kaldırmanın keyfini çıkar!"] = "Jedes Team träumt von der Spitze. Kämpfe in den Ligen, hilf deinem Team aufzusteigen und genieße es, den Meisterpokal in die Höhe zu stemmen!";
  S["Heyy, bir kulüp seninle ilgileniyor! Teklifi gelen kutunda bulabilirsin. İmzalamadan önce sözleşmenin süresine ve şartlarına iyi bak."] = "Hey, ein Verein interessiert sich für dich! Das Angebot findest du in deinem Posteingang. Prüf vor der Unterschrift Laufzeit und Bedingungen genau.";
  S["Kampa katıl"] = "Zum Trainingslager";
  S["Kaptanın seni beğenirse rezerv takıma yükselebilirsin. Burada maaş kazanmaya başlarsın ancak henüz resmî maçlarda forma giyemezsin."] = "Wenn dein Kapitän dich mag, kannst du ins Reserveteam aufsteigen. Dort verdienst du schon ein Gehalt, darfst aber noch nicht in offiziellen Spielen auflaufen.";
  S["Kendimi görmek istiyorum"] = "Ich will mich sehen";
  S["Kupaları keşfet"] = "Pokale entdecken";
  S["Lig başlıyor, şampiyon! Yeni sezonda her maç önemli. Takımının yanında ol, antrenmanı aksatma!"] = "Die Liga beginnt, Champion! In der neuen Saison zählt jedes Spiel. Steh hinter deinem Team und lass kein Training aus!";
  S["Lig şampiyonluğu sana yetmezse daha büyük hedeflerimiz var! Ulusal ve uluslararası kupalarda en güçlü takımlarla karşılaşabilir, adını futbol tarihine yazdırabilirsin."] = "Reicht dir die Meisterschaft nicht? Wir haben größere Ziele! In nationalen und internationalen Pokalen triffst du auf die stärksten Teams und schreibst deinen Namen in die Fußballgeschichte.";
  S["Ligime bak"] = "Meine Liga";
  S["Ligleri keşfet"] = "Ligen entdecken";
  S["Maaşın yattı! İlk maaşın, bunu sonuna kadar hak ettin. Ama paranı ekonomik kullan; antrenmanlar biraz masraflı olabilir."] = "Dein Gehalt ist da! Dein erstes Gehalt – das hast du dir voll verdient. Aber geh sparsam damit um; Training kann etwas teuer werden.";
  S["Maç günü heyecanı bambaşka! Sıradaki maçını buradan takip edebilir, maç başlayınca canlı izleyebilirsin. İlk 11'e girmek için antrenmanı aksatma!"] = "Spieltag ist etwas ganz Besonderes! Hier verfolgst du dein nächstes Spiel und schaust es live, sobald es losgeht. Trainiere fleißig, um in die Startelf zu kommen!";
  S["Maçları kaçırmam!"] = "Ich verpasse kein Spiel!";
  S["Merhaba diyeceğim"] = "Ich sag Hallo";
  S["Merhaba! Ben Luna. Futbol kariyerinin ilk adımlarında sana yardımcı olmak için buradayım. Birlikte harika işler başaracağımıza eminim!"] = "Hallo! Ich bin Luna. Ich helfe dir bei den ersten Schritten deiner Fußballkarriere. Ich bin sicher, zusammen schaffen wir Großes!";
  S["Millî takıma bak"] = "Zur Nationalmannschaft";
  S["Millî takıma git"] = "Zur Nationalmannschaft";
  S["Millî takımlar turnuvası başlıyor! Ülkeler kupa için sahaya çıkıyor. Ülkeni desteklemeyi unutma, şampiyon!"] = "Das Turnier der Nationalmannschaften beginnt! Die Länder kämpfen um den Pokal. Vergiss nicht, dein Land anzufeuern, Champion!";
  S["Millî takımları keşfet"] = "Nationalteams entdecken";
  S["Profesyonel olacağım!"] = "Ich werde Profi!";
  S["SEVİYE"] = "LEVEL";
  S["SEVİYE ATLADIN!"] = "LEVEL UP!";
  S["Sana küçük ama önemli bir tavsiye! Sözleşme imzalamadan önce iyi düşün. Sözleşmen devam ederken tek taraflı ayrılmak istersen tazminat ödemen gerekir. Kariyerinle ilgili kararlarını aceleye getirme."] = "Ein kleiner, aber wichtiger Tipp! Überleg gut, bevor du einen Vertrag unterschreibst. Wenn du während der Laufzeit einseitig gehen willst, musst du eine Entschädigung zahlen. Triff deine Karriereentscheidungen nicht überstürzt.";
  S["Sana özel küçük bir sürprizim var! Bu paket yalnızca kariyerinin ilk günlerine özel."] = "Ich hab eine kleine Überraschung nur für dich! Dieses Paket gibt es nur in den ersten Tagen deiner Karriere.";
  S["Sonra"] = "Später";
  S["Sıradaki adım"] = "Nächster Schritt";
  S["Takım arkadaşların seni bekliyor! Sohbete bir merhaba yaz ve kendini tanıt. İyi bir takım arkadaşı her zaman kaptanın gözündedir."] = "Deine Teamkollegen warten auf dich! Sag im Chat Hallo und stell dich vor. Ein guter Teamkollege fällt dem Kapitän immer auf.";
  S["Takım kampı başladı, şampiyon! Erken katılan daha çok kazanır; ilk saatte katılırsan bonusun en yüksek olur. Takım arkadaşların seni bekliyor!"] = "Das Trainingslager hat begonnen, Champion! Wer früh dabei ist, gewinnt mehr; in der ersten Stunde ist dein Bonus am höchsten. Deine Mitspieler warten!";
  S["Takımımı tanıyalım"] = "Lernen wir mein Team kennen";
  S["Takımın bu sezon bir kupaya katıldı! En güçlü takımlarla karşılaşacaksın. Kendini göstermenin tam zamanı!"] = "Dein Team spielt diese Saison in einem Pokal! Du triffst auf die stärksten Teams. Zeit, dich zu zeigen!";
  S["Tanıştığımıza memnun oldum!"] = "Freut mich, dich kennenzulernen!";
  S["Teklife bak"] = "Angebot ansehen";
  S["Teşekkürler Luna!"] = "Danke, Luna!";
  S["Transfer dönemi başladı! Kulüpler oyuncu arıyor, kendini göstermenin tam zamanı. Gelen teklifleri kaçırma!"] = "Das Transferfenster ist offen! Vereine suchen Spieler – die perfekte Zeit, dich zu zeigen. Verpass keine Angebote!";
  S["Transfere göz at"] = "Zu den Transfers";
  S["Turnuvaya bak"] = "Zum Turnier";
  S["Yarın görüşürüz"] = "Bis morgen";
  S["Yetenek önemlidir ama çalışmak seni yıldız yapar. Hadi bakalım, bana neler yapabileceğini göster!"] = "Talent ist wichtig, aber Training macht dich zum Star. Na los, zeig mir, was du kannst!";
  S["{takim} takımına hoş geldin! Burası senin hikâyenin başladığı yer. İster bu kulübün efsanesi ol, ister dünyanın en iyi takımlarına transfer ol. Hatta bir gün ülkene millî takım formasıyla zaferler yaşatabilirsin. Geleceğin tamamen senin ellerinde!"] = "Willkommen bei {takim}! Hier beginnt deine Geschichte. Werde eine Legende dieses Vereins oder wechsle zu den besten Teams der Welt. Vielleicht holst du eines Tages sogar im Nationaltrikot Siege für dein Land. Deine Zukunft liegt ganz in deinen Händen!";
  S["ÜCRETSİZ"] = "GRATIS";
  S["Ülkenin formasını giymek bambaşka bir gurur! Her sezonun sonunda millî takım seçmeleri için hazır ol. Kendini geliştir ve ülkene zafer kazandıran yıldızlardan biri ol."] = "Das Trikot deines Landes zu tragen, ist ein ganz besonderer Stolz! Sei am Ende jeder Saison bereit für die Nationalteam-Auswahl. Verbessere dich und werde einer der Stars, die deinem Land Siege bringen.";
  S["İlk antrenmanın için küçük bir kıyak benden! Hızlı bitir butonunu kullanarak antrenmanını hemen tamamlayabilirsin."] = "Ein kleiner Gefallen von mir für dein erstes Training! Mit dem Sofort-beenden-Button schließt du dein Training sofort ab.";
  S["İşte asıl hedefimiz! A takıma yükseldiğinde sözleşme imzalayarak profesyonel bir futbolcu olabilir, maçlarda forma giyebilir ve takımının başarısına ortak olabilirsin."] = "Das ist unser eigentliches Ziel! In der ersten Mannschaft kannst du einen Vertrag unterschreiben, Profi werden, in Spielen auflaufen und am Erfolg deines Teams teilhaben.";
  S["İşte benim yıldızım! İlk seviyeni atladın bile. Bu hızla devam edersen kaptanların peşinden koşacağı bir futbolcu olacaksın."] = "Das ist mein Star! Du hast schon dein erstes Level erreicht. Wenn du so weitermachst, sind die Kapitäne bald hinter dir her.";
  S["İşte sen! Bu sayfada yeteneklerini, istatistiklerini, ekipmanlarını ve kariyerindeki başarılarını görebilirsin. Buradaki her gelişim, seni rakiplerinden bir adım öne taşıyacak."] = "Da bist du! Hier siehst du deine Fähigkeiten, Statistiken, Ausrüstung und Karriereerfolge. Jeder Fortschritt hier bringt dich deinen Rivalen einen Schritt voraus.";
  S["Şu anda altyapıdasın. Henüz maaş almıyorsun ama kulübünün tesislerinden faydalanabilirsin. Düzenli antrenman yap ve kaptanının dikkatini çek!"] = "Du bist gerade in der Jugendakademie. Du bekommst noch kein Gehalt, kannst aber die Anlagen deines Vereins nutzen. Trainiere regelmäßig und mach deinen Kapitän auf dich aufmerksam!";
  S["Şöhret olmak için sadece sahada değil, saha dışında da kendini göster! Burada paylaşım yapabilir, diğer futbolcularla etkileşime geçebilir ve futbol dünyasında adından söz ettirebilirsin."] = "Um berühmt zu werden, musst du auch abseits des Platzes glänzen! Hier kannst du posten, dich mit anderen Spielern austauschen und die Fußballwelt über dich reden lassen.";
})();


/* 1117 — Hesap geçişi */
(function () { var S = window.I18N && window.I18N.de; if (!S) return;
  S["Hesaplar"] = "Konten";
  S["Hesap ekle"] = "Konto hinzufügen";
  S["Yeni hesap"] = "Neues Konto";
  S["Mevcut hesap"] = "Bestehendes Konto";
  S["Yeni hesap için bir hesabı çıkar"] = "Entferne ein Konto, um ein neues hinzuzufügen";
  S["1 bildirim"] = "1 Benachrichtigung";
  S["{n} bildirim"] = "{n} Benachrichtigungen";
  S["Çıkar"] = "Entfernen";
  S["{ad} çıkarılsın mı?"] = "{ad} entfernen?";
  S["Hesap silinmez. Bu cihaza 7 gün boyunca tekrar eklenemez."] = "Das Konto wird nicht gelöscht. Es kann 7 Tage lang nicht erneut zu diesem Gerät hinzugefügt werden.";
  S["Bu cihazda daha fazla oturum açılamaz."] = "Auf diesem Gerät können keine weiteren Konten angemeldet werden.";
  S["Bu hesap bu cihaza 7 gün boyunca tekrar eklenemez."] = "Dieses Konto kann 7 Tage lang nicht erneut zu diesem Gerät hinzugefügt werden.";
  S["Oturumun sona erdi. Tekrar giriş yap."] = "Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.";
})();


/* 1122 — Görev Hattı tamamlama ödülü */
(function () { var S = window.I18N && window.I18N.de; if (!S) return;
  S["TAMAMLAMA ÖDÜLÜ"] = "ABSCHLUSSPREIS";
  S["10. GÜN · TAMAMLAMA ÖDÜLÜ"] = "TAG 10 · ABSCHLUSSPREIS";
  S["ÖDÜLÜ AL"] = "BELOHNUNG HOLEN";
  S["Tamamlama ödülü için 10 günü tamamla."] = "Schließe alle 10 Tage für den Abschlusspreis ab.";
  S["10 günü bitirince tamamlama ödülünü al: 10 elmas + Sürpriz Çanta."] = "Schließe alle 10 Tage ab und hol dir den Abschlusspreis: 10 Diamanten + Überraschungstasche.";
  S["10 günü bitirince tamamlama ödülünü al: 25 elmas + Sürpriz Çanta."] = "Schließe alle 10 Tage ab und hol dir den Abschlusspreis: 25 Diamanten + Überraschungstasche.";
})();


/* 1134 — Kullandığı ayak · Gelişim › İkinci Ayak */
(function () { var S = window.I18N && window.I18N.de; if (!S) return;
  S["İkinci Ayak"] = "Zweiter Fuß";
  S["Ayakların"] = "Deine Füße";
  S["Sağ Ayak"] = "Rechter Fuß";
  S["Sol Ayak"] = "Linker Fuß";
  S["İki Ayak"] = "Beidfüßig";
  S["Sağ"] = "Rechts";
  S["Sol"] = "Links";
  S["İki"] = "Beide";
  S["Ana ayak"] = "Hauptfuß";
  S["İkinci ayak"] = "Zweiter Fuß";
  S["Çalışılıyor"] = "Im Training";
  S["İkinci ayak · çalışılabilir"] = "Zweiter Fuß · trainierbar";
  S["İkinci ayak edinildi."] = "Zweiter Fuß freigeschaltet.";
  S["Artık iki ayağını da kullanırsın."] = "Jetzt nutzt du beide Füße.";
  S["İkinci ayak 300 bar. Bar dolunca iki ayağını da kullanırsın."] = "Der zweite Fuß braucht 300 Balken. Ist der Balken voll, nutzt du beide Füße.";
  S["İki ayaklı olursun."] = "Du wirst beidfüßig.";
  S["Diğer oyuncular profilinde ve kartında iki ayaklı olduğunu görür."] = "Andere Spieler sehen in deinem Profil und auf deiner Karte, dass du beidfüßig bist.";
  S["Piyasa değerini ve maaşını artırır."] = "Erhöht deinen Marktwert und dein Gehalt.";
  S["Antrenman, mevki ve yetenek çalışmasıyla aynı anda çalışabilirsin, enerji harcamaz."] = "Läuft parallel zu Training, Positionstraining und Spezialfähigkeit und kostet keine Energie.";
  S["Ana ayağın değişmez."] = "Dein Hauptfuß bleibt gleich.";
})();

/* 1143 — Kaptan Ol (Luna takım önerisi) */
(function () { var S = window.I18N && window.I18N.de; if (!S) return;
  S["Şampiyon, artık oyunu çok iyi biliyorsun. Sıra kendi takımında! Kadroyu sen kur, taktiği sen ver."] = "Champion, du kennst das Spiel jetzt richtig gut. Zeit für dein eigenes Team! Du stellst den Kader zusammen, du gibst die Taktik vor.";
  S["Kaptan Ol"] = "Kapitän werden";
  S["KAPTAN OL"] = "KAPITÄN WERDEN";
  S["Kadro & taktik"] = "Kader & Taktik";
  S["gerçek oyuncu"] = "echte Spieler";
  S["Tüm takımlar ›"] = "Alle Teams ›";
  S["Senin için en uygun takımları seçtim. Almak istediğin diğer tüm takımları listeden inceleyebilirsin."] = "Ich habe die besten Teams für dich ausgesucht. Alle anderen Teams, die du kaufen möchtest, findest du in der Liste.";
  S["KENDİ TAKIMIN OLSUN, ŞAMPİYON!"] = "DEIN EIGENES TEAM, CHAMPION!";
  S["SATIN AL"] = "KAUFEN";
  S["Ayrılırsın"] = "Du verlässt es";
  S["Uygun takım şu an yok."] = "Gerade kein passendes Team.";
})();

/* ── 1163 — Kariyer açılışı (kayıttaki ilk yerleşme hikâyesi) ── */
(function () { var S = window.I18N && window.I18N.de; if (!S) return;
  S["Yeni Transfer"] = "Neuzugang";
  S["Scout ekibimiz seni keşfetti ve"] = "Unsere Scouts haben dich entdeckt und";
  S["alt yapısına aldı."] = "hat dich in die Akademie geholt.";
  S["seni kadrosuna kattı. Şimdi sıra sende!"] = "hat dich verpflichtet. Jetzt bist du dran!";
  S["Yeteneklerini|geliştir"] = "Steigere|dein Können";
  S["ŞUT"] = "SCHUSS";
  S["HIZ"] = "TEMPO";
  S["PAS"] = "PASSSPIEL";
  S["DRİBLİNG"] = "DRIBBLING";
  S["Antrenmanları aksatma."] = "Lass kein Training aus.";
  S["Her antrenman seni daha güçlü yapar."] = "Jedes Training macht dich stärker.";
  S["Enerjin her gün yenilenir, kullan!"] = "Energie lädt täglich neu – nutze sie!";
  S["Kulüplerin|dikkatini çek"] = "Begeistere|die Klubs";
  S["TEKLİF"] = "ANGEBOT";
  S["Güçlendikçe teklifler yağar."] = "Je stärker du wirst, desto mehr Angebote kommen.";
  S["Büyük kulüplerde forma giy."] = "Spiele für große Klubs.";
  S["Piyasa değeri"] = "Marktwert";
  S["Zirve için|savaş"] = "Kämpfe um|die Spitze";
  S["Ligler, kupalar ve milli takım."] = "Ligen, Pokale und die Nationalmannschaft.";
  S["Aday kadroya gir, ülkeni temsil et!"] = "Schaff es in den vorläufigen Kader und vertritt dein Land!";
  S["Milli takım aday kadrosu"] = "Vorläufiger Nationalkader";
  S["Kariyerine Başla"] = "Karriere starten";
})();

/* ── 1164 — Maaş borcu (Finans › Maaşlar, kasaya giren paradan otomatik ödeme) ── */
(function () { var S = window.I18N && window.I18N.de; if (!S) return;
  S["Maaş Borcu"] = "Gehaltsrückstand";
  S["KALAN BORÇ"] = "OFFENER RÜCKSTAND";
  S["ÖDENEN"] = "BEZAHLT";
  S["taksit gecikti"] = "überfällig";
  S["ödendi"] = "bezahlt";
  S["Önceki sözleşme"] = "Früherer Vertrag";
  S["Ayrılabilir"] = "Darf gehen";
  S["Maaş borcu"] = "Gehaltsrückstand";
  S["Ödenmeyen maaş borç olarak birikir; kasaya giren ilk paradan otomatik ödenir, kasa yetmezse eldeki para borçlulara paylaştırılır."] = "Unbezahltes Gehalt sammelt sich als Rückstand an und wird automatisch aus dem ersten Geld bezahlt, das in die Kasse kommt; reicht die Kasse nicht, wird das vorhandene Geld unter den betroffenen Spielern aufgeteilt.";
  S["Biriken maaşın kasaya giren ilk paradan otomatik ödenir."] = "Dein Gehaltsrückstand wird automatisch aus dem ersten Geld bezahlt, das in die Kasse kommt.";
  S["Maaş Borcu Ödemesi"] = "Zahlung des Gehaltsrückstands";
  S["Maaş Borcun Ödendi"] = "Dein Gehaltsrückstand ist bezahlt";
  S["Birikmiş maaş borcunun tamamı ödendi."] = "Dein Gehaltsrückstand wurde vollständig bezahlt.";
  S["Kasaya giren paradan maaş borcuna ödeme yapıldı."] = "Aus Geld, das in die Kasse kam, wurde ein Teil deines Gehaltsrückstands bezahlt.";
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de; if (!P) return;
  P.unshift([/^Maaş Borcu Ödemesi: (.+?) \(Sezon (\d+) Gün (\d+)\)$/, "Zahlung des Gehaltsrückstands: $1 (Saison $2, Tag $3)"],
            [/^Maaş Borcu Ödemesi · (\d+) oyuncu \(Sezon (\d+) Gün (\d+)\)$/, "Zahlung des Gehaltsrückstands · $1 Spieler (Saison $2, Tag $3)"]);
})();

/* 1168 — Ödül Sistemi: takım elması */
Object.assign(window.I18N.de, {"Çeyrek final": "Viertelfinale", "Yarı final": "Halbfinale", "Şampiyon toplamı": "Gesamt für den Meister", "Lig Sezon Sonu Sıralama Ödülü": "Liga-Platzierungsprämie zum Saisonende", "Elmas ödülleri, son 7 günde oyuna girmiş gerçek kaptanı olan takımların kasasına yatar.": "Diamantenprämien gehen in die Kasse von Teams, deren echter Kapitän sich in den letzten 7 Tagen eingeloggt hat."});
window.I18N_PATTERNS.de.push([/^• Elmas ödülü: (.+)$/, "• Diamantenprämie: $1"]);
// 1180 — kiralık oyuncuyu geri gönder
Object.assign(window.I18N.de, {"Geri Gönder": "Zurückschicken", "Oyuncuyu Geri Gönder": "Spieler zurückschicken", "Kiralık erken biter, oyuncu asıl takımına döner.": "Die Leihe endet vorzeitig, der Spieler kehrt zu seinem Stammverein zurück.", "Yerine yeni bir oyuncu gelecek.": "Ein neuer Spieler rückt nach."});
// 1186 — maç önizleme (2 dk bekleme) yeni tasarım
Object.assign(window.I18N.de, {"Karşılaştırma": "Vergleich", "Otomatik başlayacak": "Startet automatisch"});

/* 1187 — kart cezası turnuvaya özel: kadro rozeti ve oyuncu ayrıntısı */
(function () {
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de; if (!P) return;
  var KA = {"Lig": "Liga", "Ulusal Kupa": "National Cup"}, NE = {"Kırmızı kart cezası": "Rotsperre", "4 sarı kart cezası": "Gelbsperre (4 Gelbe)"};
  P.unshift([/^(🟨|🟥) (Lig|Championship|Elite|Convergence|Ulusal Kupa) · (\d+) maç$/, function (m) { return m[1] + ' ' + (KA[m[2]] || m[2]) + ' · ' + m[3] + (m[3] === '1' ? ' Spiel' : ' Spiele'); }],
            [/^(Kırmızı kart cezası|4 sarı kart cezası) · (Lig|Championship|Elite|Convergence|Ulusal Kupa)$/, function (m) { return NE[m[1]] + ' · ' + (KA[m[2]] || m[2]); }]);
})();


/* ─── Dalga 1203 · Avrupa katılım mesajı (kaptan / yardımcı, kura günü) ───
   Sunucu metni Türkçe yazar; her satır burada oyuncunun diline çevrilir. */
(function () {
  var L = 'de';
  window.I18N = window.I18N || {};
  window.I18N_PATTERNS = window.I18N_PATTERNS || {};
  var S = window.I18N[L] = window.I18N[L] || {};
  var P = window.I18N_PATTERNS[L] = window.I18N_PATTERNS[L] || [];
  function ic(t) {
    if (S[t] != null) return S[t];
    try { if (typeof window.T === 'function') { var r = window.T(t); if (r != null) return r; } } catch (e) {}
    return t;
  }
  var AY = {"Ocak": "Januar", "Şubat": "Februar", "Mart": "März", "Nisan": "April", "Mayıs": "Mai", "Haziran": "Juni", "Temmuz": "Juli", "Ağustos": "August", "Eylül": "September", "Ekim": "Oktober", "Kasım": "November", "Aralık": "Dezember"};
  var POE = {"Play-off": "Play-offs", "Play-off 2": "Play-off 2"};
  function tr(m) { return ic(m); }
  function tarih(gg, aa) { var g = gg, a = AY[aa] || aa; return g + '. ' + a; }
  var TRN = '(Championship League|Elite League|Convergence League)';
  var GA = '(\\d{1,2}) (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)';
  Object.assign(S, {
    "• Giriş: Doğrudan grup aşaması": "• Einstieg: direkt in die Gruppenphase",
    "Kadronu Avrupa'ya hazırla. Başarılar!": "Mach deinen Kader bereit für Europa. Viel Erfolg!",
    "• Kaybedersen: Avrupa macerası burada biter.": "• Bei einer Niederlage: Dein Europa-Abenteuer endet hier.",
    "Başarılar!": "Viel Erfolg!"
  });
  P.unshift(
    [new RegExp('^' + TRN + "'e Katılmaya Hak Kazandınız!(.*)$"),
      function (m) { var T = tr(m[1]), x = m[2]; return 'Qualifiziert für die ' + T + '!' + x; }],
    [new RegExp('^' + TRN + " Play-off'una Katılmaya Hak Kazandınız!(.*)$"),
      function (m) { var T = tr(m[1]), x = m[2]; return 'Qualifiziert für die Play-offs der ' + T + '!' + x; }],
    [new RegExp('^(.+?), (\\d+)\\. sezon ' + TRN + "'e doğrudan grup aşamasından katılmaya hak kazandı\\.$"),
      function (m) { var k = m[1], n = m[2], T = tr(m[3]); return k + ' hat sich direkt für die Gruppenphase der ' + T + ' in Saison ' + n + ' qualifiziert.'; }],
    [new RegExp('^(.+?), (\\d+)\\. sezon ' + TRN + "'e Play-off turundan katılmaya hak kazandı\\.$"),
      function (m) { var k = m[1], n = m[2], T = tr(m[3]); return k + ' hat sich über die Play-offs für die ' + T + ' in Saison ' + n + ' qualifiziert.'; }],
    [new RegExp('^• Grup kurası: (Play-off 2|Play-off) maçlarından \\(' + GA + '\\) sonra tamamlanacak, rakiplerin o zaman belli olacak\\.$'),
      function (m) { var PO = POE[m[1]] || m[1], D = tarih(m[2], m[3]); return '• Gruppenauslosung: wird nach den Spielen der ' + PO + ' (' + D + ') abgeschlossen, dann stehen deine Gegner fest.'; }],
    [new RegExp('^• İlk grup maçı: ' + GA + ' \\((\\d+)\\. sezon (\\d+)\\. gün\\)$'),
      function (m) { var D = tarih(m[1], m[2]), n = m[3], g = m[4]; return '• Erstes Gruppenspiel: ' + D + ' (Saison ' + n + ', Tag ' + g + ')'; }],
    [/^• Play-off rakibi: (.+?)(?: \((.+?)\))?$/,
      function (m) { var r = m[1], u = m[2] || ''; return '• Play-off-Gegner: ' + r + (u ? ' (' + ic(u) + ')' : ''); }],
    [new RegExp('^• Maç: ' + GA + ' · tek maç$'),
      function (m) { var D = tarih(m[1], m[2]); return '• Spiel: ' + D + ' · Einzelspiel'; }],
    [new RegExp('^• Kazanırsan: ' + TRN + ' grup aşamasına yükselirsin\\.$'),
      function (m) { var T = tr(m[1]); return '• Bei einem Sieg: Einzug in die Gruppenphase der ' + T + '.'; }],
    [new RegExp("^• Kazanırsan: Play-off 2'ye \\(" + GA + '\\) yükselirsin\\. Orada ' + TRN + " Play-off'undan gelen bir takımla oynarsın, kazanan gruba kalır\\.$"),
      function (m) { var D = tarih(m[1], m[2]), T = tr(m[3]); return '• Bei einem Sieg: Einzug in die Play-off 2 (' + D + '). Dort triffst du auf ein Team aus den Play-offs der ' + T + '; der Sieger erreicht die Gruppenphase.'; }],
    [new RegExp('^• Kaybedersen: ' + TRN + " Play-off 2'de ikinci bir şansın olur\\.$"),
      function (m) { var T = tr(m[1]); return '• Bei einer Niederlage: zweite Chance in der Play-off 2 der ' + T + '.'; }]
  );
})();

/* ─── Dalga 1210 · düello ücreti yüzde 25 indirildi: (seviye + 4) × 15 €, en az 75 € ─── */
(function () {
  window.I18N = window.I18N || {};
  var S = window.I18N["de"] = window.I18N["de"] || {};
  Object.assign(S, {
  "Senin düello ücretin: (seviye + 4) × 15 €, en az 75 €. Davet eden davet ederken, kabul eden kabul ederken öder.": "Deine Duellgebühr: (Level + 4) × 15 €, mindestens 75 €. Der Einladende zahlt beim Einladen, der andere beim Annehmen.",
  "Senin ücretin penaltı düellosuyla aynı: (seviye + 4) × 15 €, en az 75 €. Davet eden davet ederken, kabul eden kabul ederken öder.": "Deine Gebühr ist dieselbe wie beim Elfmeter-Duell: (Level + 4) × 15 €, mindestens 75 €. Der Einladende zahlt beim Einladen, der andere beim Annehmen."
});
})();

/* ─── Dalga 1214 · Turnuva Enleri, bireysel ödül rozetleri, turnuva ödülü mesajı ─── */
(function () {
  window.I18N = window.I18N || {};
  var S = window.I18N["de"] = window.I18N["de"] || {};
  var Y = {
 "Enler": "Die Besten",
 "Turnuvanın Oyuncusu": "Spieler des Turniers",
 "Turnuvanın 11'i": "Elf des Turniers",
 "Gol Kralı": "Torschützenkönig",
 "Altın Eldiven": "Goldener Handschuh",
 "Finalist": "Finalist",
 "Yarı Finalist": "Halbfinalist",
 "Turnuvayı en yüksek İcraat Puanı ile bitiren oyuncuya verilir.": "Wird an den Spieler vergeben, der das Turnier mit der höchsten Leistungspunktzahl beendet.",
 "Turnuvada en çok gol atan oyuncuya verilir.": "Wird an den Spieler mit den meisten Toren im Turnier vergeben.",
 "Turnuvada kendi mevkisinde en yüksek İcraat Puanını alan 11 oyuncuya verilir.": "Wird an die 11 Spieler mit der höchsten Leistungspunktzahl auf ihrer Position vergeben.",
 "Turnuvanın en başarılı kalecisine verilir.": "Wird an den besten Torhüter des Turniers vergeben.",
 "Finale çıkan takımın gerçek oyuncularına verilir.": "Wird an die echten Spieler der Finalteams vergeben.",
 "Yarı finale çıkan takımın gerçek oyuncularına verilir.": "Wird an die echten Spieler der Halbfinalteams vergeben.",
 "Play-off": "Play-off",
 "Play-off 2": "Play-off 2",
 "Grup": "Gruppe",
 "Son 32": "Letzte 32",
 "Son 16": "Achtelfinale",
 "Çeyrek": "Viertel",
 "Yarı F.": "Halbf.",
 "Final": "Finale",
 "Sezon": "Saison",
 "Henüz maç oynanmadı.": "Noch keine Spiele gespielt.",
 "İcraat Puanı": "Leistungspunkte",
 "Maç": "Spiele",
 "Dakika": "Minuten",
 "Gol": "Tore",
 "Asist": "Vorlagen",
 "Reyting": "Bewertung",
 "Maçın Adamı": "Spieler des Spiels",
 "Tur": "Runde",
 "Rakip": "Gegner",
 "Skor": "Ergebnis",
 "Rey.": "Bew.",
 "asist": "Vorlage",
 "gol": "Tore",
 "maç": "Spiele",
 "dk": "Min.",
 "dk'da 1 gol": "Min. pro Tor",
 "Kur.": "Par.",
 "Gol yemeden": "Zu-null-Spiele",
 "Kurtarış": "Paraden",
 "Yenilen gol": "Gegentore",
 "Ort. reyting": "Ø Bewertung",
 "Turnuva Ödülleri": "Turnierauszeichnungen",
 "İcraat Puanı; reyting, gol, asist, maçın adamı, gol yemeden biten maç, kurtarış, geçilen tur ve şampiyonluktan hesaplanır.": "Die Leistungspunkte ergeben sich aus Bewertung, Toren, Vorlagen, Spieler des Spiels, Zu-null-Spielen, Paraden, erreichten Runden und dem Titel.",
 "Ödüller final bitince gelen kutuna gelir, Topla ile cüzdanına geçer.": "Die Auszeichnungen kommen nach dem Finale in deinen Posteingang; mit Einsammeln gehen sie in deine Geldbörse.",
 "reyting": "Bewertung",
 "maç gol yemedi": "Zu-null-Spiele",
 "kurtarış": "Paraden",
 "finale çıktı": "hat das Finale erreicht",
 "yarı finale çıktı": "hat das Halbfinale erreicht",
 "Tebrikler! Turnuvadaki performansınla aşağıdaki ödülleri kazandın.": "Glückwunsch! Mit deiner Leistung im Turnier hast du die folgenden Auszeichnungen gewonnen.",
 "Turnuva ödüllerin": "Deine Turnierauszeichnungen",
 "Toplam": "Gesamt",
 "Toplandı": "Eingesammelt",
 "Topla": "Einsammeln",
 "Bağlantı yok, tekrar dene.": "Keine Verbindung, versuche es erneut.",
 "Bu ödülü zaten topladın.": "Du hast diese Belohnung bereits eingesammelt.",
 "Ödül bulunamadı.": "Belohnung nicht gefunden.",
 "Ödeme yapılamadı, tekrar dene.": "Zahlung fehlgeschlagen, versuche es erneut.",
 "TURNUVA ÖDÜLÜ": "TURNIERAUSZEICHNUNG",
 "Elmas": "Diamanten",
 "Euro": "Euro",
 "HESABA GEÇTİ": "GUTGESCHRIEBEN",
 "Bireysel Ödüller": "Einzelauszeichnungen",
 "ödül": "Auszeichnungen",
 "ÖDÜL VİTRİNİ": "AUSZEICHNUNGSVITRINE",
 "Turnuva sonuçlandıktan sonra sonuçlar burada açıklanacak.": "Die Ergebnisse werden hier bekanntgegeben, sobald das Turnier beendet ist.",
 "Önceki Sezon": "Vorherige Saison",
 "Bu Sezon": "Diese Saison",
 "Sezonun Oyuncusu": "Spieler der Saison",
 "Sezonun 11'i": "Elf der Saison",
 "Ligi en yüksek İcraat Puanı ile bitiren oyuncuya verilir.": "Wird an den Spieler vergeben, der die Liga mit der höchsten Leistungspunktzahl beendet.",
 "Ligde en çok gol atan oyuncuya verilir.": "Wird an den Spieler mit den meisten Toren in der Liga vergeben.",
 "Ligde kendi mevkisinde en yüksek İcraat Puanını alan 11 oyuncuya verilir.": "Wird an die 11 Spieler mit der höchsten Leistungspunktzahl auf ihrer Position in der Liga vergeben.",
 "Ligin en başarılı kalecisine verilir.": "Wird an den besten Torhüter der Liga vergeben.",
 "Lig Ödülleri": "Ligaauszeichnungen",
 "İcraat Puanı; reyting, gol, asist, maçın adamı, gol yemeden biten maç, kurtarış ve lig sıralamasından hesaplanır.": "Die Leistungspunkte ergeben sich aus Bewertung, Toren, Vorlagen, Spieler des Spiels, Zu-null-Spielen, Paraden und der Ligaplatzierung.",
 "Ödüller son lig maçı bitince gelen kutuna gelir, Topla ile cüzdanına geçer.": "Die Auszeichnungen kommen nach dem letzten Ligaspiel in deinen Posteingang; mit Einsammeln gehen sie in deine Geldbörse.",
 "Tebrikler! Ligdeki performansınla aşağıdaki ödülleri kazandın.": "Glückwunsch! Mit deiner Leistung in der Liga hast du die folgenden Auszeichnungen gewonnen.",
 "Lig ödüllerin": "Deine Ligaauszeichnungen",
 "LİG ÖDÜLÜ": "LIGAAUSZEICHNUNG",
 "Lig tamamlandıktan sonra sonuçlar burada açıklanacak.": "Die Ergebnisse werden hier bekanntgegeben, sobald die Liga beendet ist.",
 "Hafta": "Woche",
 "Son 64": "Letzte 64",
 "Son 128": "Letzte 128"
};
  Object.keys(Y).forEach(function (k) { if (!Object.prototype.hasOwnProperty.call(S, k)) S[k] = Y[k]; });
  window.I18N_PATTERNS = window.I18N_PATTERNS || {};
  window.I18N_PATTERNS["de"] = window.I18N_PATTERNS["de"] || [];
  window.I18N_PATTERNS["de"].push([/^(.+) Sezon (\d+) · Turnuva Ödüllerin$/, "$1 Saison $2 · Deine Turnierauszeichnungen"]);
  window.ENL_DIL_FIN = "Finalist";   // turnuva ödülü: finale çıkan (şampiyon dahil)
  window.ENL_DIL_LIG = ["", "Superliga", "1. Liga", "2. Liga", "3. Liga", "4. Liga", "5. Liga"];   // 1215 — Enler: lig adları
  window.I18N_PATTERNS["de"].push([/^(.+) Sezon (\d+) · Lig Ödüllerin$/, function (m) { var i = ["", "Süper Lig", "1. Lig", "2. Lig", "3. Lig", "4. Lig", "5. Lig"].indexOf(m[1]); return (i > 0 ? window.ENL_DIL_LIG[i] : m[1]) + ' Saison ' + m[2] + ' · Deine Ligaauszeichnungen'; }]);

})();

/* 1225 — Bireysel talimat (Diziliş kartı) · yalnız sözlükte olmayanlar eklenir */
(function () {
  var S = window.I18N && window.I18N.de;
  if (!S) return;
  var Y = {"Görev": "Aufgabe", "Pas": "Passspiel", "Şut": "Schüsse", "Top sürme": "Dribbling", "Orta": "Flanken", "Koşu": "Laufwege", "Savunma": "Abwehr", "Müdahale": "Zweikampf", "Takip": "Decken", "Sıfırla": "Zurücksetzen", "Hücuma destek ver": "Angriff unterstützen", "Hücuma katıl": "Mit nach vorne gehen", "Savunmaya destek ver": "Abwehr unterstützen", "Geride kal": "Hinten bleiben", "Serbest dolaş": "Frei bewegen", "Mevkini koru": "Position halten", "Kısa oyna": "Kurz spielen", "Ara pas dene": "Steilpässe versuchen", "Uzun pas dene": "Lange Bälle versuchen", "Ters kanada oyna": "Spiel verlagern", "Dikine oyna": "Vertikal spielen", "Riskli pas dene": "Riskante Pässe", "Garanti oyna": "Sicher spielen", "Tek pas oyna": "Direkt spielen", "Oyun kurmak için yaklaş": "Zum Spielaufbau fallen lassen", "Daha sık şut çek": "Öfter schießen", "Uzaktan şut dene": "Fernschüsse versuchen", "İçeri girerek vur": "In den Strafraum dribbeln", "Plase tercih et": "Platziert schießen", "Sert vur": "Hart schießen", "Gelişine vur": "Direkt abziehen", "Önce pas ara": "Zuerst Pass suchen", "Daha fazla sür": "Mehr dribbeln", "Daha az sür": "Weniger dribbeln", "Bire bir geç": "Eins gegen eins suchen", "İçe kat et": "Nach innen ziehen", "Çizgiden git": "Außen bleiben", "Topu koru": "Ball abschirmen", "Boş alana hızlan": "In freie Räume starten", "Daha sık orta aç": "Öfter flanken", "Erken orta aç": "Früh flanken", "Çizgiye in": "Bis zur Grundlinie", "Yerden geriye çıkar": "Flach zurücklegen", "Ön direği hedefle": "Ersten Pfosten anspielen", "Arka direği hedefle": "Zweiten Pfosten anspielen", "Santrforu ara": "Stürmer suchen", "Savunma arkasına koş": "Hinter die Abwehr laufen", "Top almaya yaklaş": "Entgegenkommen", "Ceza sahasına gir": "In den Strafraum gehen", "Yayda bekle": "Am Strafraumrand warten", "Uzak direğe koş": "Zweiten Pfosten anlaufen", "Bindiren beke alan aç": "Raum für Hinterlaufen öffnen", "İç koridora koş": "In den Halbraum laufen", "Daha fazla pres": "Mehr pressen", "Daha az pres": "Weniger pressen", "Rakibi takip et": "Gegner manndecken", "Pas yolunu kapat": "Passwege zustellen", "Kademeye gir": "Absichern", "Çizgiye yönlendir": "Nach außen lenken", "Zayıf ayağa yönlendir": "Auf schwachen Fuß lenken", "Ayakta kal": "Auf den Beinen bleiben", "Agresif müdahale": "Aggressiv tacklen"};
  Object.keys(Y).forEach(function (k) { if (!Object.prototype.hasOwnProperty.call(S, k)) S[k] = Y[k]; });
})();
/* 1226 — kaleci talimatları (dağıtım · yön · kale) */
(function () {
  var S = window.I18N && window.I18N.de;
  if (!S) return;
  var Y = {"Dağıtım": "Spieleröffnung", "Yön": "Richtung", "Kale": "Tor", "Uzun oyna": "Lang spielen", "Elle başlat": "Mit der Hand abwerfen", "Hızlı başlat": "Schnell eröffnen", "Sola oyna": "Nach links spielen", "Ortaya oyna": "Durch die Mitte spielen", "Sağa oyna": "Nach rechts spielen", "Çizgide kal": "Auf der Linie bleiben", "Kalesinden çık": "Herauslaufen"};
  Object.keys(Y).forEach(function (k) { if (!Object.prototype.hasOwnProperty.call(S, k)) S[k] = Y[k]; });
})();
// 1228 — milli analiz: mevki başına en iyi 10
Object.assign(window.I18N.de, { "Her mevkiden en iyi 10": "Top 10 je Position" });

/* ─── Dalga 1233 · Avrupa maç saati güncellendi (lig / National Cup saatleri sabit; yalnız Avrupa maçı) ───
   Sunucu metni Türkçe yazar; her satır ve karttaki başlık burada oyuncunun diline çevrilir. */
(function () {
  var L = 'de';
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
      "Avrupa Maçınızın Saati Güncellendi": "Die Anstoßzeit Ihres Europapokalspiels wurde aktualisiert",
      "Avrupa Maçlarınızın Saati Güncellendi": "Die Anstoßzeiten Ihrer Europapokalspiele wurden aktualisiert",
      "Aynı gün oynanacak lig veya National Cup maçınız ile Avrupa maçınız arasında en az 2 saat bulunması ve maçların sağlıklı biçimde oynanabilmesi amacıyla Avrupa maç saatiniz yeniden düzenlenmiştir.": "Damit zwischen Ihrem Liga- oder National-Cup-Spiel und Ihrem Europapokalspiel am selben Tag mindestens 2 Stunden liegen und alle Spiele ordnungsgemäß ausgetragen werden können, wurde Ihr Europapokalspiel neu angesetzt.",
      "Lig ve National Cup maçlarınızın saatlerinde herhangi bir değişiklik yapılmamıştır.": "An den Anstoßzeiten Ihrer Liga- und National-Cup-Spiele wurde nichts geändert.",
      "Güncel maç saatleri aşağıda, cihazınızın saatine göre gösterilmektedir.": "Die aktuellen Anstoßzeiten finden Sie unten in der Ortszeit Ihres Geräts.",
      "Anlayışınız için teşekkür eder, başarılar dileriz.": "Vielen Dank für Ihr Verständnis, wir wünschen Ihnen viel Erfolg.",
      "🕒 Yeni Maç Saati": "🕒 Neue Anstoßzeit",
      "🕒 Yeni Maç Saatleri": "🕒 Neue Anstoßzeiten"
  });
  P.unshift(
    [new RegExp('^(.+?) kulübünün ' + TRN + ' maç saati güncellenmiştir\\.$'),
      function (m) { var k = m[1], T = tr(m[2]); return 'Die Anstoßzeit des ' + T + '-Spiels von ' + k + ' wurde aktualisiert.'; }],
    [new RegExp('^(.+?) kulübünün (\\d+) ' + TRN + ' maçının saati güncellenmiştir\\.$'),
      function (m) { var k = m[1], n = m[2], T = tr(m[3]); return 'Die Anstoßzeiten von ' + n + ' ' + T + '-Spielen von ' + k + ' wurden aktualisiert.'; }]
  );
})();

/* 1242 — Forma sponsoru */
(function () {
  var S = window.I18N && window.I18N.de, P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (S) Object.assign(S, {"Sponsor": "Sponsor", "Sponsor Al ›": "Sponsor holen ›", "Forma Sponsoru": "Trikotsponsor", "bitiş": "Ende", "Maaş Desteği": "Gehaltszuschuss", "Maç Ödülleri": "Spielprämien", "Oyuncu Primi": "Spielerprämie", "Antrenman Süresi": "Trainingsdauer", "Sağlık Kiti": "Medizin-Kit", "Kondisyon Kiti": "Konditions-Kit", "Moral Kiti": "Moral-Kit", "Günlük Elmas": "Tägliche Diamanten", "Diğer Sponsorlar": "Andere Sponsoren", "Yenile": "Verlängern", "Maaş desteği": "Gehaltszuschuss", "Kitler": "Kits", "Takım sponsoru": "Teamsponsor", "Forma göğsü": "Trikotbrust", "Sponsorumuz": "Unser Sponsor", "Kasa elması": "Diamanten in der Kasse", "40 gün boyunca iptal ve iade yok · son 24 saatte yenilenebilir": "40 Tage keine Kündigung oder Erstattung · in den letzten 24 Stunden verlängerbar", "kalan süre silinir": "Restlaufzeit verfällt", "Fiyat güncellendi": "Preis aktualisiert", "Kasada yeterli elmas yok": "Nicht genug Diamanten in der Kasse", "Takımın sponsoru var": "Das Team hat bereits einen Sponsor", "Yalnız kaptan ve yardımcılar alabilir": "Nur Kapitän und Vize-Kapitäne können kaufen", "Sponsor alınamadı": "Sponsor konnte nicht abgeschlossen werden", "Sponsor anlaşması imzalandı": "Sponsorvertrag unterschrieben", "Bilet katkısı": "Ticketzuschuss", "Oyuncu primi": "Spielerprämie", "Toplam katkı": "Gesamtbeitrag", "Sponsor karşılar": "Sponsor übernimmt", "her maaş gününde": "an jedem Zahltag", "Beraberlik primi katkısı": "Zuschuss Unentschieden-Prämie", "Galibiyet primi katkısı": "Zuschuss Siegprämie", "Sponsor anlaşması": "Sponsorvertrag", "Sponsor desteği": "Sponsorunterstützung", "Sponsor ödemesi": "Sponsorzahlung", "Bu taksit bordro": "Gehälter dieser Rate"});
  if (P) P.unshift(
    [/^Sponsor Maaş Desteği — (.+)$/, "Sponsor-Gehaltszuschuss — $1"],
    [/^(.+?), (.+?) kasasına maaş desteği yatırdı\.$/, "$1 hat einen Gehaltszuschuss in die Kasse von $2 eingezahlt."],
    [/^• Bu taksit bordro: (.+)$/, "• Gehälter dieser Rate: $1"],
    [/^• Maaş desteği %(\d+): (.+)$/, "• Gehaltszuschuss $1 %: $2"],
    [/^• Sponsor primi \((.+?) · %(\d+)\): (.+)$/, "• Sponsorprämie ($1 · $2 %): $3"],
    [/^Sponsor primi: (.+)$/, "Sponsorprämie: $1"],
    [/^Sponsor: (.+?) · 40 gün$/, "Sponsor: $1 · 40 Tage"]
  );
})();

/* 1242b — Sponsor ayrıntı baloncuğu */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Maaş günlerinde bordronun bu oranı kasaya yatar · 40 günde 4 maaş günü": "An Zahltagen fließt dieser Anteil der Gehälter in die Kasse · 4 Zahltage in 40 Tagen", "/ maaş günü": "/ Zahltag", "İç saha maçlarında bilet gelirine ek, kasaya yatar": "Zusätzlich zu den Ticketeinnahmen bei Heimspielen, in die Kasse", "/ iç saha maçı": "/ Heimspiel", "Galibiyet ve beraberlik primine ek; iç sahada ve deplasmanda": "Zusätzlich zu Sieg- und Unentschieden-Prämien; heim und auswärts", "Lig maçı:": "Ligaspiel:", "galibiyet": "Sieg", "beraberlik": "Unentschieden", "Maaş günlerinde aktif oyunculara maaşlarının bu oranında prim, cüzdanlarına yatar": "An Zahltagen erhalten aktive Spieler eine Prämie in diesem Anteil ihres Gehalts, aufs Konto", "Senin primin": "Deine Prämie", "Takımdaki herkesin antrenmanı kısalır": "Das Training aller im Team wird kürzer", "sn": "s", "Antrenmandan kazanılan yetenek puanı artar": "Fähigkeitspunkte aus dem Training steigen", "Antrenmandan kazanılan XP artar": "XP aus dem Training steigen", "Kendi enerji ürününe ektir": "Kommt zu deinem eigenen Energie-Artikel hinzu", "İmzada takım deposuna eklenir: sağlık, kondisyon, moral": "Bei Unterzeichnung ins Teamlager: Medizin, Kondition, Moral", "40 gün boyunca her gün kasaya yatar": "40 Tage lang täglich in die Kasse"});
})();

/* 1257 — Hızlı Bitir: sunucu fiyatı farklı */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"Fiyat güncellendi, tekrar dokun.": "Preis aktualisiert, tippe erneut."});
})();

/* 1258 — Ayarlar › İsim / Uyruk değiştirme */
(function () {
  var S = window.I18N && window.I18N.de;
  if (S) Object.assign(S, {"İsim Değiştir": "Name ändern", "Uyruk Değiştir": "Nationalität ändern", "İsim Değişikliği": "Namensänderung", "Uyruk Değişikliği": "Nationalitätswechsel", "Şu anki isim": "Aktueller Name", "Yeni isim": "Neuer Name", "Şu anki uyruk": "Aktuelle Nationalität", "Yeni uyruk": "Neue Nationalität", "Yalnız harf": "Nur Buchstaben", "1–3 kelime": "1–3 Wörter", "Her kelime en az 2 harf": "Mind. 2 Buchstaben pro Wort", "Baş harf büyük, gerisi küçük": "Erster Buchstabe groß, Rest klein", "Değiştirdikten sonra 40 gün tekrar değiştiremezsin.": "Nach einer Änderung ist 40 Tage lang keine weitere Änderung möglich.", "40 gün boyunca ismini tekrar değiştiremezsin.": "Du kannst deinen Namen 40 Tage lang nicht erneut ändern.", "Yeni ismin oyunun her yerinde görünür.": "Dein neuer Name erscheint überall im Spiel.", "Takım sohbetine bildirim düşer.": "Im Team-Chat erscheint eine Mitteilung.", "40 gün boyunca uyruğunu tekrar değiştiremezsin.": "Du kannst deine Nationalität 40 Tage lang nicht erneut ändern.", "Yabancı kaptanlı kulüpler federasyonda oy kullanamaz ve aday olamaz.": "Vereine mit ausländischem Kapitän können im Verband weder abstimmen noch kandidieren.", "Uyruğun şu an değiştirilemez": "Deine Nationalität kann derzeit nicht geändert werden", "Federasyon başkanıyken uyruk değiştiremezsin.": "Als Verbandspräsident kannst du deine Nationalität nicht ändern.", "Federasyon başkan yardımcısıyken uyruk değiştiremezsin.": "Als Vizepräsident des Verbands kannst du deine Nationalität nicht ändern.", "Son değişiklik": "Letzte Änderung", "Açılır": "Frei ab", "Son milli maç": "Letztes Länderspiel", "Tekrar dene": "Erneut versuchen", "Oturum bulunamadı, yeniden giriş yap.": "Sitzung nicht gefunden, bitte melde dich erneut an.", "Profil bulunamadı.": "Profil nicht gefunden.", "Yeni ismini yaz.": "Gib deinen neuen Namen ein.", "İsim yalnız harflerden oluşabilir.": "Der Name darf nur Buchstaben enthalten.", "İsim en fazla 3 kelime olabilir.": "Der Name darf höchstens 3 Wörter haben.", "Her kelimenin baş harfi büyük, gerisi küçük olmalı.": "Jedes Wort muss mit einem Großbuchstaben beginnen, der Rest klein.", "Her kelime en az 2 harf olmalı.": "Jedes Wort muss mindestens 2 Buchstaben haben.", "İsim en fazla 24 karakter olabilir.": "Der Name darf höchstens 24 Zeichen lang sein.", "Bu isim kullanılamaz.": "Dieser Name kann nicht verwendet werden.", "Bu isim başka bir oyuncuda kullanılıyor.": "Dieser Name wird bereits von einem anderen Spieler verwendet.", "Geçersiz uyruk.": "Ungültige Nationalität.", "Bu zaten şu anki uyruğun.": "Das ist bereits deine Nationalität.", "Yeni isim şu anki isminle aynı.": "Der neue Name ist derselbe wie dein aktueller.", "İsmin değiştirildi.": "Dein Name wurde geändert.", "Uyruğun değiştirildi.": "Deine Nationalität wurde geändert."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.unshift(
    [/^İsmini (\d+) gün sonra değiştirebilirsin$/, function (m) { return 'Du kannst deinen Namen in ' + m[1] + (m[1] === '1' ? ' Tag' : ' Tagen') + ' ändern'; }],
    [/^Uyruğunu (\d+) gün sonra değiştirebilirsin$/, function (m) { return 'Du kannst deine Nationalität in ' + m[1] + (m[1] === '1' ? ' Tag' : ' Tagen') + ' ändern'; }],
    [/^(.+) milli takımında oynadığın için son milli maçından sonra 120 gün beklemelisin\.$/, "Da du für die Nationalmannschaft ($1) gespielt hast, musst du nach deinem letzten Länderspiel 120 Tage warten."],
    [/^(.+) milli takımında oynarsan, son milli maçından sonra 120 gün uyruk değiştiremezsin\.$/, "Wenn du für die Nationalmannschaft ($1) spielst, kannst du deine Nationalität bis 120 Tage nach deinem letzten Länderspiel nicht ändern."],
    [/^(.+) milli kadrosundan çıkarılırsın\.$/, "Du wirst aus dem Nationalkader ($1) entfernt."],
    [/^(.+) takımında yabancı oyuncu sayılırsın\.$/, "Bei $1 zählst du als ausländischer Spieler."],
    [/^(.+) takımında yerli oyuncu sayılırsın\.$/, "Bei $1 zählst du als einheimischer Spieler."],
    [/^(.+) takımında yabancı oyuncu sınırı dolu \((\d+)\/(\d+)\)\.$/, "$1 hat das Ausländerlimit erreicht ($2/$3)."],
    [/^(.+?) adını (.+) olarak değiştirdi\.$/, "$1 hat den Namen in $2 geändert."]
  );
})();
/* 1308 — yeni transfer ve sözleşme sistemi */
(function () {
  var S = window.I18N && window.I18N.de; if (!S) return;
  Object.assign(S, {"Teklif oyuncuya gider. Kabul ederse transfer hemen tamamlanır.":"Das Angebot geht an den Spieler. Nimmt er an, ist der Transfer sofort abgeschlossen.","Teklifler oyuncuya gider. 7 günden uzun süredir oyuna girmiyorsa alıcı onu hemen takımına katar.":"Angebote gehen an den Spieler. War er länger als 7 Tage nicht im Spiel, holt ihn der Käufer sofort ins Team.","Süreyi kiralayan takım seçer.":"Die Dauer wählt der ausleihende Verein.","Bedel kasandan ödenir, oyuncu hemen takımına geçer.":"Die Summe wird aus deiner Kasse gezahlt, der Spieler wechselt sofort zu dir.","Transfer günlerinde başka kulüplerin teklifi sana gelir. Kabul edersen kaptanın onayı gerekmez.":"An Transfertagen kommen Angebote anderer Vereine direkt zu dir. Nimmst du an, ist keine Zustimmung des Kapitäns nötig.","Takımın seni yarım ya da 1 sezonluğuna kiralayabilir; onayın sorulmaz.":"Dein Team kann dich für eine halbe oder 1 Saison verleihen; deine Zustimmung wird nicht eingeholt.","Satış listesindeyken 7 günden uzun süre oyuna girmezsen onayın sorulmadan satılabilirsin.":"Stehst du zum Verkauf und bist länger als 7 Tage nicht im Spiel, kannst du ohne deine Zustimmung verkauft werden.","Kendi isteğinle ayrılırsan kalan sürenin tazminatını ödersin; sadakat puanın düşer.":"Gehst du auf eigenen Wunsch, zahlst du die Entschädigung für die Restlaufzeit; deine Treuepunkte sinken.","Tazminat, imza günündeki bonservisinin kalan sözleşmene düşen payıdır: euro ve elmas.":"Die Entschädigung ist der Anteil deiner Ablöse vom Tag der Unterschrift, der auf die Restlaufzeit entfällt: Euro und Diamanten.","Sözleşme 5 sezondur; her yarım sezonda tazminat onda bir azalır. Başlamış yarım sezon tam sayılır.":"Der Vertrag läuft 5 Saisons; jede halbe Saison sinkt die Entschädigung um ein Zehntel. Eine angefangene halbe Saison zählt voll.","Transfer günlerinde başka bir kulübün teklifini kabul edersen tazminat ödemezsin; bedeli yeni kulübün öder.":"Nimmst du an Transfertagen das Angebot eines anderen Vereins an, zahlst du keine Entschädigung; dein neuer Verein zahlt die Ablöse.","Sözleşmen bittiğinde tazminat ödemeden ayrılabilir ya da 5 sezon daha yenileyebilirsin.":"Nach Vertragsende kannst du ohne Entschädigung gehen oder um weitere 5 Saisons verlängern.","Cüzdanında yeterli euro ve elmas yok.":"Du hast nicht genug Euro und Diamanten in deiner Geldbörse.","Cüzdanında yeterli bakiye yok.":"Dein Guthaben reicht nicht aus.","Mevcut bitiş":"Aktuelles Ende","Yeni sözleşme":"Neuer Vertrag","yenilenmezse serbest kalır":"ohne Verlängerung vereinslos","Son giriş":"Letzter Login","Gönderildi":"Gesendet","Fiyat güncellendi, tekrar dokun.":"Preis aktualisiert, tippe noch einmal.","Oyuncu takımına katıldı":"Der Spieler ist jetzt in deinem Team","Oyuncu bu dönem transfer oldu; aynı dönemde yeniden transfer olamaz.":"Der Spieler hat in diesem Fenster bereits gewechselt und kann nicht noch einmal wechseln.","Bir takımdan aynı dönemde en fazla 3 oyuncu alınabilir.":"Pro Fenster können höchstens 3 Spieler vom selben Team geholt werden.","Bekleyen tekliflerinle birlikte kasandaki bakiye yetmiyor.":"Zusammen mit deinen offenen Angeboten reicht das Guthaben der Kasse nicht aus.","Bu takımla transfer ve kiralık yapılamaz.":"Mit diesem Team sind keine Transfers oder Leihen möglich.","Oyuncu şu an teklif almıyor.":"Der Spieler nimmt derzeit keine Angebote an.","Oyuncu oyuna girdi; ona teklif sun.":"Der Spieler war wieder im Spiel; mach ihm ein Angebot.","Sözleşme yalnız son yarım sezonda yenilenir.":"Ein Vertrag kann nur in der letzten halben Saison verlängert werden.","Alıcı takımda bu mevki dolu.":"Diese Position ist im aufnehmenden Team voll besetzt.","Oyuncunun sözleşmesi sürüyor. Transfer ya da kiralık teklifi yap.":"Der Spieler hat einen laufenden Vertrag. Mach ein Transfer- oder Leihangebot.","Sözleşmen sürüyor; bu teklif geçersiz.":"Dein Vertrag läuft noch; dieses Angebot ist ungültig.","Bu teklife karar verildi.":"Über dieses Angebot wurde bereits entschieden.","Teklifi yapan takımın kasasında yeterli bakiye yok.":"Die Kasse des anbietenden Teams reicht nicht aus.","Teklifi yapan takımın kadrosu dolu.":"Der Kader des anbietenden Teams ist voll.","Kararı oyuncu verir.":"Der Spieler entscheidet.","Satış listesinde":"Zum Verkauf","Sözleşmesi bitiyor":"Vertrag läuft aus","Kirada":"Ausgeliehen","Alt yapıda":"In der Akademie","Kasandaki bakiyeye uygun oyuncu bulunamadı.":"Kein Spieler passt zum Guthaben deiner Kasse."});
  var P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (P) P.unshift(
    [new RegExp("^(.+?), (.+?) A takımı için 5 sezonluk sözleşme teklif etti\\.$"), "$1 bietet dir einen Vertrag über 5 Saisons für die erste Mannschaft von $2 an."],
    [new RegExp("^(.+?) seni kadrosuna katmak istiyor\\.$"), "$1 möchte dich verpflichten."],
    [new RegExp("^Kabul edersen (.+?) takımındaki kiralığın biter\\.$"), "Nimmst du an, endet deine Leihe bei $1."],
    [new RegExp("^(.+?) takımına transfer oldun\\.$"), "Du bist zu $1 gewechselt."],
    [new RegExp("^(.+?), (.+?) için transfer teklifi yaptı\\.$"), "$1 hat ein Transferangebot für $2 abgegeben."],
    [new RegExp("^(.+?), (.+?) için kiralık teklifi yaptı\\.$"), "$1 hat ein Leihangebot für $2 abgegeben."],
    [new RegExp("^(.+?), (.+?) için yaptığın kiralık teklifini reddetti\\.$"), "$1 hat dein Leihangebot für $2 abgelehnt."],
    [new RegExp("^(.+?) transfer teklifini reddetti\\.$"), "$1 hat das Transferangebot abgelehnt."],
    [new RegExp("^(.+?) seni (.+?) takımına kiraladı\\.$"), "$1 hat dich an $2 verliehen."],
    [new RegExp("^(.+?), (.+?) takımına kiralandı\\.$"), "$1 wurde an $2 verliehen."],
    [new RegExp("^(.+?), (.+?) takımına transfer oldu\\.$"), "$1 ist zu $2 gewechselt."],
    [new RegExp("^(.+?) teklifi kabul etti ve kadroya katıldı\\.$"), "$1 hat das Angebot angenommen und ist jetzt im Kader."],
    [new RegExp("^(.+?) kiralık olarak kadroya katıldı\\.$"), "$1 ist auf Leihbasis im Kader."],
    [new RegExp("^(.+?) teklifi kabul etti\\.$"), "$1 hat das Angebot angenommen."],
    [new RegExp("^(.+?) kiralık olarak takıma katıldı\\. Merhaba de!$"), "$1 ist auf Leihbasis ins Team gekommen. Sag Hallo!"],
    [new RegExp("^(.+?) kiralandı, yeni takımı: (.+)$"), "$1 wurde an $2 verliehen."],
    [new RegExp("^(.+?) tazminat ödeyip takımdan ayrıldı\\.$"), "$1 hat die Entschädigung gezahlt und das Team verlassen."],
    [new RegExp("^(.+?) tazminat ödeyip (.+?) takımından \\(kiralık\\) ayrıldı\\.$"), "$1 hat die Entschädigung gezahlt und $2 (Leihe) verlassen."],
    [new RegExp("^Kiralandı — (.+)$"), "Verliehen — $1"],
    [new RegExp("^Kiralandın — (.+)$"), "Du bist verliehen — $1"],
    [new RegExp("^Kiralık Bitti — (.+)$"), "Leihe beendet — $1"],
    [new RegExp("^Kiralık Teklifi — (.+)$"), "Leihangebot — $1"],
    [new RegExp("^Transfer Teklifi — (.+)$"), "Transferangebot — $1"],
    [new RegExp("^Transfer Oldu — (.+)$"), "Gewechselt — $1"],
    [new RegExp("^Transfer Oldun — (.+)$"), "Transfer abgeschlossen — $1"],
    [new RegExp("^Teklif Kabul Edildi — (.+)$"), "Angebot angenommen — $1"],
    [new RegExp("^Sözleşme Yenileme — (.+)$"), "Vertragsverlängerung — $1"],
    [new RegExp("^(.+) Tazminat Ödedi$"), "$1 hat Entschädigung gezahlt"],
    [new RegExp("^• Kasana iade: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Rückzahlung in deine Kasse: $1"],
    [new RegExp("^• Kiralama bedeli: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Leihgebühr: $1"],
    [new RegExp("^• Kiralayan takıma iade: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Rückzahlung an das ausleihende Team: $1"],
    [new RegExp("^• Tazminat: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Entschädigung: $1"],
    [new RegExp("^• Sezonluk maaş: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Saisongehalt: $1"],
    [new RegExp("^• Oyuncuya ödenen maaş alacağı: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• An den Spieler gezahlter Gehaltsrückstand: $1"],
    [new RegExp("^• Ödenen maaş alacağın: ([\\d.]+ €(?: \\+ [\\d.]+ 💎)?)$"), "• Dein ausgezahlter Gehaltsrückstand: $1"],
    [new RegExp("^• Euro: ([\\d.]+ €)$"), "• Euro: $1"],
    [new RegExp("^• Maaşını (.+?) öder$"), "• Dein Gehalt zahlt $1"],
    [new RegExp("^• Bitiş: (\\d+)\\. sezon (sonu|ara transfer) · (.+)$"), function (m) { return "• Ende: " + (m[2] === 'sonu' ? "Ende von Saison " + m[1] + "" : "Saison " + m[1] + ", Winterfenster") + ' · ' + m[3]; }],
    [new RegExp("^• Dönüş: (\\d+)\\. sezon (sonu|ara transfer) · (.+)$"), function (m) { return "• Rückkehr: " + (m[2] === 'sonu' ? "Ende von Saison " + m[1] + "" : "Saison " + m[1] + ", Winterfenster") + ' · ' + m[3]; }]
  );
})();
/* ─── 1317 · TRİNKLAN + düello elması ─── */
Object.assign(window.I18N.de, {
  "TRİNKLAN Daveti": "TRİNKLAN-Einladung",
  "TRİNKLAN Kuralları": "TRİNKLAN-Regeln",
  "Bugünkü TRİNKLAN hakkın doldu": "Deine TRİNKLAN-Spiele für heute sind aufgebraucht",
  "Bu oyuncuyla bugün TRİNKLAN oynadın": "Du hast heute schon TRİNKLAN gegen diesen Spieler gespielt",
  "Oyun hazırlanıyor": "Spiel wird vorbereitet",
  "Oyun yüklenemedi": "Das Spiel konnte nicht geladen werden",
  "Oyun tamamlanamadı": "Das Spiel wurde nicht beendet",
  "Tekrar Dene": "Erneut versuchen",
  "Oyundan çık": "Spiel verlassen",
  "Çıkarsan düelloyu kaybedersin.": "Wenn du gehst, verlierst du das Duell.",
  "Rakibin hâlâ oynuyor. Sonucu Son Düellolar bölümünde görürsün.": "Dein Gegner spielt noch. Das Ergebnis siehst du unter „Letzte Duelle“.",
  "İki oyuncu aynı parkuru aynı anda koşar. Herkes kendini görür, rakibinin puanı ekranın üstünde akar. En çok puanı toplayan kazanır.": "Beide Spieler laufen gleichzeitig denselben Parcours. Du siehst nur dich, die Punkte deines Gegners laufen oben mit. Wer die meisten Punkte sammelt, gewinnt.",
  "Sağa ya da sola kaydır: şerit değiştir. Yukarı kaydır: zıpla. Aşağı kaydır: yerden kay. Pas, aşırtma ve şut düğmeleri gerektiğinde ekranda belirir.": "Wische nach links oder rechts, um die Bahn zu wechseln, nach oben zum Springen, nach unten zum Grätschen. Die Tasten für Pass, Lupfer und Schuss erscheinen, wenn du sie brauchst.",
  "Yoldaki puanların değeri. Hepsi toplanamaz: şeridini seç.": "Der Wert der Punkte auf der Strecke. Alle kannst du nicht sammeln: Wähle deine Bahn.",
  "Duvar pası, çember, kafa topu, çalım ve mini kaleye atılan gol ek puan getirir.": "Doppelpässe, Reifen, Kopfbälle, Dribblings und Minitore bringen Zusatzpunkte.",
  "Engele takılırsan sendeler ya da düşersin: hem puan hem zaman kaybedersin.": "Wenn du an einem Hindernis hängen bleibst, stolperst oder stürzt du und verlierst Punkte und Zeit.",
  "Şut alanına ilk gelen oyuncunun ek puanı.": "Zusatzpunkte für den Spieler, der zuerst am Schussbereich ist.",
  "Kaledeki hedeflerin puanı. Hedefini seç, işaret yeşildeyken vur. Direkten dönen top puanın bir kısmını getirir.": "Punkte für die Ziele im Tor. Wähle dein Ziel und schieß, wenn die Markierung im grünen Bereich ist. Ein Pfostenschuss bringt einen Teil der Punkte.",
  "Oyun en çok 3,5 dakika sürer. Süre dolarsa elindeki puanla biter.": "Ein Spiel dauert höchstens 3,5 Minuten. Läuft die Zeit ab, endet es mit deinem Punktestand.",
  "Her oyunda zor görevlerden birinin içinde 1 elmas saklıdır. Görevi başarırsan senin olur, kaçırırsan orada olduğunu görürsün.": "In jedem Spiel ist 1 Diamant in einer der schweren Aufgaben versteckt. Schaffst du sie, gehört er dir; verpasst du sie, siehst du, wo er war.",
  "Oyundan çıkan oyuncu düelloyu kaybeder; enerji ve elmas alamaz.": "Wer das Spiel verlässt, verliert das Duell und bekommt weder Energie noch Diamant.",
  "Maçtan çıkan oyuncu maçı kaybeder; enerji ve elmas alamaz.": "Wer das Spiel verlässt, verliert es und bekommt weder Energie noch Diamant.",
  "Aynı anda gönderebileceğin TRİNKLAN daveti.": "TRİNKLAN-Einladungen, die du gleichzeitig senden kannst.",
  "75 sn": "75 Sek.",
  "Kabulden sonra iki oyuncu da bu sürede oyuna girmeli; giremeyen olursa oyun iptal olur ve iki ücret de iade edilir.": "Nach der Annahme müssen beide Spieler in dieser Zeit ins Spiel kommen, sonst wird es abgebrochen und beide Gebühren werden erstattet.",
  "Galibiyet, beraberlik ve mağlubiyet puanı. Üç oyunun puanları birlikte haftalık Düello Ustası yarışına yazılır.": "Punkte für Sieg, Unentschieden und Niederlage. Die Punkte aller drei Spiele zählen zusammen für das wöchentliche Rennen Duell-Meister.",
  "Galibiyet, beraberlik ve mağlubiyet enerjisi. Düello bitince enerjine eklenir ve günlük enerji sınırını aşabilir.": "Energie für Sieg, Unentschieden und Niederlage. Sie wird nach dem Duell gutgeschrieben und kann dein Tageslimit übersteigen.",
  "Takım arkadaşınla düello yalnız eğlence içindir: puan, enerji ve elmas verilmez, günlük hakkından düşmez.": "Duelle gegen Teamkollegen sind nur zum Spaß: keine Punkte, Energie oder Diamanten, und sie zählen nicht zum Tageslimit.",
  "Bir günde oynayabileceğin en fazla TRİNKLAN oyunu.": "So viele TRİNKLAN-Spiele kannst du pro Tag höchstens spielen.",
  "Aynı rakiple bir günde oynayabileceğin TRİNKLAN oyunu.": "TRİNKLAN-Spiele pro Tag gegen denselben Gegner.",
  "Bir günde oynayabileceğin en fazla penaltı düellosu.": "So viele Elfmeter-Duelle kannst du pro Tag höchstens spielen.",
  "Bir günde oynayabileceğin en fazla FİSKE maçı.": "So viele FİSKE-Spiele kannst du pro Tag höchstens spielen.",
  "Her oyuncunun 5 penaltısından birinde, kalenin bir köşesinde 1 elmas saklıdır. O köşeye gol atarsan senin olur; kaçırırsan nerede olduğunu görürsün.": "Bei einem der 5 Elfmeter jedes Spielers ist 1 Diamant in einem Teil des Tores versteckt. Triffst du dort, gehört er dir; verpasst du ihn, siehst du, wo er war.",
  "Maçta her oyuncunun bir sırasında sahada küçük bir elmas belirir. O atışta topun elmasa değerse senin olur, değmezse kaybolur.": "Einmal pro Spiel erscheint während deines Zuges ein kleiner Diamant auf dem Feld. Berührt ihn der Ball bei diesem Schuss, gehört er dir, sonst verschwindet er.",
  "Bu yarışmada her hafta Penaltı, FİSKE ve TRİNKLAN düellolarından en çok puan toplayan oyuncular yarışır. Galibiyet 3, beraberlik 2, mağlubiyet 1 puan getirir.": "Jede Woche treten hier die Spieler an, die in Elfmeter-, FİSKE- und TRİNKLAN-Duellen die meisten Punkte sammeln. Ein Sieg bringt 3, ein Unentschieden 2 und eine Niederlage 1 Punkt.",
  "Her oyunda günde en fazla 8 düello oynayabilir, aynı rakiple her oyunda günde bir kez karşılaşabilirsin. Takım arkadaşınla oynadığın düello puan getirmez.": "Du kannst in jedem Spiel bis zu 8 Duelle pro Tag spielen und denselben Gegner pro Spiel einmal täglich treffen. Duelle gegen Teamkollegen bringen keine Punkte.",
  "3. Düello: Penaltı, FİSKE ve TRİNKLAN": "3. Duell: Elfmeter, FİSKE und TRİNKLAN",
  "Penaltı düellosu, FİSKE ve TRİNKLAN iki oyuncu arasında oynanan, beceri temalı mini oyunlardır. Katılım ücreti yalnızca oyun içi sanal para (€) ile ödenir ve oyuna gider; düellodan para ödülü kazanılmaz. Düelloda bir görevi başaran oyuncu 1 💎 alabilir; haftalık Düello Ustası sıralamasında da yalnızca oyun içi 💎 ödülü verilir. Gerçek para ile oynanmaz ve gerçek para karşılığı yoktur.": "Das Elfmeter-Duell, FİSKE und TRİNKLAN sind geschicklichkeitsbasierte Minispiele zwischen zwei Spielern. Die Teilnahmegebühr wird nur mit virtueller Spielwährung (€) bezahlt und geht an das Spiel; Geldpreise gibt es in Duellen nicht. Wer in einem Duell eine Aufgabe schafft, kann 1 💎 erhalten; auch in der wöchentlichen Rangliste Duell-Meister gibt es nur 💎 im Spiel. Es wird nicht um echtes Geld gespielt und es besteht kein Gegenwert in echtem Geld.",
  "Düello elması": "Duell-Diamant",
  "TRİNKLAN iadesi": "TRİNKLAN-Erstattung"
});
/* 1325 — transfer olan oyuncu 7 gün eski takımına dönemez */
(function () {
  var S = window.I18N && window.I18N.de, P = window.I18N_PATTERNS && window.I18N_PATTERNS.de; if (!S) return;
  Object.assign(S, { "Satılan ya da takımdan çıkarılan oyuncu 7 gün boyunca eski takımına dönemez.": "Ein verkaufter oder aus dem Team entfernter Spieler kann 7 Tage lang nicht zu seinem alten Team zurückkehren.", "Takıma Alınamaz": "Aufnahme nicht möglich" });
  if (P) P.unshift(
    [/^((?:⛔|❌) )?Satılan ya da takımdan çıkarılan oyuncu 7 gün boyunca eski takımına dönemez\.$/, "$1Ein verkaufter oder aus dem Team entfernter Spieler kann 7 Tage lang nicht zu seinem alten Team zurückkehren."],
    [/^((?:⛔|❌) )?Satılan ya da takımdan çıkarılan oyuncu 7 gün boyunca eski takımına dönemez\. Kalan: (\d+) gün (\d+) saat\.$/, "$1Ein verkaufter oder aus dem Team entfernter Spieler kann 7 Tage lang nicht zu seinem alten Team zurückkehren. Verbleibend: $2 T $3 Std."],
    [/^((?:⛔|❌) )?Satılan ya da takımdan çıkarılan oyuncu 7 gün boyunca eski takımına dönemez\. Kalan: (\d+) gün\.$/, "$1Ein verkaufter oder aus dem Team entfernter Spieler kann 7 Tage lang nicht zu seinem alten Team zurückkehren. Verbleibend: $2 T."],
    [/^((?:⛔|❌) )?Satılan ya da takımdan çıkarılan oyuncu 7 gün boyunca eski takımına dönemez\. Kalan: (\d+) saat\.$/, "$1Ein verkaufter oder aus dem Team entfernter Spieler kann 7 Tage lang nicht zu seinem alten Team zurückkehren. Verbleibend: $2 Std."]
  );
})();

/* 1330 — Sezon Takvimi: "Championship · Grup 5. Maç" gibi kupa · tur satırları */
(function () {
  var S = window.I18N && window.I18N.de, P = window.I18N_PATTERNS && window.I18N_PATTERNS.de;
  if (!S || !P) return;
  Object.assign(S, {"CHM Finali": "CHM-Finale", "CHM Finali 🏆": "CHM-Finale 🏆", "ELI Finali": "ELI-Finale", "ELI Finali 🏆": "ELI-Finale 🏆", "CON Finali": "CON-Finale", "CON Finali 🏆": "CON-Finale 🏆", "EURO Son 16": "EURO-Achtelfinale", "takvim.ara": "PAUSE"});
  P.unshift([/^(Championship|Elite Ligi|Elite League|Convergence|EURO National Cup|EURO Cup|National Cup|Federasyon) · ((?:Play-off(?: 2)?|Grup \d\. Maç|Son (?:32|16) - \d\. Maç|(?:Çeyrek|Yarı) Final - \d|(?:CHM|ELI|CON) Finali|Final|Kura Çekimi|Seçim Günü|Seçim Sonuçları))( ?(?:🎯|🏆|🎲|🗳️|🏛️))?$/, function (m) {
    return (m[1] === 'Elite Ligi' ? 'Elite League' : S[m[1]] || m[1]) + ' · ' + (S[m[2]] || S[m[2] + (m[3] || '')] || m[2]) + (S[m[2]] ? (m[3] || '') : '');
  }]);
})();
