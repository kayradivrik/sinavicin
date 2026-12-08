const TOPICS = [
  { id: "all", name: "Tüm Konular", short: "Tümü" },
  { id: "h1", name: "1. Hafta: Ağ Temelleri, OSI & Cihazlar", short: "1. Hafta" },
  { id: "h2", name: "2. Hafta: Saldırı Tespit Sistemleri (STS)", short: "2. Hafta" },
  { id: "h3", name: "3. Hafta: Firewall, IDS/IPS & WAF", short: "3. Hafta" },
  { id: "h4", name: "4. Hafta: Zafiyet Tarama Araçları", short: "4. Hafta" },
  { id: "h5", name: "5-6. Hafta: Veri Sızıntısı & DLP", short: "5-6. Hafta" },
  { id: "h7", name: "7. Hafta: VPN & Şifreleme", short: "7. Hafta" },
  { id: "kvkk", name: "KVKK (6698 Sayılı Kanun)", short: "KVKK" },
  { id: "cisco", name: "Cisco (Packet Tracer & CLI)", short: "Cisco" }
];

const QUESTIONS = [
  // ================= 1. HAFTA: AĞ TEMELLERİ, OSI & CİHAZLAR =================
  {
    id: 1,
    topic: "h1",
    q: "İnternet'in temelini oluşturan ve farklı yerlerdeki bilgisayarlar arasında haberleşme, kaynak ve dosya paylaşımı amacıyla geliştirilen proje aşağıdakilerden hangisidir?",
    options: ["INTRANET", "ARPANET", "ETHERNET", "DARPANET", "SNA"],
    answer: 1,
    exp: "İnternet'in temelini oluşturan proje ARPANET'tir."
  },
  {
    id: 2,
    topic: "h1",
    q: "Aşağıdakilerden hangisi bir ağı oluşturan bileşenlerden 'Paylaşılan Çevresel Aygıtlar'ın temel özelliğidir?",
    options: [
      "Ağ üzerinde kendilerine ait bir IP adresine sahiptirler.",
      "Farklı ağları birbirine bağlamak için yönlendirme yaparlar.",
      "Ağ üzerinde bir IP adresine sahip değillerdir; bağlı oldukları cihaz üzerinden iletişim kurarlar.",
      "Sadece fiber optik kablo üzerinden veri iletebilirler.",
      "Yalnızca WAN ortamında çalışabilirler."
    ],
    answer: 2,
    exp: "Tarayıcı, yazıcı, web kamerası gibi paylaşılan çevresel aygıtların ağda IP adresi yoktur; bağlı oldukları cihaz üzerinden iletişim kurarlar."
  },
  {
    id: 3,
    topic: "h1",
    q: "Tüm bilgisayarların hub veya switch kullanmadan aynı ana hat kablosuna bağlandığı, aynı anda sadece bir bilgisayarın veri gönderebildiği ve kablo kopukluğunda devamındaki tüm hostların bağlantısını kaybettiği topoloji hangisidir?",
    options: ["Star Topoloji", "Mesh Topoloji", "Bus Topoloji", "Tree Topoloji", "Hybrid Topoloji"],
    answer: 2,
    exp: "Bus topolojide tüm bilgisayarlar aynı ana hat kablosuna bağlanır; aynı anda tek bilgisayar veri gönderebilir, aksi halde çarpışma olur."
  },
  {
    id: 4,
    topic: "h1",
    q: "Merkezde hub veya switch gibi bir ağ cihazının bulunduğu, herhangi bir kablo veya port arızasında sadece ilgili bilgisayarın etkilendiği günümüzde en yaygın kullanılan topoloji hangisidir?",
    options: ["Ring Topoloji", "Bus Topoloji", "Mesh Topoloji", "Star Topoloji", "Lineer Topoloji"],
    answer: 3,
    exp: "Star (Yıldız) topolojide merkezde switch/hub bulunur ve bir kablo arızası yalnızca ilgili bilgisayarı etkiler."
  },
  {
    id: 5,
    topic: "h1",
    q: "Hostların veya ağ cihazlarının birbirine birden fazla ağ medyası ile bağlanarak yüksek seviyede yedeklilik sağlandığı ancak maliyeti yüksek olan topoloji hangisidir?",
    options: ["Mesh Topoloji", "Star Topoloji", "Ring Topoloji", "Bus Topoloji", "Point-to-Point Topoloji"],
    answer: 0,
    exp: "Mesh topoloji birden fazla bağlantı ile yüksek yedeklilik sağlar ancak daha fazla cihaz ve kablo gerektirdiğinden maliyeti yüksektir."
  },
  {
    id: 6,
    topic: "h1",
    q: "Farklı coğrafi konumlardaki yerel alan ağlarını (LAN) birbirine bağlayan geniş alan ağı yapısına ne ad verilir?",
    options: ["PAN", "LAN", "SAN", "WAN", "VLAN"],
    answer: 3,
    exp: "WAN (Wide Area Network), farklı yerlerdeki LAN'ları birbirine bağlar; en büyük örneği İnternet'tir."
  },
  {
    id: 7,
    topic: "h1",
    q: "Üreticilerin kendi özel ağ modelleri (ör. IBM SNA) nedeniyle oluşan karmaşıklığı önlemek için 7 katmanlı OSI modelini yayınlayan standart kuruluşu hangisidir?",
    options: ["IEEE", "ISO", "IETF", "ITU", "W3C"],
    answer: 1,
    exp: "OSI (Open Systems Interconnection) modeli ISO (International Organization for Standardization) tarafından oluşturulmuştur."
  },
  {
    id: 8,
    topic: "h1",
    q: "OSI modelinde verilerin belirli bir formata sokulduğu (örneğin bir resim dosyasının .jpeg formatına dönüştürülmesi) katman hangisidir?",
    options: ["Uygulama Katmanı", "Sunum Katmanı", "Oturum Katmanı", "Taşıma Katmanı", "Ağ Katmanı"],
    answer: 1,
    exp: "Sunum (Presentation) katmanı verilerin belirli bir formata sokulduğu katmandır."
  },
  {
    id: 9,
    topic: "h1",
    q: "OSI modelinde verinin parçalara ayrılması, sıralanması ve veriye kaynak/hedef PORT bilgisinin eklendiği katman hangisidir?",
    options: ["Ağ Katmanı", "Veri Bağlantısı Katmanı", "Oturum Katmanı", "Taşıma Katmanı", "Fiziksel Katman"],
    answer: 3,
    exp: "Taşıma (Transport) katmanı veriyi parçalara ayırır, sıralar ve kaynak/hedef port bilgisini ekler."
  },
  {
    id: 10,
    topic: "h1",
    q: "OSI modelinde veriye kaynak ve hedef IP adresi bilgisinin eklendiği ve yönlendirmenin yapıldığı katman hangisidir?",
    options: ["Veri Bağlantısı Katmanı", "Taşıma Katmanı", "Ağ Katmanı", "Oturum Katmanı", "Uygulama Katmanı"],
    answer: 2,
    exp: "Ağ (Network) katmanı mantıksal adresleme (IP adresi) ve yönlendirme işlemlerini yapar."
  },
  {
    id: 11,
    topic: "h1",
    q: "OSI modelinde veriye kaynak ve hedef MAC adresi bilgisinin eklendiği katman aşağıdakilerden hangisidir?",
    options: ["Fiziksel Katman", "Veri Bağlantısı Katmanı", "Ağ Katmanı", "Taşıma Katmanı", "Sunum Katmanı"],
    answer: 1,
    exp: "Veri Bağlantısı (Data Link) katmanı veriye kaynak ve hedef MAC adresi ekler ve bitlere dönüştürür."
  },
  {
    id: 12,
    topic: "h1",
    q: "OSI modelindeki 'Uygulama, Sunum ve Oturum' katmanları TCP/IP protokol yığınında hangi tek katman altında birleştirilmiştir?",
    options: ["Ağ Erişimi Katmanı", "İnternet Katmanı", "Taşıma Katmanı", "Uygulama Katmanı", "Fiziksel Katman"],
    answer: 3,
    exp: "OSI'deki Uygulama, Sunum ve Oturum katmanları TCP/IP'de tek bir Uygulama katmanı olarak yer alır."
  },
  {
    id: 13,
    topic: "h1",
    q: "OSI modelindeki 'Veri Bağlantısı ve Fiziksel' katmanları TCP/IP modelinde nasıl isimlendirilir?",
    options: ["Ağ Erişimi", "Taşıma", "İnternet", "Uygulama", "Oturum"],
    answer: 0,
    exp: "OSI'deki Veri Bağlantısı ve Fiziksel katmanları TCP/IP'de 'Ağ Erişimi' katmanı olarak adlandırılır."
  },
  {
    id: 14,
    topic: "h1",
    q: "Bir portuna gelen sinyali diğer tüm portlarına ilettiği için ağ tıkanıklığına ve çakışmalara neden olan, half duplex ve CSMA/CD kullanan ağ cihazı hangisidir?",
    options: ["Router", "Switch", "Hub (Dağıtıcı)", "Firewall", "Access Point"],
    answer: 2,
    exp: "Hub (dağıtıcı) gelen sinyali tüm portlara iletir, half duplex çalışır ve çakışmalara yol açtığı için yerini switch'e bırakmıştır."
  },
  {
    id: 15,
    topic: "h1",
    q: "Hangi portunda hangi MAC adresinin bulunduğunu tutan bir MAC tablosu oluşturarak veriyi sadece alıcı bilgisayara ileten ve full duplex çalışabilen cihaz hangisidir?",
    options: ["Hub", "Repeater", "Switch (Anahtar)", "Modem", "Bridge"],
    answer: 2,
    exp: "Switch, MAC tablosu kullanarak veriyi sadece hedef porta iletir ve full duplex (iki yönlü) çalışır."
  },
  {
    id: 16,
    topic: "h1",
    q: "Güvenlik duvarı özelliğinin yanı sıra antivirüs gateway, web filtreleme ve hotspot gibi birçok özelliği tek cihazda toplayan tümleşik güvenlik sistemine ne ad verilir?",
    options: ["IDS", "UTM", "VPN", "DLP", "SIEM"],
    answer: 1,
    exp: "UTM (Unified Threat Management - Tümleşik Güvenlik Sistemi), firewall'un yanında antivirüs, web filtreleme, hotspot gibi özellikleri bir arada sunar."
  },

  // ================= 2. HAFTA: SALDIRI TESPİT SİSTEMLERİ (STS) =================
  {
    id: 17,
    topic: "h2",
    q: "Aşağıdakilerden hangisi Saldırı Tespit Sistemlerinin (STS) sınıflandırılmasında kullanılan kriterlerden biri DEĞİLDİR?",
    options: [
      "Saldırı tespit yöntemi",
      "Mimari yapı",
      "Korunan sistem türü",
      "Veri işleme zamanı",
      "Kullanılan kablo türü"
    ],
    answer: 4,
    exp: "STS sınıflandırma kriterleri: Saldırı tespit yöntemi, mimari yapı, korunan sistem türü, veri işleme zamanı ve kullanılan bilgi kaynağıdır."
  },
  {
    id: 18,
    topic: "h2",
    q: "Saldırı tespit yöntemine göre STS'ler hangi iki ana gruba ayrılır?",
    options: [
      "Anomali Tespiti ve Kötüye Kullanım Tespiti",
      "Donanımsal ve Yazılımsal Tespit",
      "Pasif ve Aktif Tespit",
      "İç ve Dış Tespit",
      "Simetrik ve Asimetrik Tespit"
    ],
    answer: 0,
    exp: "Saldırı tespit yöntemine göre STS'ler Anomali Tespiti ve Kötüye Kullanım (İmza) Tespiti olarak ikiye ayrılır."
  },
  {
    id: 19,
    topic: "h2",
    q: "Kırma girişimleri, kılık değiştirilen ataklar, güvenlik kontrol sistemine sızma, sızma, hizmet engelleme ve kötüye kullanım olmak üzere 6 farklı saldırı türünü tespit için geliştirilen STS aracı hangisidir?",
    options: ["MIDAS", "Haystack", "Bro", "Snort", "USTAT"],
    answer: 1,
    exp: "Haystack, bu 6 farklı saldırı türünü tespit etmek için geliştirilmiştir ve Unisys (Sperry) çalışma sistemini içerir."
  },
  {
    id: 20,
    topic: "h2",
    q: "W&S (Wisdom and Sense) saldırı tespit sisteminde 'W' (Bilge) kısmı ne anlama gelmektedir?",
    options: [
      "Ağ paketlerini gerçek zamanlı olarak engellemesi",
      "Geçmişteki denetleme verilerini analiz ederek normal davranışı oluşturması",
      "Sadece kablosuz ağları dinlemesi",
      "Saldırganları sahte sistemlere çekmesi",
      "Haftalık istatistik raporları tutması"
    ],
    answer: 1,
    exp: "W&S'de W (Bilge) geçmiş denetleme verilerini analiz edip normal davranışı oluşturur; S (His) bunları kural haline getirip anormal davranışları yakalar."
  },
  {
    id: 21,
    topic: "h2",
    q: "Sezgisel saldırı tespiti konsepti çevresinde geliştirilmiş uzman sistem tabanlı STS aracı aşağıdakilerden hangisidir?",
    options: ["MIDAS", "NSM", "DIDS", "KFSensor", "Firestorm"],
    answer: 0,
    exp: "MIDAS (Multics Intrusion Detection and Alerting System), sezgisel saldırı tespiti konsepti çevresinde geliştirilmiş uzman sistem tabanlı bir STS'dir."
  },
  {
    id: 22,
    topic: "h2",
    q: "Kullanıcı davranışları zamanla değişebileceğinden kullanıcı hareket profillerini sürekli yenileyen ve uzman sistem bileşeni içeren STS aracı hangisidir?",
    options: ["USTAT", "IDES", "SnortSam", "SELKS", "NETIDS"],
    answer: 1,
    exp: "IDES (Intrusion Detection Expert System), kullanıcı hareket profillerini sürekli yenileyerek normal ve anormal davranışları tespit eder."
  },
  {
    id: 23,
    topic: "h2",
    q: "Çalıştığı sistemin kullanıcıları hakkında haftalık istatistikler tutarak bu raporları uzman sistem kurallarıyla karşılaştıran STS aracı hangisidir?",
    options: ["NADIR", "MIDAS", "Haystack", "Bro", "IDIOT"],
    answer: 0,
    exp: "NADIR (The Network Anomaly Detection and Intrusion Reporter), haftalık istatistikler tutan uzman sistem temelli bir STS'dir."
  },
  {
    id: 24,
    topic: "h2",
    q: "İki ayrı bölümden oluşan; birinci bölümde davranışları izleyen uzman sistem, ikinci bölümde ise bundan öğrendikleri ile eğitilen Yapay Sinir Ağları (YSA) barındıran STS hangisidir?",
    options: ["EMERALD", "NSM", "Hyperview", "DIDS", "W&S"],
    answer: 2,
    exp: "Hyperview, uzman sistem ve yapay sinir ağları (YSA) olmak üzere iki ana bölümden ve 6 alt bölümden oluşur."
  },
  {
    id: 25,
    topic: "h2",
    q: "Saldırı tespitinde 'durum geçiş analizi' (State Transition Analysis) yöntemini kullanan Unix tabanlı STS aracı hangisidir?",
    options: ["IDIOT", "USTAT", "NADIR", "IDES", "NSM"],
    answer: 1,
    exp: "USTAT (State Transition Analysis Technique for Unix Systems), durum geçiş analizi yöntemini kullanır."
  },
  {
    id: 26,
    topic: "h2",
    q: "Ağın çeşitli noktalarından verilerin toplanıp bir merkezde analiz edilmesi mantığına dayanan STS aracı hangisidir?",
    options: ["DIDS", "MIDAS", "KFSensor", "NETIDS", "USTAT"],
    answer: 0,
    exp: "DIDS (Distributed Intrusion Detection System), ağın farklı noktalarından veri toplayıp merkezde analiz eder."
  },
  {
    id: 27,
    topic: "h2",
    q: "Ağ trafiğini gerçek zamanlı pasif gözetleme ile izleyen, 'Olay Motoru' ve 'Politika Komut Yorumlayıcısı' bileşenlerinden oluşan ve performans/ağ sorunları çözümü de sunan STS hangisidir?",
    options: ["Snort", "Bro", "Selks", "Firestorm", "Haystack"],
    answer: 1,
    exp: "Bro, Event Engine ve Policy Script Interpreter bileşenlerinden oluşur ve ağ sorunlarının çözümüne de destek sunar."
  },
  {
    id: 28,
    topic: "h2",
    q: "Açık kaynak kodlu, kural tabanlı bir STS olan Snort'un 4 temel modülü aşağıdakilerden hangisidir?",
    options: [
      "Paket çözümleyici, ön işlem, tespit motoru, uyarı oluşturma",
      "Olay motoru, politika yorumlayıcı, şifreleyici, loglayıcı",
      "Honeypot, port tarayıcı, güvenlik duvarı, raporlayıcı",
      "Suricata, Elasticsearch, Logstash, Kibana",
      "Anomali motoru, YSA, durum geçişi, alarm"
    ],
    answer: 0,
    exp: "Snort; paket çözümleyici, ön işlem, tespit motoru ve uyarı oluşturma olmak üzere 4 temel modülden oluşur."
  },
  {
    id: 29,
    topic: "h2",
    q: "Aşağıdakilerden hangisi Snort saldırı tespit sisteminin üç çalışma modundan biri DEĞİLDİR?",
    options: [
      "Ağ trafiğini izleme modu (Packet Sniffer)",
      "Paket kaydedici modu (Packet Logger)",
      "Ağ temelli saldırı tespit sistemi modu (NIDS)",
      "Şifre kırma modu (Password Cracker)",
      "Hepsi Snort'un çalışma modudur"
    ],
    answer: 3,
    exp: "Snort'un 3 çalışma modu vardır: Packet Sniffer, Packet Logger ve NIDS."
  },
  {
    id: 30,
    topic: "h2",
    q: "Snort sistemine 'ses' özelliği katan ve biri Snort çıkış sistemi diğeri güvenlik duvarı üzerinde ajan görevi gören iki kısımdan oluşan eklenti hangisidir?",
    options: ["SnortGuard", "SnortSam", "SnortWall", "SnortAlert", "SnortPro"],
    answer: 1,
    exp: "SnortSam, Snort'a 'ses' özelliği katan ve güvenlik duvarı üzerinde ajan vazifesi gören eklentidir."
  },
  {
    id: 31,
    topic: "h2",
    q: "Debian üzerine kurulu SELKS saldırı tespit sistemini oluşturan bileşenler aşağıdakilerden hangisinde doğru verilmiştir?",
    options: [
      "Snort, Elastic, Linux, Kali, Scirius",
      "Suricata, Elasticsearch, Logstash, Kibana, Scirius",
      "Suricata, Ethercap, Logstash, Kernel, Snort",
      "Security, Encryption, Logging, Key, System",
      "Snort, Elasticsearch, Linux, Kibana, Suricata"
    ],
    answer: 1,
    exp: "SELKS: Suricata IDPS, Elasticsearch, Logstash, Kibana ve Scirius bileşenlerinin baş harflerinden oluşur."
  },
  {
    id: 32,
    topic: "h2",
    q: "Windows tabanlı bir 'honeypot' (bal küpü) STS olan, zayıf bir sistem gibi görünerek saldırganları tespit eden ve .txt uzantılı log kaydı tutan araç hangisidir?",
    options: ["NETIDS", "Firestorm", "KFSensor", "Bro", "EMERALD"],
    answer: 2,
    exp: "KFSensor, Windows tabanlı honeypot bir STS'dir; port taramalarıyla sızmaya çalışanları belirler ve .txt log tutar."
  },
  {
    id: 33,
    topic: "h2",
    q: "Web tabanlı .NET uygulamalarını XSS, SQL Injection ve zararlı JS nesnelerine karşı koruyan STS aracı hangisidir?",
    options: ["KFSensor", "NETIDS", "Firestorm", "USTAT", "MIDAS"],
    answer: 1,
    exp: "NETIDS, web tabanlı .NET uygulamalarını XSS, SQL Injection ve zararlı JS saldırılarına karşı korumak için kullanılır."
  },

  // ================= 3. HAFTA: FIREWALL, IDS/IPS & WAF =================
  {
    id: 34,
    topic: "h3",
    q: "Aşağıdakilerden hangisi güvenlik duvarları (Firewall) tarafından yürütülen işlevlerden biri DEĞİLDİR?",
    options: [
      "Ağ geçidi (Gateway) savunması",
      "Tanımlanmış güvenlik ilkelerini yürütme",
      "Dahili ağ adreslerini (NAT) örtme ve koruma",
      "Güvenilen ağdaki (internet ve DMZ) etkinliği ayırma",
      "Veri tabanı tablolarını otomatik yedekleme"
    ],
    answer: 4,
    exp: "Firewall; gateway savunması, politika yürütme, DMZ ayrımı, NAT ile dahili IP'leri örtme ve uyarı özetleme işlevlerini yapar."
  },
  {
    id: 35,
    topic: "h3",
    q: "İstemci ile sunucu arasında doğrudan bağlantıyı önleyen, ağa giren/çıkan tüm iletileri durduran ve 'Uygulama Seviyesi Ağ Geçidi' olarak da bilinen firewall türü hangisidir?",
    options: [
      "Paket Denetimi Güvenlik Duvarı",
      "Proxy Tabanlı Güvenlik Duvarı",
      "Devre Düzeyi Güvenlik Duvarı",
      "Durum Denetimi Güvenlik Duvarı",
      "Yazılımsal Güvenlik Duvarı"
    ],
    answer: 1,
    exp: "Proxy tabanlı güvenlik duvarı (Application-Level Gateway), istemci ve sunucu arasında doğrudan bağlantıyı önler."
  },
  {
    id: 36,
    topic: "h3",
    q: "Etkin bağlantılarla ilgili bilgileri kaydeden ve her paketi tek tek incelemek yerine bu bilgileri kullanarak trafiği analiz eden güvenlik duvarı türü hangisidir?",
    options: [
      "Durum Denetimi (Stateful) Güvenlik Duvarı",
      "Paket Filtreleme Güvenlik Duvarı",
      "Devre Düzeyi Güvenlik Duvarı",
      "Sadece Donanımsal Firewall",
      "WAF"
    ],
    answer: 0,
    exp: "Durum bilgisi olan (Stateful) güvenlik duvarı etkin bağlantı bilgilerini kaydederek trafiği analiz eder."
  },
  {
    id: 37,
    topic: "h3",
    q: "Uygulama katmanı ile aktarım katmanı arasında çalışan, bir oturuma izin verilip verilmediğini doğrulamak için TCP tokalaşmasını gözlemleyen güvenlik duvarı hangisidir?",
    options: [
      "Proxy Tabanlı Güvenlik Duvarı",
      "Devre Düzeyi (Circuit-Level) Güvenlik Duvarı",
      "Paket Denetimi Güvenlik Duvarı",
      "WAF",
      "HIDS"
    ],
    answer: 1,
    exp: "Devre düzeyi güvenlik duvarları (Circuit-level Gateways) TCP tokalaşmasını gözlemler ve proxy ile istemci arasında sanal devre oluşturur."
  },
  {
    id: 38,
    topic: "h3",
    q: "Paket denetimini durum denetimi ile birleştiren, 'Derin Paket İncelemesi' (DPI) yapan ve IDS/IPS, antivirüs gibi ek özellikler barındıran güvenlik duvarı hangisidir?",
    options: ["NGFW (Yeni Nesil Güvenlik Duvarı)", "Devre Düzeyi Firewall", "Stateless Firewall", "Kişisel Firewall", "NAT Firewall"],
    answer: 0,
    exp: "NGFW (Next Generation Firewall), derin paket incelemesi, durum denetimi, IPS ve antivirüs gibi özellikleri bir arada sunar."
  },
  {
    id: 39,
    topic: "h3",
    q: "IDS ile IPS arasındaki temel fark aşağıdakilerden hangisidir?",
    options: [
      "IDS sadece donanımsal, IPS sadece yazılımsaldır.",
      "IDS yalnızca şüpheli etkinlikleri tanımlar ve loglar; IPS ise bunları aktif olarak engelleme yeteneğine sahiptir.",
      "IDS web uygulamalarını, IPS ise sadece e-postaları korur.",
      "IPS sadece kablolu ağlarda, IDS ise kablosuz ağlarda çalışır.",
      "IDS şifreleme yapar, IPS yapmaz."
    ],
    answer: 1,
    exp: "IDS pasiftir (tespit eder ve günlüğe kaydeder); IPS aktiftir (kötü amaçlı paketleri bırakır, trafiği engeller, bağlantıları sıfırlar)."
  },
  {
    id: 40,
    topic: "h3",
    q: "Aşağıdakilerden hangisi 3. Hafta ders notlarında belirtilen 4 temel IDS türünden biri DEĞİLDİR?",
    options: [
      "Network IDS (NIDS)",
      "Host-based IDS (HIDS)",
      "Protocol-based IDS (PIDS)",
      "VM Based IDS (VMIDS)",
      "Cloud-based IDS (CIDS)"
    ],
    answer: 4,
    exp: "Ders notlarındaki 4 IDS türü: NIDS, HIDS, PIDS ve VMIDS'tir."
  },
  {
    id: 41,
    topic: "h3",
    q: "Aşağıdakilerden hangisi işlevlerine göre 4 ana IPS türünden biri DEĞİLDİR?",
    options: [
      "Host-Based IPS",
      "Wireless IPS",
      "Network-based IPS",
      "Network Behavior Analysis",
      "Database-based IPS"
    ],
    answer: 4,
    exp: "4 ana IPS türü: Host-Based IPS, Wireless IPS, Network-based IPS ve Network Behavior Analysis'tir."
  },
  {
    id: 42,
    topic: "h3",
    q: "Bir IPS çözümünün sağlaması gereken 3 temel gereksinim aşağıdakilerden hangisinde doğru verilmiştir?",
    options: [
      "Gizlilik, Bütünlük, Erişilebilirlik",
      "Performans, Hız, Doğruluk",
      "Maliyet, Boyut, Ağırlık",
      "Şifreleme, Yedekleme, Loglama",
      "Yazılım, Donanım, Bulut"
    ],
    answer: 1,
    exp: "IPS gereksinimleri: Performans (ağ verimliliği), Hız (gerçek zamanlı tespit) ve Doğruluk (doğru tehditleri yakalama)."
  },
  {
    id: 43,
    topic: "h3",
    q: "Web uygulamaları ile kullanıcılar arasında durarak HTTP iletişimini analiz eden ve risk algıladığında istekleri reddeden güvenlik sistemi hangisidir?",
    options: ["WAF (Web Uygulaması Güvenlik Duvarı)", "VPN", "DLP", "NAT", "Switch"],
    answer: 0,
    exp: "WAF, web uygulamaları ile kullanıcılar arasında HTTP trafiğini analiz eder ve zararlı istekleri engeller."
  },
  {
    id: 44,
    topic: "h3",
    q: "İşletmelerin bir WAF dağıtmak için kullanabileceği üç seçenek aşağıdakilerden hangisidir?",
    options: [
      "Hat içi cihaz, Endpoint, Bulut tabanlı",
      "Bus, Star, Mesh",
      "Simetrik, Asimetrik, Hash",
      "NIDS, HIDS, PIDS",
      "LAN, WAN, MAN"
    ],
    answer: 0,
    exp: "WAF dağıtım seçenekleri: Hat içi cihaz güvenlik duvarları, Endpoint güvenlik duvarları ve Bulut tabanlı güvenlik duvarlarıdır."
  },

  // ================= 4. HAFTA: ZAFİYET TARAMA ARAÇLARI =================
  {
    id: 45,
    topic: "h4",
    q: "Rapid7 tarafından geliştirilen, saldırgan gibi davranmanıza yardımcı olan, zafiyetleri keşfedip güvenlik değerlendirmesi yapan penetrasyon testi çözümü hangisidir?",
    options: ["Wireshark", "Metasploit", "Aircrack-NG", "SQLmap", "NMAP"],
    answer: 1,
    exp: "Rapid7 Metasploit, saldırgan gibi davranarak zafiyetleri keşfetmeye ve değerlendirmeye yarayan penetrasyon testi çözümüdür."
  },
  {
    id: 46,
    topic: "h4",
    q: "İsmini 'Network Mapper'ın kısaltmasından alan, ağdaki cihazları, hizmetleri ve açık bağlantı noktalarını (portları) keşfetmek için kullanılan açık kaynaklı araç hangisidir?",
    options: ["NMAP", "BeEF", "Burp Suite", "Nessus", "W3AF"],
    answer: 0,
    exp: "Nmap (Network Mapper), ağ tarama, aktif cihazları, hizmetleri ve açık portları keşfetme aracıdır."
  },
  {
    id: 47,
    topic: "h4",
    q: "Ağ trafiğinin bir grafik arayüz üzerinden anlık olarak izlenmesini veya daha önce kaydedilmiş paket dosyalarının incelenmesini sağlayan araç hangisidir?",
    options: ["SQLmap", "Wireshark", "Metasploit", "SET", "BeEF"],
    answer: 1,
    exp: "Wireshark, ağ trafiğini grafik arayüz üzerinden anlık izlemek ve kayıtlı dosyaları incelemek için kullanılır."
  },
  {
    id: 48,
    topic: "h4",
    q: "802.11a/b/g kablosuz LAN trafiğini sezebilen, WEP ve WPA/WPA2-PSK çözücü ve analiz aracından oluşan 'Wireless Hacking Tools' takımı hangisidir?",
    options: ["Nessus", "NMAP", "Aircrack-NG", "W3AF", "Burp Suite"],
    answer: 2,
    exp: "Aircrack-ng, 802.11 kablosuz ağlar için paket sezici, WEP ve WPA/WPA2-PSK çözücü yazılım takımıdır."
  },
  {
    id: 49,
    topic: "h4",
    q: "'Sosyal mühendislik saldırılarının İsviçre çakısı' olarak adlandırılan, phishing, zararlı medya, payload ve listener modülleri içeren ve Kali Linux'ta varsayılan gelen araç hangisidir?",
    options: [
      "BeEF",
      "Social Engineering Toolkit (SET)",
      "Burp Suite",
      "W3AF",
      "SQLmap"
    ],
    answer: 1,
    exp: "Social Engineering Toolkit (SET), sosyal mühendislik saldırılarının İsviçre çakısı olarak bilinir ve Kali Linux'ta varsayılan gelir."
  },
  {
    id: 50,
    topic: "h4",
    q: "Açılımı 'Web Application Attack and Audit Framework' olan ve SQLi, XSS, LFI, RFI, Buffer Overflow gibi birçok web zafiyetini tarayabilen araç hangisidir?",
    options: ["W3AF", "NMAP", "Aircrack-NG", "Wireshark", "Metasploit"],
    answer: 0,
    exp: "W3AF (Web Application Attack and Audit Framework), web uygulamaları için saldırı ve denetim programıdır."
  },
  {
    id: 51,
    topic: "h4",
    q: "HTTP/S isteklerini kolayca engelleyebilen, kullanıcı ile web sayfaları arasında aracı (proxy) görevi görerek web uygulaması güvenlik testi yapan kapsamlı platform hangisidir?",
    options: ["Burp Suite", "Aircrack-NG", "NMAP", "SQLmap", "Wireshark"],
    answer: 0,
    exp: "Burp Suite, HTTP/S isteklerini yakalayıp inceleyebilen, kullanıcı ile web sitesi arasında aracı görevi gören web güvenlik test platformudur."
  },
  {
    id: 52,
    topic: "h4",
    q: "'The Browser Exploitation Framework'ün kısaltması olan ve web tarayıcısına (istemci taraflı saldırı vektörlerine) odaklanan penetrasyon test aracı hangisidir?",
    options: ["W3AF", "BeEF", "SET", "Nessus", "SQLmap"],
    answer: 1,
    exp: "BeEF (The Browser Exploitation Framework), web tarayıcılarını kendine bağlayarak istemci taraflı testler yapan araçtır."
  },
  {
    id: 53,
    topic: "h4",
    q: "Açık kaynak kodlu olup hedef web uygulamasındaki SQL Injection açıklarını tespit ve istismar etmek için kullanılan araç hangisidir?",
    options: ["NMAP", "SQLmap", "Wireshark", "Aircrack-NG", "BeEF"],
    answer: 1,
    exp: "SQLmap, SQL Injection açıklarını tespit ve istismar etme, veri tabanından bilgi çekme aracıdır."
  },

  // ================= 5-6. HAFTA: VERİ SIZINTISI & DLP =================
  {
    id: 54,
    topic: "h5",
    q: "INFOWATCH 2017 Küresel Veri Sızıntısı Raporu'na göre veri sızıntıları en çok hangi kanal üzerinden ve yaklaşık yüzde kaç oranında gerçekleşmektedir?",
    options: [
      "E-posta (%69,8)",
      "Ağ üzerinden (%69,8)",
      "Yazdırılan dokümanlar (%69,8)",
      "USB bellekler (%50,3)",
      "Mobil cihazlar (%64,8)"
    ],
    answer: 1,
    exp: "INFOWATCH 2017 raporuna göre veri sızıntılarının %69,8'i ağ üzerinden, %13,3'ü e-postalardan, %8,2'si yazdırılan dokümanlardan gerçekleşmektedir."
  },
  {
    id: 55,
    topic: "h5",
    q: "INFOWATCH 2017 raporuna göre gerçekleşen veri sızıntılarının kaynağı bakımından içeriden ve dışarıdan kaynaklı oranlar sırasıyla nedir?",
    options: [
      "%60,5 içeriden - %39,5 dışarıdan",
      "%39,5 içeriden - %60,5 dışarıdan",
      "%50 içeriden - %50 dışarıdan",
      "%80 içeriden - %20 dışarıdan",
      "%25 içeriden - %75 dışarıdan"
    ],
    answer: 0,
    exp: "Rapora göre veri sızıntılarının %60,5 gibi büyük çoğunluğu içeriden, %39,5'i ise dışarıdan kaynaklıdır."
  },
  {
    id: 56,
    topic: "h5",
    q: "INFOWATCH 2017 raporuna göre sızdırılan verilerin en büyük yüzdesini (%64,8) hangi veri türü oluşturmaktadır?",
    options: [
      "Devlet sırları",
      "Ticari sırlar ve teknik bilgiler",
      "Ödeme ayrıntıları",
      "Kişisel veriler",
      "Kaynak kodları"
    ],
    answer: 3,
    exp: "Sızdırılan verilerin %64,8'i kişisel veriler, %21,1'i ödeme ayrıntıları, %8'i ticari sırlar ve %6,1'i devlet sırlarıdır."
  },
  {
    id: 57,
    topic: "h5",
    q: "Veri tabanlarında, dosya sunucularında, sabit disklerde veya bulut depolamada saklanan, henüz kullanılmayan ve hareket halinde olmayan verilere ne ad verilir?",
    options: [
      "Kullanımda olan veri (Data-in-Use)",
      "Hareket halindeki veri (Data-in-Motion)",
      "Durağan veri (Data-at-Rest)",
      "Geçici veri (Data-in-Cache)",
      "Etiketli veri (Data-in-Tag)"
    ],
    answer: 2,
    exp: "Durağan veri (Data-at-Rest), depolama ortamlarında bekleyen, henüz kullanılmayan ve hareket halinde olmayan verilerdir."
  },
  {
    id: 58,
    topic: "h5",
    q: "Word, Excel gibi ofis dosyaları, veri tabanı erişimleri veya mobil uygulamalar tarafından o an etkileşimde olunan verilere ne ad verilir?",
    options: [
      "Durağan veri (Data-at-Rest)",
      "Kullanımda olan veri (Data-in-Use)",
      "Hareket halindeki veri (Data-in-Motion)",
      "Arşivlenmiş veri",
      "Meta veri"
    ],
    answer: 1,
    exp: "Kullanımda olan veri (Data-in-Use), bir kullanıcı veya yazılım tarafından o an etkileşimde olunan verilerdir."
  },
  {
    id: 59,
    topic: "h5",
    q: "Kurum içinde bir yerden bir yere giden veya internet yoluyla kurum dışına gönderilen verilere DLP terminolojisinde ne ad verilir?",
    options: [
      "Durağan veri (Data-at-Rest)",
      "Kullanımda olan veri (Data-in-Use)",
      "Hareket halindeki veri (Data-in-Motion)",
      "Şifreli veri",
      "Anonim veri"
    ],
    answer: 2,
    exp: "Hareket halindeki veri (Data-in-Motion), ağ üzerinden kurum içi veya kurum dışına iletilen verilerdir."
  },
  {
    id: 60,
    topic: "h5",
    q: "Denetimi yapılacak dosyanın içeriğine bakmadan alıcı/gönderici, zaman, boyut, format ve başlık bilgileri gibi META VERİLERİ üzerinde inceleme yapan DLP yaklaşımı hangisidir?",
    options: [
      "İçerik Tabanlı Denetim",
      "Bağlam Tabanlı Denetim",
      "İçerik Etiketleme",
      "İstatistiksel Analiz",
      "Düzenli İfade Eşleme"
    ],
    answer: 1,
    exp: "Bağlam tabanlı denetim, dosyanın alıcı/gönderici, zaman, boyut, format gibi meta verilerini inceler."
  },
  {
    id: 61,
    topic: "h5",
    q: "Aşağıdakilerden hangisi parmak izi oluşturma yönteminin kullanılan özet fonksiyonlarına göre 4 tipinden biri DEĞİLDİR?",
    options: [
      "Klasik",
      "Bölgeye duyarlı karma (LSH) tabanlı",
      "Toplama istatistikleri tabanlı",
      "Ankraj tabanlı",
      "Asimetrik anahtar tabanlı"
    ],
    answer: 4,
    exp: "Parmak izi oluşturma 4 tiptir: Klasik, LSH (Bölgeye duyarlı karma), Toplama istatistikleri ve Ankraj tabanlı."
  },
  {
    id: 62,
    topic: "h5",
    q: "TC kimlik numarası, kredi kartı numarası, vergi numarası ve banka hesap numarası gibi belirli kalıptaki hassas verilerin tespitinde en yaygın kullanılan DLP tekniği hangisidir?",
    options: [
      "Tam dosya eşleme",
      "Düzenli ifade (Regex) eşleme",
      "İçerik etiketleme",
      "Bağlam tabanlı denetim",
      "Devre dışı bırakma"
    ],
    answer: 1,
    exp: "Düzenli ifade (Regex) eşleme; TCKN, kredi kartı, SSN, vergi no gibi belli kurallara uyan kayıtların tespitinde kullanılır."
  },
  {
    id: 63,
    topic: "h5",
    q: "Video, resim gibi medya dosyaları veya proje/çizim gibi özel formattaki dosyaların özetlerinin (hash) çıkarılıp birebir karşılaştırıldığı DLP yöntemi hangisidir?",
    options: [
      "Tam dosya eşleme",
      "Kısmi doküman eşleme",
      "Çoklu anahtar kelime eşleme",
      "İstatistiksel analiz",
      "Düzenli ifade eşleme"
    ],
    answer: 0,
    exp: "Tam dosya eşleme yönteminde medya veya proje dosyalarının hash değeri çıkarılır ve tam eşleşme aranır."
  },
  {
    id: 64,
    topic: "h5",
    q: "Hassas kelime listelerinin oluşturulmasında makine öğrenmesi veya TF/IDF (Terim Frekansı - Ters Metin Frekansı) yöntemlerinin kullanıldığı teknik hangisidir?",
    options: [
      "Tam dosya eşleme",
      "Çoklu anahtar kelime eşleme",
      "Düzenli ifade eşleme",
      "İçerik etiketleme",
      "Bağlam tabanlı denetim"
    ],
    answer: 1,
    exp: "Çoklu anahtar kelime eşleme yönteminde hassas kelime listeleri oluşturulurken TF/IDF veya makine öğrenmesi kullanılır."
  },
  {
    id: 65,
    topic: "h5",
    q: "Karışık veya belirsiz tipteki veriler üzerinde etkili olan, makine öğrenmesi ve Bayes analizini kullanan DLP tespit yöntemi hangisidir?",
    options: [
      "İstatistiksel analiz",
      "Tam dosya eşleme",
      "Bağlam tabanlı denetim",
      "Düzenli ifade eşleme",
      "İçerik etiketleme"
    ],
    answer: 0,
    exp: "İstatistiksel analiz, makine öğrenmesi ve Bayes analizi kullanarak belirsiz/karışık verilerde politika ihlallerini bulur."
  },
  {
    id: 66,
    topic: "h5",
    q: "Aşağıdakilerden hangisi ders notlarında belirtilen 4 'Veri Sızıntısı Önleme Yöntemi'nden biri DEĞİLDİR?",
    options: [
      "Erişim kontrolü",
      "Şifreleme",
      "Devre dışı bırakma",
      "Farkındalık",
      "Sıkıştırma (Compression)"
    ],
    answer: 4,
    exp: "4 Veri sızıntısı önleme yöntemi: Erişim kontrolü, Şifreleme, Devre dışı bırakma ve Farkındalıktır."
  },
  {
    id: 67,
    topic: "h5",
    q: "Veri sızıntısı tespiti ve önlenmesinde karşılaşılan 4 ana zorluk aşağıdakilerden hangisinde doğru verilmiştir?",
    options: [
      "Şifreleme, Erişim kontrolü, Uyarlama/güncelleme, İnsan faktörü",
      "Maliyet, Donanım, Yazılım, İnternet hızı",
      "Virusler, Trojanlar, Solucanlar, Fidye yazılımları",
      "LAN, WAN, VPN, NAT",
      "Ağ, E-posta, Yazıcı, USB"
    ],
    answer: 0,
    exp: "DLP'de karşılaşılan 4 ana zorluk: Şifreleme, Erişim kontrolü, Uyarlama/güncelleme ve İnsan faktörüdür."
  },

  // ================= 7. HAFTA: VPN & ŞİFRELEME =================
  {
    id: 68,
    topic: "h7",
    q: "VPN (Virtual Private Network) ile ilgili aşağıdaki ifadelerden hangisi YANLIŞTIR?",
    options: [
      "Gerçek IP adresinizi gizleyerek farklı bir IP adresi üzerinden internete bağlanmanızı sağlar.",
      "Cihazınızdan VPN sunucusuna kadar güvenli ve şifreli bir tünel oluşturur.",
      "Yapılarına göre donanım tabanlı ve yazılım bazlı olarak ikiye ayrılır.",
      "İndirdiğiniz dosyalardaki virüslerin bilgisayarınıza bulaşmasını tamamen engeller.",
      "Şirketlerin şubeleri arasındaki iletişimi şifreleyerek güvenli hale getirir."
    ],
    answer: 3,
    exp: "VPN yalnızca internet trafiğinizi kriptolar; virüsler veya zararlı web sayfalarından gelen tehditler yine bilgisayarınıza bulaşabilir."
  },
  {
    id: 69,
    topic: "h7",
    q: "VPN protokolleri karşılaştırmasına göre 128-bit şifreleme kullanan, en eski protokol olan, minimum güvenlik sağlayan ve artık tercih edilmeyen protokol hangisidir?",
    options: ["OpenVPN", "L2TP", "SSTP", "IKEv2", "PPTP"],
    answer: 4,
    exp: "PPTP (Noktadan Noktaya Tünel Protokolü) en eski VPN protokolüdür, 128-bit şifreleme ve minimum güvenlik sunar."
  },
  {
    id: 70,
    topic: "h7",
    q: "Microsoft ve Cisco tarafından birlikte geliştirilen, 256-bit yüksek şifreleme sunan ve hızlı çalışan VPN protokolü hangisidir?",
    options: ["PPTP", "L2TP", "SSTP", "IKEv2", "OpenVPN"],
    answer: 3,
    exp: "IKEv2 (Internet Key Exchange sürüm 2), Microsoft ve Cisco tarafından birlikte geliştirilmiştir; 256-bit şifrelemeye sahip ve hızlıdır."
  },
  {
    id: 71,
    topic: "h7",
    q: "Açık kaynaklı olan, 256-bit en yüksek şifrelemeyi sunan ve yüksek gecikmeli bağlantılarda hızlı çalışan VPN protokolü hangisidir?",
    options: ["OpenVPN", "PPTP", "SSTP", "L2TP", "IPsec"],
    answer: 0,
    exp: "OpenVPN açık kaynaklıdır, 256-bit şifreleme kullanır ve yüksek gecikmeli bağlantılarda hızlıdır."
  },
  {
    id: 72,
    topic: "h7",
    q: "Sık sık IPsec güvenlik protokolü ile birlikte dağıtılan, 256-bit şifrelemeye sahip ancak yavaş ve son derece işlemciye bağımlı olan VPN protokolü hangisidir?",
    options: ["IKEv2", "L2TP", "OpenVPN", "PPTP", "SSTP"],
    answer: 1,
    exp: "L2TP (Katman 2 Tünel Protokolü) genellikle IPsec ile kullanılır; 256-bit şifrelemeye sahiptir ancak yavaş ve işlemciye bağımlıdır."
  },
  {
    id: 73,
    topic: "h7",
    q: "Vista SP1'den beri tüm Windows sürümlerine entegre edilmiş olan, 256-bit şifreleme sunan ancak yavaş çalışan VPN protokolü hangisidir?",
    options: ["SSTP", "PPTP", "IKEv2", "OpenVPN", "L2TP"],
    answer: 0,
    exp: "SSTP (Güvenli Yuva/Soket Tünel Protokolü), Vista SP1'den beri Windows'a tam entegredir."
  },
  {
    id: 74,
    topic: "h7",
    q: "Şifreleme ve şifre çözme işlemleri için tek bir gizli anahtarın kullanıldığı şifreleme algoritması türü hangisidir?",
    options: [
      "Asimetrik Şifreleme",
      "Simetrik Şifreleme",
      "Anahtarsız (Hash) Şifreleme",
      "Açık Anahtarlı Şifreleme",
      "Sertifika Tabanlı Şifreleme"
    ],
    answer: 1,
    exp: "Simetrik şifrelemede şifreleme ve şifre çözme için taraflar arasında paylaşılan tek bir gizli anahtar kullanılır."
  },
  {
    id: 75,
    topic: "h7",
    q: "Simetrik şifreleme algoritmalarındaki EN BÜYÜK problem aşağıdakilerden hangisidir?",
    options: [
      "Algoritmaların çok yavaş çalışması",
      "Donanımla birlikte kullanılamaması",
      "Güvenli anahtar dağıtımı",
      "Şifrelemenin geri çözülememesi",
      "Sadece asal sayılarla çalışması"
    ],
    answer: 2,
    exp: "Simetrik şifrelemenin en büyük zayıf yönü güvenli anahtar dağıtımıdır; bu sorunu çözmek için asimetrik şifreleme geliştirilmiştir."
  },
  {
    id: 76,
    topic: "h7",
    q: "DES'in kırılması üzerine 2001 yılında geliştirilen, 128, 192 ve 256 bit anahtar uzunluklarına sahip günümüzde en yaygın kullanılan simetrik şifreleme algoritması hangisidir?",
    options: ["RSA", "AES", "Blowfish", "Diffie-Hellman", "MD5"],
    answer: 1,
    exp: "AES (Advanced Encryption Standard), 2001'de geliştirilmiştir; 128/192/256 bit anahtar kullanır ve en yaygın simetrik algoritmadır."
  },
  {
    id: 77,
    topic: "h7",
    q: "64-bit öbek büyüklüğüne, 32-448 bit anahtar uzunluğuna sahip, tamamen ücretsiz olan ancak en az 4 KB RAM gerektirdiği için akıllı kartlarda kullanılamayan simetrik algoritma hangisidir?",
    options: ["DES", "AES", "Blowfish", "RSA", "SHA-256"],
    answer: 2,
    exp: "Blowfish, 64-bit öbek ve 32-448 bit anahtar uzunluğuna sahiptir, ücretsizdir ve en az 4 KB RAM istediğinden akıllı kartlarda kullanılamaz."
  },
  {
    id: 78,
    topic: "h7",
    q: "Asimetrik şifrelemede açık anahtarın gerçekten hangi kişiye ait olduğunu doğrulamak için kullanılan belgeye ne ad verilir?",
    options: ["Hash", "Sertifika", "Özel Anahtar", "Tünel", "Token"],
    answer: 1,
    exp: "Sertifika, açık anahtar ile sahibinin kimliği arasındaki bağlantının belgesidir."
  },
  {
    id: 79,
    topic: "h7",
    q: "1976 yılında geliştirilen ilk asimetrik şifreleme algoritması olan ve sadece güvenli olmayan bir kanal üzerinden ortak gizli anahtar belirlemekte kullanılan algoritma hangisidir?",
    options: ["RSA", "AES", "Diffie-Hellman (DH)", "Blowfish", "DES"],
    answer: 2,
    exp: "Diffie-Hellman (DH), 1976'da bulunan ilk asimetrik algoritmadır ve sadece ortak gizli anahtar değişimi için kullanılır."
  },
  {
    id: 80,
    topic: "h7",
    q: "1977 yılında Rivest, Shamir ve Adleman tarafından geliştirilen, güvenilirliği çok büyük asal/tam sayılarla işlem yapmanın zorluğuna dayanan, hem mesaj şifreleme hem de e-imzada kullanılan algoritma hangisidir?",
    options: ["DES", "AES", "Diffie-Hellman", "RSA", "Blowfish"],
    answer: 3,
    exp: "RSA (1977), büyük asal sayılara dayanan, hem mesaj şifreleme hem elektronik imza için kullanılan asimetrik algoritmadır."
  },
  {
    id: 81,
    topic: "h7",
    q: "Girdi olarak anahtar kullanmayan, bütünlük denetiminde, güvenli şifre saklamada ve sayısal imzalarda hız problemini azaltmak için kullanılan algoritma türü hangisidir?",
    options: [
      "Özet Fonksiyonları (Hash Functions)",
      "Simetrik Blok Şifreleme",
      "Asimetrik Anahtar Değişimi",
      "Tünel Protokolleri",
      "Devre Düzeyi Şifreleme"
    ],
    answer: 0,
    exp: "Anahtarsız algoritmaların en bilineni Özet Fonksiyonlarıdır (Hash); bütünlük denetimi ve şifre saklamada kullanılır."
  },
  {
    id: 82,
    topic: "h7",
    q: "VPN kullanımındaki riskler ve sorunlar düşünüldüğünde aşağıdakilerden hangisi DOĞRUDUR?",
    options: [
      "Ücretsiz VPN'ler kesinlikle trafik kaydı (log) tutmaz.",
      "VPN sunucusundan sonraki iletişim de her zaman uçtan uca şifrelidir.",
      "Ücretsiz VPN'ler bant genişliğini kısıtlayabilir, ping süresini uzatabilir ve trafiği kayıt altına alabilir.",
      "VPN kullanmak internet hızını her zaman 2 katına çıkarır.",
      "VPN sunucuları hiçbir ülkenin yasalarına tabi değildir."
    ],
    answer: 2,
    exp: "Ücretsiz VPN'ler trafiği kaydedebilir, bant genişliğini (ör. 50 Mbit'ten 3-5 Mbit'e) düşürebilir ve ping süresini uzatabilir."
  },

  // ================= KVKK (6698 SAYILI KANUN) =================
  {
    id: 83,
    topic: "kvkk",
    q: "7 Nisan 2016 tarihli ve 29677 sayılı Resmî Gazete'de yayımlanarak yürürlüğe giren Kişisel Verilerin Korunması Kanunu'nun numarası kaçtır?",
    options: ["5651", "6698", "5809", "6563", "5237"],
    answer: 1,
    exp: "Kişisel Verilerin Korunması Kanunu (KVKK) 6698 sayılı kanundur (7 Nisan 2016 Resmî Gazete)."
  },
  {
    id: 84,
    topic: "kvkk",
    q: "6698 sayılı KVKK'ya göre 'Belirli bir konuya ilişkin, bilgilendirilmeye dayanan ve özgür iradeyle açıklanan rıza' aşağıdakilerden hangisinin tanımıdır?",
    options: ["Örtülü rıza", "Açık rıza", "Aydınlatma", "Anonimleştirme", "Veri işleme"],
    answer: 1,
    exp: "KVKK m.3'e göre açık rıza; belirli bir konuya ilişkin, bilgilendirilmeye dayanan ve özgür iradeyle açıklanan rızadır."
  },
  {
    id: 85,
    topic: "kvkk",
    q: "KVKK'ya göre kişisel verilerin başka verilerle eşleştirilerek dahi hiçbir surette kimliği belirli veya belirlenebilir bir gerçek kişiyle ilişkilendirilemeyecek hâle getirilmesine ne ad verilir?",
    options: ["Maskeleme", "Şifreleme", "Anonim hâle getirme", "Karartma", "Arşivleme"],
    answer: 2,
    exp: "Anonim hâle getirme, verilerin başka verilerle eşleştirilse dahi gerçek kişiyle ilişkilendirilemeyecek hâle getirilmesidir."
  },
  {
    id: 86,
    topic: "kvkk",
    q: "KVKK'ya göre kişisel verilerin işleme amaçlarını ve vasıtalarını belirleyen, veri kayıt sisteminin kurulmasından ve yönetilmesinden sorumlu olan gerçek veya tüzel kişiye ne ad verilir?",
    options: ["İlgili kişi", "Veri işleyen", "Veri sorumlusu", "Kurul üyesi", "Sistem yöneticisi"],
    answer: 2,
    exp: "Veri sorumlusu, kişisel verilerin işleme amaç ve vasıtalarını belirleyen, veri kayıt sistemini kuran ve yöneten kişidir."
  },
  {
    id: 87,
    topic: "kvkk",
    q: "KVKK'ya göre veri sorumlusunun verdiği yetkiye dayanarak onun adına kişisel verileri işleyen gerçek veya tüzel kişiye ne ad verilir?",
    options: ["İlgili kişi", "Veri işleyen", "Veri sahibi", "Denetçi", "Hukuk müşaviri"],
    answer: 1,
    exp: "Veri işleyen, veri sorumlusunun verdiği yetkiye dayanarak onun adına kişisel verileri işleyen gerçek veya tüzel kişidir."
  },
  {
    id: 88,
    topic: "kvkk",
    q: "Aşağıdakilerden hangisi 6698 sayılı KVKK Madde 6'da sayılan 'Özel Nitelikli Kişisel Veriler'den biri DEĞİLDİR?",
    options: [
      "Irk, etnik köken, siyasi düşünce, felsefi inanç, din",
      "Kılık ve kıyafet, dernek/vakıf/sendika üyeliği",
      "Sağlık, cinsel hayat, ceza mahkûmiyeti",
      "Biyometrik ve genetik veriler",
      "Ad, soyad ve ikametgâh adresi"
    ],
    answer: 4,
    exp: "Ad, soyad ve ikametgâh adresi genel nitelikli kişisel veridir; diğer seçeneklerin tamamı KVKK m.6'da sayılan özel nitelikli kişisel verilerdir."
  },
  {
    id: 89,
    topic: "kvkk",
    q: "Aşağıdakilerden hangisi KVKK Madde 4'te yer alan kişisel verilerin işlenmesine ilişkin genel ilkelerden biri DEĞİLDİR?",
    options: [
      "Hukuka ve dürüstlük kurallarına uygun olma",
      "Doğru ve gerektiğinde güncel olma",
      "Belirli, açık ve meşru amaçlar için işlenme",
      "İşlendikleri amaçla bağlantılı, sınırlı ve ölçülü olma",
      "Süresiz olarak tüm verileri saklama"
    ],
    answer: 4,
    exp: "KVKK m.4'e göre veriler süresiz değil, ilgili mevzuatta öngörülen veya işlendikleri amaç için gerekli olan süre kadar muhafaza edilmelidir."
  },
  {
    id: 90,
    topic: "kvkk",
    q: "KVKK Madde 13'e göre veri sorumlusu, ilgili kişinin kanunun uygulanmasıyla ilgili yazılı başvurusunu en geç kaç gün içinde sonuçlandırmak zorundadır?",
    options: ["7 gün", "15 gün", "30 gün", "60 gün", "90 gün"],
    answer: 2,
    exp: "Veri sorumlusu başvuruda yer alan talepleri en kısa sürede ve en geç 30 gün içinde ücretsiz olarak sonuçlandırır."
  },
  {
    id: 91,
    topic: "kvkk",
    q: "KVKK Madde 14'e göre başvurusu reddedilen veya cevabı yetersiz bulan ilgili kişi, veri sorumlusunun cevabını öğrendiği tarihten itibaren kaç gün içinde Kurula şikâyette bulunabilir?",
    options: ["15 gün", "30 gün", "45 gün", "60 gün", "90 gün"],
    answer: 1,
    exp: "İlgili kişi, cevabı öğrendiği tarihten itibaren 30 gün ve her hâlde başvuru tarihinden itibaren 60 gün içinde Kurula şikâyette bulunabilir."
  },
  {
    id: 92,
    topic: "kvkk",
    q: "KVKK'ya göre Kişisel Verileri Koruma Kurulu kaç üyeden oluşur ve üyelerin görev süresi kaç yıldır?",
    options: [
      "5 üye - 3 yıl",
      "7 üye - 5 yıl",
      "9 üye - 4 yıl",
      "11 üye - 4 yıl",
      "9 üye - 6 yıl"
    ],
    answer: 2,
    exp: "Kişisel Verileri Koruma Kurulu 9 üyeden oluşur ve üyelerin görev süresi 4 yıldır."
  },
  {
    id: 93,
    topic: "kvkk",
    q: "KVKK Madde 16'ya göre kişisel verileri işleyen gerçek ve tüzel kişilerin veri işlemeye başlamadan önce kaydolmak zorunda oldukları sicile ne ad verilir?",
    options: ["MERSİS", "VERBİS", "UYAP", "MERNİS", "TÜBİS"],
    answer: 1,
    exp: "Veri Sorumluları Sicili (VERBİS), Kurul gözetiminde Başkanlık tarafından kamuya açık olarak tutulur."
  },
  {
    id: 94,
    topic: "kvkk",
    q: "KVKK Madde 10'a göre kişisel verilerin elde edilmesi sırasında veri sorumlusunun ilgili kişiye vermekle yükümlü olduğu bilgilendirmeye ne ad verilir?",
    options: [
      "Aydınlatma yükümlülüğü",
      "Şikâyet yükümlülüğü",
      "Anonimleştirme yükümlülüğü",
      "Tazminat yükümlülüğü",
      "Kayıt yükümlülüğü"
    ],
    answer: 0,
    exp: "KVKK m.10'da düzenlenen yükümlülük 'Veri Sorumlusunun Aydınlatma Yükümlülüğü'dür."
  },
  {
    id: 95,
    topic: "kvkk",
    q: "Aşağıdakilerden hangisi KVKK Madde 28 kapsamında kanun hükümlerinin TAMAMEN istisna tutulduğu (uygulanmayacağı) durumlardan biridir?",
    options: [
      "Özel bir bankanın müşteri kredi verilerini işlemesi",
      "E-ticaret sitesinin pazarlama amaçlı veri toplaması",
      "Kişisel verilerin tamamen aynı konutta yaşayan aile fertleriyle ilgili faaliyetler kapsamında gerçek kişilerce işlenmesi",
      "Bir hastanenin hasta kayıtlarını tutması",
      "Bir şirketin çalışanlarının bordro bilgilerini işlemesi"
    ],
    answer: 2,
    exp: "KVKK m.28/1-a'ya göre kişisel verilerin üçüncü kişilere verilmemek ve veri güvenliğine uyulmak kaydıyla tamamen kendisiyle veya aynı konutta yaşayan aile fertleriyle ilgili faaliyetler kapsamında işlenmesi kanundan istisnadır."
  },
  // ================= 2. HAFTA TABLOLARINDAN EK SORULAR =================
  {
    id: 96,
    topic: "h2",
    q: "2. Hafta STS sınıflandırma tablosuna göre aşağıdakilerden hangisi 'Gerçek Zamanlı Değil' olarak çalışan STS araçlarından biridir?",
    options: ["Snort", "Suricata", "Tripwire", "Bro", "Kfsensor"],
    answer: 2,
    exp: "Tabloya göre Haystack, Tripwire ve FIRE 'Gerçek Zamanlı Değil' kategorisinde yer alır."
  },
  {
    id: 97,
    topic: "h2",
    q: "2. Hafta STS sınıflandırma tablosuna göre mimarisi 'Hibrit' olan saldırı tespit sistemi aşağıdakilerden hangisidir?",
    options: ["Snort", "Bro", "Selks", "Suricata", "Kfsensor"],
    answer: 0,
    exp: "Tabloya göre Snort 'Hibrit' mimariye sahipken; Bro, Selks, Suricata ve Kfsensor 'Merkezi' mimaridedir."
  },
  {
    id: 98,
    topic: "h2",
    q: "2. Hafta STS sınıflandırma tablosuna göre aşağıdakilerden hangisi 'Dağıtık' mimariye sahip STS araçlarındandır?",
    options: ["Snorby", "Tripwire", "Ossec", "Selks", "Firestorm"],
    answer: 2,
    exp: "Tabloya göre Emerald, Ossec ve DIDS 'Dağıtık' mimariye sahiptir."
  },
  {
    id: 99,
    topic: "h2",
    q: "2. Hafta güncel STS araçları tablosuna göre aşağıdakilerden hangisi HIDS (Host-based IDS) türünde yer alır?",
    options: ["Ossec", "Bro", "Selks", "Suricata", "Firestorm"],
    answer: 0,
    exp: "Tabloya göre Ossec, PhpIDS ve .NetIDS HIDS türünde; Bro, Selks, Firestorm NIDS; Snort ve Suricata ise IDPS/NIDS türündedir."
  },
  {
    id: 100,
    topic: "h2",
    q: "2. Hafta güncel STS araçları tablosuna göre hem IDPS hem de NIDS türünde sınıflandırılan ikili aşağıdakilerden hangisidir?",
    options: [
      "Snort ve Suricata",
      "Bro ve Selks",
      "Ossec ve PhpIDS",
      "Kfsensor ve .NetIDS",
      "Haystack ve Tripwire"
    ],
    answer: 0,
    exp: "Tabloya göre Snort ve Suricata hem IDPS hem de NIDS türünde sınıflandırılmıştır."
  },
  // ================= CISCO (PACKET TRACER & CLI) =================
  {
    id: 101,
    topic: "cisco",
    q: "Cisco CLI'da Kullanıcı Modu'ndan (Switch>) Ayrıcalıklı Mod'a (Switch#) geçmek için hangi komut kullanılır?",
    options: ["conf t", "enable", "login", "exit", "start"],
    answer: 1,
    exp: "'enable' (kısaca 'en') komutu kullanıcı modundan (>) ayrıcalıklı moda (#) geçiş yapar."
  },
  {
    id: 102,
    topic: "cisco",
    q: "Cisco cihazlarda 'conf t' (configure terminal) komutu ne işe yarar?",
    options: [
      "Cihazı yeniden başlatır.",
      "Ayrıcalıklı moddan Genel Yapılandırma Modu'na (Switch(config)#) geçer.",
      "Tüm yapılandırmayı siler.",
      "Arayüzlerin IP adreslerini listeler.",
      "Cihazı kapatır."
    ],
    answer: 1,
    exp: "'configure terminal' (conf t) komutu genel yapılandırma moduna (config)# geçmek için kullanılır."
  },
  {
    id: 103,
    topic: "cisco",
    q: "Cisco Switch veya Router'ın adını 'R1' olarak değiştirmek için Genel Yapılandırma Modu'nda hangi komut yazılır?",
    options: ["name R1", "set name R1", "hostname R1", "device R1", "rename R1"],
    answer: 2,
    exp: "'hostname R1' komutu cihazın adını R1 olarak değiştirir."
  },
  {
    id: 104,
    topic: "cisco",
    q: "Cisco'da bir üst moda geri dönmek için hangi komut, doğrudan Ayrıcalıklı Mod'a (#) dönmek için ise hangi komut kullanılır?",
    options: [
      "exit - end",
      "back - home",
      "quit - reset",
      "up - top",
      "close - enable"
    ],
    answer: 0,
    exp: "'exit' bir üst moda döner; 'end' (veya Ctrl+Z) hangi alt modda olunursa olunsun doğrudan ayrıcalıklı moda (#) döner."
  },
  {
    id: 105,
    topic: "cisco",
    q: "Cisco cihazlarda yapılan ayarları RAM'den NVRAM'e kaydederek cihaz yeniden başladığında silinmemesini sağlayan komut hangisidir?",
    options: [
      "save all",
      "copy running-config startup-config",
      "show startup-config",
      "erase startup-config",
      "reload config"
    ],
    answer: 1,
    exp: "'copy running-config startup-config' (kısaca 'copy run start' veya 'wr') çalışan yapılandırmayı kalıcı hafızaya (NVRAM) kaydeder."
  },
  {
    id: 106,
    topic: "cisco",
    q: "Ayrıcalıklı moda (enable) geçişte MD5 ile şifrelenmiş (güvenli) parola koymak için hangi komut kullanılır?",
    options: [
      "enable password cisco",
      "enable secret cisco",
      "login password cisco",
      "secret mode cisco",
      "password encrypt cisco"
    ],
    answer: 1,
    exp: "'enable secret' parolayı MD5 ile şifreli tutar ve 'enable password' komutundan daha güvenlidir."
  },
  {
    id: 107,
    topic: "cisco",
    q: "Cisco cihazda düz metin (plain text) olarak görünen tüm parolaları yapılandırma dosyasında şifrelemek için hangi komut kullanılır?",
    options: [
      "encrypt all-passwords",
      "service password-encryption",
      "enable encryption",
      "security password on",
      "crypto password"
    ],
    answer: 1,
    exp: "'service password-encryption' komutu running-config içindeki açık metin parolaların tamamını şifreler."
  },
  {
    id: 108,
    topic: "cisco",
    q: "Cisco cihaza giriş yapılırken ekranda uyarı/karşılama mesajı göstermek için kullanılan komut hangisidir?",
    options: [
      "message login #Yetkisiz Giris Yasak#",
      "banner motd #Yetkisiz Giris Yasak#",
      "welcome #Yetkisiz Giris Yasak#",
      "motd text #Yetkisiz Giris Yasak#",
      "show banner #Yetkisiz Giris Yasak#"
    ],
    answer: 1,
    exp: "'banner motd' (Message of the Day) cihaza bağlananlara uyarı mesajı gösterir."
  },
  {
    id: 109,
    topic: "cisco",
    q: "Cisco Router'da bir arayüze (ör. GigabitEthernet0/0) girdikten sonra kapalı (administratively down) olan portu açmak/aktif etmek için hangi komut kullanılır?",
    options: ["enable port", "port up", "no shutdown", "start interface", "active"],
    answer: 2,
    exp: "Router arayüzleri varsayılan olarak kapalıdır; 'no shutdown' (kısaca 'no sh') komutuyla aktif edilir."
  },
  {
    id: 110,
    topic: "cisco",
    q: "Bir Router arayüzüne 192.168.1.1 IP adresini ve 255.255.255.0 alt ağ maskesini atamak için doğru komut hangisidir?",
    options: [
      "set ip 192.168.1.1 255.255.255.0",
      "ip address 192.168.1.1 255.255.255.0",
      "address 192.168.1.1 /24",
      "ip config 192.168.1.1 255.255.255.0",
      "assign ip 192.168.1.1 255.255.255.0"
    ],
    answer: 1,
    exp: "Arayüz modunda (config-if)# 'ip address <IP> <SubnetMask>' komutu kullanılır."
  },
  {
    id: 111,
    topic: "cisco",
    q: "Cisco cihazdaki tüm arayüzlerin IP adreslerini ve açık/kapalı (up/down) durumlarını özet tablo halinde görmek için hangi komut kullanılır?",
    options: [
      "show ip interface brief",
      "show running-config",
      "show version",
      "show mac address-table",
      "show vlan"
    ],
    answer: 0,
    exp: "'show ip interface brief' (sh ip int br) tüm arayüzlerin IP ve durum özetini gösterir."
  },
  {
    id: 112,
    topic: "cisco",
    q: "Cisco Switch üzerinde hangi porta hangi MAC adresinin bağlı olduğunu görmek için hangi komut kullanılır?",
    options: [
      "show arp table",
      "show mac address-table",
      "show ip route",
      "show port mac",
      "show switch table"
    ],
    answer: 1,
    exp: "'show mac address-table' komutu Switch'in öğrendiği MAC adresi-port eşleşmelerini listeler."
  },
  {
    id: 113,
    topic: "cisco",
    q: "Cisco Switch'e uzaktan Telnet veya SSH ile bağlanacak kullanıcılar için parola/ayar yapılan hat hangisidir?",
    options: [
      "line console 0",
      "line vty 0 4",
      "line aux 0",
      "interface vlan 1",
      "line serial 0"
    ],
    answer: 1,
    exp: "'line vty 0 4' (veya 0 15) uzaktan Telnet/SSH bağlantıları için, 'line console 0' ise fiziksel konsol kablosu içindir."
  },
  {
    id: 114,
    topic: "cisco",
    q: "Cisco Router'da yönlendirme tablosunu (routing table) görüntülemek için hangi komut kullanılır?",
    options: [
      "show route-table",
      "show ip route",
      "show network",
      "show path",
      "show gateway"
    ],
    answer: 1,
    exp: "'show ip route' komutu Router'ın bağlı, statik (S) ve dinamik (R, O, D) yollarını gösterir."
  },
  {
    id: 115,
    topic: "cisco",
    q: "Cisco Router'da 'ip route 192.168.2.0 255.255.255.0 10.0.0.2' komutu ne yapar?",
    options: [
      "192.168.2.0 ağına giden paketleri 10.0.0.2 sonraki sıçrama (next-hop) IP'sine yönlendiren statik rota ekler.",
      "10.0.0.2 IP adresini engeller.",
      "DHCP havuzu oluşturur.",
      "RIP dinamik yönlendirmeyi başlatır.",
      "Arayüze ikinci bir IP adresi verir."
    ],
    answer: 0,
    exp: "'ip route <hedef_ağ> <maske> <next_hop_IP>' komutu statik yönlendirme (static routing) tanımlar."
  },
  {
    id: 116,
    topic: "cisco",
    q: "Cisco Switch'te bir portu VLAN 10'a erişim (access) portu olarak atamak için hangi komut çifti kullanılır?",
    options: [
      "switchport mode access / switchport access vlan 10",
      "vlan 10 / port add 10",
      "switchport trunk vlan 10 / enable vlan",
      "ip vlan 10 / no shutdown",
      "access vlan 10 / mode port"
    ],
    answer: 0,
    exp: "Önce 'switchport mode access' ile port erişim moduna alınır, ardından 'switchport access vlan 10' ile VLAN 10'a atanır."
  },
  {
    id: 117,
    topic: "cisco",
    q: "Cisco dinamik yönlendirme protokollerinden hangisi uzaklık vektörü (distance vector) tabanlı olup en fazla 15 sıçrama (hop) destekler?",
    options: ["OSPF", "EIGRP", "RIP", "BGP", "IS-IS"],
    answer: 2,
    exp: "RIP (Routing Information Protocol) hop sayısını metrik olarak kullanır ve maksimum 15 hop destekler (16 ulaşılamazdır)."
  },
  {
    id: 118,
    topic: "cisco",
    q: "Cisco'da OSPF yönlendirme protokolünü başlatmak için Genel Yapılandırma Modu'nda hangi komut kullanılır?",
    options: [
      "enable ospf",
      "router ospf 1",
      "ip ospf start",
      "protocol ospf 1",
      "network ospf"
    ],
    answer: 1,
    exp: "'router ospf <process-id>' (ör. router ospf 1) komutu OSPF yapılandırma modunu başlatır."
  },
  {
    id: 119,
    topic: "cisco",
    q: "Cisco Switch'te bir portta Port Güvenliği'ni (Port Security) aktif etmek için arayüz modunda hangi komut yazılır?",
    options: [
      "enable port-security",
      "switchport port-security",
      "security port on",
      "port lock enable",
      "mac-filter enable"
    ],
    answer: 1,
    exp: "Port access moduna alındıktan sonra 'switchport port-security' komutuyla port güvenliği etkinleştirilir."
  },
  {
    id: 120,
    topic: "cisco",
    q: "Cisco Port Güvenliği'nde (Port Security) izinsiz bir MAC adresi bağlandığında portu tamamen kapatan (err-disabled yapan) varsayılan ihlal (violation) modu hangisidir?",
    options: ["protect", "restrict", "shutdown", "block", "drop"],
    answer: 2,
    exp: "Port-security ihlal modları protect, restrict ve shutdown'dır; varsayılan olan 'shutdown' ihlal anında portu kapatır."
  },
  {
    id: 121,
    topic: "cisco",
    q: "VLAN (Sanal LAN) yapısının temel kullanım amacı aşağıdakilerden hangisidir?",
    options: [
      "Fiziksel ağ topolojilerini mantıksal ağ bölümlerine ayırarak performansı ve ağ yönetimini artırmak",
      "Kablosuz ağ sinyallerini güçlendirmek",
      "İnternet hızını iki katına çıkarmak",
      "Tüm bilgisayarlara otomatik olarak aynı IP adresini vermek",
      "Switch üzerindeki tüm portları tek bir çarpışma alanında toplamak"
    ],
    answer: 0,
    exp: "VLAN, fiziksel ağları mantıksal gruplara (ör. farklı katlardaki finans departmanları) ayırarak daha iyi performans, yönetim ve trafik kısıtlaması sağlar."
  },
  {
    id: 122,
    topic: "cisco",
    q: "Bir Cisco Switch üzerinde PC0 (Fa0/1) ve PC1 (Fa0/2) VLAN 10'a, PC2 (Fa0/3) ise VLAN 20'ye atanmıştır. Router olmadan yapılan ping testlerinin sonucu ne olur?",
    options: [
      "PC0'dan PC1'e ping başarılı, PC0'dan PC2'ye ping başarısız olur.",
      "PC0'dan PC2'ye ping başarılı, PC0'dan PC1'e ping başarısız olur.",
      "Her iki ping testi de başarılı olur.",
      "Her iki ping testi de başarısız olur.",
      "Sadece PC2 diğer bilgisayarlara ping atabilir."
    ],
    answer: 0,
    exp: "Aynı VLAN'a (VLAN 10) üye PC0 ve PC1 haberleşebilir; farklı VLAN'lardaki (VLAN 10 ve VLAN 20) cihazlar arasında ping başarısız olur."
  },
  {
    id: 123,
    topic: "cisco",
    q: "Cisco Switch üzerinde VLAN 20 oluşturup adını 'VLAN20' yapmak için doğru komut sırası hangisidir?",
    options: [
      "conf t -> vlan 20 -> name VLAN20 -> exit",
      "enable -> name VLAN20 -> vlan 20 -> end",
      "int vlan 20 -> switchport name VLAN20",
      "create vlan 20 -> set name VLAN20",
      "switchport vlan 20 -> hostname VLAN20"
    ],
    answer: 0,
    exp: "Küresel yapılandırma modunda (conf t) sırasıyla 'vlan 20', 'name VLAN20' ve 'exit' komutları uygulanır."
  },
  {
    id: 124,
    topic: "cisco",
    q: "Cisco Switch'te Fa0/5 portunu VLAN 30'a üye yapmak için 'interface fastethernet 0/5' komutundan sonra hangi iki komut yazılmalıdır?",
    options: [
      "switchport mode access -> switchport access vlan 30",
      "switchport mode trunk -> vlan 30",
      "ip address vlan 30 -> no shutdown",
      "name VLAN30 -> exit",
      "switchport port-security -> vlan 30"
    ],
    answer: 0,
    exp: "Port önce 'switchport mode access' ile erişim moduna alınır, ardından 'switchport access vlan 30' ile VLAN 30'a atanır."
  },
  {
    id: 125,
    topic: "cisco",
    q: "Cisco Router'da 'show ip route' çıktısında EIGRP ile öğrenilen yollar hangi harf ve hangi yönetim mesafesi (AD/metrik) değeri ile gösterilir?",
    options: [
      "D harfi ve 90",
      "R harfi ve 120",
      "O harfi ve 110",
      "S harfi ve 1",
      "E harfi ve 100"
    ],
    answer: 0,
    exp: "EIGRP yönlendirme tablosunda 'D' (DUAL) harfi ile gösterilir ve yönetim mesafesi 90'dır (RIP: R/120, OSPF: O/110, Static: S/1)."
  },
  {
    id: 126,
    topic: "cisco",
    q: "255.255.255.252 (/30) alt ağ maskesine sahip 10.1.1.0 ağını EIGRP'ye wildcard mask ile duyurmak için doğru komut hangisidir?",
    options: [
      "network 10.1.1.0 0.0.0.3",
      "network 10.1.1.0 0.0.0.255",
      "network 10.1.1.0 255.255.255.0",
      "ip route 10.1.1.0 0.0.0.3",
      "eigrp network 10.1.1.0 /30"
    ],
    answer: 0,
    exp: "255.255.255.255 - 255.255.255.252 = 0.0.0.3 wildcard maskesi elde edilir."
  },
  {
    id: 127,
    topic: "cisco",
    q: "Aşağıdakilerden hangisi EIGRP komşuluklarını, topolojisini veya trafiğini kontrol etmek için kullanılan doğrulama (show) komutlarından biri DEĞİLDİR?",
    options: [
      "show ip eigrp neighbors",
      "show ip eigrp topology",
      "show ip eigrp traffic",
      "show ip route",
      "show mac eigrp vlan"
    ],
    answer: 4,
    exp: "EIGRP için 'show ip eigrp neighbors', 'show ip eigrp topology', 'show ip eigrp traffic' ve 'show ip route' komutları kullanılır."
  },
  {
    id: 128,
    topic: "cisco",
    q: "İki Cisco Router arasında EIGRP komşuluğunun (neighbor adjacency) kurulabilmesi için 'router eigrp <sayı>' komutundaki hangi değerin her iki Router'da AYNI olması gerekir?",
    options: [
      "Autonomous System (AS) Numarası",
      "Hostname",
      "Serial arayüz numarası",
      "Enable parolası",
      "Console hat numarası"
    ],
    answer: 0,
    exp: "EIGRP'de komşuluk kurulması için her iki Router'da aynı Autonomous System (AS) numarası (ör. router eigrp 1) kullanılmalıdır."
  },
  {
    id: 129,
    topic: "cisco",
    q: "Cisco Router'da 'show ip route' çıktısında görülen 'C', 'L' ve 'S' kodları sırasıyla ne anlama gelir?",
    options: [
      "Connected (Doğrudan bağlı) - Local (Yerel /32 arayüz IP) - Static (Statik rota)",
      "Cisco - LAN - Switch",
      "Config - Link - Serial",
      "Client - Loopback - Subnet",
      "Core - Line - Server"
    ],
    answer: 0,
    exp: "show ip route çıktısında C = directly connected, L = local (/32 arayüz IP'si), S = static route (statik yönlendirme, [1/0]) anlamına gelir."
  },
  {
    id: 130,
    topic: "cisco",
    q: "Cisco CLI'da Genel Yapılandırma Modu'ndayken (R1(config)#) moddan çıkmadan 'show ip interface brief' komutunu çalıştırmak için başına hangi anahtar kelime eklenir?",
    options: ["run", "do", "exec", "sudo", "show"],
    answer: 1,
    exp: "Config modundayken ayrıcalıklı mod komutlarını (show, copy vb.) çalıştırmak için başına 'do' yazılır: 'do sh ip int br'."
  },
  {
    id: 131,
    topic: "cisco",
    q: "Cisco CLI'da bir komut yanlış yazıldığında (ör. 'show ip toute') cihazın verdiği standart hata mesajı hangisidir?",
    options: [
      "% Invalid input detected at '^' marker.",
      "404 Command Not Found",
      "Syntax Error: Line 1",
      "Access Denied",
      "Connection Refused"
    ],
    answer: 0,
    exp: "Cisco IOS yanlış yazılan komutun tam yerini '^' işaretiyle göstererek '% Invalid input detected at '^' marker.' uyarısını verir."
  },
  {
    id: 132,
    topic: "cisco",
    q: "Cisco Router'da OSPF yönlendirme protokolüyle öğrenilen yollar 'show ip route' çıktısında hangi harf ve hangi yönetim mesafesi (AD) ile görünür?",
    options: [
      "O harfi ve 110",
      "D harfi ve 90",
      "R harfi ve 120",
      "S harfi ve 1",
      "C harfi ve 0"
    ],
    answer: 0,
    exp: "OSPF yönlendirme tablosunda 'O' harfi ve 110 yönetim mesafesiyle gösterilir (Static: S/1, EIGRP: D/90, OSPF: O/110, RIP: R/120)."
  },
  {
    id: 133,
    topic: "cisco",
    q: "Tek alanlı (single-area) OSPF yapılandırmasında 192.168.5.0/24 ağını OSPF'e duyurmak için hangi komut doğrudur?",
    options: [
      "network 192.168.5.0 0.0.0.255 area 0",
      "network 192.168.5.0 255.255.255.0",
      "ospf add 192.168.5.0 /24",
      "ip route 192.168.5.0 area 0",
      "area 0 network 192.168.5.0"
    ],
    answer: 0,
    exp: "OSPF'te wildcard mask ve alan numarası (genellikle backbone alanı 'area 0') zorunludur: network 192.168.5.0 0.0.0.255 area 0."
  },
  {
    id: 134,
    topic: "cisco",
    q: "İki Cisco Switch arasında birden fazla VLAN trafiğini (802.1Q etiketlemesi ile) tek bir kablo üzerinden taşımak için kullanılan port modu hangisidir?",
    options: ["Access modu", "Trunk modu", "Dynamic Auto", "Shutdown modu", "Console modu"],
    answer: 1,
    exp: "Access port tek bir VLAN taşır (PC bağlantısı); Trunk port (switchport mode trunk) ise Switch-to-Switch arasında birden fazla VLAN taşır."
  },
  {
    id: 135,
    topic: "cisco",
    q: "Cisco Switch'te bir Trunk portundan yalnızca VLAN 10, 20 ve 30'un geçmesine izin vermek için hangi komut kullanılır?",
    options: [
      "switchport trunk allowed vlan 10,20,30",
      "switchport access vlan 10,20,30",
      "vlan allow 10 20 30",
      "trunk permit 10-30",
      "ip vlan allowed 10,20,30"
    ],
    answer: 0,
    exp: "'switchport trunk allowed vlan 10,20,30' komutu Trunk hattından geçebilecek VLAN'ları sınırlar."
  },
  {
    id: 136,
    topic: "cisco",
    q: "Port Security ihlal modlarından hangisi izinsiz MAC trafiğini keser, portu KAPATMAZ ancak log/SNMP uyarısı üretir ve ihlal sayacını artırır?",
    options: ["shutdown", "restrict", "protect", "block", "disable"],
    answer: 1,
    exp: "Shutdown portu tamamen kapatır; Restrict trafiği kesip log/uyarı üretir; Protect ise trafiği sessizce keser ve uyarı üretmez."
  },
  {
    id: 137,
    topic: "cisco",
    q: "Port Security yapılandırmasında 'switchport port-security mac-address sticky' komutu ne işe yarar?",
    options: [
      "Portu kalıcı olarak kapatır.",
      "Porta bağlanan cihazın MAC adresini otomatik öğrenip running-config'e ekler.",
      "Tüm VLAN'ları siler.",
      "Switch'e uzaktan SSH erişimini açar.",
      "MAC tablosunu her 10 saniyede bir sıfırlar."
    ],
    answer: 1,
    exp: "'mac-address sticky' komutu porta takılan cihazın MAC adresini elle yazmaya gerek kalmadan dinamik olarak öğrenip güvenli listeye sabitler."
  },
  {
    id: 138,
    topic: "cisco",
    q: "EIGRP ile RIP protokolleri karşılaştırıldığında aşağıdaki ifadelerden hangisi DOĞRUDUR?",
    options: [
      "RIP bant genişliği ve gecikmeye bakar, EIGRP sadece hop sayısına bakar.",
      "EIGRP bant genişliği ve gecikmeye bakar, RIP'e göre çok daha hızlı yakınsar (convergence).",
      "RIP'in yönetim mesafesi 90, EIGRP'nin yönetim mesafesi 120'dir.",
      "EIGRP en fazla 15 hop destekler.",
      "Her iki protokol de yönlendirme tablosunda 'O' harfiyle gösterilir."
    ],
    answer: 1,
    exp: "EIGRP (AD: 90, harf: D) bant genişliği ve gecikmeyi kullanarak çok hızlı yakınsar; RIP (AD: 120, harf: R) sadece hop sayısına bakar (max 15)."
  },
  {
    id: 139,
    topic: "cisco",
    q: "Cisco cihazda fiziksel konsol kablosuyla bağlanan kullanıcıya parola koymak için hangi hat yapılandırılır?",
    options: [
      "line vty 0 4",
      "line console 0",
      "interface vlan 1",
      "router console 0",
      "enable line 0"
    ],
    answer: 1,
    exp: "'line console 0' fiziksel konsol bağlantısı için, 'line vty 0 4' ise uzaktan Telnet/SSH bağlantıları içindir."
  },
  {
    id: 140,
    topic: "cisco",
    q: "Cisco CLI komut modları en düşük yetkiden en detaylı yapılandırmaya doğru nasıl sıralanır?",
    options: [
      "Switch> (User) -> Switch# (Privileged) -> Switch(config)# (Global) -> Switch(config-if)# (Interface)",
      "Switch# -> Switch> -> Switch(config-if)# -> Switch(config)#",
      "Switch(config)# -> Switch> -> Switch# -> Switch(config-if)#",
      "Switch(config-if)# -> Switch(config)# -> Switch# -> Switch>",
      "Switch> -> Switch(config)# -> Switch# -> Switch(config-if)#"
    ],
    answer: 0,
    exp: "Sıra: User EXEC (>) --enable--> Privileged EXEC (#) --conf t--> Global Config (config)# --int fa0/1--> Interface Config (config-if)#."
  },
  {
    id: 141,
    topic: "cisco",
    q: "Alt ağ maskesi 255.255.255.0 (/24) olan bir ağın OSPF/EIGRP'de kullanılacak Wildcard Maskesi nedir?",
    options: [
      "0.0.0.255",
      "0.0.0.3",
      "0.0.255.255",
      "255.255.255.0",
      "0.0.0.15"
    ],
    answer: 0,
    exp: "Wildcard maske = 255.255.255.255 - Subnet Mask. 255.255.255.255 - 255.255.255.0 = 0.0.0.255 (/30 için 0.0.0.3)."
  },
  // ================= EKLE PACKET TRACER & 13-14. HAFTA SORULARI =================
  {
    id: 142,
    topic: "cisco",
    q: "Cisco Switch'te bir arayüzü 'switchport mode access' yapmadan doğrudan 'switchport port-security' yazmaya çalışırsanız Switch nasıl bir tepki verir?",
    options: [
      "Port Dynamic modda olduğu için uyarı verir ve komutu kabul etmez.",
      "Portu otomatik olarak Trunk moduna çevirir.",
      "Switch kendiliğinden yeniden başlar.",
      "Tüm VLAN'ları siler.",
      "Hiçbir uyarı vermeden çalıştırır."
    ],
    answer: 0,
    exp: "Port Security için komut sırası önemlidir; port önce 'switchport mode access' yapılmazsa Switch 'Dynamic port' uyarısı verir."
  },
  {
    id: 143,
    topic: "cisco",
    q: "Cisco Switch'te Fa0/1 portunun Port Security detaylarını ve İhlal Sayacını (Violation Count) görüntülemek için hangi komut kullanılır?",
    options: [
      "show port-security interface fa0/1",
      "show vlan brief fa0/1",
      "show ip route fa0/1",
      "show running-mac fa0/1",
      "show security log"
    ],
    answer: 0,
    exp: "'show port-security' genel özeti, 'show port-security interface fa0/1' ise ilgili arayüzün ayrıntılarını ve Violation Count değerini gösterir."
  },
  {
    id: 144,
    topic: "cisco",
    q: "Bir bilgisayar (PC) uzak bir ağdaki cihaza ping attığında paket Router'dan geçerken MAC ve IPv4 adresleri nasıl değişir?",
    options: [
      "MAC adresleri Router'da değişir, kaynak ve hedef IPv4 adresleri değişmez.",
      "IPv4 adresleri değişir, MAC adresleri hiç değişmez.",
      "Hem MAC hem IPv4 adresleri her Switch'te değişir.",
      "Ne MAC ne de IPv4 adresi değişir.",
      "Sadece hedef IP adresi broadcast olur."
    ],
    answer: 0,
    exp: "Packet Tracer PDU analizine göre uzak ağ iletişiminde paket Router'dan geçerken Katman 2 (MAC) adresleri değişir, ancak Katman 3 (IPv4) adresleri (NAT yoksa) değişmez."
  },
  {
    id: 145,
    topic: "cisco",
    q: "Windows/Packet Tracer PC Komut İstemi'nde ARP tablosunu görüntülemek ve ARP önbelleğini temizlemek için kullanılan komut çifti hangisidir?",
    options: [
      "arp -a  ve  arp -d",
      "ipconfig /all  ve  ipconfig /renew",
      "show arp  ve  clear arp",
      "ping -a  ve  ping -d",
      "netstat -a  ve  netstat -d"
    ],
    answer: 0,
    exp: "'arp -a' mevcut ARP kayıtlarını listeler; 'arp -d' ARP önbelleğini temizler."
  },
  {
    id: 146,
    topic: "cisco",
    q: "ARP önbelleği boş olan bir bilgisayar başka bir bilgisayara ping attığında ilk gönderilen ARP isteğinin Hedef MAC adresi ne olur?",
    options: [
      "FFFF.FFFF.FFFF (Broadcast)",
      "0000.0000.0000",
      "127.0.0.1",
      "255.255.255.0",
      "Router'ın seri port numarası"
    ],
    answer: 0,
    exp: "ARP önbelleği boşken host hedef MAC adresini bilmediği için tüm yerel ağa FFFF.FFFF.FFFF (broadcast) adresine ARP isteği yollar."
  },
  {
    id: 147,
    topic: "cisco",
    q: "Packet Tracer'da bir PC'nin DHCP sunucusundan yeni IP adresi almasını zorlamak için Komut İstemi'nde hangi komut çalıştırılır?",
    options: [
      "ipconfig /renew",
      "arp -d",
      "ping 127.0.0.1",
      "show ip dhcp",
      "tracert /new"
    ],
    answer: 0,
    exp: "'ipconfig /renew' DHCP istemcisinin yeni IP adresi almasını sağlar; 'ipconfig /all' ise MAC ve IP dahil tüm detayları gösterir."
  },
  {
    id: 148,
    topic: "cisco",
    q: "Kablosuz bir yönlendiricide NAT (Network Address Translation) mekanizmasının temel görevi nedir?",
    options: [
      "İç ağdaki özel IP adreslerini ISP'den alınan genel (WAN) IP adresine çevirerek internete çıkışı sağlamak",
      "Wi-Fi şifresini WPA2'den WEP'e düşürmek",
      "ARP yayınlarını tüm internete dağıtmak",
      "Sadece TV ve internet koaksiyel sinyalini ayırmak",
      "MAC adreslerini şifrelemek"
    ],
    answer: 0,
    exp: "Özel IP adresleri doğrudan internete çıkamaz; NAT, Outbound PDU'da kaynak özel IP'yi genel WAN IP'ye dönüştürür."
  },
  {
    id: 149,
    topic: "cisco",
    q: "Bir PC tarayıcısına 'www.example.com' yazıp Go'ya bastığında gerçekleşen doğru protokol sırası hangisidir?",
    options: [
      "Önce DNS isteğiyle web sunucusunun IP'si öğrenilir, ardından HTTP isteği gönderilir ve web içeriği segmentler + ACK ile alınır.",
      "Önce HTTP isteği gider, sayfa açıldıktan sonra DNS sorgusu yapılır.",
      "Sadece ICMP (ping) ile web sayfası indirilir.",
      "Önce TFTP sonra DHCP ile web sayfası açılır.",
      "Tarayıcı URL'yi doğrudan MAC adresine çevirir."
    ],
    answer: 0,
    exp: "İstemci önce URL'yi IP'ye çözmek için DNS sunucusuna sorar, IP'yi aldıktan sonra HTTP isteği yollar ve gelen parçaları ACK ile onaylar."
  },
  {
    id: 150,
    topic: "cisco",
    q: "Büyük bir yerel ağı (LAN) tek bir IP ağı yerine Router kullanarak birden fazla alt ağa bölmenin (yönlendirilmiş ağ) en önemli performans faydası nedir?",
    options: [
      "ARP gibi broadcast (yayın) trafiğinin yalnızca ilgili alt ağda sınırlı kalmasını sağlayarak diğer departmanları etkilememesi",
      "Tüm bilgisayarların aynı MAC adresini kullanmasını sağlaması",
      "Kabloların uzunluğunu artırması",
      "DHCP kullanımını tamamen ortadan kaldırması",
      "Web tarayıcısı olmadan internete girilmesini sağlaması"
    ],
    answer: 0,
    exp: "Router broadcast trafiğini diğer ağlara geçirmez; böylece departmanları farklı IP ağlarına bölmek gereksiz ARP yayınlarını engelleyip performansı artırır."
  }
];
