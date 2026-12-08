(() => {
  const $ = (id) => document.getElementById(id);

  // =========================================================================
  // 1) SINAV KAPISI FLASHCARD (5 DK HIZLI EZBER)
  // =========================================================================
  const FLASH_DECK = [
    { t: "OSI", q: "Hangi katmanda PORT, hangi katmanda IP, hangi katmanda MAC eklenir?", a: "L4 Taşıma = PORT | L3 Ağ = IP | L2 Veri Bağlantısı = MAC | L1 Fiziksel = Sinyal" },
    { t: "1. Hafta", q: "Hub ile Switch arasındaki temel fark nedir?", a: "Hub: Half-duplex, CSMA/CD, tüm portlara yollar (çakışma). Switch: Full-duplex, MAC tablosu ile sadece hedefe yollar." },
    { t: "1. Hafta", q: "UTM (Unified Threat Management) nedir?", a: "Firewall + Antivirüs Gateway + Web Filtreleme + Hotspot özelliklerini tek cihazda toplayan tümleşik güvenlik sistemi." },
    { t: "2. Hafta", q: "Snort'un 4 modülü ve 3 çalışma modu nelerdir?", a: "4 Modül: Paket çözümleyici, ön işlem, tespit motoru, uyarı. 3 Mod: Sniffer, Logger, NIDS. (Mimari: Hibrit)" },
    { t: "2. Hafta", q: "SELKS açılımı (5 bileşen) nedir?", a: "Debian üzerine: Suricata IDPS, Elasticsearch, Logstash, Kibana, Scirius." },
    { t: "2. Hafta", q: "KFSensor nedir ve hangi uzantıda log tutar?", a: "Windows tabanlı Honeypot (bal küpü) STS'dir; .txt uzantılı log kaydı tutar." },
    { t: "2. Hafta", q: "2. Hafta tablosuna göre 'Gerçek Zamanlı Olmayan' ve 'Dağıtık' STS'ler hangileridir?", a: "Gerçek Zamanlı Değil: Haystack, Tripwire, FIRE. | Dağıtık Mimari: Emerald, Ossec (HIDS), DIDS." },
    { t: "3. Hafta", q: "IDS ile IPS arasındaki temel fark & IPS'in 3 gereksinimi?", a: "IDS pasiftir (izler + loglar); IPS aktiftir (engeller, paketi bırakır). 3 Gereksinim: Performans, Hız, Doğruluk." },
    { t: "3. Hafta", q: "Devre Düzeyi (Circuit-Level) Firewall neyi gözlemler?", a: "Uygulama ile Aktarım katmanı arasında çalışır; TCP tokalaşmasını gözlemler ve sanal devre kurar." },
    { t: "3. Hafta", q: "WAF neyi analiz eder ve 3 dağıtım seçeneği nedir?", a: "HTTP trafiğini analiz eder. Dağıtım: Hat içi cihaz, Endpoint, Bulut tabanlı." },
    { t: "4. Hafta", q: "SET, BeEF, Burp Suite, Aircrack-NG ve SQLmap ne işe yarar?", a: "SET: Sosyal mühendislik İsviçre çakısı | BeEF: Web tarayıcı | Burp: HTTP/S Proxy | Aircrack-NG: 802.11 WEP/WPA2 | SQLmap: SQLi." },
    { t: "5-6. Hafta", q: "INFOWATCH 2017 raporundaki 3 kritik yüzde?", a: "%69,8 ağ üzerinden | %60,5 içeriden kaynaklı | %64,8 kişisel veriler." },
    { t: "5-6. Hafta", q: "DLP'de 3 veri durumu ve 4 zorluk nedir?", a: "Durumlar: Data-at-Rest, Data-in-Use, Data-in-Motion. | 4 Zorluk: Şifreleme, Erişim kontrolü, Uyarlama/güncelleme, İnsan faktörü." },
    { t: "7. Hafta", q: "En eski/güvensiz VPN protokolü ile MS+Cisco protokolü hangisidir?", a: "PPTP: 128-bit en eski/minimum güvenlik. IKEv2: Microsoft + Cisco, 256-bit, hızlı. (OpenVPN açık kaynak, L2TP IPsec+yavaş)." },
    { t: "7. Hafta", q: "Simetrik vs Asimetrik vs Hash (Örnekleriyle)?", a: "Simetrik (tek anahtar, hızlı, anahtar dağıtımı zor): DES, AES (2001), Blowfish (4KB RAM). Asimetrik: DH (1976), RSA (1977). Hash: Anahtarsız bütünlük." },
    { t: "KVKK", q: "KVKK kanun no, tarih, başvuru/şikâyet süreleri ve Kurul üye sayısı?", a: "6698 sayılı kanun (7 Nisan 2016). Başvuru cevabı: 30 gün. Kurula şikâyet: 30 gün / her halde 60 gün. Kurul: 9 üye, 4 yıl. Sicil: VERBİS." },
    { t: "Cisco VLAN", q: "Aynı VLAN vs Farklı VLAN ping kuralı ve Trunk portun görevi?", a: "Aynı VLAN'dakiler ping atar ✓; farklı VLAN'dakiler Router olmadan ping atamaz ✗. Trunk (802.1Q) Switch'ler arası çoklu VLAN taşır." },
    { t: "Cisco PortSec", q: "Port Security'de 3 ihlal modu (Shutdown / Restrict / Protect) farkı?", a: "Shutdown: Portu kapatır (varsayılan) | Restrict: Trafiği keser + log/uyarı | Protect: Sessizce keser, uyarı yok. Önce 'switchport mode access' şart!" },
    { t: "Cisco Routing", q: "Static, EIGRP, OSPF ve RIP harfleri ve Yönetim Mesafeleri (AD)?", a: "Static: S / 1 | EIGRP: D / 90 (hızlı yakınsama) | OSPF: O / 110 (Area 0, Link-State) | RIP: R / 120 (max 15 hop)." },
    { t: "Cisco CLI", q: "Config modundan çıkmadan show çalıştırma & ayar kaydetme komutları?", a: "'do sh ip int br' (başına 'do' eklenir) | Kalıcı kayıt: 'copy running-config startup-config' (kısaca 'wr')." },
    { t: "Ekle PDU", q: "Paket Router'dan geçerken MAC ve IPv4 nasıl değişir? Boş ARP Hedef MAC nedir?", a: "Router'da MAC DEĞİŞİR, IPv4 DEĞİŞMEZ! ARP önbelleği boşsa Hedef MAC: FFFF.FFFF.FFFF (broadcast). ARP temizle: 'arp -d'." },
    { t: "Ekle NAT/DNS", q: "NAT ne yapar ve web sitesi açılırken DNS/HTTP sırası nedir?", a: "NAT: İç özel IP'yi genel WAN IP'ye çevirir. Web sırası: Önce DNS (IP öğren) → sonra HTTP isteği → Segment + ACK." },
    { t: "Subnetting", q: "/24 ve /30 için Subnet Mask ve EIGRP/OSPF Wildcard Maskeleri?", a: "/24 -> 255.255.255.0 -> Wildcard: 0.0.0.255 (254 host) | /30 -> 255.255.255.252 -> Wildcard: 0.0.0.3 (2 host)." }
  ];

  let flashQueue = [];
  let flashKnown = 0;
  let flashFlipped = false;

  function shuffleArr(a) {
    const arr = [...a];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function startFlashcards() {
    flashQueue = shuffleArr(FLASH_DECK);
    flashKnown = 0;
    window.AppBridge.setTitle("Sınav Kapısı Flashcard");
    window.AppBridge.showScreen("flash");
    renderFlashCard();
  }

  function renderFlashCard() {
    const total = FLASH_DECK.length;
    const rem = flashQueue.length;
    $("flash-counter").textContent = `Kalan: ${rem} kart`;
    $("flash-known").textContent = flashKnown;
    $("flash-progress").style.width = `${Math.round((flashKnown / total) * 100)}%`;

    const card = $("flash-card");
    const back = $("flash-back");
    const hint = $("flash-tap-hint");
    const actions = $("flash-actions");
    flashFlipped = false;
    card.classList.remove("flipped");

    if (rem === 0) {
      $("flash-topic").textContent = "TAMAMLANDI 🏆";
      $("flash-front").textContent = "Tüm sınav kapısı kartlarını bitirdin!";
      hint.classList.add("hidden");
      back.classList.remove("hidden");
      back.textContent = "Sınavda başarılar! İstersen aşağıdan tekrar karıştırabilirsin.";
      actions.classList.add("hidden");
      return;
    }

    const cur = flashQueue[0];
    $("flash-topic").textContent = cur.t;
    $("flash-front").textContent = cur.q;
    back.textContent = cur.a;
    back.classList.add("hidden");
    hint.classList.remove("hidden");
    actions.classList.add("hidden");
  }

  $("flash-card").addEventListener("click", () => {
    if (flashQueue.length === 0 || flashFlipped) return;
    flashFlipped = true;
    $("flash-card").classList.add("flipped");
    $("flash-back").classList.remove("hidden");
    $("flash-tap-hint").classList.add("hidden");
    $("flash-actions").classList.remove("hidden");
  });

  $("btn-flash-know").addEventListener("click", () => {
    if (flashQueue.length === 0) return;
    flashQueue.shift();
    flashKnown++;
    renderFlashCard();
  });

  $("btn-flash-again").addEventListener("click", () => {
    if (flashQueue.length === 0) return;
    const missed = flashQueue.shift();
    // 2 kart sonraya tekrar koy (spaced repetition)
    flashQueue.splice(Math.min(2, flashQueue.length), 0, missed);
    renderFlashCard();
  });

  $("btn-flash-restart").addEventListener("click", startFlashcards);
  $("btn-flash-mode").addEventListener("click", startFlashcards);

  // =========================================================================
  // 2) SERBEST CISCO TERMINAL (SANDBOX — TAM DURUMLU MINI IOS MOTORU)
  // =========================================================================
  let sb = null;
  const SB_CHIPS = [
    "enable", "conf t", "hostname", "vlan 10", "name", "int g0/0", "int fa0/1",
    "ip address", "255.255.255.0", "no shutdown", "switchport mode access",
    "switchport access vlan 10", "switchport port-security", "ip route",
    "router eigrp 1", "router ospf 1", "router rip", "network",
    "show running-config", "show ip route", "show ip interface brief",
    "show vlan brief", "do sh ip int br", "exit", "end", "wr", "clear"
  ];

  function createFreshSandbox() {
    return {
      hostname: "Router",
      mode: "user", // user | priv | config | if | vlan | router
      curIf: null,
      curVlan: null,
      curProto: null,
      secret: null,
      pwdEnc: false,
      banner: null,
      interfaces: {
        "GigabitEthernet0/0": { ip: "unassigned", mask: "", up: false, mode: "", vlan: 1, portsec: false, maxMac: 1, sticky: false, violation: "shutdown" },
        "GigabitEthernet0/1": { ip: "unassigned", mask: "", up: false, mode: "", vlan: 1, portsec: false, maxMac: 1, sticky: false, violation: "shutdown" },
        "Serial0/1/0": { ip: "unassigned", mask: "", up: false, mode: "", vlan: 1, portsec: false, maxMac: 1, sticky: false, violation: "shutdown" },
        "FastEthernet0/1": { ip: "unassigned", mask: "", up: true, mode: "dynamic", vlan: 1, portsec: false, maxMac: 1, sticky: false, violation: "shutdown" },
        "FastEthernet0/2": { ip: "unassigned", mask: "", up: true, mode: "dynamic", vlan: 1, portsec: false, maxMac: 1, sticky: false, violation: "shutdown" }
      },
      vlans: { "1": "default" },
      routes: [],
      routing: { rip: [], eigrp: null, ospf: null }
    };
  }

  function sbPrompt() {
    const h = sb.hostname;
    if (sb.mode === "user") return `${h}>`;
    if (sb.mode === "priv") return `${h}#`;
    if (sb.mode === "config") return `${h}(config)#`;
    if (sb.mode === "if") return `${h}(config-if)#`;
    if (sb.mode === "vlan") return `${h}(config-vlan)#`;
    if (sb.mode === "router") return `${h}(config-router)#`;
    return `${h}#`;
  }

  function resolveIfName(raw) {
    const s = raw.toLowerCase().replace(/\s+/g, "");
    if (/^(g|gi|gig|gigabitethernet)0\/0$/.test(s)) return "GigabitEthernet0/0";
    if (/^(g|gi|gig|gigabitethernet)0\/1$/.test(s)) return "GigabitEthernet0/1";
    if (/^(s|se|ser|serial)0\/1\/0$/.test(s)) return "Serial0/1/0";
    if (/^(fa|fastethernet)0\/1$/.test(s)) return "FastEthernet0/1";
    if (/^(fa|fastethernet)0\/2$/.test(s)) return "FastEthernet0/2";
    const cap = raw.trim();
    if (!sb.interfaces[cap]) {
      sb.interfaces[cap] = { ip: "unassigned", mask: "", up: false, mode: "dynamic", vlan: 1, portsec: false, maxMac: 1, sticky: false, violation: "shutdown" };
    }
    return cap;
  }

  function runSandboxShow(cmd) {
    if (/^(sh|show)\s+(run|running-config)$/.test(cmd)) {
      let out = `!\nhostname ${sb.hostname}\n`;
      if (sb.secret) out += `enable secret 5 $1$mERr$***\n`;
      if (sb.pwdEnc) out += `service password-encryption\n`;
      if (sb.banner) out += `banner motd ${sb.banner}\n`;
      Object.entries(sb.interfaces).forEach(([k, v]) => {
        if (v.ip !== "unassigned" || v.mode === "access" || v.mode === "trunk" || v.portsec) {
          out += `interface ${k}\n`;
          if (v.ip !== "unassigned") out += ` ip address ${v.ip} ${v.mask}\n`;
          if (v.mode === "access") out += ` switchport mode access\n switchport access vlan ${v.vlan}\n`;
          if (v.mode === "trunk") out += ` switchport mode trunk\n`;
          if (v.portsec) out += ` switchport port-security (max:${v.maxMac}, sticky:${v.sticky}, viol:${v.violation})\n`;
          if (!v.up) out += ` shutdown\n`;
        }
      });
      sb.routes.forEach((r) => { out += `ip route ${r.net} ${r.mask} ${r.nh}\n`; });
      if (sb.routing.eigrp) out += `router eigrp ${sb.routing.eigrp.as}\n` + sb.routing.eigrp.nets.map((n) => ` network ${n}`).join("\n") + "\n";
      if (sb.routing.ospf) out += `router ospf ${sb.routing.ospf.id}\n` + sb.routing.ospf.nets.map((n) => ` network ${n}`).join("\n") + "\n";
      if (sb.routing.rip.length) out += `router rip\n version 2\n` + sb.routing.rip.map((n) => ` network ${n}`).join("\n") + "\n";
      return out + "end";
    }
    if (/^(sh|show)\s+ip\s+(int|interface)\s+(br|brief)$/.test(cmd)) {
      let out = "Interface           IP-Address      Status                Protocol\n";
      Object.entries(sb.interfaces).forEach(([k, v]) => {
        const st = v.up ? "up                   " : "administratively down";
        out += `${k.padEnd(20)}${v.ip.padEnd(16)}${st} ${v.up ? "up" : "down"}\n`;
      });
      return out.trim();
    }
    if (/^(sh|show)\s+vlan(\s+(br|brief))?$/.test(cmd)) {
      let out = "VLAN Name             Status    Ports\n---- ---------------- --------- ----------------\n";
      Object.entries(sb.vlans).forEach(([id, name]) => {
        const ports = Object.entries(sb.interfaces)
          .filter(([, v]) => String(v.vlan) === String(id) && v.mode === "access")
          .map(([k]) => k).join(", ");
        out += `${id.padEnd(5)}${name.padEnd(17)}active    ${ports}\n`;
      });
      return out.trim();
    }
    if (/^(sh|show)\s+ip\s+route$/.test(cmd)) {
      let out = "Codes: C - connected, S - static, R - RIP, D - EIGRP, O - OSPF\n";
      Object.entries(sb.interfaces).forEach(([k, v]) => {
        if (v.up && v.ip !== "unassigned") out += `C    ${v.ip} is directly connected, ${k}\n`;
      });
      sb.routes.forEach((r) => { out += `S    ${r.net} ${r.mask} [1/0] via ${r.nh}\n`; });
      if (sb.routing.eigrp) sb.routing.eigrp.nets.forEach((n) => { out += `D    ${n} [90/2172416] (EIGRP AS ${sb.routing.eigrp.as})\n`; });
      if (sb.routing.ospf) sb.routing.ospf.nets.forEach((n) => { out += `O    ${n} [110/65] (OSPF)\n`; });
      if (sb.routing.rip.length) sb.routing.rip.forEach((n) => { out += `R    ${n} [120/1] (RIPv2)\n`; });
      return out.trim();
    }
    if (/^(sh|show)\s+port-security/.test(cmd)) {
      const secured = Object.entries(sb.interfaces).filter(([, v]) => v.portsec);
      if (!secured.length) return "Hiçbir portta Port Security aktif değil.";
      return secured.map(([k, v]) => `${k}: MaxMAC=${v.maxMac} Sticky=${v.sticky} Violation=${v.violation} Count=0`).join("\n");
    }
    return null;
  }

  function execSandboxCmd(raw) {
    const cmd = raw.replace(/[–—]/g, "-").trim().replace(/\s+/g, " ");
    const low = cmd.toLowerCase();

    if (low === "?") {
      const help = {
        user: "Komutlar: enable, show ip interface brief, show vlan brief, clear",
        priv: "Komutlar: conf t, show running-config, show ip route, show ip interface brief, show vlan brief, show port-security, wr, exit",
        config: "Komutlar: hostname <ad>, vlan <no>, int <g0/0|fa0/1|se0/1/0>, ip route <ağ> <mask> <nh>, router rip|eigrp <as>|ospf <id>, enable secret <pw>, do <show...>, exit, end",
        if: "Komutlar: ip address <ip> <mask>, no shutdown, shutdown, switchport mode access|trunk, switchport access vlan <no>, switchport port-security [...], do <show...>, exit, end",
        vlan: "Komutlar: name <vlan_adi>, exit, end",
        router: "Komutlar: version 2, network <ağ> [wildcard] [area 0], no auto-summary, exit, end"
      };
      return { ok: true, out: help[sb.mode] };
    }

    // Config modlarında 'do ...'
    if (low.startsWith("do ") && sb.mode !== "user") {
      const res = runSandboxShow(low.slice(3).trim());
      if (res !== null) return { ok: true, out: res };
      if (/^wr|^copy\s+run/.test(low.slice(3).trim())) return { ok: true, out: "Building configuration...\n[OK]" };
      return { ok: false, out: "% Invalid input detected at '^' marker." };
    }

    if (sb.mode === "user") {
      if (/^(en|ena|enable)$/.test(low)) { sb.mode = "priv"; return { ok: true, out: "" }; }
      const sh = runSandboxShow(low);
      if (sh !== null) return { ok: true, out: sh };
      return { ok: false, out: "% Önce 'enable' yazarak ayrıcalıklı moda (#) geç." };
    }

    if (sb.mode === "priv") {
      if (/^(conf|configure)\s+(t|terminal)$/.test(low)) { sb.mode = "config"; return { ok: true, out: "Enter configuration commands, one per line.  End with CNTL/Z." }; }
      if (/^(wr|write(\s+mem(ory)?)?|copy\s+(run|running-config)\s+(start|startup-config))$/.test(low)) return { ok: true, out: "Building configuration...\n[OK]" };
      if (low === "exit" || low === "disable") { sb.mode = "user"; return { ok: true, out: "" }; }
      const sh = runSandboxShow(low);
      if (sh !== null) return { ok: true, out: sh };
      return { ok: false, out: "% Invalid input detected at '^' marker." };
    }

    if (low === "end") { sb.mode = "priv"; return { ok: true, out: "%SYS-5-CONFIG_I: Configured from console by console" }; }
    if (low === "exit") {
      sb.mode = sb.mode === "config" ? "priv" : "config";
      return { ok: true, out: "" };
    }

    if (sb.mode === "config") {
      let m;
      if ((m = cmd.match(/^(?:host|hostname)\s+(\S+)$/i))) { sb.hostname = m[1]; return { ok: true, out: "" }; }
      if ((m = low.match(/^vlan\s+(\d+)$/))) { sb.curVlan = m[1]; if (!sb.vlans[m[1]]) sb.vlans[m[1]] = `VLAN00${m[1]}`; sb.mode = "vlan"; return { ok: true, out: "" }; }
      if ((m = cmd.match(/^(?:int|interface)\s+(.+)$/i))) { sb.curIf = resolveIfName(m[1]); sb.mode = "if"; return { ok: true, out: "" }; }
      if ((m = low.match(/^ip\s+route\s+(\S+)\s+(\S+)\s+(\S+)$/))) { sb.routes.push({ net: m[1], mask: m[2], nh: m[3] }); return { ok: true, out: "" }; }
      if (/^router\s+rip$/.test(low)) { sb.curProto = "rip"; sb.mode = "router"; return { ok: true, out: "" }; }
      if ((m = low.match(/^router\s+eigrp\s+(\d+)$/))) { sb.curProto = "eigrp"; if (!sb.routing.eigrp) sb.routing.eigrp = { as: m[1], nets: [] }; sb.mode = "router"; return { ok: true, out: "" }; }
      if ((m = low.match(/^router\s+ospf\s+(\d+)$/))) { sb.curProto = "ospf"; if (!sb.routing.ospf) sb.routing.ospf = { id: m[1], nets: [] }; sb.mode = "router"; return { ok: true, out: "" }; }
      if ((m = cmd.match(/^enable\s+secret\s+(\S+)$/i))) { sb.secret = m[1]; return { ok: true, out: "" }; }
      if (/^service\s+password-encryption$/.test(low)) { sb.pwdEnc = true; return { ok: true, out: "" }; }
      if ((m = cmd.match(/^banner\s+motd\s+(.+)$/i))) { sb.banner = m[1]; return { ok: true, out: "" }; }
      return { ok: false, out: "% Invalid input detected at '^' marker." };
    }

    if (sb.mode === "vlan") {
      let m;
      if ((m = cmd.match(/^name\s+(\S+)$/i))) { sb.vlans[sb.curVlan] = m[1]; return { ok: true, out: "" }; }
      if ((m = cmd.match(/^(?:int|interface)\s+(.+)$/i))) { sb.curIf = resolveIfName(m[1]); sb.mode = "if"; return { ok: true, out: "" }; }
      return { ok: false, out: "% Invalid input detected at '^' marker." };
    }

    if (sb.mode === "if") {
      const iface = sb.interfaces[sb.curIf];
      let m;
      if ((m = low.match(/^ip\s+(?:add|address)\s+(\S+)\s+(\S+)$/))) { iface.ip = m[1]; iface.mask = m[2]; return { ok: true, out: "" }; }
      if (/^no\s+(sh|shut|shutdown)$/.test(low)) { iface.up = true; return { ok: true, out: `%LINK-5-CHANGED: Interface ${sb.curIf}, changed state to up` }; }
      if (/^(sh|shut|shutdown)$/.test(low)) { iface.up = false; return { ok: true, out: `%LINK-5-CHANGED: Interface ${sb.curIf}, changed state to administratively down` }; }
      if (/^(sw|switchport)\s+mode\s+(acc|access)$/.test(low)) { iface.mode = "access"; return { ok: true, out: "" }; }
      if (/^(sw|switchport)\s+mode\s+trunk$/.test(low)) { iface.mode = "trunk"; return { ok: true, out: "" }; }
      if ((m = low.match(/^(?:sw|switchport)\s+(?:acc|access)\s+vlan\s+(\d+)$/))) {
        iface.vlan = m[1];
        if (!sb.vlans[m[1]]) sb.vlans[m[1]] = `VLAN00${m[1]}`;
        return { ok: true, out: "" };
      }
      if (/^(sw|switchport)\s+port-security$/.test(low)) {
        if (iface.mode !== "access") return { ok: false, out: `Command rejected: ${sb.curIf} is a dynamic port. Önce 'switchport mode access' yaz!` };
        iface.portsec = true;
        return { ok: true, out: "" };
      }
      if ((m = low.match(/^(?:sw|switchport)\s+port-security\s+(?:max|maximum)\s+(\d+)$/))) { iface.maxMac = Number(m[1]); return { ok: true, out: "" }; }
      if (/^(sw|switchport)\s+port-security\s+mac-address\s+sticky$/.test(low)) { iface.sticky = true; return { ok: true, out: "" }; }
      if ((m = low.match(/^(?:sw|switchport)\s+port-security\s+violation\s+(shutdown|restrict|protect)$/))) { iface.violation = m[1]; return { ok: true, out: "" }; }
      return { ok: false, out: "% Invalid input detected at '^' marker." };
    }

    if (sb.mode === "router") {
      let m;
      if (/^(ver|version)\s+2$/.test(low)) return { ok: true, out: "" };
      if (/^no\s+auto(-summary)?$/.test(low)) return { ok: true, out: "" };
      if ((m = low.match(/^(?:net|network)\s+(.+)$/))) {
        if (sb.curProto === "rip") sb.routing.rip.push(m[1]);
        else if (sb.curProto === "eigrp") sb.routing.eigrp.nets.push(m[1]);
        else if (sb.curProto === "ospf") sb.routing.ospf.nets.push(m[1]);
        return { ok: true, out: "" };
      }
      return { ok: false, out: "% Invalid input detected at '^' marker." };
    }

    return { ok: false, out: "% Invalid input detected at '^' marker." };
  }

  function renderSandboxChips() {
    const wrap = $("cisco-chips");
    wrap.classList.remove("hidden");
    wrap.innerHTML = "";
    SB_CHIPS.forEach((txt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cisco-chip";
      b.textContent = txt;
      b.addEventListener("click", () => {
        const inp = $("cisco-input");
        const cur = inp.value.trim();
        inp.value = cur ? `${cur} ${txt}` : txt;
      });
      wrap.appendChild(b);
    });
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "cisco-chip chip-del";
    delBtn.textContent = "⌫ Sil";
    delBtn.addEventListener("click", () => {
      const inp = $("cisco-input");
      const parts = inp.value.trim().split(/\s+/);
      parts.pop();
      inp.value = parts.join(" ");
    });
    wrap.appendChild(delBtn);
  }

  function openSandbox() {
    window.__ciscoSandboxActive = true;
    sb = createFreshSandbox();
    $("btn-cisco-mode-sandbox").classList.add("active");
    $("btn-cisco-mode-learn").classList.remove("active");
    $("btn-cisco-mode-hard").classList.remove("active");
    $("cisco-tabs").classList.add("hidden");
    $("btn-cisco-hint").classList.add("hidden");
    $("cisco-info-card").innerHTML =
      "<strong>🖥️ Serbest Cisco IOS Sandbox</strong>Hiçbir adım kısıtlaması yok! İstediğin gibi <code>enable</code>, <code>conf t</code>, <code>hostname</code>, <code>vlan</code>, <code>int g0/0</code>, <code>ip address</code>, <code>no sh</code>, <code>ip route</code>, <code>router eigrp/ospf/rip</code> yazıp <code>show running-config</code> veya <code>show ip route</code> ile canlı çıktını gör!";
    $("cisco-term-title").textContent = "Cisco IOS Sandbox — Özgür Terminal";
    $("cisco-log").innerHTML = `<div class="log-line-sys">Cisco IOS Sandbox Hazır! Yardım için '?' yazıp Enter'a bas.</div>`;
    $("cisco-task").textContent = "Özgür Mod: İstediğin Cisco komutunu dene (örn. enable -> conf t -> hostname R1)";
    $("cisco-prompt").textContent = sbPrompt();
    $("cisco-input").disabled = false;
    $("cisco-input").value = "";
    $("cisco-feedback").classList.add("hidden");
    renderSandboxChips();
  }

  window.__resetSandbox = openSandbox;
  window.__sandboxTab = () => {
    const inp = $("cisco-input");
    const v = inp.value.trim().toLowerCase();
    if (!v) return;
    const match = SB_CHIPS.find((c) => c.toLowerCase().startsWith(v));
    if (match) inp.value = match + " ";
  };

  $("btn-cisco-mode-sandbox").addEventListener("click", openSandbox);

  $("cisco-form").addEventListener("submit", (e) => {
    if (!window.__ciscoSandboxActive) return;
    e.preventDefault();
    const inp = $("cisco-input");
    const raw = inp.value.trim();
    if (!raw) return;
    const log = $("cisco-log");
    if (raw.toLowerCase() === "clear" || raw.toLowerCase() === "cls") {
      log.innerHTML = `<div class="log-line-sys">Ekran temizlendi.</div>`;
      inp.value = "";
      return;
    }
    const pBefore = sbPrompt();
    const res = execSandboxCmd(raw);
    log.innerHTML += `<div class="${res.ok ? "log-line-ok" : "log-line-cmd"}">${pBefore} ${raw}</div>`;
    if (res.out) {
      log.innerHTML += `<div class="${res.ok ? "log-line-out" : "log-line-err"}">${res.out}</div>`;
    }
    log.scrollTop = log.scrollHeight;
    $("cisco-prompt").textContent = sbPrompt();
    inp.value = "";
  });

  // =========================================================================
  // 3) SUBNETTING & WILDCARD ATÖLYESİ (ÖĞREN + HESAPLA + ALIŞTIRMA)
  // =========================================================================
  const COMMON_CIDRS = [24, 25, 26, 27, 28, 29, 30, 16];

  function ipToInt(ip) {
    const p = ip.split(".").map(Number);
    if (p.length !== 4 || p.some((n) => isNaN(n) || n < 0 || n > 255)) return null;
    return (((p[0] << 24) >>> 0) + (p[1] << 16) + (p[2] << 8) + p[3]) >>> 0;
  }

  function intToIp(n) {
    return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
  }

  function calcSubnet(ipStr, cidr) {
    const ipInt = ipToInt(ipStr);
    if (ipInt === null || isNaN(cidr) || cidr < 8 || cidr > 30) return null;
    const maskInt = cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;
    const wildInt = (~maskInt) >>> 0;
    const netInt = (ipInt & maskInt) >>> 0;
    const bcastInt = (netInt | wildInt) >>> 0;
    const totalIps = Math.pow(2, 32 - cidr);
    const usable = Math.max(0, totalIps - 2);
    const lastMaskOctet = maskInt & 255;
    const blockSize = cidr >= 24 ? 256 - lastMaskOctet : Math.pow(2, 24 - cidr);
    return {
      cidr,
      mask: intToIp(maskInt),
      wildcard: intToIp(wildInt),
      network: intToIp(netInt),
      firstHost: intToIp((netInt + 1) >>> 0),
      lastHost: intToIp((bcastInt - 1) >>> 0),
      broadcast: intToIp(bcastInt),
      totalIps,
      usable,
      blockSize
    };
  }

  function renderSubnetResult(ipCidrStr) {
    const [ipPart, cidrPart] = ipCidrStr.trim().split("/");
    const res = calcSubnet(ipPart || "192.168.5.70", Number(cidrPart));
    const box = $("sub-calc-result");
    if (!res) {
      box.innerHTML = `<div class="bad">Geçersiz format! Örnek: 192.168.5.70/26</div>`;
      return;
    }
    box.innerHTML = `
      <div class="sub-row"><span>Subnet Mask (/${res.cidr})</span><b>${res.mask}</b></div>
      <div class="sub-row"><span>EIGRP/OSPF Wildcard</span><b>${res.wildcard}</b></div>
      <div class="sub-formula">↳ Hesap: 255.255.255.255 - ${res.mask} = ${res.wildcard}</div>
      <div class="sub-row"><span>Network (Ağ) Adresi</span><b>${res.network}/${res.cidr}</b></div>
      <div class="sub-row"><span>İlk Kullanılabilir IP</span><b>${res.firstHost}</b></div>
      <div class="sub-row"><span>Son Kullanılabilir IP</span><b>${res.lastHost}</b></div>
      <div class="sub-row"><span>Broadcast Adresi</span><b>${res.broadcast}</b></div>
      <div class="sub-row"><span>Kullanılabilir Host</span><b>${res.usable} cihaz</b></div>
      <div class="sub-formula">↳ Formül: 2^(32 - ${res.cidr}) - 2 = ${res.totalIps} - 2 = ${res.usable} | Blok Boyutu: ${res.blockSize}</div>
    `;
  }

  function renderCidrChips(activeCidr = 26) {
    const wrap = $("sub-cidr-chips");
    wrap.innerHTML = "";
    COMMON_CIDRS.forEach((c) => {
      const b = document.createElement("button");
      b.className = "sub-cidr-btn" + (c === activeCidr ? " active" : "");
      b.textContent = `/${c}`;
      b.addEventListener("click", () => {
        const curIp = ($("sub-ip-input").value.split("/")[0] || "192.168.5.70").trim();
        $("sub-ip-input").value = `${curIp}/${c}`;
        renderCidrChips(c);
        renderSubnetResult(`${curIp}/${c}`);
      });
      wrap.appendChild(b);
    });
  }

  // Subnet Pratik Üretici
  let subOk = 0, subBad = 0;
  function nextSubnetDrill() {
    const cidrs = [24, 25, 26, 27, 28, 29, 30];
    const c = cidrs[Math.floor(Math.random() * cidrs.length)];
    const randHost = Math.floor(Math.random() * 220) + 10;
    const ip = `192.168.10.${randHost}`;
    const info = calcSubnet(ip, c);
    const kind = Math.floor(Math.random() * 4); // 0: wildcard, 1: mask, 2: usable host, 3: network

    let qText = "", correct = "", exp = "", pool = [];
    if (kind === 0) {
      qText = `/${c} (${info.mask}) ağı için EIGRP/OSPF Wildcard Maskesi nedir?`;
      correct = info.wildcard;
      exp = `255.255.255.255 - ${info.mask} = ${info.wildcard}`;
      pool = ["0.0.0.255", "0.0.0.127", "0.0.0.63", "0.0.0.31", "0.0.0.15", "0.0.0.7", "0.0.0.3"];
    } else if (kind === 1) {
      qText = `/${c} önekinin Subnet Mask karşılığı nedir?`;
      correct = info.mask;
      exp = `/${c} için son oktette ${c - 24} adet '1' biti bulunur → ${info.mask}`;
      pool = ["255.255.255.0", "255.255.255.128", "255.255.255.192", "255.255.255.224", "255.255.255.240", "255.255.255.248", "255.255.255.252"];
    } else if (kind === 2) {
      qText = `/${c} alt ağında en fazla kaç adet KULLANILABİLİR host IP adresi vardır?`;
      correct = String(info.usable);
      exp = `2^(32 - ${c}) - 2 = ${info.totalIps} - 2 = ${info.usable} (Network ve Broadcast çıkarılır).`;
      pool = ["254", "126", "62", "30", "14", "6", "2"];
    } else {
      qText = `${ip}/${c} IP adresinin bağlı olduğu Network (Ağ) adresi nedir?`;
      correct = info.network;
      exp = `/${c} için blok boyutu ${info.blockSize}'dir. ${randHost} sayısının içine düştüğü ${info.blockSize} katı = ${info.network}.`;
      const wrongs = new Set([correct]);
      while (wrongs.size < 4) {
        const fake = Math.floor(Math.random() * 4) * info.blockSize;
        if (fake < 256) wrongs.add(`192.168.10.${fake}`);
        else wrongs.add(`192.168.10.${Math.floor(Math.random() * 200)}`);
      }
      pool = Array.from(wrongs);
    }

    const distractors = shuffleArr(pool.filter((x) => x !== correct)).slice(0, 3);
    const opts = shuffleArr([correct, ...distractors]);

    $("sub-q-text").textContent = qText;
    $("sub-exp").classList.add("hidden");
    $("btn-sub-next").classList.add("hidden");
    const optWrap = $("sub-options");
    optWrap.innerHTML = "";
    const letters = ["A", "B", "C", "D"];

    opts.forEach((opt, idx) => {
      const b = document.createElement("button");
      b.className = "option-btn";
      b.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${opt}</span>`;
      b.addEventListener("click", () => {
        const all = optWrap.querySelectorAll(".option-btn");
        all.forEach((el, i) => {
          el.disabled = true;
          if (opts[i] === correct) el.classList.add("correct");
          if (i === idx && opt !== correct) el.classList.add("wrong");
        });
        if (opt === correct) subOk++; else subBad++;
        $("sub-ok").textContent = subOk;
        $("sub-bad").textContent = subBad;
        $("sub-exp-text").textContent = exp;
        $("sub-exp").classList.remove("hidden");
        $("btn-sub-next").classList.remove("hidden");
      });
      optWrap.appendChild(b);
    });
  }

  $("btn-subnet-mode").addEventListener("click", () => {
    window.AppBridge.setTitle("Subnet & Wildcard");
    window.AppBridge.showScreen("subnet");
    renderCidrChips(26);
    renderSubnetResult($("sub-ip-input").value);
  });

  $("btn-sub-calc").addEventListener("click", () => renderSubnetResult($("sub-ip-input").value));
  $("btn-sub-learn").addEventListener("click", () => {
    $("btn-sub-learn").classList.add("active");
    $("btn-sub-drill").classList.remove("active");
    $("sub-panel-learn").classList.remove("hidden");
    $("sub-panel-drill").classList.add("hidden");
  });
  $("btn-sub-drill").addEventListener("click", () => {
    $("btn-sub-drill").classList.add("active");
    $("btn-sub-learn").classList.remove("active");
    $("sub-panel-drill").classList.remove("hidden");
    $("sub-panel-learn").classList.add("hidden");
    nextSubnetDrill();
  });
  $("btn-sub-next").addEventListener("click", nextSubnetDrill);
})();
