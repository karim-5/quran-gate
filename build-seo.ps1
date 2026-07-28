$surahs = @("al-fatiha", "al-baqarah", "ali-imran", "an-nisa", "al-ma-idah", "al-an-am", "al-a-raf", "al-anfal", "at-tawbah", "yunus", "hud", "yusuf", "ar-ra-d", "ibrahim", "al-hijr", "an-nahl", "al-isra", "al-kahf", "maryam", "ta-ha", "al-anbiya", "al-hajj", "al-mu-minun", "an-nur", "al-furqan", "ash-shu-ara", "an-naml", "al-qasas", "al-ankabut", "ar-rum", "luqman", "as-sajdah", "al-ahzab", "saba", "fatir", "ya-sin", "as-saffat", "sad", "az-zumar", "ghafir", "fussilat", "ash-shura", "az-zukhruf", "ad-dukhan", "al-jathiyah", "al-ahqaf", "muhammad", "al-fath", "al-hujurat", "qaf", "adh-dhariyat", "at-tur", "an-najm", "al-qamar", "ar-rahman", "al-waqi-ah", "al-hadid", "al-mujadila", "al-hashr", "al-mumtahanah", "as-saf", "al-jumu-ah", "al-munafiqun", "at-taghabun", "at-talaq", "at-tahrim", "al-mulk", "al-qalam", "al-haqqah", "al-ma-arij", "nuh", "al-jinn", "al-muzzammil", "al-muddaththir", "al-qiyamah", "al-insan", "al-mursalat", "an-naba", "an-nazi-at", "abasa", "at-takwir", "al-infitar", "al-mutaffifin", "al-inshiqaq", "al-buruj", "at-tariq", "al-a-la", "al-ghashiyah", "al-fajr", "al-balad", "ash-shams", "al-lail", "ad-duha", "ash-sharh", "at-tin", "al-alaq", "al-qadr", "al-bayyinah", "az-zalzalah", "al-adiyat", "al-qari-ah", "at-takathur", "al-asr", "al-humazah", "al-fil", "quraish", "al-ma-un", "al-kawthar", "al-kafirun", "an-nasr", "al-masad", "al-ikhlas", "al-falaq", "an-nas")
$arabicNames = @("الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس", "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس")

$baseUrl = "https://karim-5.github.io/quran-gate"

# 1. Generate sitemap.xml
$sitemap = "<?xml version=""1.0"" encoding=""UTF-8""?>`n<urlset xmlns=""http://www.sitemaps.org/schemas/sitemap/0.9"">`n    <url>`n        <loc>$baseUrl/</loc>`n        <changefreq>daily</changefreq>`n        <priority>1.0</priority>`n    </url>`n"
for ($i=0; $i -lt $surahs.Length; $i++) {
    $slug = $surahs[$i]
    $sitemap += "    <url>`n        <loc>$baseUrl/surah/$slug.html</loc>`n        <changefreq>monthly</changefreq>`n        <priority>0.8</priority>`n    </url>`n"
}
$sitemap += "</urlset>"
[IO.File]::WriteAllText("sitemap.xml", $sitemap, [System.Text.Encoding]::UTF8)

# 2. Generate robots.txt
$robotsTxt = "User-agent: *`nAllow: /`nSitemap: $baseUrl/sitemap.xml"
[IO.File]::WriteAllText("robots.txt", $robotsTxt, [System.Text.Encoding]::UTF8)

# 3. Surah HTML files generation removed to reduce site size (replaced by SPA dynamic pathname routing)
Write-Output "SEO sitemap.xml and robots.txt assets built."
