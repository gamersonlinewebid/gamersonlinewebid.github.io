(function () {
  'use strict';

  var STORAGE_KEY = 'qt_lang';
  var UI = {
    id: {
      navTop: 'Top', navOriginal: 'Original', navCurated: 'Curated', navNetworking: 'Networking', navWindows: 'Windows',
      navLinux: 'Linux', navWebsite: 'Website', navSecurity: 'Security', navInfrastructure: 'Infrastructure', navFinance: 'Finance', navTools: 'Tools', navGame: 'Game',
      quickTools: 'Quick Tools', techHome: 'Tech Home', technologyDesk: 'Technology Desk', tagline: 'Technology · Networking · Software · Game',
      leadKicker: 'Kurasi · AI · Dec 8, 2026', leadTitle: 'Google Nano Banana 3 bisa mencocokkan gaya kustom',
      leadDek: 'Google menyebut experience image-generation terbaru bisa membuat custom style + perubahan sederhana. Yang penting output quality + kontrol + privacy + licensing + verifikasi, bukan hype.',
      leadBody: 'Ini kurasi laporan, bukan test independent. Artikel original memuat checklist konsistensi + hallucination + copyright + attribution + commercial use + source rights + private data.',
      leadMore: 'Baca analisis →', mostUseful: 'Paling berguna', originalTitle: 'Artikel teknis original', originalCount: '<strong>164 artikel original</strong> + verification + rollback',
      curatedTitle: 'Update kurasi', curatedSubtitle: '67 curated update terkurasi · sumber dicek · analisis original · keterbatasan', sponsoredTitle: 'Sponsored', sponsoredSubtitle: 'Ads + penawaran sponsored · Adsterra',
      originalCardFooter: 'Original', curatedCardFooter: 'Curated', read: 'Baca', sourceChecked: 'Sumber dicek', openQuickTools: 'Buka Quick Tools'












    },
    en: {
      navTop: 'Top', navOriginal: 'Original', navCurated: 'Curated', navNetworking: 'Networking', navWindows: 'Windows',
      navLinux: 'Linux', navWebsite: 'Website', navSecurity: 'Security', navInfrastructure: 'Infrastructure', navFinance: 'Finance', navTools: 'Tools', navGame: 'Game',
      quickTools: 'Quick Tools', techHome: 'Tech Home', technologyDesk: 'Technology Desk', tagline: 'Technology · Networking · Software · Game',
      leadKicker: 'Curated · AI · Dec 8, 2026', leadTitle: 'Google’s Nano Banana 3 can match a custom style',
      leadDek: 'Google says its updated image-generation experience can create a reusable custom style and simpler tweaks. What matters now is output quality, control, privacy, licensing, and verification—not the hype.',
      leadBody: 'This is a curated reading of reports, not an independent test. The original article lists practical checks for consistency, hallucination, copyright, attribution, commercial use, source rights, and private data.',
      leadMore: 'Read analysis →', mostUseful: 'Most useful', originalTitle: 'Original technical guides', originalCount: '<strong>164 original articles</strong> + verification + rollback',
      curatedTitle: 'Curated update', curatedSubtitle: '67 curated updates · public sources checked · original analysis · limitations', sponsoredTitle: 'Sponsored', sponsoredSubtitle: 'Ads + sponsored offers · Adsterra',
      originalCardFooter: 'Original', curatedCardFooter: 'Curated', read: 'Read', sourceChecked: 'Source checked', openQuickTools: 'Open Quick Tools'
    }
  };

  var ARTICLE_TITLES = {
    id: {
      '/tech/original-2026-12-19-01.html': 'Cara mount USB flash drive di Linux + fstab + unmount aman',
      '/tech/original-2026-12-19-02.html': 'Lupa password root MySQL atau MariaDB? Reset aman + verifikasi akses',
      '/tech/original-2026-12-19-03.html': 'Disk mau mati? Cek SMART dengan smartctl sebelum kehilangan data',
      '/tech/original-2026-12-19-04.html': 'Cara cek aplikasi pemakai port di Windows + netstat + Get-NetTCPConnection',
      '/tech/original-2026-12-19-05.html': 'Jam Windows meleset? Sinkronkan dengan w32tm + verifikasi sumber NTP',
      '/tech/original-2026-12-19-06.html': 'Backup file Windows dengan robocopy + /L uji kering + log + restore',
      '/tech/original-2026-12-19-07.html': 'SSD Linux: cek dukungan TRIM + fstrim.timer + verifikasi discard',
      '/tech/original-2026-12-19-08.html': 'Disk Docker penuh? Cek docker system df lalu prune sejauh yang aman',
      '/tech/original-2026-12-19-09.html': 'Batasi memori service systemd dengan MemoryMax + verifikasi dari OOM',
      '/tech/original-2026-12-19-10.html': 'Restore point Windows sebelum update: Checkpoint-Computer + verifikasi',
      '/tech/original-2026-12-18-01.html': 'Cara membersihkan cache DNS Windows + flushdns + pengecekan resolver',
      '/tech/original-2026-12-18-02.html': 'Cara mengonfigurasi Git global user + email + signature + identitas',
      '/tech/original-2026-12-18-03.html': 'Cara setup Node.js LTS + npm global + nvm + versi manager',
      '/tech/original-2026-12-18-04.html': 'Cara backup dan restore PostgreSQL + pg_dump + pg_restore + verify',
      '/tech/original-2026-12-18-05.html': 'Cara mengoptimalkan gambar website + lossless + lossy + WebP + PNG',
      '/tech/original-2026-12-18-06.html': 'Cara setting Apache virtual host + document root + server alias + rewrite',
      '/tech/original-2026-12-18-07.html': 'Cara troubleshoot memory Linux + free + top + htop + swap + analysis',
      '/tech/original-2026-12-18-08.html': 'cara migrate database MySQL ke MariaDB + dump + restore + check',
      '/tech/original-2026-12-18-09.html': 'Cara secure PHP configuration + open_basedir + disable_functions + permissions',
      '/tech/original-2026-12-18-10.html': 'Cara monitoring server dengan htop + iftop + nethogs + real-time analysis',
      '/tech/curated-2026-12-18-01.html': 'Update keamanan Cloudflare Desember 2026 + CVE + patch recommendations',
      '/tech/curated-2026-12-18-02.html': 'Rilis Node.js 22 LTS + fitur baru + perbaikan performa',
      '/tech/curated-2026-12-19-01.html': 'Node.js 26.15.1: patch kritis JSON.parse + upgrade aman',
      '/tech/curated-2026-12-19-02.html': 'Workers OIDC bindings: cloud tanpa API key statis',
      '/tech/original-2026-12-20-01.html': 'tmux: sesi SSH tetap hidup saat koneksi putus + reattach aman',
      '/tech/original-2026-12-20-02.html': 'Windows rusak? Urutannya: DISM /RestoreHealth dulu, baru sfc /scannow',
      '/tech/original-2026-12-20-03.html': 'dig +trace: ikuti jalur delegasi DNS dari root sampai authoritative',
      '/tech/original-2026-12-20-04.html': 'ProxyJump: lewati bastion dengan satu SSH, tanpa VPN',
      '/tech/original-2026-12-20-05.html': 'certbot renew --dry-run: buktikan perpanjangan TLS sebelum expired',
      '/tech/original-2026-12-20-06.html': 'rsync --link-dest: snapshot backup hemat disk dengan hardlink',
      '/tech/original-2026-12-20-07.html': 'Cron tidak jalan? Baca log, PATH, dan cegah job tumpang tindih',
      '/tech/original-2026-12-20-08.html': 'Folder kerja bersama: setgid + ACL default, tanpa chmod 777',
      '/tech/original-2026-12-20-09.html': 'git bisect: temukan commit pertama yang merusak, otomatis',
      '/tech/original-2026-12-20-10.html': 'Audit izin file rahasia: SSH key, .env, AWS, kubeconfig',
      '/tech/curated-2026-12-20-01.html': 'RPKI outage dan BGP: kenapa validator harus gagal terbuka',
      '/tech/curated-2026-12-20-02.html': 'PgBouncer 1.26.2: belasan CVE di jalur login, upgrade sekarang',
      '/tech/original-2026-12-21-01.html': 'Tambah swap di Linux dengan swapfile: aktifkan, permanen, dan verifikasi',
      '/tech/original-2026-12-21-02.html': 'chkdsk atau Repair-Volume: cek disk Windows tanpa langsung mematikan sistem',
      '/tech/original-2026-12-21-03.html': 'tcpdump secukupnya: ambil sampel paket sebagai bukti, bukan tebakan',
      '/tech/original-2026-12-21-04.html': 'ssh-copy-id dengan aman: kunci baru, opsi batas, dan uji sebelum menutup akses lama',
      '/tech/original-2026-12-21-05.html': 'CSP report-only: pasang kebijakan keamanan tanpa mematikan situs',
      '/tech/original-2026-12-21-06.html': 'mysqldump konsisten tanpa lock: --single-transaction + uji restore',
      '/tech/original-2026-12-21-07.html': 'Jejak login SSH: last, lastb, dan log auth tanpa menebak',
      '/tech/original-2026-12-21-08.html': 'umask: kenapa file baru jadi 644 atau 600, dan cara mengaturnya permanen',
      '/tech/original-2026-12-21-09.html': 'git clean -ndx: lihat file tak terlacak sebelum satu pun terhapus',
      '/tech/original-2026-12-21-10.html': 'Enkripsi file sebelum upload backup dengan gpg --symmetric',
      '/tech/curated-2026-12-21-01.html': 'RPKI outage dan BGP: kenapa validator harus gagal terbuka',
      '/tech/curated-2026-12-21-02.html': 'Patroni 5.0.0: upgrade semua member dulu sebelum memakai fitur baru',
      '/tech/finance-brief-2026-12-23.html': 'Finance Brief 23 Desember 2026: emas, IHSG, saham, BTC',
      '/tech/original-2026-12-23-01.html': 'find -print0 + xargs -0: aman untuk nama file berisi spasi',
      '/tech/original-2026-12-23-02.html': 'ip route get: cek antarmuka dan IP sumber yang benar-benar dipakai',
      '/tech/original-2026-12-23-03.html': 'ControlMaster: satu koneksi SSH untuk banyak perintah cepat',
      '/tech/original-2026-12-23-04.html': 'Cache-Control immutable: cache setahun untuk aset ber-hash',
      '/tech/original-2026-12-23-05.html': 'tar --listed-incremental: backup bertingkat tanpa salin ulang',
      '/tech/original-2026-12-23-06.html': 'journalctl -o json + jq: audit log tanpa scroll manual',
      '/tech/original-2026-12-23-07.html': 'Sticky bit (+t): kenapa /tmp aman dan folder bersama butuh ini',
      '/tech/original-2026-12-23-08.html': 'git rerere: konflik yang sama tidak perlu diselesaikan dua kali',
      '/tech/original-2026-12-23-09.html': 'curl --pinnedpubkey: kunci sertifikat server untuk skrip otomatis',
      '/tech/original-2026-12-23-10.html': 'Optimize-Volume Windows: defrag HDD, retrim SSD, jangan tertukar',
      '/tech/curated-2026-12-23-01.html': 'Pgpool-II 4.8.0: pooling PostgreSQL dengan parser PG19 dan reload SSL',
      '/tech/curated-2026-12-23-02.html': 'pg_statviz 1.3: analisis lock wait PostgreSQL 19 tanpa restart',
      '/tech/original-2026-12-24-01.html': 'lsof +L1: cari file terhapus yang masih memegang ruang disk',
      '/tech/original-2026-12-24-02.html': 'ip neigh: baca tabel tetangga untuk memeriksa gateway dan host tujuan',
      '/tech/original-2026-12-24-03.html': 'systemd-analyze calendar: validasi OnCalendar sebelum memasang timer',
      '/tech/original-2026-12-24-04.html': 'systemctl list-timers: cek jadwal, timer mati, dan yang gagal',
      '/tech/original-2026-12-24-05.html': 'findmnt --verify: validasi fstab sebelum reboot',
      '/tech/original-2026-12-24-06.html': 'git bundle: backup satu repo jadi satu file lalu verifikasi',
      '/tech/original-2026-12-24-07.html': 'bash -n: cek sintaks skrip sebelum dijalankan atau masuk cron',
      '/tech/original-2026-12-24-08.html': 'timeout: batasi waktu perintah agar skrip tidak menggantung',
      '/tech/original-2026-12-24-09.html': 'tar --diff: bandingkan isi arsip dengan direktori tanpa ekstrak',
      '/tech/original-2026-12-24-10.html': 'gpg --detach-sign --armor: tanda tangan rilis terpisah dan verifikasinya',
      '/tech/curated-2026-12-24-01.html': 'Cloudflare Autonomous WAF: telemetri pola dan rekomendasi rule di closed beta',
      '/tech/curated-2026-12-24-02.html': 'pg_parallel_bulkload: pemuat massal paralel untuk PostgreSQL 18',
      '/tech/original-2026-12-25-01.html': 'ip -br addr: baca antarmuka dan alamat IP dalam satu layar',
      '/tech/original-2026-12-25-02.html': 'systemctl show: baca properti unit saat status saja tidak cukup',
      '/tech/original-2026-12-25-03.html': 'git grep: cari teks di semua revisi tanpa menyentuh file kerja',
      '/tech/original-2026-12-25-04.html': 'nc -vz: tes port terbuka atau tertutup dalam hitungan detik',
      '/tech/original-2026-12-25-05.html': 'curl -w: pisahkan waktu DNS, TLS, dan TTFB saat website terasa lambat',
      '/tech/original-2026-12-25-06.html': 'vmstat: baca CPU, memori, dan I/O dari satu tabel ringkas',
      '/tech/original-2026-12-25-07.html': 'hostnamectl: cek hostname statis, transient, dan identitas mesin',
      '/tech/original-2026-12-25-08.html': 'pstree -p: temukan proses induk sebelum mematikan proses anak',
      '/tech/original-2026-12-25-09.html': 'systeminfo: kumpulkan info dasar Windows untuk laporan support',
      '/tech/original-2026-12-25-10.html': 'Get-ScheduledTask: daftar tugas terjadwal dan cek yang berhenti jalan',
      '/tech/curated-2026-12-25-01.html': 'gRPC di Cloudflare Workers: API streaming langsung di edge',
      '/tech/curated-2026-12-25-02.html': 'Export database SQLite Durable Object untuk debugging lokal',
      '/tech/curated-2026-12-25-03.html': 'Cloudflare Observability lebih cepat: query lebih jarang timeout',
      '/tech/curated-2026-12-25-04.html': 'Secret scanning GitHub tambah detektor CrowdStrike dan GoDaddy',
      '/tech/curated-2026-12-25-05.html': 'pg_yaap 0.0.5: mesin OLAP vektor independen untuk PostgreSQL 18',
      '/tech/wifi-tidak-konek.html': 'Cara memperbaiki Wi-Fi tidak konek + test ping, IP & DNS',
      '/tech/dns-dhcp.html': 'DNS vs DHCP + cara reset DNS aman',
      '/tech/screenshot-error-windows.html': 'Cara screenshot error Windows + membaca pesan error',
      '/tech/cloudflare-website-403-404-500.html': 'Cloudflare website error 403 / 404 / 500 + cara debug',
      '/tech/backup-website-database.html': 'Cara backup website + database sebelum update',
      '/tech/ssh-key-git-clone.html': 'Cara pakai SSH key Git clone tanpa password',
      '/tech/log-aplikasi-error-pertama.html': 'Cara membaca log aplikasi + mencari error pertama',
      '/tech/linux-permission-file-folder.html': 'Linux chmod / chown permission file folder website',
      '/tech/backup-restore-htaccess.html': 'Cara backup + restore .htaccess + merge header aman',
      '/tech/password-manager.html': 'Cara memilih + menggunakan password manager',
      '/tech/curated-tech-update-2026-12-08.html': 'Curated Tech Update — Nano Banana 3 custom style',
      '/tech/curated-infrastructure-security-update-2026-12-08.html': 'Curated Infrastructure + Security Update',

      '/tech/windows-11-slow-pc.html': 'Cara memperbaiki Windows 11 lambat',
      '/tech/windows-11-disk-cleanup.html': 'Cara membersihkan disk Windows 11 aman',
      '/tech/linux-disk-space-cleanup.html': 'Cara membersihkan disk Linux + logs + cache',
      '/tech/git-common-errors.html': 'Cara memperbaiki error Git umum + push rejected + conflict',
      '/tech/website-slow-page-speed.html': 'Cara memperbaiki website lambat + Core Web Vitals LCP CLS INP',
      '/tech/cloudflare-cache-troubleshooting.html': 'Cara debug Cloudflare cache + purge aman',
      '/tech/email-account-security.html': 'Cara amankan akun email + phishing + recovery + 2FA',
      '/tech/wi-fi-slow-not-disconnected.html': 'Cara memperbaiki Wi-Fi lambat tapi tidak disconnect',
      '/tech/backup-cloud-storage-safety.html': 'Cara aman pakai cloud storage + backup + sync + sharing + restore',
      '/tech/browser-slow-extensions.html': 'Cara memperbaiki browser lambat + extension + cache + profile',
      '/tech/curated-data-center-update-2026-12-08.html': 'Curated Data Center Update — Coalition standards',
      '/tech/curated-cloudflare-agents-update-2026-12-08.html': 'Curated Cloudflare Agents Update — Pi + OpenCode',
      "/tech/original-2026-12-10-01.html": "SSH known_hosts + verifikasi fingerprint + recovery aman",
      "/tech/original-2026-12-10-02.html": "Windows Event Viewer + error pertama + disensor secret",
      "/tech/original-2026-12-10-03.html": "Linux inode habis + df -i + cleanup aman",
      "/tech/original-2026-12-10-04.html": "Cloudflare cache key + Vary + verifikasi purge",
      "/tech/original-2026-12-10-05.html": "SQLite backup + verify + restore drill",
      "/tech/original-2026-12-10-06.html": "Email SPF + DKIM + DMARC + checklist phishing",
      "/tech/original-2026-12-10-07.html": "Password reset + MFA recovery + akun kompromi checklist",
      "/tech/original-2026-12-10-08.html": "Diagnosis MTU + packet loss + jitter",
      "/tech/original-2026-12-10-09.html": "Log rotation + disensor secret + share log aman",
      "/tech/original-2026-12-10-10.html": "Robots + sitemap + canonical + checklist SEO aman",
      "/tech/curated-2026-12-10-01.html": "Curated Windows December 2026 security + Secure Boot + known issues",
      "/tech/curated-2026-12-10-02.html": "Curated Cloudflare Access public path overrides",
      "/tech/curated-2026-12-10-03.html": "Curated Cloudflare Gateway traffic profiles",
      "/tech/curated-2026-12-10-04.html": "Curated Cloudflare WAF emergency rules Dec 9",
      "/tech/curated-2026-12-10-05.html": "Curated Linux kernel Dec 6 releases + stable + longterm",
      "/tech/original-2026-12-11-01.html": "Cloudflare 522 + 524: diagnosis origin timeout tanpa tebak-tebakan",
      "/tech/original-2026-12-11-02.html": "journald membengkak: cek disk, vacuum, dan batas retensi yang aman",
      "/tech/original-2026-12-11-03.html": "Disk masih lega tetapi inode habis: cek df -i dan bersihkan file kecil dengan aman",
      "/tech/original-2026-12-11-04.html": "Commit hilang setelah reset? Pulihkan dengan git reflog sebelum GC",
      "/tech/original-2026-12-11-05.html": "SPF, DKIM, DMARC: cek record email tanpa merusak pengiriman",
      "/tech/original-2026-12-11-06.html": "Windows Firewall memblokir aplikasi: buat rule yang sempit dan bisa dibatalkan",
      "/tech/original-2026-12-11-07.html": "Core Web Vitals: membaca LCP, INP, dan CLS dengan data lapangan",
      "/tech/original-2026-12-11-08.html": "Backup cPanel: buat, verifikasi, dan uji restore tanpa menimpa situs live",
      "/tech/original-2026-12-11-09.html": "Hardening sshd_config: test dulu, reload kemudian, siapkan jalur rollback",
      "/tech/original-2026-12-11-10.html": "DNS TTL dan propagasi: kenapa record baru belum terlihat",
      "/tech/original-2026-12-11-11.html": "GitLab menyisipkan instruksi tersembunyi untuk agen AI: cek instance Anda",
      "/tech/original-2026-12-12-01.html": "TLS post-quantum di Cloudflare: ukur dulu pakai cf.tls_client_key_exchange_group sebelum block",
      "/tech/original-2026-12-12-02.html": "Origin Anda IIS? Cek CVE-2026-105519 dan rule WAF block 2026-12-11",
      "/tech/original-2026-12-12-03.html": "Kernel terinstal belum tentu kernel yang jalan: cek uname dan reboot pending",
      "/tech/original-2026-12-12-04.html": "Rotasi API token tanpa drama: buat yang baru, uji, baru revoke yang lama",
      "/tech/original-2026-12-12-05.html": "Website error TLS? Cek expiry, hostname, dan chain sertifikat sebelum menyalahkan origin",
      "/tech/original-2026-12-12-06.html": "Branch rules GitLab yang benar: merge Maintainer, push No one, force push mati",
      "/tech/original-2026-12-12-07.html": "Cek Secure Boot UEFI sebelum update Windows: Confirm-SecureBootUEFI",
      "/tech/original-2026-12-12-08.html": "pg_isready: exit code 0 sampai 3, dan alasan koneksi OK belum berarti query sehat",
      "/tech/original-2026-12-12-09.html": "rsync --dry-run dulu: trial run tanpa perubahan sebelum backup sungguhan",
      "/tech/original-2026-12-12-10.html": "Siapkan recovery 2FA Cloudflare sebelum kehilangannya: backup codes dan domain verification",
      "/tech/original-2026-12-13-01.html": "Audit HTTP security headers dengan curl: nosniff, HSTS, dan Referrer-Policy",
      "/tech/original-2026-12-13-02.html": "SSH gagal login? Baca ssh -vv per tahap: jaringan, host key, lalu autentikasi",
      "/tech/original-2026-12-13-03.html": "Boot Linux lambat? systemd-analyze blame dan critical-chain menunjukkan pelakunya",
      "/tech/original-2026-12-13-04.html": "git stash pop konflik: apply dulu, selesaikan marker, baru drop setelah teruji",
      "/tech/original-2026-12-13-05.html": "tar -tf dulu sebelum restore: lihat isi arsip, ekstrak ke staging, baru produksi",
      "/tech/original-2026-12-13-06.html": "Audit UFW dari output-nya: status verbose, default deny, dan daftar ALLOW saja",
      "/tech/original-2026-12-13-07.html": "Reverse DNS (PTR) dengan dig -x: nama balik yang harus cocok dua arah",
      "/tech/original-2026-12-13-08.html": "Kenali build Windows Anda: winver dan halaman release health sebelum troubleshooting update",
      "/tech/original-2026-12-13-09.html": "Hapus data situs Chrome per kategori: cookies dan site data terpisah dari password",
      "/tech/original-2026-12-13-10.html": "Audit redirect chain dengan curl -IL: paketkan http, https, dan www menjadi satu URL akhir",
      "/tech/original-2026-12-14-01.html": "Uji DNS-over-HTTPS dengan curl --doh-url: jalur resolver yang berbeda",
      "/tech/original-2026-12-14-02.html": "git worktree: banyak folder kerja dari satu repo tanpa clone berulang",
      "/tech/original-2026-12-14-03.html": "winget upgrade: lihat aplikasi usang lalu naikkan satu per satu atau sekaligus",
      "/tech/original-2026-12-14-04.html": "ssh-add -l dan -L: lihat identitas yang dibawa ssh-agent tanpa membuka private key",
      "/tech/original-2026-12-14-05.html": "rclone check sebelum sync: bandingkan sumber dan tujuan tanpa mengubah apa pun",
      "/tech/original-2026-12-14-06.html": "Periksa security.txt situsmu: Contact dan Expires pada /.well-known/security.txt",
      "/tech/original-2026-12-14-07.html": "mysqladmin ping dan status: bukti cepat server database menjawab dan bebannya",
      "/tech/original-2026-12-14-08.html": "Systemctl --failed: daftar unit yang gagal sejak boot dalam satu perintah",
      "/tech/original-2026-12-14-09.html": "Audit port mendengar dengan ss -tlnp: setiap soket harus bisa dijelaskan",
      "/tech/original-2026-12-14-10.html": "Journalctl prioritas: saring log err ke atas agar error pertama tidak tenggelam",
      "/tech/original-2026-12-15-01.html": "Timedatectl: periksa sinkronisasi jam NTP Linux sebelum menyalahkan log",
      "/tech/original-2026-12-15-02.html": "Get-MpComputerStatus: cek status Windows Defender dari PowerShell",
      "/tech/original-2026-12-15-03.html": "Git blame: melacak penulis terakhir tiap baris tanpa menuduh orang",
      "/tech/original-2026-12-15-04.html": "Curl --resolve: uji satu IP asal langsung dengan hostname tetap utuh",
      "/tech/original-2026-12-15-05.html": "Sha256sum -c: buktikan file unduhan utuh dengan checksum resminya",
      "/tech/original-2026-12-15-06.html": "Robots.txt: periksa aturan crawl situsmu di root domain",
      "/tech/original-2026-12-15-07.html": "PostgreSQL EXPLAIN: baca rencana query sebelum menyalahkan indeks",
      "/tech/original-2026-12-15-08.html": "Ssh -G: lihat konfigurasi SSH efektif setelah aturan Host dan Match",
      "/tech/original-2026-12-15-09.html": "Systemd-analyze security: skor eksposur hardening tiap unit layanan",
      "/tech/original-2026-12-15-10.html": "Git log graph: membaca riwayat cabang dan merge dalam satu garis",
      "/tech/original-2026-12-16-01.html": "powercfg /batteryreport: baca laporan baterai Windows sebelum vonis baterai rusak",
      "/tech/original-2026-12-16-02.html": "ss -tanp: lihat koneksi TCP yang benar-benar established dan proses pemiliknya",
      "/tech/original-2026-12-16-03.html": "Cek DNS over HTTPS dengan JSON API 1.1.1.1: bedakan jawaban resolver biasa dan terenkripsi",
      "/tech/original-2026-12-16-04.html": "git stash: simpan pekerjaan setengah jalan, lalu apply atau pop dengan sadar",
      "/tech/original-2026-12-16-05.html": "curl -I: baca header cache dan keamanan untuk bedakan masalah origin dari CDN",
      "/tech/original-2026-12-16-06.html": "wevtutil: ekspor log Event Viewer Windows untuk dibaca di mesin lain saat troubleshooting",
      "/tech/original-2026-12-16-07.html": "rsync --dry-run: pratinjau backup sebelum file apa pun benar-benar disalin",
      "/tech/original-2026-12-16-08.html": "about:support di Firefox: foto kondisi browser sebelum refresh yang aman",
      "/tech/original-2026-12-16-09.html": "fail2ban-client status: cek penjara ban SSH yang benar-benar aktif, bukan sekadar terinstal",
      "/tech/original-2026-12-16-10.html": "sqlite3 .backup: salin database yang aman saat WAL masih aktif, bukan sekadar cp file",
      "/tech/curated-2026-12-11-01.html": "Stream preview-first: preview muncul lebih cepat, bandwidth perlu dihitung",
      "/tech/curated-2026-12-11-02.html": "Satu caption generated per video: 409 saat minta bahasa lain",
      "/tech/curated-2026-12-11-03.html": "Artifacts GA dan masuk Workers Free: kuota Git storage yang perlu dihitung",
      "/tech/curated-2026-12-11-04.html": "Radar CVE insights + API: membaca EPSS tanpa panik",
      "/tech/curated-2026-12-11-05.html": "AI Gateway spend alert: ambang 50% dan 80% untuk kebijakan berbiaya",
      "/tech/curated-2026-12-11-06.html": "Search for Agents lewat API: dua langkah menghubungkan AI Search ke hostname",
      "/tech/curated-2026-12-12-01.html": "Clef 2 di Workers AI: model keputusan multimodal, 32 gambar per request",
      "/tech/curated-2026-12-12-02.html": "Grup TLS klien kini terbaca di Rulesets: nilai X25519MLKEM768 untuk post-quantum",
      "/tech/curated-2026-12-12-03.html": "WAF Emergency Release 2026-12-11: rule Block baru CVE-2026-105519 untuk IIS",
      "/tech/curated-2026-12-12-04.html": "CWS proxy 0.3.0: kredensial AWS SigV4A dan perubahan format log yang wajib diantisipasi",
      "/tech/curated-2026-12-12-05.html": "Pulihkan akses profil Cloudflare dengan verifikasi domain saat 2FA hilang",
      "/tech/curated-2026-12-13-01.html": "createAI menjawab keputusan Clef dengan ai.decision() di Agents SDK v0.35.1",
      "/tech/curated-2026-12-13-02.html": "Browser Run Quick Actions menolak request yang mustahil: 400 cepat, bukan timeout dua menit",
      "/tech/curated-2026-12-13-03.html": "security.txt dan security scans kini bisa dikelola dengan Terraform di Security Center",
      "/tech/curated-2026-12-13-04.html": "Clairic kini lebih cepat dan membaca sampai 32 gambar atau halaman PDF per request",
      "/tech/curated-2026-12-13-05.html": "Patch GitLab 19.6.3, 19.5.10, dan 19.4.12: self-managed disarankan upgrade segera",
      "/tech/curated-2026-12-14-01.html": "Cloudflare RUM kini bisa dimuat lewat Zaraz dengan persetujuan pengunjung",
      "/tech/curated-2026-12-14-02.html": "Snapshot Container Cloudflare kini bisa di-list, diambil, dan dihapus lewat API",
      "/tech/curated-2026-12-14-03.html": "Shell Container tanpa kunci SSH lewat cf containers ssh dan Wrangler",
      "/tech/curated-2026-12-14-04.html": "Cloudflare CLI cf 1.0 GA: satu CLI untuk manusia dan coding agent dengan dry-run",
      "/tech/curated-2026-12-14-05.html": "WAF Release 2026-12-09: deserialisasi ASP.NET naik ke Block, rule Atlassian digabung",
      "/tech/curated-2026-12-15-01.html": "Portal MCP Cloudflare kini meneruskan Skills over MCP ke klien",
      "/tech/curated-2026-12-15-02.html": "Watermark layar Browser Isolation masuk beta untuk melindungi data sensitif",
      "/tech/curated-2026-12-15-03.html": "Browser Run kini merender WebGL hanya pada sesi lab Chrome 159",
      "/tech/curated-2026-12-15-04.html": "Latency K2 Consume turun 19 persen pada p99 tanpa perubahan dari pengguna",
      "/tech/curated-2026-12-15-05.html": "DeepSeek V4.1 Flash 1214 kini tersedia di Workers AI dengan alias otomatis",
      "/tech/curated-2026-12-16-01.html": "Palworld 1.1: semua Tower Boss bisa direkrut jadi companion lewat misi samping",
      "/tech/curated-2026-12-16-02.html": "Spyro: A Realm Beyond dibuat dua tahun tanpa AI generatif menurut Toys for Bob",
      "/tech/curated-2026-12-16-03.html": "Lady Gaga berperan sebagai Aurelia Vanderoff di The Witcher 4",
      "/tech/curated-2026-12-16-04.html": "s&box, penerus Garry's Mod, gratis dimainkan lebih awal dari rencana",
      "/tech/curated-2026-12-16-05.html": "Steam Replay kembali: ringkasan jam main setahun termasuk game idle dan incremental",
      "/tech/curated-2026-12-16-06.html": "1047 Games bongkar kegagalan Splitgate 2: matchmaking kembali dan pelajaran tech debt",
      "/tech/curated-2026-12-16-07.html": "Kreatif Subnautica 2 siapkan rencana cerita A B C bila early access gagal enam bulan",
      "/tech/curated-2026-12-16-08.html": "Xbox Labs tulis ulang aplikasi PC di Rust, klaim muat 60 persen lebih cepat dan memori 70 persen lebih hemat",

      "/tech/original-2026-12-17-01.html": "OpenSSH 10.6: scp -R mulai diperingatkan, migrate sebelum dihapus",
      "/tech/original-2026-12-17-02.html": "sshd 10.6p2: workaround password auth bypass di sistem musl tanpa PAM",
      "/tech/original-2026-12-17-03.html": "nginx 1.31.11: patch lima CVE worker process, apa yang perlu dicek",
      "/tech/original-2026-12-17-04.html": "sshd WarnWeakCrypto: deteksi key agreement yang tidak post-quantum",
      "/tech/original-2026-12-17-05.html": "curl 8.24.0: NTLM dihapus dan fallback Common Name tak lagi dipakai",
      "/tech/original-2026-12-17-06.html": "Node.js LTS Desember 2026: pilih 26.15.0, 24.24.0, atau 22.24.0",
      "/tech/original-2026-12-17-07.html": "curl --retry dan Retry-After: hindari efek retry yang memperpanjang serangan server",
      "/tech/original-2026-12-17-08.html": "Python 3.15.3 dan 3.14.11: mana yang aman untuk produksi Desember 2026",
      "/tech/original-2026-12-17-09.html": "curl --hsts sekarang berlaku untuk ipfs:// dan ipns:// gateway",
      "/tech/original-2026-12-17-10.html": "OpenSSH 10.6: ssh-keygen hexdump untuk mendokumentasikan kunci tanpa membocorkan private key",
      "/tech/curated-2026-12-17-01.html": "OpenSSH 10.6p2: kenapa rilis kecil tetap penting",
      "/tech/curated-2026-12-17-02.html": "nginx 1.31.11: pelajaran dari lima CVE di worker process",
'/tech/original-2026-12-27-01.html': 'git check-ignore -v: temukan aturan yang menyembunyikan file',
      '/tech/original-2026-12-27-02.html': 'git fsck --unreachable: cari commit yatim sebelum objek dibersihkan',
      '/tech/original-2026-12-27-03.html': 'systemd-delta: temukan override unit yang mengubah layanan',
      '/tech/original-2026-12-27-04.html': 'logrotate --debug: uji konfigurasi rotasi tanpa mengubah log',
      '/tech/original-2026-12-27-05.html': 'winget export: buat inventaris aplikasi Windows sebelum migrasi',
      '/tech/original-2026-12-27-06.html': 'python -m pip check: temukan dependensi Python yang rusak',
      '/tech/original-2026-12-27-07.html': 'Get-AuthenticodeSignature: periksa tanda tangan file Windows',
      '/tech/original-2026-12-27-08.html': 'DevTools Network: lacak redirect dan cache tanpa menebak',
      '/tech/original-2026-12-27-09.html': 'Cloudflare Error 1010: bedakan blokir browser dari masalah server',
      '/tech/original-2026-12-27-10.html': 'nginx -T: baca konfigurasi aktif sebelum reload',
      '/tech/curated-2026-12-27-01.html': 'GitHub secret scanning menambah detektor Anthropic dan Baseten',
      '/tech/curated-2026-12-27-02.html': 'Copilot JetBrains: trigger cron masuk preview automations',
      '/tech/curated-2026-12-27-03.html': 'Cloudflare Origin Range Requests: batas cache 200 GB untuk Enterprise',
      '/tech/curated-2026-12-27-04.html': 'Cloudflare Rules dapat melaporkan TLS post-quantum ke origin',
      '/tech/curated-2026-12-27-05.html': 'Kernel.org perbarui rilis kernel 7.3.11 dan 6.18.71',












      '/tech/curated-2026-12-28-01.html': 'Public monitoring menambah deteksi pola generik',
      '/tech/curated-2026-12-28-02.html': 'Autonomous WAF: pola serangan AI dini',
      '/tech/original-2026-12-28-01.html': 'timedatectl status: periksa waktu, RTC, dan sinkronisasi',
      '/tech/original-2026-12-28-02.html': 'journalctl -p err: tampilkan prioritas pesan',
      '/tech/original-2026-12-28-03.html': 'df -h: baca penggunaan disk',
      '/tech/original-2026-12-28-04.html': 'winget list: daftar paket terpasang',
      '/tech/original-2026-12-28-05.html': 'git clean -n: lihat file yang akan dihapus',
      '/tech/original-2026-12-28-06.html': 'git diff --check: cari masalah diff',
      '/tech/original-2026-12-28-07.html': 'curl -I: uji header HTTP tanpa body',
      '/tech/original-2026-12-28-08.html': 'find -mtime: cari file lama',
      '/tech/original-2026-12-28-09.html': 'stat -c: baca metadata file',
      '/tech/original-2026-12-28-10.html': 'systemctl is-active: periksa status layanan',
    },
    en: {
      '/tech/original-2026-12-19-01.html': 'How to mount a USB flash drive on Linux + fstab + safe unmount',
      '/tech/original-2026-12-19-02.html': 'Forgot MySQL or MariaDB root password? Safe reset + access verification',
      '/tech/original-2026-12-19-03.html': 'Disk dying? Check SMART with smartctl before losing data',
      '/tech/original-2026-12-19-04.html': 'How to find which app is using a port on Windows + netstat + Get-NetTCPConnection',
      '/tech/original-2026-12-19-05.html': 'Windows clock off? Sync with w32tm + verify the NTP source',
      '/tech/original-2026-12-19-06.html': 'Back up Windows files with robocopy + /L dry run + log + restore',
      '/tech/original-2026-12-19-07.html': 'Linux SSD: check TRIM support + fstrim.timer + verify discard',
      '/tech/original-2026-12-19-08.html': 'Docker disk full? Read docker system df then prune safely',
      '/tech/original-2026-12-19-09.html': 'Cap systemd service memory with MemoryMax + verify from OOM',
      '/tech/original-2026-12-19-10.html': 'Windows restore point before updates: Checkpoint-Computer + verify',
      '/tech/original-2026-12-18-01.html': 'How to clear Windows DNS cache + flushdns + resolver check',
      '/tech/original-2026-12-18-02.html': 'How to configure Git global user + email + signature + identity',
      '/tech/original-2026-12-18-03.html': 'How to setup Node.js LTS + npm global + nvm + version manager',
      '/tech/original-2026-12-18-04.html': 'How to backup and restore PostgreSQL + pg_dump + pg_restore + verify',
      '/tech/original-2026-12-18-05.html': 'How to optimize website images + lossless + lossy + WebP + PNG',
      '/tech/original-2026-12-18-06.html': 'How to set Apache virtual host + document root + server alias + rewrite',
      '/tech/original-2026-12-18-07.html': 'How to troubleshoot Linux memory + free + top + htop + swap + analysis',
      '/tech/original-2026-12-18-08.html': 'How to migrate database MySQL to MariaDB + dump + restore + check',
      '/tech/original-2026-12-18-09.html': 'How to secure PHP configuration + open_basedir + disable_functions + permissions',
      '/tech/original-2026-12-18-10.html': 'How to monitor server with htop + iftop + nethogs + real-time analysis',
      '/tech/curated-2026-12-18-01.html': 'Cloudflare security update December 2026 + CVE + patch recommendations',
      '/tech/curated-2026-12-18-02.html': 'Node.js 22 LTS release + new features + performance improvement',
      '/tech/curated-2026-12-19-01.html': 'Node.js 26.15.1: critical JSON.parse patch + safe upgrade',
      '/tech/curated-2026-12-19-02.html': 'Workers OIDC bindings: cloud access without static API keys',
      '/tech/original-2026-12-20-01.html': 'tmux: keep an SSH session alive after disconnect + safe reattach',
      '/tech/original-2026-12-20-02.html': 'Windows broken? DISM /RestoreHealth first, then sfc /scannow',
      '/tech/original-2026-12-20-03.html': 'dig +trace: follow DNS delegation from root to authoritative',
      '/tech/original-2026-12-20-04.html': 'ProxyJump: hop through a bastion with one SSH command, no VPN',
      '/tech/original-2026-12-20-05.html': 'certbot renew --dry-run: prove TLS renewal before expiry',
      '/tech/original-2026-12-20-06.html': 'rsync --link-dest: disk-efficient snapshot backups with hardlinks',
      '/tech/original-2026-12-20-07.html': 'Cron not running? Read logs, fix PATH, prevent overlapping jobs',
      '/tech/original-2026-12-20-08.html': 'Shared work folder: setgid + default ACL instead of chmod 777',
      '/tech/original-2026-12-20-09.html': 'git bisect: find the first broken commit automatically',
      '/tech/original-2026-12-20-10.html': 'Audit secret file permissions: SSH keys, .env, AWS, kubeconfig',
      '/tech/curated-2026-12-20-01.html': 'RPKI outage and BGP: why validators must fail open',
      '/tech/curated-2026-12-20-02.html': 'PgBouncer 1.26.2: a dozen CVEs on the login path, upgrade now',
      '/tech/original-2026-12-21-01.html': 'Add swap on Linux with a swapfile: enable, persist, verify',
      '/tech/original-2026-12-21-02.html': 'chkdsk or Repair-Volume: check a Windows disk without taking the system down',
      '/tech/original-2026-12-21-03.html': 'tcpdump, just enough: packet samples as evidence, not guesses',
      '/tech/original-2026-12-21-04.html': 'ssh-copy-id the safe way: new key, restrictions, test before closing old access',
      '/tech/original-2026-12-21-05.html': 'CSP report-only: ship a security policy without breaking the site',
      '/tech/original-2026-12-21-06.html': 'Consistent mysqldump without locks: --single-transaction + restore test',
      '/tech/original-2026-12-21-07.html': 'SSH login trail: last, lastb, and auth logs without guessing',
      '/tech/original-2026-12-21-08.html': 'umask: why new files become 644 or 600, and how to set it permanently',
      '/tech/original-2026-12-21-09.html': 'git clean -ndx: see untracked files before anything is deleted',
      '/tech/original-2026-12-21-10.html': 'Encrypt backup files before upload with gpg --symmetric',
      '/tech/curated-2026-12-21-01.html': 'RPKI outage and BGP: why validators must fail open',
      '/tech/curated-2026-12-21-02.html': 'Patroni 5.0.0: upgrade every member before using new features',
      '/tech/finance-brief-2026-12-23.html': 'Finance Brief December 23, 2026: gold, IHSG, stocks, BTC',
      '/tech/original-2026-12-23-01.html': 'find -print0 + xargs -0: safe for filenames with spaces',
      '/tech/original-2026-12-23-02.html': 'ip route get: check the interface and source IP actually used',
      '/tech/original-2026-12-23-03.html': 'ControlMaster: one SSH connection for many fast commands',
      '/tech/original-2026-12-23-04.html': 'Cache-Control immutable: one-year cache for hashed assets',
      '/tech/original-2026-12-23-05.html': 'tar --listed-incremental: tiered backups without copying it all',
      '/tech/original-2026-12-23-06.html': 'journalctl -o json + jq: audit logs without manual scrolling',
      '/tech/original-2026-12-23-07.html': 'Sticky bit (+t): why /tmp is safe and shared folders need it',
      '/tech/original-2026-12-23-08.html': 'git rerere: resolve the same conflict only once',
      '/tech/original-2026-12-23-09.html': 'curl --pinnedpubkey: pin the server key in automation scripts',
      '/tech/original-2026-12-23-10.html': 'Optimize-Volume on Windows: defrag HDD, retrim SSD, never mix',
      '/tech/curated-2026-12-23-01.html': 'Pgpool-II 4.8.0: PostgreSQL pooling with the PG19 parser and SSL reload',
      '/tech/curated-2026-12-23-02.html': 'pg_statviz 1.3: PostgreSQL 19 lock wait analysis without a restart',
      '/tech/original-2026-12-24-01.html': 'lsof +L1: find deleted files still holding disk space',
      '/tech/original-2026-12-24-02.html': 'ip neigh: read the neighbor table to check gateway and hosts',
      '/tech/original-2026-12-24-03.html': 'systemd-analyze calendar: validate OnCalendar before installing a timer',
      '/tech/original-2026-12-24-04.html': 'systemctl list-timers: check schedules, inactive timers, and failures',
      '/tech/original-2026-12-24-05.html': 'findmnt --verify: validate fstab before rebooting',
      '/tech/original-2026-12-24-06.html': 'git bundle: back up a repository into one file and verify it',
      '/tech/original-2026-12-24-07.html': 'bash -n: check script syntax before running or scheduling it',
      '/tech/original-2026-12-24-08.html': 'timeout: limit command runtime so scripts do not hang forever',
      '/tech/original-2026-12-24-09.html': 'tar --diff: compare an archive with a directory without extracting',
      '/tech/original-2026-12-24-10.html': 'gpg --detach-sign --armor: detached release signatures and verification',
      '/tech/curated-2026-12-24-01.html': 'Cloudflare Autonomous WAF: pattern telemetry and rule recommendations in closed beta',
      '/tech/curated-2026-12-24-02.html': 'pg_parallel_bulkload: a parallel bulk loader for PostgreSQL 18',
      '/tech/original-2026-12-25-01.html': 'ip -br addr: read interfaces and IP addresses on one screen',
      '/tech/original-2026-12-25-02.html': 'systemctl show: read unit properties when status is not enough',
      '/tech/original-2026-12-25-03.html': 'git grep: search text across revisions without touching the working tree',
      '/tech/original-2026-12-25-04.html': 'nc -vz: test whether a port is open or closed in seconds',
      '/tech/original-2026-12-25-05.html': 'curl -w: split DNS, TLS, and TTFB time when a website feels slow',
      '/tech/original-2026-12-25-06.html': 'vmstat: read CPU, memory, and I/O from one compact table',
      '/tech/original-2026-12-25-07.html': 'hostnamectl: check static and transient hostnames and machine identity',
      '/tech/original-2026-12-25-08.html': 'pstree -p: find the parent process before killing a child',
      '/tech/original-2026-12-25-09.html': 'systeminfo: collect basic Windows info for a support report',
      '/tech/original-2026-12-25-10.html': 'Get-ScheduledTask: list scheduled tasks and check ones that stopped running',
      '/tech/curated-2026-12-25-01.html': 'gRPC on Cloudflare Workers: streaming APIs at the edge',
      '/tech/curated-2026-12-25-02.html': 'Export a Durable Objects SQLite database for debugging',
      '/tech/curated-2026-12-25-03.html': 'Faster Cloudflare Observability queries and telemetry ingestion',
      '/tech/curated-2026-12-25-04.html': 'GitHub secret scanning adds CrowdStrike and GoDaddy detectors',
      '/tech/curated-2026-12-25-05.html': 'pg_yaap 0.0.5: an independent vectorized OLAP engine for PostgreSQL 18',
      '/tech/wifi-tidak-konek.html': 'How to fix Wi-Fi not connecting + ping, IP & DNS tests',
      '/tech/dns-dhcp.html': 'DNS vs DHCP + safe DNS reset',
      '/tech/screenshot-error-windows.html': 'How to screenshot + read errors on Windows',
      '/tech/cloudflare-website-403-404-500.html': 'Cloudflare website errors 403 / 404 / 500 + debugging',
      '/tech/backup-website-database.html': 'How to back up a website + database before updating',
      '/tech/ssh-key-git-clone.html': 'How to use SSH keys for Git clone without a password',
      '/tech/log-aplikasi-error-pertama.html': 'How to read application logs + find the first error',
      '/tech/linux-permission-file-folder.html': 'Linux chmod / chown permissions for files + folders',
      '/tech/backup-restore-htaccess.html': 'How to back up + restore .htaccess + merge headers safely',
      '/tech/password-manager.html': 'How to choose + use a password manager',
      '/tech/curated-tech-update-2026-12-08.html': 'Curated Tech Update — Nano Banana 3 custom style',
      '/tech/curated-infrastructure-security-update-2026-12-08.html': 'Curated Infrastructure + Security Update',

      '/tech/windows-11-slow-pc.html': 'How to fix slow Windows 11',
      '/tech/windows-11-disk-cleanup.html': 'How to safely clean disk space on Windows 11',
      '/tech/linux-disk-space-cleanup.html': 'How to clean Linux disk space + logs + cache',
      '/tech/git-common-errors.html': 'How to fix common Git errors + push rejected + conflicts',
      '/tech/website-slow-page-speed.html': 'How to fix slow websites + Core Web Vitals LCP CLS INP',
      '/tech/cloudflare-cache-troubleshooting.html': 'How to debug Cloudflare cache + purge safely',
      '/tech/email-account-security.html': 'How to secure email accounts + phishing + recovery + 2FA',
      '/tech/wi-fi-slow-not-disconnected.html': 'How to fix slow Wi-Fi when it stays connected',
      '/tech/backup-cloud-storage-safety.html': 'How to use cloud storage safely + backup + sync + sharing + restore',
      '/tech/browser-slow-extensions.html': 'How to fix slow browsers + extensions + cache + profiles',
      '/tech/curated-data-center-update-2026-12-08.html': 'Curated Data Center Update — Coalition standards',
      '/tech/curated-cloudflare-agents-update-2026-12-08.html': 'Curated Cloudflare Agents Update — Pi + OpenCode',
      "/tech/original-2026-12-10-01.html": "SSH known_hosts + host fingerprint verification + safe recovery",
      "/tech/original-2026-12-10-02.html": "Windows Event Viewer + first error + secret-safe log sharing",
      "/tech/original-2026-12-10-03.html": "Linux inode exhaustion + df -i + safe cleanup",
      "/tech/original-2026-12-10-04.html": "Cloudflare cache key + Vary + purge verification",
      "/tech/original-2026-12-10-05.html": "SQLite backup + verify + restore drill",
      "/tech/original-2026-12-10-06.html": "Email SPF + DKIM + DMARC + phishing safety checklist",
      "/tech/original-2026-12-10-07.html": "Password reset + MFA recovery + account compromise checklist",
      "/tech/original-2026-12-10-08.html": "MTU + packet loss + jitter diagnosis",
      "/tech/original-2026-12-10-09.html": "Log rotation + secret redaction + safe log sharing",
      "/tech/original-2026-12-10-10.html": "Robots + sitemap + canonical + safe SEO checks",
      "/tech/curated-2026-12-10-01.html": "Curated Windows December 2026 security + Secure Boot + known issues",
      "/tech/curated-2026-12-10-02.html": "Curated Cloudflare Access public path overrides",
      "/tech/curated-2026-12-10-03.html": "Curated Cloudflare Gateway traffic profiles",
      "/tech/curated-2026-12-10-04.html": "Curated Cloudflare WAF emergency rules Dec 9",
      "/tech/curated-2026-12-10-05.html": "Curated Linux kernel Dec 6 releases + stable + longterm",
      "/tech/original-2026-12-11-01.html": "Cloudflare 522 + 524: diagnosis origin timeout tanpa tebak-tebakan",
      "/tech/original-2026-12-11-02.html": "journald membengkak: cek disk, vacuum, dan batas retensi yang aman",
      "/tech/original-2026-12-11-03.html": "Disk masih lega tetapi inode habis: cek df -i dan bersihkan file kecil dengan aman",
      "/tech/original-2026-12-11-04.html": "Commit hilang setelah reset? Pulihkan dengan git reflog sebelum GC",
      "/tech/original-2026-12-11-05.html": "SPF, DKIM, DMARC: cek record email tanpa merusak pengiriman",
      "/tech/original-2026-12-11-06.html": "Windows Firewall memblokir aplikasi: buat rule yang sempit dan bisa dibatalkan",
      "/tech/original-2026-12-11-07.html": "Core Web Vitals: membaca LCP, INP, dan CLS dengan data lapangan",
      "/tech/original-2026-12-11-08.html": "Backup cPanel: buat, verifikasi, dan uji restore tanpa menimpa situs live",
      "/tech/original-2026-12-11-09.html": "Hardening sshd_config: test dulu, reload kemudian, siapkan jalur rollback",
      "/tech/original-2026-12-11-10.html": "DNS TTL dan propagasi: kenapa record baru belum terlihat",
      "/tech/original-2026-12-11-11.html": "GitLab injects hidden instructions for AI agents: check your instance",
      "/tech/original-2026-12-12-01.html": "Post-quantum TLS on Cloudflare: measure first with cf.tls_client_key_exchange_group before blocking",
      "/tech/original-2026-12-12-02.html": "Running IIS? Check CVE-2026-105519 and the 2026-12-11 WAF block rules",
      "/tech/original-2026-12-12-03.html": "The installed kernel is not necessarily the running kernel: check uname and pending reboots",
      "/tech/original-2026-12-12-04.html": "API token rotation without drama: create the new one, test it, then revoke the old one",
      "/tech/original-2026-12-12-05.html": "TLS errors on your website? Check certificate expiry, hostname, and chain before blaming the origin",
      "/tech/original-2026-12-12-06.html": "Sensible GitLab branch rules: Maintainer merges, no direct pushes, force push off",
      "/tech/original-2026-12-12-07.html": "Check UEFI Secure Boot before Windows updates: Confirm-SecureBootUEFI",
      "/tech/original-2026-12-12-08.html": "pg_isready: exit codes 0 to 3, and why accepting connections is not the same as healthy queries",
      "/tech/original-2026-12-12-09.html": "rsync --dry-run first: a trial run with no changes before the real backup",
      "/tech/original-2026-12-12-10.html": "Prepare Cloudflare 2FA recovery before you need it: backup codes and domain verification",
      "/tech/original-2026-12-13-01.html": "Audit HTTP security headers with curl: nosniff, HSTS, and Referrer-Policy",
      "/tech/original-2026-12-13-02.html": "SSH login failing? Read ssh -vv stage by stage: network, host key, then authentication",
      "/tech/original-2026-12-13-03.html": "Slow Linux boot? systemd-analyze blame and critical-chain show the culprits",
      "/tech/original-2026-12-13-04.html": "git stash pop conflicts: apply first, resolve markers, drop only after testing",
      "/tech/original-2026-12-13-05.html": "tar -tf first: list the archive, extract to staging, then production",
      "/tech/original-2026-12-13-06.html": "Audit UFW from its output: verbose status, default deny, and the ALLOW list",
      "/tech/original-2026-12-13-07.html": "Reverse DNS (PTR) with dig -x: the reverse name that should match in both directions",
      "/tech/original-2026-12-13-08.html": "Know your Windows build: winver and the release-health page before update troubleshooting",
      "/tech/original-2026-12-13-09.html": "Clear Chrome site data by category: cookies and site data are separate from passwords",
      "/tech/original-2026-12-13-10.html": "Audit redirect chains with curl -IL: http, https, and www into one final URL",
      "/tech/original-2026-12-14-01.html": "Test DNS-over-HTTPS with curl --doh-url: a different resolver path",
      "/tech/original-2026-12-14-02.html": "git worktrees: several working folders from one repository without repeated clones",
      "/tech/original-2026-12-14-03.html": "winget upgrade: list outdated apps, then upgrade selectively or all at once",
      "/tech/original-2026-12-14-04.html": "ssh-add -l and -L: inspect ssh-agent identities without exposing private keys",
      "/tech/original-2026-12-14-05.html": "rclone check before syncing: compare source and destination without changing anything",
      "/tech/original-2026-12-14-06.html": "Check your site's security.txt: Contact and Expires at /.well-known/security.txt",
      "/tech/original-2026-12-14-07.html": "mysqladmin ping and status: quick proof the database server answers and its load",
      "/tech/original-2026-12-14-08.html": "systemctl --failed: one command listing units that failed since boot",
      "/tech/original-2026-12-14-09.html": "Audit listening ports with ss -tlnp: every socket should be explainable",
      "/tech/original-2026-12-14-10.html": "journalctl priorities: filter to err and above so the first error does not drown",
      "/tech/original-2026-12-15-01.html": "timedatectl: check Linux NTP clock synchronization before blaming the logs",
      "/tech/original-2026-12-15-02.html": "Get-MpComputerStatus: check Windows Defender status from PowerShell",
      "/tech/original-2026-12-15-03.html": "git blame: trace the last author of every line without blaming people",
      "/tech/original-2026-12-15-04.html": "curl --resolve: test one origin IP directly while keeping the hostname intact",
      "/tech/original-2026-12-15-05.html": "sha256sum -c: prove a downloaded file is intact with its official checksum",
      "/tech/original-2026-12-15-06.html": "robots.txt: check your site's crawl rules at the domain root",
      "/tech/original-2026-12-15-07.html": "PostgreSQL EXPLAIN: read the query plan before blaming indexes",
      "/tech/original-2026-12-15-08.html": "ssh -G: print the effective SSH configuration after Host and Match evaluation",
      "/tech/original-2026-12-15-09.html": "systemd-analyze security: per-unit hardening exposure scores from systemd",
      "/tech/original-2026-12-15-10.html": "git log --graph: reading branch and merge history at a glance",
      "/tech/original-2026-12-16-01.html": "powercfg /batteryreport: read the Windows battery report before declaring the battery dead",
      "/tech/original-2026-12-16-02.html": "ss -tanp: see actually established TCP connections and their owning processes",
      "/tech/original-2026-12-16-03.html": "Check DNS over HTTPS with the 1.1.1.1 JSON API: compare plain and encrypted resolver answers",
      "/tech/original-2026-12-16-04.html": "git stash: park half-finished work, then apply or pop deliberately",
      "/tech/original-2026-12-16-05.html": "curl -I: read cache and security headers to separate origin problems from CDN ones",
      "/tech/original-2026-12-16-06.html": "wevtutil: export the Windows Event Viewer log to read on another machine",
      "/tech/original-2026-12-16-07.html": "rsync --dry-run: preview a backup before a single file is copied",
      "/tech/original-2026-12-16-08.html": "about:support in Firefox: snapshot your browser state before a safe refresh",
      "/tech/original-2026-12-16-09.html": "fail2ban-client status: check which SSH ban jails are actually running",
      "/tech/original-2026-12-16-10.html": "sqlite3 .backup: safely copy a database while WAL is active, not just cp the file",
      "/tech/curated-2026-12-11-01.html": "Stream preview-first: preview muncul lebih cepat, bandwidth perlu dihitung",
      "/tech/curated-2026-12-11-02.html": "Satu caption generated per video: 409 saat minta bahasa lain",
      "/tech/curated-2026-12-11-03.html": "Artifacts GA dan masuk Workers Free: kuota Git storage yang perlu dihitung",
      "/tech/curated-2026-12-11-04.html": "Radar CVE insights + API: membaca EPSS tanpa panik",
      "/tech/curated-2026-12-11-05.html": "AI Gateway spend alert: ambang 50% dan 80% untuk kebijakan berbiaya",
      "/tech/curated-2026-12-11-06.html": "Search for Agents via API: two steps connect AI Search to a hostname",
      "/tech/curated-2026-12-12-01.html": "Clef 2 on Workers AI: a multimodal decision model, 32 images per request",
      "/tech/curated-2026-12-12-02.html": "Client TLS key exchange group is now visible in Rulesets: the X25519MLKEM768 value for post-quantum",
      "/tech/curated-2026-12-12-03.html": "WAF Emergency Release 2026-12-11: new Block rules for IIS CVE-2026-105519",
      "/tech/curated-2026-12-12-04.html": "CWS proxy 0.3.0: AWS SigV4A credentials and log format changes to anticipate",
      "/tech/curated-2026-12-12-05.html": "Recover your Cloudflare profile with domain verification when 2FA is lost",
      "/tech/curated-2026-12-13-01.html": "createAI answers Clef decisions with ai.decision() in Agents SDK v0.35.1",
      "/tech/curated-2026-12-13-02.html": "Browser Run Quick Actions reject impossible requests: a fast 400 instead of a two-minute timeout",
      "/tech/curated-2026-12-13-03.html": "security.txt and security scans can now be managed with Terraform in Security Center",
      "/tech/curated-2026-12-13-04.html": "Clairic is now faster and reads up to 32 images or PDF pages per request",
      "/tech/curated-2026-12-13-05.html": "GitLab patches 19.6.3, 19.5.10, and 19.4.12: self-managed instances should upgrade promptly",
      "/tech/curated-2026-12-14-01.html": "Cloudflare RUM can now load through Zaraz with visitor consent",
      "/tech/curated-2026-12-14-02.html": "Cloudflare Container snapshots can now be listed, fetched, and deleted via API",
      "/tech/curated-2026-12-14-03.html": "Container shells without SSH keys via cf containers ssh and Wrangler",
      "/tech/curated-2026-12-14-04.html": "Cloudflare CLI cf 1.0 GA: one CLI for humans and coding agents with dry-run",
      "/tech/curated-2026-12-14-05.html": "WAF Release 2026-12-09: ASP.NET deserialization promoted to Block, Atlassian rule merged",
      "/tech/curated-2026-12-15-01.html": "Cloudflare MCP server portals now pass through Skills over MCP",
      "/tech/curated-2026-12-15-02.html": "Browser Isolation screen watermarking enters beta to protect sensitive data",
      "/tech/curated-2026-12-15-03.html": "Browser Run now renders WebGL in lab sessions on Chrome 159",
      "/tech/curated-2026-12-15-04.html": "K2 Consume latency drops 19% at p99 with nothing for users to change",
      "/tech/curated-2026-12-15-05.html": "DeepSeek V4.1 Flash 1214 is now available on Workers AI with automatic aliasing",
      "/tech/curated-2026-12-16-01.html": "Palworld 1.1: every Tower Boss can be recruited as a companion through side missions",
      "/tech/curated-2026-12-16-02.html": "Spyro: A Realm Beyond was made in two years without generative AI, Toys for Bob says",
      "/tech/curated-2026-12-16-03.html": "Lady Gaga plays Aurelia Vanderoff in The Witcher 4",
      "/tech/curated-2026-12-16-04.html": "s&box, the Garrys Mod successor, goes free-to-play earlier than planned",
      "/tech/curated-2026-12-16-05.html": "Steam Replay returns: your year of playtime including idle and incremental games",
      "/tech/curated-2026-12-16-06.html": "1047 Games lays out what went wrong with Splitgate 2: matchmaking returns and tech-debt lessons",
      "/tech/curated-2026-12-16-07.html": "Subnautica 2 creative director kept A, B, C story contingency plans if early access failed",
      "/tech/curated-2026-12-16-08.html": "Xbox Labs rewrote the PC app in Rust, claiming 60 percent faster loads and 70 percent less memory",

      "/tech/original-2026-12-17-01.html": "OpenSSH 10.6: scp -R deprecation warning, migrate before removal",
      "/tech/original-2026-12-17-02.html": "sshd 10.6p2: password auth bypass workaround on musl without PAM",
      "/tech/original-2026-12-17-03.html": "nginx 1.31.11: five worker-process CVEs patched, what to check",
      "/tech/original-2026-12-17-04.html": "sshd WarnWeakCrypto: detect non-post-quantum key agreement",
      "/tech/original-2026-12-17-05.html": "curl 8.24.0: NTLM removed and Common Name fallback dropped",
      "/tech/original-2026-12-17-06.html": "Node.js LTS December 2026: choose 26.15.0, 24.24.0, or 22.24.0",
      "/tech/original-2026-12-17-07.html": "curl --retry and Retry-After: avoid retries that prolong a server attack",
      "/tech/original-2026-12-17-08.html": "Python 3.15.3 and 3.14.11: which is safe for production in December 2026",
      "/tech/original-2026-12-17-09.html": "curl --hsts now applies to ipfs:// and ipns:// gateway requests",
      "/tech/original-2026-12-17-10.html": "OpenSSH 10.6: ssh-keygen hexdump to document keys without leaking private keys",
      "/tech/curated-2026-12-17-01.html": "OpenSSH 10.6p2: why a small release still matters",
      "/tech/curated-2026-12-17-02.html": "nginx 1.31.11: lessons from five worker-process CVEs",
      '/tech/original-2026-12-27-01.html': 'git check-ignore -v: find the rule hiding a file',
      '/tech/original-2026-12-27-02.html': 'git fsck --unreachable: find orphan commits before cleanup',
      '/tech/original-2026-12-27-03.html': 'systemd-delta: find unit overrides changing a service',
      '/tech/original-2026-12-27-04.html': 'logrotate --debug: test rotation config without touching logs',
      '/tech/original-2026-12-27-05.html': 'winget export: build a Windows app inventory before migration',
      '/tech/original-2026-12-27-06.html': 'python -m pip check: find broken Python dependencies',
      '/tech/original-2026-12-27-07.html': 'Get-AuthenticodeSignature: check a Windows file signature',
      '/tech/original-2026-12-27-08.html': 'DevTools Network: trace redirects and cache without guessing',
      '/tech/original-2026-12-27-09.html': 'Cloudflare Error 1010: tell a browser block from a server error',
      '/tech/original-2026-12-27-10.html': 'nginx -T: inspect active configuration before reload',
      '/tech/curated-2026-12-27-01.html': 'GitHub secret scanning adds Anthropic and Baseten detectors',
      '/tech/curated-2026-12-27-02.html': 'Copilot JetBrains: cron trigger enters Automations preview',
      '/tech/curated-2026-12-27-03.html': 'Cloudflare Origin Range Requests: 200 GB cache limit on Enterprise',
      '/tech/curated-2026-12-27-04.html': 'Cloudflare Rules can report post-quantum TLS to the origin',
      '/tech/curated-2026-12-27-05.html': 'Kernel.org updates kernel 7.3.11 and 6.18.71 releases',
      '/tech/curated-2026-12-28-01.html': 'Public monitoring menambah deteksi pola generik',
      '/tech/curated-2026-12-28-02.html': 'Autonomous WAF: pola serangan AI dini',
      '/tech/original-2026-12-28-01.html': 'timedatectl status: periksa waktu, RTC, dan sinkronisasi',
      '/tech/original-2026-12-28-02.html': 'journalctl -p err: tampilkan prioritas pesan',
      '/tech/original-2026-12-28-03.html': 'df -h: baca penggunaan disk',
      '/tech/original-2026-12-28-04.html': 'winget list: daftar paket terpasang',
      '/tech/original-2026-12-28-05.html': 'git clean -n: lihat file yang akan dihapus',
      '/tech/original-2026-12-28-06.html': 'git diff --check: cari masalah diff',
      '/tech/original-2026-12-28-07.html': 'curl -I: uji header HTTP tanpa body',
      '/tech/original-2026-12-28-08.html': 'find -mtime: cari file lama',
      '/tech/original-2026-12-28-09.html': 'stat -c: baca metadata file',
      '/tech/original-2026-12-28-10.html': 'systemctl is-active: periksa status layanan',    }
  };

  var HREF_I18N = {
    '/tech/': 'navTop', '/tech/#original': 'navOriginal', '/tech/#curated': 'navCurated', '/tech/#networking': 'navNetworking',
    '/tech/#windows': 'navWindows', '/tech/#linux': 'navLinux', '/tech/#website': 'navWebsite', '/tech/#security': 'navSecurity',
    '/tech/#infrastructure': 'navInfrastructure', '/tech/#finance': 'navFinance', 'https://gamersonline.web.id/': 'navTools',
    '#original': 'navOriginal', '#curated': 'navCurated', '#networking': 'navNetworking', '#windows': 'navWindows',
    '#linux': 'navLinux', '#website': 'navWebsite', '#security': 'navSecurity', '#infrastructure': 'navInfrastructure', '#finance': 'navFinance'
  };
  var ORIGINAL_HREFS = [
    '/tech/wifi-tidak-konek.html','/tech/dns-dhcp.html','/tech/screenshot-error-windows.html','/tech/cloudflare-website-403-404-500.html',
    '/tech/backup-website-database.html','/tech/ssh-key-git-clone.html','/tech/log-aplikasi-error-pertama.html','/tech/linux-permission-file-folder.html',
    '/tech/backup-restore-htaccess.html','/tech/password-manager.html',
    '/tech/windows-11-slow-pc.html','/tech/windows-11-disk-cleanup.html','/tech/linux-disk-space-cleanup.html','/tech/git-common-errors.html',
    '/tech/website-slow-page-speed.html','/tech/cloudflare-cache-troubleshooting.html','/tech/email-account-security.html','/tech/wi-fi-slow-not-disconnected.html',
    '/tech/backup-cloud-storage-safety.html','/tech/browser-slow-extensions.html',
    "/tech/original-2026-12-17-01.html",
    "/tech/original-2026-12-17-02.html",
    "/tech/original-2026-12-17-03.html",
    "/tech/original-2026-12-17-04.html",
    "/tech/original-2026-12-17-05.html",
    "/tech/original-2026-12-17-06.html",
    "/tech/original-2026-12-17-07.html",
    "/tech/original-2026-12-17-08.html",
    "/tech/original-2026-12-17-09.html",
    "/tech/original-2026-12-17-10.html",
  ];
  var CURATED_HREFS = [
    '/tech/curated-tech-update-2026-12-08.html','/tech/curated-infrastructure-security-update-2026-12-08.html',
    '/tech/curated-data-center-update-2026-12-08.html','/tech/curated-cloudflare-agents-update-2026-12-08.html',
    "/tech/curated-2026-12-17-01.html",
    "/tech/curated-2026-12-17-02.html",
  ];

  function readLang() {
    var query = new URLSearchParams(window.location.search).get('lang');
    if (query === 'en' || query === 'id') return query;
    try { var saved = localStorage.getItem(STORAGE_KEY); if (saved === 'en' || saved === 'id') return saved; } catch (e) {}
    return 'id';
  }
  function t(lang, key) { return (UI[lang] && UI[lang][key]) || UI.en[key] || key; }

  function applyTechLang(lang) {
    lang = lang === 'en' ? 'en' : 'id';
    document.documentElement.lang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    var idBtn = document.getElementById('langId'); var enBtn = document.getElementById('langEn');
    if (idBtn) idBtn.setAttribute('aria-pressed', lang === 'id' ? 'true' : 'false');
    if (enBtn) enBtn.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');

    document.querySelectorAll('[data-i18n]').forEach(function (el) { var k=el.getAttribute('data-i18n'); if (k && t(lang,k)) el.textContent=t(lang,k); });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { var k=el.getAttribute('data-i18n-html'); if (k && t(lang,k)) el.innerHTML=t(lang,k); });

    // Navigation
    document.querySelectorAll('.news-nav a[href]').forEach(function (el) {
      var href=el.getAttribute('href'); var key=HREF_I18N[href]; if (key) el.textContent=t(lang,key);
      else if (href === 'https://gamersonline.web.id/' || (href === '/' && el.textContent.trim() === 'Tools')) el.textContent=t(lang,'navTools');
    });
    document.querySelectorAll('a').forEach(function (el) {
      var text=el.textContent.trim(); var href=el.getAttribute('href') || '';
      if (href === 'https://gamersonline.web.id/' && (text === 'Quick Tools' || text === 'Tools')) el.textContent=t(lang, text === 'Tools' ? 'navTools' : 'quickTools');
      if (href === '/tech/' && text === 'Tech Home') el.textContent=t(lang,'techHome');
    });

    // Technology hub translations
    var lead=document.querySelector('.lead-story'); 
    if (lead && !lead.hasAttribute('data-hero-auto') && document.querySelector('.ticker') && document.querySelector('.news-grid')) {
      var leadKicker=lead.querySelector('.kicker'); if (leadKicker) leadKicker.textContent=t(lang,'leadKicker');
      var leadTitle=lead.querySelector('h2 a, h1 a'); if (leadTitle) leadTitle.textContent=t(lang,'leadTitle');
      var paras=lead.querySelectorAll('p'); 
      // Kicker + two body paragraphs + byline; avoid overwriting kicker.
      var body=lead.querySelectorAll('.dek'); if (body[0]) body[0].textContent=t(lang,'leadDek');
      var leadPs=Array.from(lead.querySelectorAll('p')).filter(function(p){return !p.classList.contains('kicker') && !p.classList.contains('dek') && !p.closest('.byline');
});
      if (leadPs[0]) leadPs[0].textContent=t(lang,'leadBody');
      var leadMore=lead.querySelector('.byline a'); if (leadMore) leadMore.textContent=t(lang,'leadMore');
    }
    var most=document.querySelector('.lead-side .kicker'); if (most) most.textContent=t(lang,'mostUseful');
    var sections=document.querySelectorAll('.section-head');
    if (sections[0]) { var h=sections[0].querySelector('h2'); var p=sections[0].querySelector('p'); if(h)h.textContent=t(lang,'originalTitle'); if(p)p.innerHTML=t(lang,'originalCount'); }
    // Find section heads by ids instead of relying only on order.
    var original=document.getElementById('original'); var curated=document.getElementById('curated'); var sponsored=document.getElementById('sponsored');
    if (original) { var oh=original.querySelector('.section-head h2'); var op=original.querySelector('.section-head p'); if(oh)oh.textContent=t(lang,'originalTitle'); if(op)op.innerHTML=t(lang,'originalCount'); }
    if (curated) { var ch=curated.querySelector('.section-head h2'); var cp=curated.querySelector('.section-head p'); if(ch)ch.textContent=t(lang,'curatedTitle'); if(cp)cp.textContent=t(lang,'curatedSubtitle'); }
    if (sponsored) { var sh=sponsored.querySelector('.section-head h2'); var sp=sponsored.querySelector('.section-head p'); if(sh)sh.textContent=t(lang,'sponsoredTitle'); if(sp)sp.textContent=t(lang,'sponsoredSubtitle'); }

    // Translate article/card titles by destination, preserving links + content safety.
    var titles=ARTICLE_TITLES[lang] || {};
    document.querySelectorAll('a[href]').forEach(function (el) {
      var href=el.getAttribute('href'); if (!href || !titles[href]) return;
      // Only replace title links, not ticker/footer/source links with same destination.
      var inHeadline=el.closest('h1,h2,h3,.lead-story,.headline-list,.news-card');
      if (inHeadline) el.textContent=titles[href];
    });
    ORIGINAL_HREFS.forEach(function(href){ document.querySelectorAll('.news-card h3 a[href="' + href + '"]').forEach(function(el){ if(titles[href]) el.textContent=titles[href]; }); });
    CURATED_HREFS.forEach(function(href){ document.querySelectorAll('.news-card h3 a[href="' + href + '"]').forEach(function(el){ if(titles[href]) el.textContent=titles[href]; }); });

    // Article pages: translate title + kicker + navigation; body remains original unless separately provided.
    var article=document.querySelector('.article-main'); 
    if (article) { var path=window.location.pathname; if (titles[path]) { var ah=article.querySelector('h1'); if(ah) ah.textContent=titles[path]; } }
    document.dispatchEvent(new CustomEvent('techlangchange', { detail: { lang: lang } }));
  }

  function ensureGameNav() {
    var tag = document.querySelector('.tagline');
    if (tag && tag.textContent.indexOf('Game') === -1) tag.textContent = tag.textContent.trim() + ' · Game';
    var nav = document.querySelector('.news-nav .wrap');
    if (!nav || nav.querySelector('a[href="/tech/#games"]')) return;
    var toolsLink = nav.querySelector('a[data-i18n="navTools"]') || nav.querySelector('a[href="https://gamersonline.web.id/"]');
    var a = document.createElement('a');
    a.href = '/tech/#games';
    a.setAttribute('data-i18n', 'navGame');
    a.textContent = 'Game';
    if (toolsLink) nav.insertBefore(a, toolsLink); else nav.appendChild(a);
  }

  window.QT_TECH_TITLES = ARTICLE_TITLES;

  ensureGameNav();
  var current=readLang(); applyTechLang(current);
  var idButton=document.getElementById('langId'); var enButton=document.getElementById('langEn');
  if (idButton) idButton.addEventListener('click',function(){ applyTechLang('id'); });
  if (enButton) enButton.addEventListener('click',function(){ applyTechLang('en'); });
})();

