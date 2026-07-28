const fs = require('fs');
const path = require('path');

const surahs = [
  "al-fatiha", "al-baqarah", "ali-imran", "an-nisa", "al-ma-idah", "al-an-am", "al-a-raf", "al-anfal", "at-tawbah", "yunus",
  "hud", "yusuf", "ar-ra-d", "ibrahim", "al-hijr", "an-nahl", "al-isra", "al-kahf", "maryam", "ta-ha",
  "al-anbiya", "al-hajj", "al-mu-minun", "an-nur", "al-furqan", "ash-shu-ara", "an-naml", "al-qasas", "al-ankabut", "ar-rum",
  "luqman", "as-sajdah", "al-ahzab", "saba", "fatir", "ya-sin", "as-saffat", "sad", "az-zumar", "ghafir",
  "fussilat", "ash-shura", "az-zukhruf", "ad-dukhan", "al-jathiyah", "al-ahqaf", "muhammad", "al-fath", "al-hujurat", "qaf",
  "adh-dhariyat", "at-tur", "an-najm", "al-qamar", "ar-rahman", "al-waqi-ah", "al-hadid", "al-mujadila", "al-hashr", "al-mumtahanah",
  "as-saf", "al-jumu-ah", "al-munafiqun", "at-taghabun", "at-talaq", "at-tahrim", "al-mulk", "al-qalam", "al-haqqah", "al-ma-arij",
  "nuh", "al-jinn", "al-muzzammil", "al-muddaththir", "al-qiyamah", "al-insan", "al-mursalat", "an-naba", "an-nazi-at", "abasa",
  "at-takwir", "al-infitar", "al-mutaffifin", "al-inshiqaq", "al-buruj", "at-tariq", "al-a-la", "al-ghashiyah", "al-fajr", "al-balad",
  "ash-shams", "al-lail", "ad-duha", "ash-sharh", "at-tin", "al-alaq", "al-qadr", "al-bayyinah", "az-zalzalah", "al-adiyat",
  "al-qari-ah", "at-takathur", "al-asr", "al-humazah", "al-fil", "quraish", "al-ma-un", "al-kawthar", "al-kafirun", "an-nasr",
  "al-masad", "al-ikhlas", "al-falaq", "an-nas"
];

const arabicNames = [
  "الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس",
  "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه",
  "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم",
  "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر",
  "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق",
  "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة",
  "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج",
  "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس",
  "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد",
  "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات",
  "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر",
  "المسد", "الإخلاص", "الفلق", "الناس"
];

const baseUrl = 'https://karim-5.github.io/quran-gate';

// 1. Generate sitemap.xml
let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>${baseUrl}/</loc>
        <changefreq>daily</changefreq>
        <priority>1.0</priority>
    </url>
`;

surahs.forEach((slug, idx) => {
    sitemap += `    <url>
        <loc>${baseUrl}/surah/${slug}.html</loc>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
    </url>\n`;
});
sitemap += `</urlset>`;

fs.writeFileSync('sitemap.xml', sitemap);
console.log('sitemap.xml created');

// 2. Generate robots.txt
const robotsTxt = `User-agent: *
Allow: /
Sitemap: ${baseUrl}/sitemap.xml`;
fs.writeFileSync('robots.txt', robotsTxt);
console.log('robots.txt created');

// 3. Surah HTML files generation removed to reduce site size (replaced by SPA dynamic pathname routing)
console.log('Build completed: sitemap.xml and robots.txt updated.');
