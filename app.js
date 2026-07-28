/* ==========================================================================
   Islamic Portal Application JS - Production Ready (Clean Version)
   ========================================================================== */

const SURAH_SLUGS = ["al-fatiha", "al-baqarah", "ali-imran", "an-nisa", "al-ma-idah", "al-an-am", "al-a-raf", "al-anfal", "at-tawbah", "yunus", "hud", "yusuf", "ar-ra-d", "ibrahim", "al-hijr", "an-nahl", "al-isra", "al-kahf", "maryam", "ta-ha", "al-anbiya", "al-hajj", "al-mu-minun", "an-nur", "al-furqan", "ash-shu-ara", "an-naml", "al-qasas", "al-ankabut", "ar-rum", "luqman", "as-sajdah", "al-ahzab", "saba", "fatir", "ya-sin", "as-saffat", "sad", "az-zumar", "ghafir", "fussilat", "ash-shura", "az-zukhruf", "ad-dukhan", "al-jathiyah", "al-ahqaf", "muhammad", "al-fath", "al-hujurat", "qaf", "adh-dhariyat", "at-tur", "an-najm", "al-qamar", "ar-rahman", "al-waqi-ah", "al-hadid", "al-mujadilah", "al-hashr", "al-mumtahanah", "as-saf", "al-jumu-ah", "al-munafiqun", "at-taghabun", "at-talaq", "at-tahrim", "al-mulk", "al-qalam", "al-haqqah", "al-ma-arij", "nuh", "al-jinn", "al-muzzammil", "al-muddaththir", "al-qiyamah", "al-insan", "al-mursalat", "an-naba", "an-nazi-at", "abasa", "at-takwir", "al-infitar", "al-mutaffifin", "al-inshiqaq", "al-buruj", "at-tariq", "al-a-la", "al-ghashiyah", "al-fajr", "al-balad", "ash-shams", "al-lail", "ad-duha", "ash-sharh", "at-tin", "al-alaq", "al-qadr", "al-bayyinah", "az-zalzalah", "al-adiyat", "al-qari-ah", "at-takathur", "al-asr", "al-humazah", "al-fil", "quraish", "al-ma-un", "al-kawthar", "al-kafirun", "an-nasr", "al-masad", "al-ikhlas", "al-falaq", "an-nas"];

