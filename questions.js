const TOPICS = [
  { id: "all", name: "Tüm Konular", short: "Tümü" },
  { id: "h1", name: "1. Hafta: Ağ Temelleri, OSI & Cihazlar", short: "1. Hafta" },
  { id: "h2", name: "2. Hafta: Saldırı Tespit Sistemleri (STS)", short: "2. Hafta" },
  { id: "h3", name: "3. Hafta: Firewall, IDS/IPS & WAF", short: "3. Hafta" },
  { id: "h4", name: "4. Hafta: Zafiyet Tarama Araçları", short: "4. Hafta" },
  { id: "h5", name: "5-6. Hafta: Veri Sızıntısı & DLP", short: "5-6. Hafta" },
  { id: "h7", name: "7. Hafta: VPN & Şifreleme", short: "7. Hafta" },
  { id: "kvkk", name: "KVKK (6698 Sayılı Kanun)", short: "KVKK" }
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
  }
];