// --- STATIC DATA: ADHKAR (Remembrances) ---
const ADHKAR_DATA = {
    morning: [
        { id: "m1", text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ، وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.", count: 1, virtue: "من قالها حين يصبح كفته يومه كله | رواه مسلم" },
        { id: "m2", text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.", count: 1, virtue: "يقال في الصباح | رواه الترمذي" },
        { id: "m3", text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", count: 1, virtue: "سيد الاستغفار: من قالها موقناً بها ومات دخل الجنة | رواه البخاري" },
        { id: "m4", text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3, virtue: "لم يضره شيء في ذلك اليوم | رواه أبو داود والترمذي" },
        { id: "m5", text: "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلَامِ دِيناً، وَبِمُحَمَّدٍ صلى الله عليه وسلم نَبِيَّاً.", count: 3, virtue: "كان حقاً على الله أن يرضيه يوم القيامة | رواه أبو داود" },
        { id: "m6", text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", count: 1, virtue: "صلاح الشأن والنفس | رواه الترمذي" },
        { id: "m7", text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", count: 7, virtue: "كفاه الله ما أهمه من أمر الدنيا والآخرة | رواه ابن السني" },
        { id: "m8", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", count: 3, virtue: "تعدل العبادة الطويلة بعد الفجر | رواه مسلم" },
        { id: "m9", text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ.", count: 3, virtue: "سؤال العافية في البدن والحواس | رواه أبو داود" },
        { id: "m10", text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 100, virtue: "حرز من الشيطان ومائة حسنة ومحو مائة سيئة | رواه البخاري ومسلم" },
        { id: "m11", text: "قراءة سورة الإخلاص: {قُلْ هُوَ اللَّهُ أَحَدٌ...} وسورة الفلق: {قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ...} وسورة الناس: {قُلْ أَعُوذُ بِرَبِّ النَّاسِ...}", count: 3, virtue: "تكفيك من كل شيء | رواه أبو داود والترمذي" },
        { id: "m12", text: "قراءة آية الكرسي: {اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...}", count: 1, virtue: "لن يزال عليك من الله حافظ ولا يقربك شيطان حتى تصبح | رواه البخاري" },
        { id: "m13", text: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.", count: 1, virtue: "شكر نعمة الإسلام والإخلاص واتباع السنة | رواه أحمد" },
        { id: "m14", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.", count: 1, virtue: "حفظ العافية والستر من جميع الجهات | رواه أبو داود وابن ماجه" },
        { id: "m15", text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.", count: 1, virtue: "الحفظ من شر النفس والشيطان وشركه | رواه أبو داود والترمذي" },
        { id: "m16", text: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.", count: 4, virtue: "من قالها أعتقه الله من النار | رواه أبو داود" },
        { id: "m17", text: "يَا رَبِّ لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَلِعَظِيمِ سُلْطَانِكَ.", count: 3, virtue: "شكر الله والثناء عليه بما يليق بجلاله | رواه ابن ماجه" },
        { id: "m18", text: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.", count: 1, virtue: "أدى شكر يومه | رواه أبو داود" },
        { id: "m19", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", count: 100, virtue: "لم يأت أحد يوم القيامة بأفضل مما جاء به إلا أحد قال مثل ما قال أو زاد عليه | رواه مسلم" },
        { id: "m20", text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.", count: 100, virtue: "مغفرة الذنوب وزيادة الرزق وقوة البدن | رواه البخاري ومسلم" },
        { id: "m21", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.", count: 10, virtue: "أدركته شفاعتي يوم القيامة | رواه الطبراني" }
    ],
    evening: [
        { id: "e1", text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ، وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.", count: 1, virtue: "من قالها حين يمسي كفته ليلته كلها | رواه مسلم" },
        { id: "e2", text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", count: 1, virtue: "يقال في المساء | رواه الترمذي" },
        { id: "e3", text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", count: 1, virtue: "سيد الاستغفار: من قالها موقناً بها ومات دخل الجنة | رواه البخاري" },
        { id: "e4", text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3, virtue: "لم يضره شيء في ليلته | رواه أبو داود والترمذي" },
        { id: "e5", text: "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلَامِ دِيناً، وَبِمُحَمَّدٍ صلى الله عليه وسلم نَبِيَّاً.", count: 3, virtue: "كان حقاً على الله أن يرضيه يوم القيامة | رواه أبو داود" },
        { id: "e6", text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3, virtue: "لم تضره لدغة حشرة في ليلته | رواه مسلم" },
        { id: "e7", text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", count: 7, virtue: "كفاية الهموم | رواه ابن السني" },
        { id: "e8", text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", count: 1, virtue: "يقال في المساء | رواه الحاكم" },
        { id: "e9", text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ.", count: 3, virtue: "سؤال العافية في البدن والحواس | رواه أبو داود" },
        { id: "e10", text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 100, virtue: "حرز من الشيطان ومائة حسنة ومحو مائة سيئة | رواه البخاري ومسلم" },
        { id: "e11", text: "قراءة سورة الإخلاص: {قُلْ هُوَ اللَّهُ أَحَدٌ...} وسورة الفلق: {قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ...} وسورة الناس: {قُلْ أَعُوذُ بِرَبِّ النَّاسِ...}", count: 3, virtue: "تكفيك من كل شيء | رواه أبو داود والترمذي" },
        { id: "e12", text: "قراءة آية الكرسي: {اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...}", count: 1, virtue: "لن يزال عليك من الله حافظ ولا يقربك شيطان حتى تصبح | رواه البخاري" },
        { id: "e13", text: "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.", count: 1, virtue: "شكر نعمة الإسلام والإخلاص واتباع السنة | رواه أحمد" },
        { id: "e14", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِEَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.", count: 1, virtue: "حفظ العافية والستر من جميع الجهات | رواه أبو داود وابن ماجه" },
        { id: "e15", text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.", count: 1, virtue: "الحفظ من شر النفس والشيطان وشركه | رواه أبو داود والترمذي" },
        { id: "e16", text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.", count: 4, virtue: "من قالها أعتقه الله من النار | رواه أبو داود" },
        { id: "e17", text: "يَا رَبِّ لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَلِعَظِيمِ سُلْطَانِكَ.", count: 3, virtue: "شكر الله والثناء عليه بما يليق بجلاله | رواه ابن ماجه" },
        { id: "e18", text: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.", count: 1, virtue: "أدى شكر ليلته | رواه أبو داود" },
        { id: "e19", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", count: 100, virtue: "لم يأت أحد يوم القيامة بأفضل مما جاء به إلا أحد قال مثل ما قال أو زاد عليه | رواه مسلم" },
        { id: "e20", text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.", count: 100, virtue: "مغفرة الذنوب وزيادة الرزق وقوة البدن | رواه البخاري ومسلم" },
        { id: "e21", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.", count: 10, virtue: "أدركته شفاعتي يوم القيامة | رواه الطبراني" }
    ],
    sleep: [
        { id: "s1", text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا، بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", count: 1, virtue: "حفظ النفس أثناء النوم | رواه البخاري ومسلم" },
        { id: "s2", text: "اللَّهُمَّ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا. اللَّهُمَّ إِنِّي أَسْأَلُكَ العَافِيَةَ.", count: 1, virtue: "طلب العافية والمغفرة | رواه مسلم" },
        { id: "s3", text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", count: 1, virtue: "ذكر النوم المأثور | رواه البخاري ومسلم" },
        { id: "s4", text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", count: 3, virtue: "يقال قبل النوم | رواه الترمذي" },
        { id: "s5", text: "قراءة آية الكرسي: {اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...}", count: 1, virtue: "من قرأها لم يزل عليه من الله حافظ ولا يقربه شيطان حتى يصبح | رواه البخاري" },
        { id: "s6", text: "قراءة الآيتين من آخر سورة البقرة: {آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ...}", count: 1, virtue: "من قرأهما في ليلة كفتاه | رواه البخاري ومسلم" },
        { id: "s7", text: "يجمع كفه ثم ينفث فيهما فيقرأ: {قُلْ هُوَ اللَّهُ أَحَدٌ} و{قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ} و{قُلْ أَعُوذُ بِرَبِّ النَّاسِ} ثم يمسح بهما ما استطاع من جسده يبدأ برأسه ووجهه وما أقبل من جسده.", count: 3, virtue: "فعل النبي صلى الله عليه وسلم قبل نومه | رواه البخاري" },
        { id: "s8", text: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ.", count: 1, virtue: "إن مت مت على الفطرة | رواه البخاري ومسلم" }
    ],
    wakeup: [
        { id: "w1", text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.", count: 1, virtue: "شكر الله على نعمة الحياة والاستيقاظ | رواه البخاري" },
        { id: "w2", text: "الحمدُ للهِ الذي عافاني في جَسَدي ورَدَّ علَيَّ روحي وأذِنَ لي بذِكْرِه.", count: 1, virtue: "طلب العافية وشكر الإذن بالذكر | رواه الترمذي" },
        { id: "w3", text: "لا إِلهَ إِلاّ اللهُ وَحْدَهُ لا شَريكَ لَه، لَهُ المُلْكُ وَلَهُ الحَمْد، وَهُوَ عَلى كُلّ شَيءٍ قَدير، سُبْحانَ الله، وَالحَمْدُ لله، وَلا إِلهَ إِلاّ الله، وَاللهُ أَكْبَر، وَلا حَوْلَ وَلا قُوَّةَ إِلاّ باللّهِ العَليّ العَظيم، رَبِّ اغْفِرْ لي.", count: 1, virtue: "من قال ذلك وغفر له أو دعا استجيب له، فإن توضأ وصلى قبلت صلاته | رواه البخاري" }
    ],
    prayer: [
        { id: "p1", text: "أَسْتَغْفِرُ اللهَ (3 مرات) اللهمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.", count: 1, virtue: "يقال فور الانتهاء من الصلاة المكتوبة | رواه مسلم" },
        { id: "p2", text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطيتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ.", count: 1, virtue: "يقال دبر كل صلاة مكتوبة | رواه البخاري ومسلم" },
        { id: "p3", text: "سُبْحَانَ اللهِ (33 مرة)، الْحَمْدُ للهِ (33 مرة)، اللهُ أَكْبَرُ (33 مرة)، ثم يتم المئة بقول: لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, virtue: "غفرت خطاياه وإن كانت مثل زبد البحر | رواه مسلم" },
        { id: "p4", text: "قراءة آية الكرسي: {اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...}", count: 1, virtue: "لم يمنعه من دخول الجنة إلا أن يموت | رواه النسائي وصححه الألباني" },
        { id: "p5", text: "قراءة المعوذات دبر كل صلاة مكتوبة: سورة الإخلاص، سورة الفلق، سورة الناس.", count: 1, virtue: "تقرأ مرة بعد الظهر والعصر والعشاء، وثلاثاً بعد الفجر والمغرب | رواه أبو داود والترمذي" },
        { id: "p6", text: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ.", count: 1, virtue: "يقال دبر كل صلاة وصية النبي لمعاذ | رواه أبو داود والنسائي" },
        { id: "p7", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْجُبْنِ، وَأَعُوذُ بِكَ أَنْ أُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ.", count: 1, virtue: "الاستعاذة من خصال السوء والفتن | رواه البخاري" }
    ],
    food: [
        { id: "f1", text: "بِسْمِ اللَّهِ (وإِذا نَسِيَ فِي أَوَّلِهِ فَلْيَقُلْ: بِسْمِ اللَّهِ فِي أَوَّلِهِ وَآخِرِهِ).", count: 1, virtue: "البركة في الطعام ومنع الشيطان منه | رواه أبو داود والترمذي" },
        { id: "f2", text: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا الطَّعَامَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ.", count: 1, virtue: "غفر له ما تقدم من ذنبه | رواه أبو داود والترمذي" },
        { id: "f3", text: "اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَأَطْعِمْنَا خَيْرًا مِنْهُ (وإذا كان لبناً فليقل: اللَّهُمَّ بَارِك لَنَا فِيهِ وَزِدْنَا مِنْهُ).", count: 1, virtue: "طلب البركة والزيادة في الرزق | رواه الترمذي" }
    ]
};

// --- STATIC DATA: 17 AUTHENTIC DUAS ONLY (Dua Database with specific sources) ---
const DUAS_DATA = {
    istikhara: [
        { id: "d1", text: "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ.", source: "الحديث الشريف - صحيح البخاري" }
    ],
    repentance: [
        { id: "d2", text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", source: "سيد الاستغفار - صحيح البخاري" }
    ],
    distress: [
        { id: "d3", text: "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ.", source: "دعاء الكرب - صحيح البخاري وصحيح مسلم" },
        { id: "d4", text: "اللَّهُمَّ إِنِّي عَبْدُكَ، وَابْنُ عَبْدِكَ، وَابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوْ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجِلَاءَ حُزْنِي، وَذَهَابَ هَمِّي.", source: "دعاء الهم والحزن - مسند الإمام أحمد وصححه ابن حبان" }
    ],
    travel: [
        { id: "d5", text: "اللهُ أكبر، اللهُ أكبر، اللهُ أكبر، سُبْحانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا البِرَّ وَالتَّقْوَى، وَمِنَ العَمَلِ مَا Tَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالخَلِيفَةُ فِي الأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ المَنْظَرِ، وَسُوءِ المُنْقَلَبِ فِي المَالِ وَالأَهْلِ.", source: "دعاء السفر - صحيح مسلم" }
    ],
    home_mosque: [
        { id: "d6", text: "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا.", source: "دعاء دخول المنزل - سنن أبي داود" },
        { id: "d7", text: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.", source: "دعاء الخروج من المنزل - سنن أبي داود والترمذي" },
        { id: "d8", text: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.", source: "دعاء دخول المسجد - صحيح مسلم" },
        { id: "d9", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ.", source: "دعاء الخروج من المسجد - صحيح مسلم" }
    ],
    sleep_wake: [
        { id: "d10", text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", source: "دعاء النوم - صحيح البخاري ومسلم" },
        { id: "d11", text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.", source: "دعاء الاستيقاظ - صحيح البخاري" }
    ],
    daily_life: [
        { id: "d12", text: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ.", source: "دعاء قضاء الدين - سنن الترمذي وصححه الألباني" },
        { id: "d13", text: "الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ.", source: "دعاء لبس الثوب - سنن أبي داود وصححه الألباني" },
        { id: "d14", text: "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي مِمَّا ابْتَلَاكَ بِهِ، وَفَضَّلَنِي عَلَى كَثِيرٍ مِمَّنْ خَلَقَ تَفْضِيلًا.", source: "دعاء رؤية المبتلى - سنن الترمذي وحسنه الألباني" },
        { id: "d15", text: "اللَّهُمَّ صَيِّبًا نَافِعًا.", source: "دعاء نزول المطر - صحيح البخاري" },
        { id: "d16", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَخَيْرَ مَا فِيهَا، وَخَيْرَ مَا أُرْسِلَتْ بِهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا، وَشَرِّ مَا فِيهَا، وَشَرِّ مَا أُرْسِلَت *بِهِ.", source: "دعاء الريح - صحيح مسلم" },
        { id: "d17", text: "السَّلَامُ عَلَيْكُمْ دَارَ قَوْمٍ مُؤْمِنِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، نَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ.", source: "دعاء زيارة المقابر - صحيح مسلم" }
    ]
};

// --- STATIC DATA: IBTEHALAT (Direct verified links only - 200 OK) ---
const IBTEHALAT_DATA = [
    { id: "ib2", title: "سيدي يا رسول الله", chanter: "الشيخ سيد النقشبندي", category: "نقشبنديات", url: "https://archive.org/download/Sama3almelouk_yahoo_20160525/%D8%B3%D9%8A%D8%AF%D9%8A%20%D9%8A%D8%A7%20%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20_%D8%A7%D9%84%D9%86%D9%82%D8%B4%D8%A8%D9%86%D8%AF%D9%8A.%20%D9%83%D8%A7%D9%85%D9%84%D8%A7%20%D9%8B.mp3" },
    { id: "ib3", title: "يا من آمن يونس في بطن الحوت", chanter: "الشيخ نصر الدين طوبار", category: "طوباريات", url: "https://archive.org/download/20230916_20230916_0316/002%20%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%8A%D8%A7%20%D9%85%D9%86%20%D8%A2%D9%85%D9%86%D8%AA%20%D9%8A%D9%88%D9%86%D8%B3%20%D9%81%D9%89%20%D8%A8%D8%B7%D9%86%20%D8%A7%D9%84%D8%AD%D9%88%D8%AA%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1.mp3" },
    { id: "ib4", title: "جل المنادي ينادي", chanter: "الشيخ نصر الدين طوبار", category: "طوباريات", url: "https://archive.org/download/20230916_20230916_0316/004%20%20%D8%AC%D9%84%20%D8%A7%D9%84%D9%85%D9%86%D8%A7%D8%AF%D9%8A%20%D9%8A%D9%86%D8%A7%D8%AF%D9%8A%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA%20%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1.mp3" },
    { id: "ib5", title: "يا إله العالمين", chanter: "الشيخ نصر الدين طوبار", category: "طوباريات", url: "https://archive.org/download/20230916_20230916_0316/007%20%20%D9%8A%D8%A7%20%D8%A5%D9%84%D9%87%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%D9%8A%D9%86%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1%20-%20%D8%AE%D8%B4%D9%88%D8%B9%20%D9%88%D8%A7%D8%AD%D8%B3%D8%A7%D8%B3%20%D9%84%D8%A7%D9%8A%D9%88%D8%B5%D9%81.mp3" },
    { id: "ib6", title: "يا مؤنسي في وحدتي", chanter: "الشيخ نصر الدين طوبار", category: "طوباريات", url: "https://archive.org/download/20230916_20230916_0316/008%20%20%D9%8A%D8%A7%20%D9%85%D8%A4%D9%86%D8%B3%D9%8A%20%D9%81%D9%8A%20%D9%88%D8%AD%D8%AF%D8%AA%D9%8A%20%D9%8A%D8%A7%20%D9%85%D9%86%D9%82%D8%B0%D9%8A%20%D9%81%D9%8A%20%D8%B4%D8%AF%D8%AA%D9%8A%20_.%20%D9%86%D8%B5%D8%B1%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86%20%D8%B7%D9%88%D8%A8%D8%A7%D8%B1.mp3" }
];

    // Correcting URL encoded typo for mawlay in database (removed as direct URL is now clean)

// Override removed

// --- STATIC DATA: RECITERS (Audio Surahs with verified servers) ---
const RECITERS_DATA = [
    { id: "rec1", name: "عبد الباسط عبد الصمد", style: "تجويد", code: "basit_mjwd", baseUrl: "https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/" },
    { id: "rec2", name: "محمد صديق المنشاوي", style: "تجويد", code: "minsh_mjwd", baseUrl: "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/" },
    { id: "rec3", name: "محمود خليل الحصري", style: "تجويد", code: "husr_mjwd", baseUrl: "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/" },
    { id: "rec4", name: "مصطفى إسماعيل", style: "تجويد", code: "mustafa_mjwd", baseUrl: "https://server8.mp3quran.net/mustafa/Almusshaf-Al-Mojawwad/" },
    { id: "rec5", name: "محمود علي البنا", style: "تجويد", code: "bna_mjwd", baseUrl: "https://server8.mp3quran.net/bna/Almusshaf-Al-Mojawwad/" },
    { id: "rec6", name: "محمد محمود الطبلاوي", style: "تجويد", code: "tblawi_mjwd", baseUrl: "https://server12.mp3quran.net/tblawi/Al-Mojawwad/" },
    { id: "rec7", name: "ماهر المعيقلي", style: "تجويد", code: "maher_mjwd", baseUrl: "https://server12.mp3quran.net/maher/Almusshaf-Al-Mojawwad/" }
];

// --- FALLBACK/CURATED AYAH FOR HOME DASHBOARD ---
const CURATED_AYAS = [
    { text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ", meta: "سورة البقرة - الآية 255 (آية الكرسي)" },
    { text: "إِنَّ مَعَ الْعُسْرِ يُسْرًا", meta: "سورة الشرح - الآية 6" },
    { text: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ", meta: "سورة البقرة - الآية 186" },
    { text: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ", meta: "سورة إبراهيم - الآية 40" },
    { text: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", meta: "سورة الرعد - الآية 28" }
];

// --- GLOBAL APPLICATION STATE ---
const appState = {
    theme: "dark",
    activePage: "home",
    
    // Quran API and Tafsir cache
    surahListCache: null,
    fullQuranCache: null,
    searchIndex: [],
    openedSurahData: null,
    openedSurahNumber: null,
    readerFontSizeClass: "size-md",
    readerLayout: "list", // 'list' or 'page'
    tafsirCache: {}, // surahNum -> list of ayah Tafsirs
    
    // Audio Player State
    audioPlayingType: null, // 'quran' or 'ibtehal' or null
    audioPlayingId: null, // surahNumber or ibtehalId
    audioReciterId: "rec1",
    audioPlayerOpened: false,
    lastVolume: 0.8,
    isShuffle: false,
    isRepeat: false,
    sleepTimer: {
        type: null, // 'time' or 'end' or null
        timeLeft: 0, // seconds
        intervalId: null
    },
    
    // Persistent LocalStorage parameters
    tasbih: {
        currentCount: 0,
        totalToday: 0,
        target: 33,
        dhikr: "سبحان الله"
    },
    adhkarCounters: {},
    khatmaPlan: null,
    
    // User Settings
    settings: {
        soundEnabled: true,
        vibeEnabled: true
    },
    
    // GPS Geolocation
    userCoordinates: null,
    cityName: "مكة المكرمة",
    prayerTimes: null
};

// --- INITIALIZE APPLICATION ---
document.addEventListener("DOMContentLoaded", () => {
    // Global Error Handling
    window.addEventListener("error", (e) => {
        console.error("Global Error:", e.error);
        if (e.message && e.message.toLowerCase().includes("script error")) return;
        showToast("حدث خطأ غير متوقع. يرجى تحديث الصفحة إذا استمرت المشكلة.", "error");
    });
    window.addEventListener("unhandledrejection", (e) => {
        console.error("Unhandled Rejection:", e.reason);
        // We only log it or show a quiet toast for network rejections
    });

    // Unregister Service Worker & Clear Caches to resolve stale caching issues permanently
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then(registrations => {
            for (let registration of registrations) {
                registration.unregister();
            }
        });
    }
    if ('caches' in window) {
        caches.keys().then(names => {
            for (let name of names) {
                caches.delete(name);
            }
        });
    }

    loadSavedState();
    initTheme();
    initRouter();
    initClock();
    initSearch();
    initQuranSearchIndex();
    initDashboard();
    initQuran();
    initRecitations();

    initAdhkar();
    initDuas();
    initIbtehalat();
    initTasbih();
    initKhatma();
    initContactForm();
    initAudioSystem();

    // Hide Splash Screen with smooth fade out
    setTimeout(() => {
        const splash = document.getElementById("appSplashScreen");
        if (splash) {
            splash.classList.add("splash-fade-out");
            setTimeout(() => splash.remove(), 500);
        }
    }, 1200);
});

// --- STATE STORAGE HANDLERS ---
function loadSavedState() {
    try {
        const saved = localStorage.getItem("quran_app_state");
        if (saved) {
            const parsed = JSON.parse(saved);
            // Force dark theme and ignore any saved light theme
            appState.theme = "dark";
            if (parsed.tasbih && typeof parsed.tasbih === 'object') {
                appState.tasbih = { ...appState.tasbih, ...parsed.tasbih };
            }
            if (parsed.khatmaPlan) appState.khatmaPlan = parsed.khatmaPlan;
            if (parsed.settings && typeof parsed.settings === 'object') {
                appState.settings = { ...appState.settings, ...parsed.settings };
            }
            if (parsed.audioState) {
                appState.savedAudioState = parsed.audioState;
            }
        }
    } catch (e) {
        console.error("Error loading localStorage state:", e);
    }
}

function saveState() {
    try {
        const dataToSave = {
            theme: appState.theme,
            tasbih: appState.tasbih,
            khatmaPlan: appState.khatmaPlan,
            settings: appState.settings,
            audioState: {
                playingType: appState.audioPlayingType,
                playingId: appState.audioPlayingId,
                reciterId: appState.audioReciterId,
                currentTime: audio ? audio.currentTime : 0,
                playerOpened: appState.audioPlayerOpened,
                isPlaying: audio ? !audio.paused : false,
                trackName: document.getElementById("playerSurahName") ? document.getElementById("playerSurahName").innerText : "",
                reciterName: document.getElementById("playerReciterName") ? document.getElementById("playerReciterName").innerText : ""
            }
        };
        localStorage.setItem("quran_app_state", JSON.stringify(dataToSave));
    } catch (e) {
        console.error("Error saving state to localStorage:", e);
    }
}

// --- THEME SWITCHER CONTROLLER (Force Dark Theme Only) ---
function initTheme() {
    // Force olive green dark theme on the document body
    document.body.classList.remove("light-theme");
    document.body.classList.add("dark-theme");
    
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
        btn.remove(); // Safely remove the button if present
    }
}

// --- SPA ROUTING & SIDEBAR TOGGLE ---
function initRouter() {
    const navItems = document.querySelectorAll(".nav-item");
    const sections = document.querySelectorAll(".page-section");
    const sidebar = document.getElementById("appSidebar");
    const menuBtn = document.getElementById("menuToggleBtn");
    const closeBtn = document.getElementById("closeSidebarBtn");
    const overlay = document.getElementById("sidebarOverlay");

    const navigateTo = (targetId) => {
        sections.forEach(sec => sec.classList.remove("active"));
        navItems.forEach(item => item.classList.remove("active"));

        const targetSection = document.getElementById("page-" + targetId);
        if (targetSection) {
            targetSection.classList.add("active");
            appState.activePage = targetId;
            
            navItems.forEach(item => {
                if (item.getAttribute("data-page-target") === targetId) {
                    item.classList.add("active");
                }
            });
            
            if (sidebar) sidebar.classList.remove("sidebar-open");
            if (overlay) overlay.classList.remove("active");
            
            const contentWrapper = document.getElementById("pageContentWrapper");
            if (contentWrapper) contentWrapper.scrollTop = 0;
            
            if (targetId === "khatma") renderKhatmaPlan();
        }
    };

    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const target = item.getAttribute("data-page-target");
            navigateTo(target);
            window.location.hash = target;
        });
    });

    // Dynamic pathname router to support PWA routing without physical HTML files
    const path = window.location.pathname;
    const match = path.match(/\/surah\/([a-z0-9\-]+)\.html/);
    let initialSurahNum = window.INITIAL_SURAH_NUM || null;
    
    if (match) {
        const slug = match[1];
        const index = SURAH_SLUGS.indexOf(slug);
        if (index !== -1) {
            initialSurahNum = index + 1;
        }
    }

    if (window.location.hash) {
        const hashTarget = window.location.hash.substring(1);
        const validPages = ["home", "quran", "recitations", "adhkar", "duas", "ibtehalat", "tasbih", "khatma", "about"];
        if (validPages.includes(hashTarget)) {
            navigateTo(hashTarget);
        }
    } else if (initialSurahNum) {
        // If loaded from SEO generated surah page or parsed dynamic URL
        setTimeout(() => openSurahReader(initialSurahNum), 500);
    }

    if (menuBtn) {
        menuBtn.addEventListener("click", () => {
            if (sidebar) sidebar.classList.add("sidebar-open");
            if (overlay) overlay.classList.add("active");
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            if (sidebar) sidebar.classList.remove("sidebar-open");
            if (overlay) overlay.classList.remove("active");
        });
    }

    if (overlay) {
        overlay.addEventListener("click", () => {
            if (sidebar) sidebar.classList.remove("sidebar-open");
            if (overlay) overlay.classList.remove("active");
        });
    }

    document.querySelectorAll(".quick-action-link, .quick-features-link").forEach(link => {
        link.addEventListener("click", (e) => {
            const page = link.getAttribute("data-target-page");
            if (page) {
                navigateTo(page);
                window.location.hash = page;
            }
        });
    });

    const sidebarLogo = document.querySelector(".sidebar-logo");
    if (sidebarLogo) {
        sidebarLogo.addEventListener("click", (e) => {
            e.preventDefault();
            navigateTo("home");
            window.location.hash = "home";
        });
    }
}
// --- UTILITY: ARABIC NORMALIZATION ---
function normalizeArabic(text) {
    if (!text) return "";
    return text.replace(/[أإآاٱ]/g, 'ا')
               .replace(/[ةه]/g, 'ه')
               .replace(/[يىئ]/g, 'ي')
               .replace(/[ؤ]/g, 'و')
               .replace(/ء/g, '')
               .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // Remove tashkeel, dagger alif, and tatweel
               .replace(/\s+/g, ' ')
               .trim();
}

function searchSurahs(query, surahList) {
    if (!query || query.trim() === "") return surahList;
    
    let rawQuery = query.trim().toLowerCase();
    let normQuery = normalizeArabic(rawQuery).replace(/^سوره\s*/, '').trim();
    if (normQuery === "") return surahList;

    // Aliases
    if (normQuery === "ياسين") normQuery = "يس";
    if (normQuery === "طاهه") normQuery = "طه";

    let queryNoSpace = normQuery.replace(/\s+/g, '');

    const scored = surahList.map(surah => {
        let normSurah = normalizeArabic(surah.name).replace(/^سوره\s*/, '').trim();
        let surahNoSpace = normSurah.replace(/\s+/g, '');
        let englishName = surah.englishName.toLowerCase();
        let score = 0;

        if (normSurah === normQuery || surahNoSpace === queryNoSpace || englishName === rawQuery || surah.number.toString() === rawQuery) {
            score = 100;
        } else if (normSurah.startsWith(normQuery) || surahNoSpace.startsWith(queryNoSpace) || englishName.startsWith(rawQuery)) {
            score = 80;
        } else if (normSurah.replace(/^ال/, '').startsWith(normQuery.replace(/^ال/, '')) || surahNoSpace.replace(/^ال/, '').startsWith(queryNoSpace.replace(/^ال/, ''))) {
            score = 70;
        } else if (normSurah.includes(normQuery) || surahNoSpace.includes(queryNoSpace) || englishName.includes(rawQuery)) {
            score = 50;
        } else if (normSurah.replace(/^ال/, '').includes(normQuery) || surahNoSpace.replace(/^ال/, '').includes(queryNoSpace)) {
            score = 40;
        } else if (normQuery.startsWith("ال") && normSurah.includes(normQuery.replace(/^ال/, ''))) {
            score = 30;
        } else {
            // Fuzzy search subsequence
            let qIdx = 0;
            for (let i = 0; i < surahNoSpace.length && qIdx < queryNoSpace.length; i++) {
                if (surahNoSpace[i] === queryNoSpace[qIdx]) qIdx++;
            }
            if (qIdx === queryNoSpace.length) {
                score = 10;
            }
        }

        return { surah, score };
    }).filter(item => item.score > 0);

    scored.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.surah.number - b.surah.number;
    });

    return scored.map(item => item.surah);
}

// --- UTILITY: ARABIC NORMALIZATION FOR COMPREHENSIVE QURAN SEARCH ---
function normalizeArabicForSearch(text) {
    if (!text) return "";
    return text
        .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // remove diacritics (tashkeel), dagger alif, and tatweel
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/\s+/g, ' ')
        .trim();
}

async function initQuranSearchIndex() {
    const tabSurahs = document.getElementById("btnTabSurahs");
    const tabQuranSearch = document.getElementById("btnTabQuranSearch");
    const surahsContainer = document.getElementById("surahsIndexContainer");
    const searchContainer = document.getElementById("quranSearchContainer");
    
    if (tabSurahs && tabQuranSearch && surahsContainer && searchContainer) {
        tabSurahs.addEventListener("click", () => {
            tabSurahs.classList.add("active");
            tabQuranSearch.classList.remove("active");
            surahsContainer.classList.remove("hidden");
            searchContainer.classList.add("hidden");
        });
        
        tabQuranSearch.addEventListener("click", () => {
            tabQuranSearch.classList.add("active");
            tabSurahs.classList.remove("active");
            searchContainer.classList.remove("hidden");
            surahsContainer.classList.add("hidden");
            const input = document.getElementById("fullQuranSearchInput");
            if (input) input.focus();
        });
    }

    const input = document.getElementById("fullQuranSearchInput");
    const clearBtn = document.getElementById("fullSearchClearBtn");
    const suggestionsBox = document.getElementById("fullQuranSearchSuggestions");
    const statsContainer = document.getElementById("searchStatsContainer");
    const statsCount = document.getElementById("searchResultsCount");
    const spinner = document.getElementById("searchLoadingSpinner");
    const resultsList = document.getElementById("searchResultsList");

    // Load full Quran data
    try {
        let cached = localStorage.getItem("simplified_quran");
        let fullQuran = null;
        if (cached) {
            fullQuran = JSON.parse(cached);
        } else {
            if (spinner) spinner.classList.remove("hidden");
            const response = await fetch("https://api.alquran.cloud/v1/quran/quran-uthmani");
            if (!response.ok) throw new Error("Failed to download full Quran text");
            const resData = await response.json();
            const rawSurahs = resData.data.surahs;
            fullQuran = rawSurahs.map(s => ({
                number: s.number,
                name: s.name,
                englishName: s.englishName,
                revelationType: s.revelationType,
                ayahs: s.ayahs.map(a => ({
                    numberInSurah: a.numberInSurah,
                    text: a.text
                }))
            }));
            localStorage.setItem("simplified_quran", JSON.stringify(fullQuran));
        }

        appState.fullQuranCache = fullQuran;
        
        // Build Search Index
        appState.searchIndex = [];
        fullQuran.forEach(surah => {
            surah.ayahs.forEach(ayah => {
                appState.searchIndex.push({
                    surahNum: surah.number,
                    surahName: surah.name,
                    ayahNum: ayah.numberInSurah,
                    text: ayah.text,
                    normalizedText: normalizeArabicForSearch(ayah.text)
                });
            });
        });

        if (spinner) spinner.classList.add("hidden");
    } catch (e) {
        console.error("Quran Indexing error:", e);
        if (spinner) spinner.classList.add("hidden");
        showToast("تعذر تحميل فهرس البحث القرآني الكامل، سيتم استخدام محرك البحث المبسط.", "error");
    }

    if (!input) return;

    // Clear search
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            input.value = "";
            clearBtn.classList.add("hidden");
            if (suggestionsBox) suggestionsBox.classList.add("hidden");
            if (statsContainer) statsContainer.classList.add("hidden");
            if (resultsList) resultsList.innerHTML = "";
            input.focus();
        });
    }

    const performSearch = () => {
        const rawQuery = input.value.trim();
        if (rawQuery.length === 0) {
            if (clearBtn) clearBtn.classList.add("hidden");
            if (suggestionsBox) suggestionsBox.classList.add("hidden");
            if (statsContainer) statsContainer.classList.add("hidden");
            if (resultsList) resultsList.innerHTML = "";
            return;
        }

        if (clearBtn) clearBtn.classList.remove("hidden");

        if (!appState.searchIndex || appState.searchIndex.length === 0) {
            return;
        }

        const queryNorm = normalizeArabicForSearch(rawQuery);
        if (queryNorm.length < 2) {
            if (suggestionsBox) suggestionsBox.classList.add("hidden");
            return;
        }

        // Live Search Suggestions (up to 5 items)
        const suggestions = appState.searchIndex
            .filter(item => item.normalizedText.includes(queryNorm))
            .slice(0, 5);

        renderSuggestions(suggestions, rawQuery);

        // Render full search results in resultsList
        const results = appState.searchIndex.filter(item => item.normalizedText.includes(queryNorm));
        renderSearchResults(results, rawQuery);
    };

    const renderSuggestions = (list, rawQuery) => {
        if (!suggestionsBox) return;
        suggestionsBox.innerHTML = "";
        
        if (list.length === 0) {
            suggestionsBox.classList.add("hidden");
            return;
        }

        list.forEach(item => {
            const div = document.createElement("div");
            div.className = "suggestion-item";
            
            // Highlight search query in suggestion snippet
            const regex = buildHighlightRegex(rawQuery);
            let displayText = item.text.substring(0, 75);
            if (item.text.length > 75) displayText += "...";
            const highlightedText = regex 
                ? displayText.replace(regex, match => `<span class="highlight">${match}</span>`)
                : displayText;

            div.innerHTML = `
                <span class="suggestion-text">${highlightedText}</span>
                <span class="suggestion-meta">سورة ${item.surahName}: ${item.ayahNum}</span>
            `;
            div.addEventListener("click", () => {
                suggestionsBox.classList.add("hidden");
                openSurahReader(item.surahNum, item.ayahNum);
            });
            suggestionsBox.appendChild(div);
        });

        suggestionsBox.classList.remove("hidden");
    };

    const renderSearchResults = (list, rawQuery) => {
        if (!resultsList || !statsContainer || !statsCount) return;
        resultsList.innerHTML = "";
        
        if (list.length === 0) {
            statsCount.innerText = "لم يتم العثور على نتائج";
            statsContainer.classList.remove("hidden");
            resultsList.innerHTML = `<div class="no-results-message">لم يتم العثور على نتائج مطابقة لبحثك عن "${rawQuery}"</div>`;
            return;
        }

        // Update results counter
        statsCount.innerText = `تم العثور على ${list.length} آية`;
        statsContainer.classList.remove("hidden");

        const regex = buildHighlightRegex(rawQuery);

        list.forEach((item, index) => {
            const card = document.createElement("div");
            card.className = "search-result-card";
            card.id = `search-res-${index}`;
            
            const isLong = item.text.length > 120;
            const shortText = isLong ? item.text.substring(0, 120) + "..." : item.text;
            
            const textToRender = isLong ? shortText : item.text;
            const highlightedText = regex 
                ? textToRender.replace(regex, match => `<span class="highlight">${match}</span>`)
                : textToRender;
            
            const fullHighlightedText = regex 
                ? item.text.replace(regex, match => `<span class="highlight">${match}</span>`)
                : item.text;

            card.innerHTML = `
                <div class="search-result-header">
                    <span class="search-result-title">سورة ${item.surahName}</span>
                    <span class="search-result-badge">الآية ${item.ayahNum}</span>
                </div>
                <div class="search-result-text Amiri" data-full-text="${item.text}" data-is-expanded="false" data-index="${index}">
                    ${highlightedText}
                </div>
                <div class="search-result-actions">
                    ${isLong ? `
                        <button class="search-result-more-btn" id="expand-btn-${index}">
                            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            <span>عرض الآية كاملة</span>
                        </button>
                    ` : '<span></span>'}
                    <button class="go-to-ayah-btn" id="go-to-${index}">
                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                        <span>انتقال للآية</span>
                    </button>
                </div>
            `;

            const textEl = card.querySelector(".search-result-text");
            const expandBtn = card.querySelector(".search-result-more-btn");
            
            const toggleExpand = () => {
                if (!isLong) return;
                const isExpanded = textEl.getAttribute("data-is-expanded") === "true";
                if (isExpanded) {
                    textEl.innerHTML = highlightedText;
                    textEl.setAttribute("data-is-expanded", "false");
                    if (expandBtn) {
                        expandBtn.querySelector("span").innerText = "عرض الآية كاملة";
                        expandBtn.querySelector("svg").style.transform = "rotate(0deg)";
                    }
                } else {
                    textEl.innerHTML = fullHighlightedText;
                    textEl.setAttribute("data-is-expanded", "true");
                    if (expandBtn) {
                        expandBtn.querySelector("span").innerText = "تقليص النص";
                        expandBtn.querySelector("svg").style.transform = "rotate(180deg)";
                    }
                }
            };

            if (isLong) {
                textEl.addEventListener("click", toggleExpand);
                if (expandBtn) expandBtn.addEventListener("click", toggleExpand);
            } else {
                textEl.addEventListener("click", () => {
                    openSurahReader(item.surahNum, item.ayahNum);
                });
            }

            const goToBtn = card.querySelector(".go-to-ayah-btn");
            goToBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                openSurahReader(item.surahNum, item.ayahNum);
            });

            resultsList.appendChild(card);
        });
    };

    input.addEventListener("input", debounce(performSearch, 250));

    document.addEventListener("click", (e) => {
        if (input && suggestionsBox && !input.contains(e.target) && !suggestionsBox.contains(e.target)) {
            suggestionsBox.classList.add("hidden");
        }
    });
}

function buildHighlightRegex(query) {
    const norm = normalizeArabicForSearch(query);
    if (!norm) return null;
    
    const escapedParts = [];
    for (let char of norm) {
        let pattern = "";
        if (char === 'ا') {
            pattern = '[أإآاٱ]';
        } else if (char === 'ي') {
            pattern = '[يىئ]';
        } else if (char === 'ه') {
            pattern = '[ةه]';
        } else if (char === ' ') {
            pattern = '\\s+';
        } else {
            pattern = escapeRegExp(char);
        }
        
        if (char !== ' ') {
            pattern += '[\u064B-\u065F\u0670\u0640]*';
        }
        escapedParts.push(pattern);
    }
    
    return new RegExp(escapedParts.join(''), 'g');
}

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// --- UTILITY: TOAST NOTIFICATIONS ---
function showToast(message, type = "info") {
    // بناءً على طلب المستخدم: إلغاء الرسائل عند تغيير أو اختيار شيء (إلا في حالة الأخطاء)
    if (type !== "error") return;

    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    const textNode = document.createElement("span");
    textNode.innerText = message;
    
    const closeBtn = document.createElement("button");
    closeBtn.className = "toast-close";
    closeBtn.innerHTML = "&times;";
    closeBtn.onclick = () => toast.remove();
    
    toast.appendChild(textNode);
    toast.appendChild(closeBtn);
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// --- UTILITY: DEBOUNCE FUNCTION ---
function debounce(func, timeout = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => { func.apply(this, args); }, timeout);
    };
}

// --- UTILITY: SYNTHESIZED SOUND EFFECTS ---
function playClickSound(frequency = 800, duration = 0.05) {
    if (!appState.settings.soundEnabled) return;
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        
        oscillator.start(audioCtx.currentTime);
        oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
        console.log("AudioContext blocked/unsupported", e);
    }
}

function triggerVibration(duration = 40) {
    if (appState.settings.vibeEnabled && navigator.vibrate) {
        navigator.vibrate(duration);
    }
}

// --- LIVE CLOCK & HIJRI DATE ---
function initClock() {
    const clockEl = document.getElementById("headerClock");
    const dateEl = document.getElementById("headerHijri");
    if (!clockEl || !dateEl) return;
    
    const updateTime = () => {
        const now = new Date();
        clockEl.innerText = now.toLocaleTimeString("ar-EG", { hour12: false });
        
        const hijriStr = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(now);
        dateEl.innerText = hijriStr;
    };
    
    updateTime();
    setInterval(updateTime, 1000);
}

// --- GLOBAL SEARCH ENGINE ---
function initSearch() {
    const searchInput = document.getElementById("globalSearchInput");
    const suggestionsBox = document.getElementById("searchSuggestions");
    if (!searchInput || !suggestionsBox) return;
    
    const handleSearch = () => {
        const rawQuery = searchInput.value.trim().toLowerCase();
        const query = normalizeArabic(rawQuery);
        
        if (rawQuery.length < 2) {
            suggestionsBox.classList.add("hidden");
            return;
        }
        
        const suggestions = [];
        
        if (appState.surahListCache) {
            const results = searchSurahs(rawQuery, appState.surahListCache);
            results.forEach(surah => {
                suggestions.push({
                    title: surah.name,
                    subtitle: `${surah.englishName} (سورة رقم ${surah.number})`,
                    category: "القرآن الكريم",
                    action: () => openSurahReader(surah.number)
                });
            });
        }
        
        Object.keys(ADHKAR_DATA).forEach(cat => {
            ADHKAR_DATA[cat].forEach(dhikr => {
                if (dhikr.text.includes(query)) {
                    suggestions.push({
                        title: dhikr.text.substring(0, 40) + "...",
                        subtitle: `من أذكار ${getCategoryArabicName(cat)}`,
                        category: "الأذكار",
                        action: () => {
                            window.location.hash = "adhkar";
                            const tab = document.querySelector(`.adhkar-tab[data-adhkar-cat="${cat}"]`);
                            if (tab) tab.click();
                            setTimeout(() => {
                                const el = document.getElementById(dhikr.id);
                                if (el) {
                                    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                    el.classList.add("dhikr-click-ripple");
                                    setTimeout(() => el.classList.remove("dhikr-click-ripple"), 1500);
                                }
                            }, 300);
                        }
                    });
                }
            });
        });
        
        Object.keys(DUAS_DATA).forEach(cat => {
            DUAS_DATA[cat].forEach(dua => {
                if (dua.text.includes(query)) {
                    suggestions.push({
                        title: dua.text.substring(0, 40) + "...",
                        subtitle: `من أدعية ${getDuaCategoryArabicName(cat)}`,
                        category: "الأدعية المأثورة",
                        action: () => {
                            window.location.hash = "duas";
                            const tab = document.querySelector(`.dua-tab[data-dua-cat="${cat}"]`);
                            if (tab) tab.click();
                            setTimeout(() => {
                                const el = document.getElementById(dua.id);
                                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }, 300);
                        }
                    });
                }
            });
        });

        renderSuggestions(suggestions);
    };

    const renderSuggestions = (list) => {
        suggestionsBox.innerHTML = "";
        if (list.length === 0) {
            const noRes = document.createElement("div");
            noRes.className = "suggestion-item";
            noRes.innerHTML = `<span class="suggestion-subtitle">لا توجد نتائج مطابقة لبحثك</span>`;
            suggestionsBox.appendChild(noRes);
        } else {
            list.slice(0, 6).forEach(item => {
                const row = document.createElement("div");
                row.className = "suggestion-item";
                row.innerHTML = `
                    <div>
                        <div class="suggestion-title">${item.title}</div>
                        <div class="suggestion-subtitle">${item.subtitle}</div>
                    </div>
                    <span class="suggestion-category">${item.category}</span>
                `;
                row.addEventListener("click", () => {
                    item.action();
                    suggestionsBox.classList.add("hidden");
                    searchInput.value = "";
                });
                suggestionsBox.appendChild(row);
            });
        }
        suggestionsBox.classList.remove("hidden");
    };

    searchInput.addEventListener("input", debounce(handleSearch, 300));
    
    document.addEventListener("click", (e) => {
        if (searchInput && suggestionsBox && !searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
            suggestionsBox.classList.add("hidden");
        }
    });
}

function getCategoryArabicName(cat) {
    const names = { morning: "الصباح", evening: "المساء", sleep: "النوم", wakeup: "الاستيقاظ", prayer: "الصلاة", food: "الطعام" };
    return names[cat] || cat;
}

function getDuaCategoryArabicName(cat) {
    const names = { istikhara: "الاستخارة", repentance: "الاستغفار", distress: "الكرب والهم", travel: "السفر", home_mosque: "المنزل والمسجد", sleep_wake: "النوم والاستيقاظ", daily_life: "الأدعية اليومية" };
    return names[cat] || cat;
}

// --- HOME DASHBOARD CONTROLLER ---
function initDashboard() {
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const selectedAyah = CURATED_AYAS[dayOfYear % CURATED_AYAS.length];
    
    const dailyAyahText = document.getElementById("dailyAyahText");
    const dailyAyahMeta = document.getElementById("dailyAyahMeta");
    
    if (dailyAyahText) dailyAyahText.innerText = `﴿ ${selectedAyah.text} ﴾`;
    if (dailyAyahMeta) dailyAyahMeta.innerText = selectedAyah.meta;
}

// --- QURAN BROWSER & READER (Surahs List + Surah Text + Tafsir) ---
function initQuran() {
    const grid = document.getElementById("surahsGridContainer");
    const searchInput = document.getElementById("quranSearchInput");
    if (!grid || !searchInput) return;

    const fetchSurahs = async () => {
        try {
            const cached = sessionStorage.getItem("quran_surahs_list");
            if (cached) {
                appState.surahListCache = JSON.parse(cached);
                renderSurahsList(appState.surahListCache);
                return;
            }

            const response = await fetch("https://api.alquran.cloud/v1/surah");
            if (!response.ok) throw new Error("Network issue fetching Surahs");
            const data = await response.json();
            
            appState.surahListCache = data.data;
            sessionStorage.setItem("quran_surahs_list", JSON.stringify(data.data));
            renderSurahsList(appState.surahListCache);
        } catch (error) {
            console.error(error);
            showToast("فشل جلب السور من الخادم، يرجى التحقق من اتصالك بالشبكة.", "error");
            grid.innerHTML = `<div class="empty-favorites"><p>تعذر الاتصال بـ API القرآن الكريم. يرجى إعادة تحميل الصفحة.</p></div>`;
        }
    };

    const renderSurahsList = (list) => {
        grid.innerHTML = "";
        list.forEach(surah => {
            const card = document.createElement("a");
            const slug = SURAH_SLUGS[surah.number - 1];
            card.href = `/surah/${slug}.html`;
            card.className = "surah-card";
            card.style.textDecoration = "none";
            card.style.color = "inherit";
            card.setAttribute("data-surah-num", surah.number);
            
            card.innerHTML = `
                <div class="surah-card-header">
                    <span class="surah-arabic-name">${surah.name}</span>
                    <div class="surah-number-badge">${surah.number}</div>
                </div>
                <div class="surah-card-footer">
                    <span class="surah-type-meta">${surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'}</span>
                    <span class="surah-verses-count">${surah.numberOfAyahs} آية</span>
                </div>
            `;
            
            card.addEventListener("click", (e) => {
                e.preventDefault();
                openSurahReader(surah.number);
            });
            grid.appendChild(card);
        });
    };

    const filterAndSearchSurahs = () => {
        if (!appState.surahListCache) return;
        const rawQuery = searchInput.value.trim().toLowerCase();
        const query = normalizeArabic(rawQuery);

        let filtered = searchSurahs(rawQuery, appState.surahListCache);

        renderSurahsList(filtered);
    };

    searchInput.addEventListener("input", filterAndSearchSurahs);
    fetchSurahs();

    const backBtn = document.getElementById("backToQuranBtn");
    if (backBtn) {
        backBtn.addEventListener("click", () => {
            navigateToPage("home");
        });
    }

    // FontSize manipulation
    const readerContainer = document.getElementById("surahReadingContainer");
    if (readerContainer) {
        // Default layout setup
        appState.readerLayout = "page";
        appState.readerFontSizeClass = "size-md";
        readerContainer.className = `surah-reading-container page-layout Amiri ${appState.readerFontSizeClass}`;
    }
    
    const toggleModeBtn = document.getElementById("toggleModeBtn");
    const interactiveAudioControls = document.getElementById("interactiveAudioControls");
    
    // Hide interactive controls by default
    if (interactiveAudioControls) interactiveAudioControls.classList.add("hidden");

    const reciterSelect = document.getElementById("interactiveReciterSelect");
    if (reciterSelect) {
        reciterSelect.addEventListener("change", () => {
            if (appState.audioPlayingType === "ayah" && appState.currentInteractiveSurah && appState.currentInteractiveAyah) {
                playAyahAudio(appState.currentInteractiveSurah, appState.currentInteractiveAyah);
            }
        });
    }
    
    if (toggleModeBtn) {
        toggleModeBtn.addEventListener("click", () => {
            if (!readerContainer) return;
            if (appState.readerLayout === "page") {
                appState.readerLayout = "list";
                readerContainer.className = `surah-reading-container list-layout Amiri ${appState.readerFontSizeClass}`;
                toggleModeBtn.innerText = "العودة للقراءة العادية";
                if (interactiveAudioControls) interactiveAudioControls.classList.remove("hidden");
                const basmalahSection = document.getElementById("basmalahSection");
                if (basmalahSection && appState.openedSurahNumber !== 9 && appState.openedSurahNumber !== 1) {
                    basmalahSection.classList.remove("hidden");
                }
                document.querySelectorAll(".ayah-row").forEach(r => {
                    r.style.cursor = "pointer";
                });
            } else {
                appState.readerLayout = "page";
                readerContainer.className = `surah-reading-container page-layout Amiri ${appState.readerFontSizeClass}`;
                toggleModeBtn.innerText = "الانتقال للقراءة التفاعلية";
                if (interactiveAudioControls) interactiveAudioControls.classList.add("hidden");
                const basmalahSection = document.getElementById("basmalahSection");
                if (basmalahSection) {
                    if (appState.openedSurahNumber !== 9 && appState.openedSurahNumber !== 1) {
                        basmalahSection.classList.remove("hidden");
                    } else {
                        basmalahSection.classList.add("hidden");
                    }
                }
                document.querySelectorAll(".ayah-row").forEach(r => {
                    r.style.cursor = "default";
                    r.classList.remove("playing-ayah");
                });
                if (appState.audioPlayingType === "ayah") {
                    audio.pause();
                    appState.audioPlayingType = null;
                    appState.currentInteractiveSurah = null;
                    appState.currentInteractiveAyah = null;
                    updatePlayBtnIcons(false);
                    const wave = document.getElementById("soundWaveIndicator");
                    if (wave) wave.classList.add("paused");
                }
            }
        });
    }

    // Prev/Next Surah Navigation
    const prevSurahBtn = document.getElementById("readerPrevSurahBtn");
    if (prevSurahBtn) {
        prevSurahBtn.addEventListener("click", () => {
            if (appState.openedSurahNumber > 1) {
                openSurahReader(appState.openedSurahNumber - 1);
            }
        });
    }

    const nextSurahBtn = document.getElementById("readerNextSurahBtn");
    if (nextSurahBtn) {
        nextSurahBtn.addEventListener("click", () => {
            if (appState.openedSurahNumber < 114) {
                openSurahReader(appState.openedSurahNumber + 1);
            }
        });
    }
}

function navigateToPage(pageId) {
    document.querySelectorAll(".page-section").forEach(s => s.classList.remove("active"));
    const sec = document.getElementById("page-" + pageId);
    if (sec) sec.classList.add("active");
    appState.activePage = pageId;
    window.location.hash = pageId;
}

function toArabicDigits(num) {
    const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
}

async function openSurahReader(surahNum, targetAyahNum = null) {
    navigateToPage("quran-reader");
    const titleEl = document.getElementById("readerSurahTitle");
    const metaEl = document.getElementById("readerSurahMeta");
    const wrapper = document.getElementById("ayahsWrapper");
    const basmalahEl = document.getElementById("basmalahSection");
    
    // Enable/disable navigation buttons
    const prevBtn = document.getElementById("readerPrevSurahBtn");
    const nextBtn = document.getElementById("readerNextSurahBtn");
    prevBtn.disabled = (surahNum === 1);
    nextBtn.disabled = (surahNum === 114);
    
    titleEl.innerText = "جاري تحميل السورة...";
    metaEl.innerText = "";
    wrapper.innerHTML = `<div class="card-loader-large"></div>`;
    basmalahEl.classList.add("hidden");

    try {
        let surah = null;
        if (appState.fullQuranCache) {
            const cachedSurah = appState.fullQuranCache.find(s => s.number === surahNum);
            if (cachedSurah) {
                surah = cachedSurah;
            }
        }

        if (!surah) {
            const response = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}`);
            if (!response.ok) throw new Error("Could not fetch surah");
            const data = await response.json();
            surah = data.data;
        }
        
        appState.openedSurahData = surah;
        appState.openedSurahNumber = surahNum;
        
        titleEl.innerText = surah.name;
        metaEl.innerText = `سورة ${surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} - آياتها ${surah.numberOfAyahs || surah.ayahs.length}`;
        
        if (surahNum === 9 || surahNum === 1) {
            basmalahEl.classList.add("hidden");
        } else {
            basmalahEl.classList.remove("hidden");
        }

        // Render ayahs using chunking (Lazy Load)
        wrapper.innerHTML = "";
        let currentIndex = 0;
        const chunkSize = 30;

        const renderChunk = () => {
            const fragment = document.createDocumentFragment();
            const endIndex = Math.min(currentIndex + chunkSize, surah.ayahs.length);
            
            for (let i = currentIndex; i < endIndex; i++) {
                const ayah = surah.ayahs[i];
                let text = ayah.text;
                if (i === 0 && surahNum !== 1 && surahNum !== 9) {
                    const alif = "[اٱأإآ]";
                    const yeh = "[يىئی]";
                    const diacritics = "[^\\sبسمالهرحنيىئٱأإآی]*";
                    const basmalahRegex = new RegExp(
                        "^" +
                        "ب" + diacritics +
                        "س" + diacritics +
                        "م" + diacritics +
                        "\\s+" +
                        alif + diacritics +
                        "ل" + diacritics +
                        "ل" + diacritics +
                        "ه" + diacritics +
                        "\\s+" +
                        alif + diacritics +
                        "ل" + diacritics +
                        "ر" + diacritics +
                        "ح" + diacritics +
                        "م" + diacritics +
                        "ن" + diacritics +
                        "\\s+" +
                        alif + diacritics +
                        "ل" + diacritics +
                        "ر" + diacritics +
                        "ح" + diacritics +
                        yeh + diacritics +
                        "م" + diacritics +
                        "\\s*"
                    );
                    text = text.replace(basmalahRegex, "");
                }

                const row = document.createElement("div");
                row.className = "ayah-row";
                row.id = `ayah-${surahNum}-${ayah.numberInSurah}`;
                if (appState.readerLayout === "list") {
                    row.style.cursor = "pointer";
                }
                row.onclick = (e) => {
                    if (appState.readerLayout === "list" && !e.target.closest('.ayah-action-btn')) {
                        playAyahAudio(surahNum, ayah.numberInSurah);
                    }
                };
                
                const ayahNum = ayah.numberInSurah;
                const numDigits = String(ayahNum).length;
                let numClass = "ayah-number-holder";
                if (numDigits === 2) {
                    numClass += " two-digits";
                } else if (numDigits >= 3) {
                    numClass += " three-digits";
                }

                row.innerHTML = `
                    <div class="ayah-text-container">
                        <span class="ayah-content-text" data-original-text="${text}">${text}</span>
                        <span class="${numClass}">${toArabicDigits(ayahNum)}</span>
                    </div>
                    <div class="tafsir-container" id="tafsir-${surahNum}-${ayah.numberInSurah}">
                        <div class="tafsir-header-lbl">التفسير الميسر:</div>
                        <div class="tafsir-text">جاري التحميل...</div>
                    </div>
                    <div class="ayah-row-actions">
                        <button class="ayah-action-btn btn-tafsir" onclick="toggleTafsirBox(${surahNum}, ${ayah.numberInSurah})">
                            <svg viewBox="0 0 24 24" class="ayah-action-icon" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21V3M3.284 14.253A8.995 8.995 0 0 1 12 3m-8.716 11.253c1.554 1.127 3.518 1.747 5.716 1.747m0-13c-2.198 0-4.162.62-5.716 1.747M20.716 14.253A8.995 8.995 0 0 0 12 3m8.716 11.253c-1.554 1.127-3.518 1.747-5.716 1.747m0-13c2.198 0 4.162.62 5.716 1.747"></path></svg>
                            <span>التفسير الميسر</span>
                        </button>
                    </div>
                `;
                fragment.appendChild(row);
            }
            
            wrapper.appendChild(fragment);
            currentIndex = endIndex;
            
            // Re-attach observer to the last element
            if (currentIndex < surah.ayahs.length) {
                const lastEl = wrapper.lastElementChild;
                if (lastEl) observer.observe(lastEl);
            }
        };

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                observer.unobserve(entries[0].target);
                renderChunk();
            }
        }, { rootMargin: '200px' });

        // Initial render
        renderChunk();

        // Render until target ayah is in the DOM
        if (targetAyahNum) {
            while (currentIndex < surah.ayahs.length && !document.getElementById(`ayah-${surahNum}-${targetAyahNum}`)) {
                renderChunk();
            }
            setTimeout(() => {
                const ayahEl = document.getElementById(`ayah-${surahNum}-${targetAyahNum}`);
                if (ayahEl) {
                    ayahEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    ayahEl.classList.add("highlighted-ayah");
                    setTimeout(() => {
                        ayahEl.classList.remove("highlighted-ayah");
                    }, 3000);
                }
            }, 200);
        }

    } catch (e) {
        console.error(e);
        wrapper.innerHTML = `<div class="empty-favorites"><p>فشل تحميل الآيات. يرجى محاولة فتح السورة مرة أخرى.</p></div>`;
    }
}

// --- TAFSIR LAZY LOADING & CACHING ---
async function toggleTafsirBox(surahNum, ayahNum) {
    const tafsirBox = document.getElementById(`tafsir-${surahNum}-${ayahNum}`);
    const textEl = tafsirBox.querySelector(".tafsir-text");
    
    if (tafsirBox.classList.contains("active")) {
        tafsirBox.classList.remove("active");
        return;
    }

    // Toggle active state visible
    tafsirBox.classList.add("active");

    // Check if Tafsir of this Surah is already loaded in local Cache
    if (appState.tafsirCache[surahNum]) {
        const tafsirText = appState.tafsirCache[surahNum][ayahNum - 1].text;
        textEl.innerText = tafsirText;
    } else {
        textEl.innerText = "جاري تحميل التفسير الميسر من الخادم...";
        try {
            const response = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/ar.muyassar`);
            if (!response.ok) throw new Error("Tafsir API failed");
            const data = await response.json();
            
            appState.tafsirCache[surahNum] = data.data.ayahs;
            const tafsirText = appState.tafsirCache[surahNum][ayahNum - 1].text;
            textEl.innerText = tafsirText;
        } catch (e) {
            console.error(e);
            textEl.innerText = "تعذر تحميل التفسير الميسر حالياً، يرجى التأكد من اتصالك بالإنترنت.";
        }
    }
}

// --- AUDIO PLAYER & RECITERS CONTROLLER ---
function initRecitations() {
    const recList = document.getElementById("recitersList");
    const surahGrid = document.getElementById("audioSurahsGrid");
    const searchInput = document.getElementById("audioSurahSearch");
    if (!recList || !surahGrid || !searchInput) return;

    const drawReciters = () => {
        recList.innerHTML = "";
        RECITERS_DATA.forEach(rec => {
            const card = document.createElement("div");
            card.className = `reciter-card ${rec.id === appState.audioReciterId ? 'active-reciter' : ''}`;
            card.innerHTML = `
                <div class="reciter-info">
                    <span class="reciter-name">${rec.name}</span>
                </div>
            `;
            card.addEventListener("click", () => {
                document.querySelectorAll(".reciter-card").forEach(c => c.classList.remove("active-reciter"));
                card.classList.add("active-reciter");
                appState.audioReciterId = rec.id;
                
                // If a full surah is currently playing, immediately reload it with the new reciter!
                if (appState.audioPlayingType === "quran" && appState.audioPlayingId) {
                    const currentSurah = appState.surahListCache.find(s => s.number === appState.audioPlayingId);
                    if (currentSurah) {
                        playQuranAudio(currentSurah.number, currentSurah.name);
                    }
                }
                
                drawAudioSurahs();
            });
            recList.appendChild(card);
        });
    };

    const drawAudioSurahs = () => {
        if (!appState.surahListCache) return;
        const rawQuery = searchInput.value.trim().toLowerCase();
        const query = normalizeArabic(rawQuery);
        
        surahGrid.innerHTML = "";
        const filtered = searchSurahs(rawQuery, appState.surahListCache);

        filtered.forEach(surah => {
            const isCurrentSurah = appState.audioPlayingType === "quran" && appState.audioPlayingId === surah.number;
            const isPlayingNow = isCurrentSurah && audio && !audio.paused;
            const card = document.createElement("div");
            card.className = `audio-surah-card ${isCurrentSurah ? 'active-playing-surah' : ''}`;
            
            const iconHtml = isPlayingNow
                ? `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`
                : `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
            
            card.innerHTML = `
                <div>
                    <span class="audio-surah-title">${surah.name}</span>
                    <div class="audio-surah-sub">\u062A\u0644\u0627\u0648\u0629 \u0643\u0627\u0645\u0644\u0629 - ${surah.revelationType === 'Meccan' ? '\u0645\u0643\u064A\u0629' : '\u0645\u062F\u0646\u064A\u0629'}</div>
                </div>
                <div class="play-action-icon">
                    ${iconHtml}
                </div>
            `;
            
            card.addEventListener("click", () => {
                if (isCurrentSurah) {
                    toggleAudioPlayback();
                    const ampOverlay = document.getElementById("appleMusicPlayer");
                    if (ampOverlay) ampOverlay.classList.remove("hidden");
                } else {
                    playQuranAudio(surah.number, surah.name, true);
                }
                drawAudioSurahs();
            });
            surahGrid.appendChild(card);
        });
    };
    appState.refreshAudioGrid = drawAudioSurahs;

    searchInput.addEventListener("input", drawAudioSurahs);

    const checkTimer = setInterval(() => {
        if (appState.surahListCache) {
            drawReciters();
            drawAudioSurahs();
            clearInterval(checkTimer);
        }
    }, 500);
}

// --- PERSISTENT AUDIO CONTROLLER LOGIC ---
const audio = document.getElementById("globalHtmlAudio");
const playerBar = document.getElementById("globalAudioPlayerBar");
const playPauseBtn = document.getElementById("playerPlayPauseBtn");
const timeProgress = document.getElementById("playerTimeline");
const fillProgress = document.getElementById("playerProgressFill");
const timeCurrent = document.getElementById("playerCurrentTime");
const timeDuration = document.getElementById("playerDurationTime");
const volSlider = document.getElementById("playerVolumeSlider");
const waveIndicator = document.getElementById("soundWaveIndicator");

function updatePlayerMetadataUI(title, artist) {
    const playerSurahName = document.getElementById("playerSurahName");
    const playerReciterName = document.getElementById("playerReciterName");
    if (playerSurahName) playerSurahName.innerText = title;
    if (playerReciterName) playerReciterName.innerText = artist;

    const ampTrackName = document.getElementById("ampTrackName");
    const ampArtistName = document.getElementById("ampArtistName");
    if (ampTrackName) ampTrackName.innerText = title;
    if (ampArtistName) ampArtistName.innerText = artist;

    const ampCoverTitle = document.getElementById("ampCoverTitle");
    if (ampCoverTitle) ampCoverTitle.textContent = title;

    // Update background theme based on playing type
    const ampOverlay = document.getElementById("appleMusicPlayer");
    if (ampOverlay) {
        ampOverlay.classList.remove("amp-theme-quran", "amp-theme-ibtehal", "amp-theme-adhkar", "amp-theme-ayah");
        
        if (appState.audioPlayingType === "quran") {
            ampOverlay.classList.add("amp-theme-quran");
        } else if (appState.audioPlayingType === "ibtehal") {
            ampOverlay.classList.add("amp-theme-ibtehal");
        } else if (appState.audioPlayingType === "adhkar") {
            ampOverlay.classList.add("amp-theme-adhkar");
        } else if (appState.audioPlayingType === "ayah") {
            ampOverlay.classList.add("amp-theme-ayah");
        }
    }
}

function updateMediaSession(title, artist) {
    if ('mediaSession' in navigator) {
        try {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: title,
                artist: artist,
                album: '\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u0643\u0631\u064A\u0645',
                artwork: [
                    { src: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
                    { src: '/icon-512x512.png', sizes: '512x512', type: 'image/png' }
                ]
            });
            
            navigator.mediaSession.setActionHandler('play', () => {
                audio.play();
                updatePlayBtnIcons(true);
                const wave = document.getElementById("soundWaveIndicator");
                if (wave) wave.classList.remove("paused");
                if (appState.refreshAudioGrid) appState.refreshAudioGrid();
                if (appState.refreshIbtehalGrid) appState.refreshIbtehalGrid();
            });
            
            navigator.mediaSession.setActionHandler('pause', () => {
                audio.pause();
                updatePlayBtnIcons(false);
                const wave = document.getElementById("soundWaveIndicator");
                if (wave) wave.classList.add("paused");
                if (appState.refreshAudioGrid) appState.refreshAudioGrid();
                if (appState.refreshIbtehalGrid) appState.refreshIbtehalGrid();
            });

            navigator.mediaSession.setActionHandler('previoustrack', () => {
                playPrevTrack();
            });

            navigator.mediaSession.setActionHandler('nexttrack', () => {
                playNextTrack();
            });
        } catch (e) {
            console.warn("Media Session Metadata failed to set:", e);
        }
    }
}

// --- SLEEP TIMER CONTROLLER ---
function initSleepTimer() {
    const sleepBtn = document.getElementById("playerSleepBtn");
    const sleepMenu = document.getElementById("sleepTimerMenu");
    if (!sleepBtn || !sleepMenu) return;

    sleepBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        sleepMenu.classList.toggle("hidden");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (!sleepBtn.contains(e.target) && !sleepMenu.contains(e.target)) {
            sleepMenu.classList.add("hidden");
        }
    });

    // Handle menu choices
    const menuItems = sleepMenu.querySelectorAll(".sleep-menu-item");
    menuItems.forEach(item => {
        item.addEventListener("click", () => {
            menuItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
            
            const minutesVal = item.getAttribute("data-minutes");
            setSleepTimer(minutesVal);
            sleepMenu.classList.add("hidden");
        });
    });
}

function setSleepTimer(minutesOrEnd) {
    clearSleepTimer();

    const badge = document.getElementById("sleepTimerBadge");
    if (!badge) return;

    if (minutesOrEnd === "0" || minutesOrEnd === "off") {
        showToast("تم إيقاف مؤقت النوم", "info");
        return;
    }

    if (minutesOrEnd === "end") {
        appState.sleepTimer.type = "end";
        badge.innerText = "نهاية";
        badge.classList.remove("hidden");
        showToast("سيتم إيقاف التشغيل بعد انتهاء المقطع الحالي بفضل مؤقت النوم.", "success");
        return;
    }

    const minutes = parseInt(minutesOrEnd);
    if (isNaN(minutes) || minutes <= 0) return;

    appState.sleepTimer.type = "time";
    appState.sleepTimer.timeLeft = minutes * 60;
    
    badge.innerText = `${minutes}د`;
    badge.classList.remove("hidden");

    showToast(`تم ضبط مؤقت النوم لإيقاف التشغيل بعد ${minutes} دقيقة.`, "success");

    appState.sleepTimer.intervalId = setInterval(() => {
        appState.sleepTimer.timeLeft--;
        
        const minsLeft = Math.ceil(appState.sleepTimer.timeLeft / 60);
        if (minsLeft > 0) {
            badge.innerText = `${minsLeft}د`;
        } else {
            badge.innerText = `${appState.sleepTimer.timeLeft}ث`;
        }

        if (appState.sleepTimer.timeLeft <= 0) {
            audio.pause();
            updatePlayBtnIcons(false);
            const wave = document.getElementById("soundWaveIndicator");
            if (wave) wave.classList.add("paused");
            if (appState.refreshAudioGrid) appState.refreshAudioGrid();
            if (appState.refreshIbtehalGrid) appState.refreshIbtehalGrid();
            
            clearSleepTimer();
            showToast("تم إيقاف التشغيل تلقائياً بفضل مؤقت النوم. نومًا هنيئًا!", "success");
        }
    }, 1000);
}

function clearSleepTimer() {
    if (appState.sleepTimer.intervalId) {
        clearInterval(appState.sleepTimer.intervalId);
    }
    appState.sleepTimer.type = null;
    appState.sleepTimer.timeLeft = 0;
    appState.sleepTimer.intervalId = null;

    const badge = document.getElementById("sleepTimerBadge");
    if (badge) {
        badge.classList.add("hidden");
        badge.innerText = "";
    }

    const sleepMenu = document.getElementById("sleepTimerMenu");
    if (sleepMenu) {
        const menuItems = sleepMenu.querySelectorAll(".sleep-menu-item");
        menuItems.forEach(i => {
            if (i.getAttribute("data-minutes") === "0") {
                i.classList.add("active");
            } else {
                i.classList.remove("active");
            }
        });
    }
}

function updateVolumeUI(val, isMuted) {
    if (!volSlider) return;
    
    // Set slider value
    volSlider.value = isMuted ? 0 : val;
    
    // Update track background gradient (to left since we are in RTL)
    const displayVal = isMuted ? 0 : val;
    const percentage = displayVal * 100;
    volSlider.style.background = `linear-gradient(to left, var(--gold-color) ${percentage}%, var(--bg-primary) ${percentage}%)`;

    // Sync Apple Music slider too
    const ampVolumeSlider = document.getElementById("ampVolumeSlider");
    if (ampVolumeSlider) {
        ampVolumeSlider.value = isMuted ? 0 : val;
    }
    
    // Update mute button icon
    const muteBtn = document.getElementById("playerMuteBtn");
    if (!muteBtn) return;
    
    let svgContent = "";
    if (isMuted || displayVal === 0) {
        // Mute icon (speaker + cross)
        svgContent = `<svg viewBox="0 0 24 24" class="vol-icon" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="22" y1="9" x2="16" y2="15"></line><line x1="16" y1="9" x2="22" y2="15"></line></svg>`;
    } else if (displayVal < 0.5) {
        // Low volume (speaker + 1 wave)
        svgContent = `<svg viewBox="0 0 24 24" class="vol-icon" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
    } else {
        // High volume (speaker + 2 waves)
        svgContent = `<svg viewBox="0 0 24 24" class="vol-icon" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
    }
    
    muteBtn.innerHTML = svgContent;
}

function showPlayerBar() {
    if (playerBar) {
        playerBar.classList.remove("hidden");
        playerBar.classList.add("slide-up");
    }
    document.body.classList.add("has-player");
    appState.audioPlayerOpened = true;
    saveState();
}

function hidePlayerBar(stopAudio = true) {
    if (stopAudio) {
        audio.pause();
        clearSleepTimer();
    }
    if (playerBar) {
        playerBar.classList.add("hidden");
        playerBar.classList.remove("expanded");
    }
    document.body.classList.remove("has-player");
    appState.audioPlayerOpened = false;
    saveState();
}

function restoreAudioState() {
    if (!appState.savedAudioState || !appState.savedAudioState.playingType) return;
    
    const state = appState.savedAudioState;
    appState.audioPlayingType = state.playingType;
    appState.audioPlayingId = state.playingId;
    appState.audioReciterId = state.reciterId || appState.audioReciterId;
    appState.audioPlayerOpened = state.playerOpened;

    // Restore text labels immediately so the UI looks complete without delays
    const trackNameEl = document.getElementById("playerSurahName");
    const reciterNameEl = document.getElementById("playerReciterName");
    if (trackNameEl && state.trackName) trackNameEl.innerText = state.trackName;
    if (reciterNameEl && state.reciterName) reciterNameEl.innerText = state.reciterName;

    // Reconstruct audio source
    let audioUrl = "";
    if (state.playingType === "quran") {
        const reciter = RECITERS_DATA.find(r => r.id === appState.audioReciterId);
        if (reciter) {
            const surahStr = String(state.playingId).padStart(3, '0');
            audioUrl = `${reciter.baseUrl}${surahStr}.mp3`;
        }
    } else if (state.playingType === "ibtehal") {
        const ibtehal = IBTEHALAT_DATA.find(i => i.id === state.playingId);
        if (ibtehal) {
            audioUrl = ibtehal.url;
        }
    }

    if (audioUrl) {
        audio.src = audioUrl;
        
        // Listen to loadedmetadata once to restore progress and duration
        const restoreProgress = () => {
            if (state.currentTime) {
                audio.currentTime = state.currentTime;
            }
            if (timeDuration) {
                timeDuration.innerText = formatTime(audio.duration);
            }
            // Update time indicator fills
            if (fillProgress && audio.duration) {
                const progress = (audio.currentTime / audio.duration) * 100;
                fillProgress.style.width = `${progress}%`;
            }
            if (timeCurrent) {
                timeCurrent.innerText = formatTime(audio.currentTime);
            }
        };
        audio.addEventListener("loadedmetadata", restoreProgress, { once: true });

        // If player bar was open when they left, restore it
        if (appState.audioPlayerOpened) {
            showPlayerBar();
            
            // Autoplay if it was playing, with autoplay catch
            if (state.isPlaying) {
                audio.play()
                    .then(() => {
                        updatePlayBtnIcons(true);
                        if (waveIndicator) waveIndicator.classList.remove("paused");
                    })
                    .catch(err => {
                        console.warn("Autoplay blocked by browser. Loaded in paused state.", err);
                        updatePlayBtnIcons(false);
                        if (waveIndicator) waveIndicator.classList.add("paused");
                    });
            } else {
                updatePlayBtnIcons(false);
                if (waveIndicator) waveIndicator.classList.add("paused");
            }
        }
    }
}

function initAudioSystem() {
    if (!audio) return;
    
    audio.addEventListener("play", () => {
        if (appState.refreshAudioGrid) appState.refreshAudioGrid();
        if (appState.refreshIbtehalGrid) appState.refreshIbtehalGrid();
        saveState();
    });
    audio.addEventListener("pause", () => {
        if (appState.refreshAudioGrid) appState.refreshAudioGrid();
        if (appState.refreshIbtehalGrid) appState.refreshIbtehalGrid();
        saveState();
    });
    
    if (volSlider) {
        // Initialize volume UI
        audio.volume = volSlider.value;
        appState.lastVolume = parseFloat(volSlider.value) || 0.8;
        updateVolumeUI(audio.volume, audio.muted);

        volSlider.addEventListener("input", (e) => {
            const val = parseFloat(e.target.value);
            audio.volume = val;
            audio.muted = (val === 0);
            if (val > 0) {
                appState.lastVolume = val;
            }
            updateVolumeUI(val, audio.muted);
        });
    }

    const muteBtn = document.getElementById("playerMuteBtn");
    if (muteBtn) {
        muteBtn.addEventListener("click", () => {
            if (audio.muted || audio.volume === 0) {
                audio.muted = false;
                audio.volume = appState.lastVolume || 0.8;
                updateVolumeUI(audio.volume, false);
            } else {
                appState.lastVolume = audio.volume;
                audio.muted = true;
                audio.volume = 0;
                updateVolumeUI(0, true);
            }
        });
    }

    if (playPauseBtn) {
        playPauseBtn.addEventListener("click", toggleAudioPlayback);
    }

    let lastSaveTime = 0;
    const ampTimelineFill = document.getElementById("ampTimelineFill");
    const ampTimeCurrent = document.getElementById("ampTimeCurrent");
    audio.addEventListener("timeupdate", () => {
        if (isNaN(audio.duration)) return;
        const progress = (audio.currentTime / audio.duration) * 100;
        if (fillProgress) fillProgress.style.width = `${progress}%`;
        if (timeCurrent) timeCurrent.innerText = formatTime(audio.currentTime);

        if (ampTimelineFill) ampTimelineFill.style.width = `${progress}%`;
        if (ampTimeCurrent) ampTimeCurrent.innerText = formatTime(audio.currentTime);

        // Save progress to state every 3 seconds to prevent battery drain
        const now = Date.now();
        if (now - lastSaveTime > 3000) {
            saveState();
            lastSaveTime = now;
        }
    });

    const ampTimeDuration = document.getElementById("ampTimeDuration");
    audio.addEventListener("loadedmetadata", () => {
        if (timeDuration) timeDuration.innerText = formatTime(audio.duration);
        if (ampTimeDuration) ampTimeDuration.innerText = formatTime(audio.duration);
    });

    if (timeProgress) {
        timeProgress.addEventListener("click", (e) => {
            const rect = timeProgress.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            let ratio = clickX / rect.width;
            ratio = 1 - ratio; // Invert for RTL
            audio.currentTime = ratio * audio.duration;
        });
    }

    const nextBtn = document.getElementById("playerNextBtn");
    if (nextBtn) {
        nextBtn.addEventListener("click", playNextTrack);
    }
    
    const prevBtn = document.getElementById("playerPrevBtn");
    if (prevBtn) {
        prevBtn.addEventListener("click", playPrevTrack);
    }

    audio.addEventListener("ended", () => {
        if (appState.sleepTimer && appState.sleepTimer.type === 'end') {
            audio.pause();
            clearSleepTimer();
            showToast("تم إيقاف التشغيل بانتهاء المقطع الحالي بفضل مؤقت النوم.", "success");
        } else {
            playNextTrack();
        }
    });

    const closeBtn = document.getElementById("closePlayerBarBtn");
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            hidePlayerBar(true);
        });
    }

    // Expand / Collapse Mobile Player -> now opens Apple Music fullscreen player overlay
    const playerLeftInfo = document.querySelector(".player-left-info");
    const minimizeBtn = document.getElementById("minimizePlayerBtn");

    if (playerLeftInfo) {
        playerLeftInfo.addEventListener("click", (e) => {
            if (e.target.closest("button") || e.target.closest("input")) {
                return;
            }
            if (window.innerWidth <= 768 && ampOverlay) {
                ampOverlay.classList.remove("hidden");
            }
        });
    }

    if (minimizeBtn) {
        minimizeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (ampOverlay) {
                ampOverlay.classList.add("hidden");
            }
        });
    }

    // Initialize sleep timer wrapper listeners
    initSleepTimer();

    // Apple Music Player initialization
    const ampOverlay = document.getElementById("appleMusicPlayer");
    const ampCloseBtn = document.getElementById("ampCloseBtn");
    const ampPlayPauseBtn = document.getElementById("ampPlayPauseBtn");
    const ampPrevBtn = document.getElementById("ampPrevBtn");
    const ampNextBtn = document.getElementById("ampNextBtn");
    const ampTimeline = document.getElementById("ampTimeline");
    const ampVolumeSlider = document.getElementById("ampVolumeSlider");

    if (playerBar && ampOverlay) {
        playerBar.addEventListener("click", (e) => {
            if (e.target.closest('button') || e.target.closest('input') || e.target.closest('.volume-slider-wrapper') || e.target.closest('#sleepTimerWrapper') || e.target.closest('.player-progress-wrapper')) {
                return;
            }
            ampOverlay.classList.remove("hidden");
        });
    }

    const expandPlayerBtn = document.getElementById("expandPlayerBtn");
    if (expandPlayerBtn && ampOverlay) {
        expandPlayerBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            ampOverlay.classList.remove("hidden");
        });
    }

    if (ampCloseBtn && ampOverlay) {
        ampCloseBtn.addEventListener("click", () => {
            ampOverlay.classList.add("hidden");
        });
    }

    if (ampPlayPauseBtn) {
        ampPlayPauseBtn.addEventListener("click", toggleAudioPlayback);
    }

    if (ampPrevBtn) {
        ampPrevBtn.addEventListener("click", playPrevTrack);
    }
    if (ampNextBtn) {
        ampNextBtn.addEventListener("click", playNextTrack);
    }

    if (ampTimeline) {
        ampTimeline.addEventListener("click", (e) => {
            const rect = ampTimeline.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            let ratio = clickX / rect.width;
            ratio = 1 - ratio; // Invert for RTL
            audio.currentTime = ratio * audio.duration;
        });
    }

    if (ampVolumeSlider) {
        ampVolumeSlider.value = audio.volume;
        ampVolumeSlider.addEventListener("input", (e) => {
            const val = parseFloat(e.target.value);
            audio.volume = val;
            audio.muted = (val === 0);
            if (val > 0) {
                appState.lastVolume = val;
            }
            updateVolumeUI(val, audio.muted);
        });
    }

    const ampShuffleBtn = document.getElementById("ampShuffleBtn");
    const ampRepeatBtn = document.getElementById("ampRepeatBtn");

    if (ampShuffleBtn) {
        ampShuffleBtn.addEventListener("click", () => {
            appState.isShuffle = !appState.isShuffle;
            if (appState.isShuffle) {
                ampShuffleBtn.classList.add("active");
                showToast("تم تفعيل التشغيل العشوائي", "success");
            } else {
                ampShuffleBtn.classList.remove("active");
                showToast("تم إلغاء التشغيل العشوائي", "info");
            }
        });
    }

    if (ampRepeatBtn) {
        ampRepeatBtn.addEventListener("click", () => {
            appState.isRepeat = !appState.isRepeat;
            audio.loop = appState.isRepeat;
            if (appState.isRepeat) {
                ampRepeatBtn.classList.add("active");
                showToast("تم تفعيل إعادة تشغيل السورة تلقائياً", "success");
            } else {
                ampRepeatBtn.classList.remove("active");
                showToast("تم إلغاء تفعيل إعادة التشغيل", "info");
            }
        });
    }

    // Restore saved playback state on startup
    restoreAudioState();
}

function playQuranAudio(surahNumber, surahName, openOverlay = false) {
    const reciter = RECITERS_DATA.find(r => r.id === appState.audioReciterId);
    if (!reciter) return;

    // Instant synchronous state update for lightning-fast UI response
    appState.audioPlayingType = "quran";
    appState.audioPlayingId = surahNumber;
    appState.audioPlayerOpened = true;
    if (appState.refreshAudioGrid) appState.refreshAudioGrid();
    if (appState.refreshIbtehalGrid) appState.refreshIbtehalGrid();

    if (openOverlay) {
        const ampOverlay = document.getElementById("appleMusicPlayer");
        if (ampOverlay) ampOverlay.classList.remove("hidden");
    }

    const surahStr = String(surahNumber).padStart(3, '0');
    const audioUrl = `${reciter.baseUrl}${surahStr}.mp3`;

    audio.pause();
    audio.currentTime = 0;
    audio.src = audioUrl;
    audio.load();
    audio.play()
        .then(() => {
            appState.audioPlayingType = "quran";
            appState.audioPlayingId = surahNumber;
            
            updatePlayerMetadataUI(surahName, `القارئ: ${reciter.name}`);
            updateMediaSession(surahName, reciter.name);
            
            showPlayerBar();
            waveIndicator.classList.remove("paused");
            
            updatePlayBtnIcons(true);
            showToast(`جاري تشغيل ${surahName} بصوت القارئ ${reciter.name}`, "success");
        })
        .catch(err => {
            console.error("Main audio server failed:", err);
            // Fallback Logic: stable Tajweed backup server from QuranicAudio
            let fallbackUrl = "";
            if (reciter.code === "basit_mjwd") {
                fallbackUrl = `https://download.quranicaudio.com/quran/abdulbaset_mujawwad/${surahStr}.mp3`;
            } else if (reciter.code === "minsh_mjwd") {
                fallbackUrl = `https://download.quranicaudio.com/quran/minshawi_mujawwad/${surahStr}.mp3`;
            } else if (reciter.code === "husr_mjwd") {
                fallbackUrl = `https://download.quranicaudio.com/quran/generated/husary_mujawwad/${surahStr}.mp3`;
            } else if (reciter.code === "mustafa_mjwd") {
                fallbackUrl = `https://download.quranicaudio.com/quran/mostafa_ismaeel/${surahStr}.mp3`;
            } else {
                fallbackUrl = `https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/${surahStr}.mp3`;
            }
            audio.src = fallbackUrl;
            audio.play()
                .then(() => {
                    appState.audioPlayingType = "quran";
                    appState.audioPlayingId = surahNumber;
                    updatePlayerMetadataUI(surahName, `القارئ: ${reciter.name} (سيرفر احتياطي)`);
                    showPlayerBar();
                    waveIndicator.classList.remove("paused");
                    updatePlayBtnIcons(true);
                    showToast(`تم تحويل الاتصال للسيرفر الاحتياطي`, "info");
                })
                .catch(err2 => {
                    console.error("Fallback failed:", err2);
                    showToast("حدث خطأ أثناء تشغيل الملف الصوتي من الخادم المباشر والاحتياطي.", "error");
                });
        });
}

function playIbtehalAudio(ibtehalId, openOverlay = false) {
    const ibtehal = IBTEHALAT_DATA.find(i => i.id === ibtehalId);
    if (!ibtehal) return;

    // Instant synchronous state update
    appState.audioPlayingType = "ibtehal";
    appState.audioPlayingId = ibtehalId;
    appState.audioPlayerOpened = true;
    if (appState.refreshAudioGrid) appState.refreshAudioGrid();
    if (appState.refreshIbtehalGrid) appState.refreshIbtehalGrid();

    if (openOverlay) {
        const ampOverlay = document.getElementById("appleMusicPlayer");
        if (ampOverlay) ampOverlay.classList.remove("hidden");
    }

    audio.src = ibtehal.url;
    audio.play()
        .then(() => {
            appState.audioPlayingType = "ibtehal";
            appState.audioPlayingId = ibtehalId;
            
            updatePlayerMetadataUI(ibtehal.title, ibtehal.chanter);
            updateMediaSession(ibtehal.title, ibtehal.chanter);
            
            showPlayerBar();
            waveIndicator.classList.remove("paused");
            
            updatePlayBtnIcons(true);
            showToast(`جاري الاستماع لـ ${ibtehal.title}`, "success");
        })
        .catch(err => {
            console.error(err);
            showToast("تعذر تحميل ملف الصوت للابتهال المختار.", "error");
        });
}

async function playAyahAudio(surahNum, ayahNum) {
    try {
        const reciterSelect = document.getElementById("interactiveReciterSelect");
        const reciter = reciterSelect ? reciterSelect.value : "ar.abdulsamad";
        const reciterName = reciterSelect ? reciterSelect.options[reciterSelect.selectedIndex].text : "عبد الباسط عبد الصمد";

        showToast(`جاري استدعاء صوت الآية ${ayahNum}...`, "info");
        const row = document.getElementById(`ayah-${surahNum}-${ayahNum}`);
        
        document.querySelectorAll(".ayah-row").forEach(r => r.classList.remove("playing-ayah"));
        if (row) {
            row.classList.add("playing-ayah");
            row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        let audioUrl = "";
        const paddedSurah = String(surahNum).padStart(3, '0');
        const paddedAyah = String(ayahNum).padStart(3, '0');

        if (reciter === "ar.abdulsamad") {
            audioUrl = `https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/${paddedSurah}${paddedAyah}.mp3`;
        } else if (reciter === "ar.husarymujawwad") {
            audioUrl = `https://everyayah.com/data/Husary_128kbps_Mujawwad/${paddedSurah}${paddedAyah}.mp3`;
        } else if (reciter === "ar.tablawi") {
            audioUrl = `https://everyayah.com/data/Mohammad_al_Tablaway_128kbps/${paddedSurah}${paddedAyah}.mp3`;
        } else if (reciter === "ar.banna") {
            audioUrl = `https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/${paddedSurah}${paddedAyah}.mp3`;
        } else {
            const response = await fetch(`https://api.alquran.cloud/v1/ayah/${surahNum}:${ayahNum}/${reciter}`);
            if (!response.ok) throw new Error("Ayah audio fetch failed");
            const data = await response.json();
            audioUrl = data.data.audio;
        }
        
        audio.pause();
        audio.currentTime = 0;
        audio.src = audioUrl;
        audio.load();
        
        audio.play().then(() => {
            appState.audioPlayingType = "ayah";
            appState.currentInteractiveSurah = surahNum;
            appState.currentInteractiveAyah = ayahNum;
            
            if (appState.refreshAudioGrid) appState.refreshAudioGrid();
            if (appState.refreshIbtehalGrid) appState.refreshIbtehalGrid();
            
            updatePlayerMetadataUI(`الآية ${ayahNum}`, `${appState.openedSurahData ? appState.openedSurahData.name : ""} - ${reciterName}`);
            updateMediaSession(`\u0633\u0648\u0631\u0629 ${appState.openedSurahData ? appState.openedSurahData.name : ""} - \u0627\u0644\u0622\u064A\u0629 ${ayahNum}`, reciterName);
            
            showPlayerBar();
            waveIndicator.classList.remove("paused");
            
        });

    } catch (e) {
        console.error(e);
        showToast("تعذر تشغيل التلاوة الصوتية للآية حالياً.", "error");
    }
}

function toggleAudioPlayback() {
    if (audio.paused) {
        audio.play().catch(e => console.error("Play failed:", e));
        updatePlayBtnIcons(true);
        waveIndicator.classList.remove("paused");
    } else {
        audio.pause();
        updatePlayBtnIcons(false);
        waveIndicator.classList.add("paused");
    }
    saveState();
}

function updatePlayBtnIcons(isPlaying) {
    const playIcon = playPauseBtn.querySelector(".play-icon");
    const pauseIcon = playPauseBtn.querySelector(".pause-icon");
    
    if (isPlaying) {
        playIcon.classList.add("hidden");
        pauseIcon.classList.remove("hidden");
    } else {
        playIcon.classList.remove("hidden");
        pauseIcon.classList.add("hidden");
    }

    // Synchronize Apple Music Player play/pause button
    const ampPlayPauseBtn = document.getElementById("ampPlayPauseBtn");
    if (ampPlayPauseBtn) {
        const ampPlayIcon = ampPlayPauseBtn.querySelector(".play-icon");
        const ampPauseIcon = ampPlayPauseBtn.querySelector(".pause-icon");
        if (ampPlayIcon && ampPauseIcon) {
            if (isPlaying) {
                ampPlayIcon.classList.add("hidden");
                ampPauseIcon.classList.remove("hidden");
            } else {
                ampPlayIcon.classList.remove("hidden");
                ampPauseIcon.classList.add("hidden");
            }
        }
    }

    // Synchronize Adhkar page audio play buttons
    const adhkarPlayIcon = document.getElementById("playAdhkarIcon");
    const adhkarPauseIcon = document.getElementById("pauseAdhkarIcon");
    if (adhkarPlayIcon && adhkarPauseIcon) {
        if (isPlaying && appState.audioPlayingType === "adhkar") {
            adhkarPlayIcon.classList.add("hidden");
            adhkarPauseIcon.classList.remove("hidden");
        } else {
            adhkarPlayIcon.classList.remove("hidden");
            adhkarPauseIcon.classList.add("hidden");
        }
    }
}

function playNextTrack() {
    if (appState.isShuffle) {
        if (appState.audioPlayingType === "quran") {
            let randomSurah = Math.floor(Math.random() * 114) + 1;
            if (randomSurah === appState.audioPlayingId) {
                randomSurah = (randomSurah % 114) + 1;
            }
            const name = appState.surahListCache ? appState.surahListCache[randomSurah - 1].name : `سورة ${randomSurah}`;
            playQuranAudio(randomSurah, name);
            return;
        } else if (appState.audioPlayingType === "ibtehal" && IBTEHALAT_DATA.length > 1) {
            let randomIdx = Math.floor(Math.random() * IBTEHALAT_DATA.length);
            const currentIdx = IBTEHALAT_DATA.findIndex(i => i.id === appState.audioPlayingId);
            if (randomIdx === currentIdx) {
                randomIdx = (randomIdx + 1) % IBTEHALAT_DATA.length;
            }
            playIbtehalAudio(IBTEHALAT_DATA[randomIdx].id);
            return;
        }
    }

    if (appState.audioPlayingType === "quran" && appState.audioPlayingId < 114) {
        const nextSurah = appState.audioPlayingId + 1;
        const name = appState.surahListCache ? appState.surahListCache[nextSurah - 1].name : `سورة ${nextSurah}`;
        playQuranAudio(nextSurah, name);
    } else if (appState.audioPlayingType === "ibtehal") {
        const idx = IBTEHALAT_DATA.findIndex(i => i.id === appState.audioPlayingId);
        if (idx !== -1 && idx < IBTEHALAT_DATA.length - 1) {
            playIbtehalAudio(IBTEHALAT_DATA[idx + 1].id);
        }
    } else if (appState.audioPlayingType === "ayah") {
        if (appState.openedSurahData && appState.currentInteractiveAyah < (appState.openedSurahData.numberOfAyahs || appState.openedSurahData.ayahs.length)) {
            playAyahAudio(appState.currentInteractiveSurah, appState.currentInteractiveAyah + 1);
        } else {
            const row = document.getElementById(`ayah-${appState.currentInteractiveSurah}-${appState.currentInteractiveAyah}`);
            if (row) row.classList.remove("playing-ayah");
            showToast("اكتملت قراءة السورة", "success");
        }
    }
}

function playPrevTrack() {
    if (appState.audioPlayingType === "quran" && appState.audioPlayingId > 1) {
        const prevSurah = appState.audioPlayingId - 1;
        const name = appState.surahListCache ? appState.surahListCache[prevSurah - 1].name : `سورة ${prevSurah}`;
        playQuranAudio(prevSurah, name);
    } else if (appState.audioPlayingType === "ibtehal") {
        const idx = IBTEHALAT_DATA.findIndex(i => i.id === appState.audioPlayingId);
        if (idx > 0) {
            playIbtehalAudio(IBTEHALAT_DATA[idx - 1].id);
        }
    } else if (appState.audioPlayingType === "ayah") {
        if (appState.currentInteractiveAyah > 1) {
            playAyahAudio(appState.currentInteractiveSurah, appState.currentInteractiveAyah - 1);
        } else {
            showToast("هذه هي الآية الأولى في السورة", "info");
        }
    }
}

function formatTime(seconds) {
    if (isNaN(seconds)) return "00:00";
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (hrs > 0) {
        return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}



// Qibla code removed

// --- ADHKAR TABS & INTERACTIVE CARDS COUNTER (Clean Version) ---
function playAlafasyAdhkar(type, openOverlay = false) {
    let url = "";
    let title = "";
    if (type === "morning") {
        url = "https://archive.org/download/adkar_sabah_masae_safar/adkar_affassi_assaba7.mp3";
        title = "أذكار الصباح";
    } else {
        url = "https://archive.org/download/adkar_sabah_masae_safar/adkar_affassi_lmasae.mp3";
        title = "أذكار المساء";
    }
    
    appState.audioPlayingType = "adhkar";
    appState.audioPlayingId = type;
    appState.audioPlayerOpened = true;
    if (appState.refreshAudioGrid) appState.refreshAudioGrid();
    if (appState.refreshIbtehalGrid) appState.refreshIbtehalGrid();

    if (openOverlay) {
        const ampOverlay = document.getElementById("appleMusicPlayer");
        if (ampOverlay) ampOverlay.classList.remove("hidden");
    }
    
    audio.src = url;
    audio.play()
        .then(() => {
            updatePlayerMetadataUI(title, "القارئ: مشاري راشد العفاسي");
            updateMediaSession(title, "مشاري راشد العفاسي");
            showPlayerBar();
            waveIndicator.classList.remove("paused");
            updatePlayBtnIcons(true);
            showToast(`جاري الاستماع لـ ${title} بصوت الشيخ مشاري العفاسي`, "success");
        })
        .catch(err => {
            console.error(err);
            showToast("تعذر تحميل ملف صوت الأذكار.", "error");
        });
}

function initAdhkar() {
    const tabs = document.querySelectorAll(".adhkar-tab");
    const container = document.getElementById("adhkarCardsContainer");
    if (!container) return;

    // Set up Al-Afasy Adhkar play triggers
    const masterPlayBtn = document.getElementById("btnPlayAdhkarAlafasy");
    const playSabahBtn = document.getElementById("btnPlayAdhkarSabah");
    const playMasaeBtn = document.getElementById("btnPlayAdhkarMasae");

    if (masterPlayBtn) {
        masterPlayBtn.addEventListener("click", () => {
            if (appState.audioPlayingType === "adhkar") {
                toggleAudioPlayback();
                const ampOverlay = document.getElementById("appleMusicPlayer");
                if (ampOverlay) ampOverlay.classList.remove("hidden");
            } else {
                playAlafasyAdhkar("morning", true);
            }
        });
    }

    if (playSabahBtn) {
        playSabahBtn.addEventListener("click", () => {
            playAlafasyAdhkar("morning", true);
        });
    }

    if (playMasaeBtn) {
        playMasaeBtn.addEventListener("click", () => {
            playAlafasyAdhkar("evening", true);
        });
    }

    const renderAdhkarList = (cat) => {
        container.innerHTML = "";
        
        if (!ADHKAR_DATA[cat]) return;
        
        ADHKAR_DATA[cat].forEach(dhikr => {
            if (appState.adhkarCounters[dhikr.id] === undefined) {
                appState.adhkarCounters[dhikr.id] = dhikr.count;
            }
            
            const card = document.createElement("div");
            card.className = `adhkar-card ${appState.adhkarCounters[dhikr.id] === 0 ? 'completed-dhikr' : ''}`;
            card.id = dhikr.id;

            card.innerHTML = `
                <div class="adhkar-card-text Amiri">${dhikr.text}</div>
                <div class="adhkar-card-virtue">${dhikr.virtue}</div>
                <div class="adhkar-card-footer">
                    <div class="adhkar-counter-badge">
                        <span class="c-val">${appState.adhkarCounters[dhikr.id]}</span> / <span class="c-total">${dhikr.count}</span>
                    </div>
                </div>
            `;

            card.addEventListener("click", () => {
                if (appState.adhkarCounters[dhikr.id] > 0) {
                    appState.adhkarCounters[dhikr.id]--;
                    const valEl = card.querySelector(".c-val");
                    if (valEl) valEl.innerText = appState.adhkarCounters[dhikr.id];
                    
                    playClickSound(800, 0.05);
                    triggerVibration(40);
                    
                    card.classList.add("dhikr-click-ripple");
                    setTimeout(() => card.classList.remove("dhikr-click-ripple"), 300);

                    if (appState.adhkarCounters[dhikr.id] === 0) {
                        card.classList.add("completed-dhikr");
                        playClickSound(1000, 0.2); 
                        showToast("تم الانتهاء من تكرار هذا الذكر الكريمة.", "success");
                    }
                }
            });

            container.appendChild(card);
        });
    };

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            renderAdhkarList(tab.getAttribute("data-adhkar-cat"));
        });
    });

    renderAdhkarList("morning");
}

// --- DUAS CONTROLLER (17 AUTHENTIC SUPPLICAIONS ONLY) ---
function initDuas() {
    const tabs = document.querySelectorAll(".dua-tab");
    const container = document.getElementById("duasCardsContainer");
    if (!container) return;

    const renderDuas = (cat) => {
        container.innerHTML = "";
        
        if (!DUAS_DATA[cat]) return;
        
        DUAS_DATA[cat].forEach(dua => {
            const card = document.createElement("div");
            card.className = "dua-card";
            card.id = dua.id;
            
            card.innerHTML = `
                <div class="dua-text Amiri">${dua.text}</div>
                <div class="dua-source">المصدر: ${dua.source}</div>
            `;
            container.appendChild(card);
        });
    };

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            renderDuas(tab.getAttribute("data-dua-cat"));
        });
    });

    renderDuas("istikhara");
}

// --- IBTEHALAT PAGE CONTROLLER ---
function initIbtehalat() {
    const grid = document.getElementById("ibtehalatGrid");
    if (!grid) return;
    
    const drawIbtehalGrid = () => {
        grid.innerHTML = "";
        IBTEHALAT_DATA.forEach(ib => {
            const isCurrentIbtehal = appState.audioPlayingType === "ibtehal" && appState.audioPlayingId === ib.id;
            const isPlayingNow = isCurrentIbtehal && audio && !audio.paused;
            
            const card = document.createElement("div");
            card.className = `ibtehal-card ${isCurrentIbtehal ? 'active-playing-surah' : ''}`;
            
            const iconHtml = isPlayingNow 
                ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><rect x="5" y="3" width="3.5" height="18"></rect><rect x="12.5" y="3" width="3.5" height="18"></rect></svg>`
                : `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
            
            card.innerHTML = `
                <div class="ibtehal-header">
                    <!-- Removed category badge and music icon as requested -->
                </div>
                <h3 class="ibtehal-title">${ib.title}</h3>
                <span class="ibtehal-chanter">${ib.chanter}</span>
                <div class="ibtehal-footer-actions">
                    <span>تراث إسلامي مباشر</span>
                    <button class="ibtehal-play-btn">
                        ${iconHtml}
                    </button>
                </div>
            `;
            
            const playBtn = card.querySelector(".ibtehal-play-btn");
            if (playBtn) {
                playBtn.addEventListener("click", () => {
                    if (isCurrentIbtehal) {
                        toggleAudioPlayback();
                        const ampOverlay = document.getElementById("appleMusicPlayer");
                        if (ampOverlay) ampOverlay.classList.remove("hidden");
                    } else {
                        playIbtehalAudio(ib.id, true);
                    }
                    drawIbtehalGrid();
                });
            }
            grid.appendChild(card);
        });
    };
    
    appState.refreshIbtehalGrid = drawIbtehalGrid;
    drawIbtehalGrid();
}

// --- DIGITAL TASBIH CONTROLLER ---
function initTasbih() {
    const clickArea = document.getElementById("tasbihClickArea");
    const countEl = document.getElementById("tasbihCurrentCount");
    const totalTodayEl = document.getElementById("tasbihTotalToday");
    const selector = document.getElementById("tasbihDhikrSelector");
    if (!clickArea || !countEl || !totalTodayEl || !selector) return;
    
    const targetLabel = clickArea.querySelector(".tasbih-target");
    const progressCircle = document.getElementById("tasbihProgressBar");
    if (!targetLabel || !progressCircle) return;

    const soundToggle = document.getElementById("tasbihSoundToggle");
    const vibeToggle = document.getElementById("tasbihVibeToggle");
    if (!soundToggle || !vibeToggle) return;
    
    const resetBtn = document.getElementById("btnResetTasbih");
    const targetBtn = document.getElementById("btnChangeTarget");
    if (!resetBtn || !targetBtn) return;

    countEl.innerText = appState.tasbih.currentCount;
    totalTodayEl.innerText = appState.tasbih.totalToday;
    targetLabel.innerText = `الهدف: ${appState.tasbih.target}`;
    selector.value = appState.tasbih.dhikr;
    
    soundToggle.checked = appState.settings.soundEnabled;
    vibeToggle.checked = appState.settings.vibeEnabled;

    const updateCircularProgress = () => {
        const totalCircumference = 2 * Math.PI * 45; 
        const progressRatio = Math.min(appState.tasbih.currentCount / appState.tasbih.target, 1);
        const offset = totalCircumference - (progressRatio * totalCircumference);
        progressCircle.style.strokeDashoffset = offset;
    };
    updateCircularProgress();

    clickArea.addEventListener("click", () => {
        appState.tasbih.currentCount++;
        appState.tasbih.totalToday++;
        
        countEl.innerText = appState.tasbih.currentCount;
        totalTodayEl.innerText = appState.tasbih.totalToday;
        
        playClickSound(700, 0.04);
        triggerVibration(50);
        updateCircularProgress();

        if (appState.tasbih.currentCount === appState.tasbih.target) {
            playClickSound(900, 0.35); 
            triggerVibration(150);
            showToast(`أتممت هدف التسبيح الحالي (${appState.tasbih.target} مرة)، تقبل الله!`, "success");
            
            setTimeout(() => {
                appState.tasbih.currentCount = 0;
                countEl.innerText = "0";
                updateCircularProgress();
                saveState();
            }, 1000);
        }
        saveState();
    });

    selector.addEventListener("change", (e) => {
        appState.tasbih.dhikr = e.target.value;
        saveState();
    });

    soundToggle.addEventListener("change", (e) => {
        appState.settings.soundEnabled = e.target.checked;
        saveState();
    });

    vibeToggle.addEventListener("change", (e) => {
        appState.settings.vibeEnabled = e.target.checked;
        saveState();
    });

    resetBtn.addEventListener("click", () => {
        appState.tasbih.currentCount = 0;
        countEl.innerText = "0";
        updateCircularProgress();
        saveState();
        showToast("تم تصفير العداد", "info");
    });

    targetBtn.addEventListener("click", () => {
        const val = prompt("أدخل هدف التسبيح الجديد:", appState.tasbih.target);
        const num = parseInt(val);
        if (!isNaN(num) && num > 0) {
            appState.tasbih.target = num;
            targetLabel.innerText = `الهدف: ${num}`;
            appState.tasbih.currentCount = 0;
            countEl.innerText = "0";
            updateCircularProgress();
            saveState();
            showToast(`تم تغيير الهدف إلى ${num}`, "success");
        }
    });
}

// --- KHATMA (QURAN COMPLETION PLANNER) ---
function initKhatma() {
    const createBtn = document.getElementById("btnCreateKhatmaPlan");
    const resetBtn = document.getElementById("btnResetKhatma");
    if (!createBtn || !resetBtn) return;

    createBtn.addEventListener("click", () => {
        const daysInput = document.getElementById("khatmaDaysInput");
        const days = daysInput ? (parseInt(daysInput.value) || 30) : 30;
        const splitTypeEl = document.querySelector('input[name="khatmaSplitType"]:checked');
        const splitType = splitTypeEl ? splitTypeEl.value : 'juz';
        const startDate = Date.now();
        const endDate = startDate + days * 86400000;
        
        let dailyAmount = "";
        if (splitType === 'juz') {
            dailyAmount = `${(30 / days).toFixed(1)} جزء يومياً`;
        } else {
            dailyAmount = `${Math.round(604 / days)} صفحة يومياً`;
        }

        appState.khatmaPlan = {
            days,
            splitType,
            checkedIds: [],
            startDate,
            endDate,
            dailyAmount
        };

        saveState();
        renderKhatmaPlan();
        showToast("تم إنشاء خطة الختمة بنجاح!", "success");
    });

    resetBtn.addEventListener("click", () => {
        if (confirm("هل أنت متأكد من رغبتك في إلغاء خطة الختمة الحالية والبدء من جديد؟")) {
            appState.khatmaPlan = null;
            saveState();
            renderKhatmaPlan();
            showToast("تم حذف خطة الختمة", "info");
        }
    });

    renderKhatmaPlan();
}

function renderKhatmaPlan() {
    const formCard = document.querySelector(".khatma-form-card");
    const progressCard = document.getElementById("khatmaProgressCard");
    const listContainer = document.getElementById("khatmaListContainer");
    const itemsGrid = document.getElementById("khatmaGridItems");

    if (!formCard || !progressCard || !listContainer || !itemsGrid) return;

    if (!appState.khatmaPlan) {
        formCard.classList.remove("hidden");
        progressCard.classList.add("hidden");
        listContainer.classList.add("hidden");
        return;
    }

    formCard.classList.add("hidden");
    progressCard.classList.remove("hidden");
    listContainer.classList.remove("hidden");

    const plan = appState.khatmaPlan;
    const totalItems = plan.splitType === 'juz' ? 30 : 604;
    const completed = plan.checkedIds.length;
    const percentage = Math.round((completed / totalItems) * 100);

    const barFill = document.getElementById("khatmaBarFill");
    if (barFill) barFill.style.width = `${percentage}%`;
    
    const percentLabel = document.getElementById("khatmaPercentLabel");
    if (percentLabel) percentLabel.innerText = `${percentage}%`;
    
    const dailyAmountEl = document.getElementById("khatmaDailyAmount");
    if (dailyAmountEl) dailyAmountEl.innerText = plan.dailyAmount;
    
    const remainingAmountEl = document.getElementById("khatmaRemainingAmount");
    if (remainingAmountEl) remainingAmountEl.innerText = `${totalItems - completed} ${plan.splitType === 'juz' ? 'جزء' : 'صفحة'}`;
    
    const daysLeft = Math.max(1, Math.round((plan.endDate - Date.now()) / 86400000));
    const remainingDaysEl = document.getElementById("khatmaRemainingDays");
    if (remainingDaysEl) remainingDaysEl.innerText = `${daysLeft} يوم`;
    
    const endStr = new Date(plan.endDate).toLocaleDateString("ar-EG");
    const endDateEl = document.getElementById("khatmaEndDate");
    if (endDateEl) endDateEl.innerText = endStr;

    itemsGrid.innerHTML = "";
    for (let i = 1; i <= totalItems; i++) {
        const btn = document.createElement("div");
        const isChecked = plan.checkedIds.includes(i);
        
        btn.className = `khatma-item-check ${isChecked ? 'read-checked' : ''}`;
        btn.innerText = plan.splitType === 'juz' ? `جزء ${i}` : `${i}`;
        
        btn.addEventListener("click", () => {
            const idx = plan.checkedIds.indexOf(i);
            if (idx === -1) {
                plan.checkedIds.push(i);
                btn.classList.add("read-checked");
                playClickSound(800, 0.08);
            } else {
                plan.checkedIds.splice(idx, 1);
                btn.classList.remove("read-checked");
            }
            saveState();
            const nextComp = plan.checkedIds.length;
            const nextPercent = Math.round((nextComp / totalItems) * 100);
            if (barFill) barFill.style.width = `${nextPercent}%`;
            if (percentLabel) percentLabel.innerText = `${nextPercent}%`;
            if (remainingAmountEl) remainingAmountEl.innerText = `${totalItems - nextComp} ${plan.splitType === 'juz' ? 'جزء' : 'صفحة'}`;
        });
        
        itemsGrid.appendChild(btn);
    }
}

// --- CONTACT FORM CONTROLLER ---
function initContactForm() {
    const form = document.getElementById("contactUsForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const nameEl = document.getElementById("contactName");
        const emailEl = document.getElementById("contactEmail");
        const subjectEl = document.getElementById("contactSubject");
        const messageEl = document.getElementById("contactMessage");
        if (!nameEl || !emailEl || !subjectEl || !messageEl) return;

        const name = nameEl.value;
        const email = emailEl.value;
        const subject = subjectEl.value;
        const message = messageEl.value;
        
        try {
            const feedbackList = JSON.parse(localStorage.getItem("quran_feedbacks") || "[]");
            feedbackList.push({ name, email, subject, message, timestamp: Date.now() });
            localStorage.setItem("quran_feedbacks", JSON.stringify(feedbackList));
        } catch (err) {
            console.error("Failed to save feedback to localStorage:", err);
        }
        
        showToast("تم إرسال رسالتك بنجاح، شكراً لتواصلك معنا.", "success");
        form.reset();
    });
}
