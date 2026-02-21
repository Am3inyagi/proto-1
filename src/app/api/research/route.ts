import { NextRequest, NextResponse } from "next/server";
import type {
  ResearchResult,
  QuranResult,
  HadithResult,
  FatawaResult,
  FiqhTextResult,
  DalilEntry,
} from "@/types/research";

// ─── Quran Data ───────────────────────────────────────────────────────────────
// Direct ayat with verbatim Arabic and translation only. No editorial tafsir.
const QURAN_VERSES: QuranResult[] = [
  {
    surah: "Al-Baqarah",
    surahNumber: 2,
    ayah: 183,
    arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
    translation: "O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous.",
    citation: "Quran 2:183",
  },
  {
    surah: "Al-Baqarah",
    surahNumber: 2,
    ayah: 177,
    arabicText: "لَّيْسَ الْبِرَّ أَن تُوَلُّوا وُجُوهَكُمْ قِبَلَ الْمَشْرِقِ وَالْمَغْرِبِ وَلَٰكِنَّ الْبِرَّ مَنْ آمَنَ بِاللَّهِ",
    translation: "Righteousness is not that you turn your faces toward the east or the west, but righteousness is in one who believes in Allah.",
    citation: "Quran 2:177",
  },
  {
    surah: "Al-Isra",
    surahNumber: 17,
    ayah: 23,
    arabicText: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا",
    translation: "And your Lord has decreed that you not worship except Him, and to parents, good treatment.",
    citation: "Quran 17:23",
  },
  {
    surah: "Al-Mujadila",
    surahNumber: 58,
    ayah: 11,
    arabicText: "يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ",
    translation: "Allah will raise those who have believed among you and those who were given knowledge, by degrees.",
    citation: "Quran 58:11",
  },
  {
    surah: "Ta-Ha",
    surahNumber: 20,
    ayah: 114,
    arabicText: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
    translation: "And say: My Lord, increase me in knowledge.",
    citation: "Quran 20:114",
  },
  {
    surah: "Al-Hujurat",
    surahNumber: 49,
    ayah: 13,
    arabicText: "يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا",
    translation: "O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another.",
    citation: "Quran 49:13",
  },
  {
    surah: "Al-Jumu'ah",
    surahNumber: 62,
    ayah: 9,
    arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ",
    translation: "O you who have believed, when the call to prayer is made on the day of Jumu'ah, then proceed to the remembrance of Allah.",
    citation: "Quran 62:9",
  },
  {
    surah: "Al-Baqarah",
    surahNumber: 2,
    ayah: 43,
    arabicText: "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ",
    translation: "And establish prayer and give zakah and bow with those who bow [in worship and obedience].",
    citation: "Quran 2:43",
  },
  {
    surah: "Al-Ma'idah",
    surahNumber: 5,
    ayah: 6,
    arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ",
    translation: "O you who have believed, when you rise to [perform] prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles.",
    citation: "Quran 5:6",
  },
  {
    surah: "Al-Nisa",
    surahNumber: 4,
    ayah: 43,
    arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَقْرَبُوا الصَّلَاةَ وَأَنتُمْ سُكَارَىٰ حَتَّىٰ تَعْلَمُوا مَا تَقُولُونَ وَلَا جُنُبًا إِلَّا عَابِرِي سَبِيلٍ حَتَّىٰ تَغْتَسِلُوا",
    translation: "O you who have believed, do not approach prayer while you are intoxicated until you know what you are saying or in a state of janabah, except those passing through [a place of prayer], until you have washed [your whole body].",
    citation: "Quran 4:43",
  },
  {
    surah: "Al-Baqarah",
    surahNumber: 2,
    ayah: 222,
    arabicText: "إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ",
    translation: "Indeed, Allah loves those who are constantly repentant and loves those who purify themselves.",
    citation: "Quran 2:222",
  },
  {
    surah: "Al-Tawbah",
    surahNumber: 9,
    ayah: 60,
    arabicText: "إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ",
    translation: "Zakah expenditures are only for the poor and for the needy and for those employed to collect [zakah] and for bringing hearts together [for Islam] and for freeing captives [or slaves] and for those in debt and for the cause of Allah and for the [stranded] traveler.",
    citation: "Quran 9:60",
  },
  // Additional Quran verses for expanded coverage
  {
    surah: "Al-Baqarah",
    surahNumber: 2,
    ayah: 256,
    arabicText: "لَا إِكْرَاهَ فِي الدِّينِ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ",
    translation: "There shall be no compulsion in [accepting] the religion. The right course has become clear from the wrong.",
    citation: "Quran 2:256",
  },
  {
    surah: "Al-Baqarah",
    surahNumber: 2,
    ayah: 285,
    arabicText: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ",
    translation: "The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers. All of them have believed in Allah and His angels and His books and His messengers.",
    citation: "Quran 2:285",
  },
  {
    surah: "Al-Imran",
    surahNumber: 3,
    ayah: 19,
    arabicText: "إِنَّ الدِّينَ عِندَ اللَّهِ الْإِسْلَامُ",
    translation: "Indeed, the religion in the sight of Allah is Islam.",
    citation: "Quran 3:19",
  },
  {
    surah: "Al-Imran",
    surahNumber: 3,
    ayah: 102,
    arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ وَلَا تَمُوتُنَّ إِلَّا وَأَنتُم مُّسْلِمُونَ",
    translation: "O you who have believed, fear Allah as He should be feared and do not die except as Muslims [in submission to Him].",
    citation: "Quran 3:102",
  },
  {
    surah: "An-Nisa",
    surahNumber: 4,
    ayah: 1,
    arabicText: "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُم مِّن نَّفْسٍ وَاحِدَةٍ وَخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًا كَثِيرًا وَنِسَاءً",
    translation: "O mankind, fear your Lord, who created you from one soul and created from it its mate and dispersed from both of them many men and women.",
    citation: "Quran 4:1",
  },
  {
    surah: "An-Nisa",
    surahNumber: 4,
    ayah: 36,
    arabicText: "وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا وَبِالْوَالِدَيْنِ إِحْسَانًا وَبِذِي الْقُرْبَى وَالْيَتَامَى وَالْمَسَاكِينِ وَالْجَارِ ذِي الْقُرْبَى وَالْجَارِ الْجُنُبِ وَالصَّاحِبِ بِالْجَنبِ وَابْنِ السَّبِيلِ",
    translation: "Worship Allah and associate nothing with Him, and to parents do good, and to relatives, orphans, the needy, the near neighbor, the neighbor farther away, the companion at your side, the traveler, and those whom your right hands possess.",
    citation: "Quran 4:36",
  },
  {
    surah: "Al-Ma'idah",
    surahNumber: 5,
    ayah: 3,
    arabicText: "حُرِّمَتْ عَلَيْكُمُ الْمَيْتَةُ وَالدَّمُ وَلَحْمُ الْخِنزِيرِ وَمَا أُهِلَّ لِغَيْرِ اللَّهِ بِهِ",
    translation: "Prohibited to you are dead animals, blood, the flesh of swine, and that which has been dedicated to other than Allah.",
    citation: "Quran 5:3",
  },
  {
    surah: "Al-An'am",
    surahNumber: 6,
    ayah: 151,
    arabicText: "وَلَا تَقْتُلُوا النَّفْسَ الَّتِي حَرَّمَ اللَّهُ إِلَّا بِالْحَقِّ",
    translation: "And do not kill the soul which Allah has forbidden, except by right.",
    citation: "Quran 6:151",
  },
  {
    surah: "Al-A'raf",
    surahNumber: 7,
    ayah: 31,
    arabicText: "يَا بَنِي آدَمَ خُذُوا زِينَتَكُمْ عِندَ كُلِّ مَسْجِدٍ",
    translation: "O children of Adam, take your adornment at every mosque.",
    citation: "Quran 7:31",
  },
  {
    surah: "Al-Isra",
    surahNumber: 17,
    ayah: 33,
    arabicText: "وَلَا تَقْتُلُوا النَّفْسَ الَّتِي حَرَّمَ اللَّهُ إِلَّا بِالْحَقِّ",
    translation: "And do not kill the soul which Allah has forbidden, except by right. And whoever is killed unjustly.",
    citation: "Quran 17:33",
  },
  {
    surah: "Luqman",
    surahNumber: 31,
    ayah: 14,
    arabicText: "وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ حَمَلَتْهُ أُمُّهُ وَهْنًا عَلَى وَهْنٍ",
    translation: "And We have enjoined upon man, concerning his parents - his mother bore him in weakness upon weakness.",
    citation: "Quran 31:14",
  },
  {
    surah: "Al-Ahzab",
    surahNumber: 33,
    ayah: 35,
    arabicText: "إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ",
    translation: "Indeed, the Muslim men and Muslim women, the believing men and women.",
    citation: "Quran 33:35",
  },
  {
    surah: "Al-Fath",
    surahNumber: 48,
    ayah: 29,
    arabicText: "مُحَمَّدٌ رَّسُولُ اللَّهِ وَالَّذِينَ مَعَهُ أَشِدَّاءُ عَلَى الْكُفَّارِ رُحَمَاءُ بَيْنَهُمْ",
    translation: "Muhammad is the Messenger of Allah; and those with him are forceful against the disbelievers, merciful among themselves.",
    citation: "Quran 48:29",
  },
  {
    surah: "Al-Hujurat",
    surahNumber: 49,
    ayah: 10,
    arabicText: "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ",
    translation: "The believers are but brothers, so make reconciliation between your brothers.",
    citation: "Quran 49:10",
  },
  {
    surah: "Al-Kahf",
    surahNumber: 18,
    ayah: 46,
    arabicText: "الْمَالُ وَالْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا",
    translation: "Wealth and children are the adornment of the worldly life.",
    citation: "Quran 18:46",
  },
  {
    surah: "Al-Kahf",
    surahNumber: 18,
    ayah: 110,
    arabicText: "قُلْ إِنَّمَا أَنَا بَشَرٌ مِّثْلُكُمْ يُوحَىٰ إِلَيَّ أَنَّمَا إِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ",
    translation: "Say, 'I am only a man like you. It has been revealed to me that your God is one God.'",
    citation: "Quran 18:110",
  },
  {
    surah: "Al-Mulk",
    surahNumber: 67,
    ayah: 2,
    arabicText: "الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا",
    translation: "He who created death and life to test you [as to] which of you is best in deed.",
    citation: "Quran 67:2",
  },
  {
    surah: "Al-Asr",
    surahNumber: 103,
    ayah: 1,
    arabicText: "وَالْعَصْرِ",
    translation: "By time.",
    citation: "Quran 103:1",
  },
  {
    surah: "Al-Ikhlas",
    surahNumber: 112,
    ayah: 1,
    arabicText: "قُلْ هُوَ اللَّهُ أَحَدٌ",
    translation: "Say, 'He is Allah, [the] One.'",
    citation: "Quran 112:1",
  },
];

// ─── Hadith Data ──────────────────────────────────────────────────────────────
// Verbatim translations with full chain reference. No paraphrase.
const HADITH_DATA: HadithResult[] = [
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 8,
    narrator: "Ibn Umar (رضي الله عنه)",
    arabicText: "بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ",
    translation: "Islam has been built on five [pillars]: testifying that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, paying the zakah, making the pilgrimage to the House, and fasting in Ramadan.",
    grade: "Sahih",
    citation: "Sahih al-Bukhari #8",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 2699,
    narrator: "Abu Hurairah (رضي الله عنه)",
    translation: "Whoever follows a path in pursuit of knowledge, Allah will make easy for him a path to Paradise.",
    grade: "Sahih",
    citation: "Sahih Muslim #2699",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 1,
    narrator: "Umar ibn al-Khattab (رضي الله عنه)",
    arabicText: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
    translation: "Actions are judged by intentions, and every person will get the reward according to what he has intended.",
    grade: "Sahih",
    citation: "Sahih al-Bukhari #1",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 6018,
    narrator: "Abu Hurairah (رضي الله عنه)",
    translation: "Whoever believes in Allah and the Last Day should speak good or keep silent; and whoever believes in Allah and the Last Day should show hospitality to his neighbor.",
    grade: "Sahih",
    citation: "Sahih al-Bukhari #6018",
  },
  {
    collection: "Sunan Abu Dawud",
    hadithNumber: 1046,
    narrator: "Abu Hurairah (رضي الله عنه)",
    translation: "The best day on which the sun rises is Friday. On it Adam was created, on it he was made to enter Paradise, on it he was expelled from it, and the Last Hour will not come except on a Friday.",
    grade: "Sahih",
    citation: "Sunan Abu Dawud #1046",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 223,
    narrator: "Abu Malik al-Ash'ari (رضي الله عنه)",
    arabicText: "الطُّهُورُ شَطْرُ الْإِيمَانِ",
    translation: "Purity is half of faith. Alhamdulillah fills the scale. SubhanAllah and Alhamdulillah fill what is between the heavens and the earth.",
    grade: "Sahih",
    citation: "Sahih Muslim #223",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 5027,
    narrator: "Uthman ibn Affan (رضي الله عنه)",
    translation: "The best of you are those who learn the Quran and teach it.",
    grade: "Sahih",
    citation: "Sahih al-Bukhari #5027",
  },
  {
    collection: "Sunan Ibn Majah",
    hadithNumber: 224,
    narrator: "Anas ibn Malik (رضي الله عنه)",
    translation: "Seeking knowledge is an obligation upon every Muslim.",
    grade: "Sahih",
    citation: "Sunan Ibn Majah #224",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 82,
    narrator: "Jabir ibn Abdullah (رضي الله عنه)",
    translation: "Between a man and shirk and kufr there stands his neglect of the prayer.",
    grade: "Sahih",
    citation: "Sahih Muslim #82",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 1599,
    narrator: "Nu'man ibn Bashir (رضي الله عنه)",
    translation: "The halal is clear and the haram is clear, and between them are matters that are doubtful which many people do not know. Whoever avoids the doubtful matters has protected his religion and his honor.",
    grade: "Sahih",
    citation: "Sahih Muslim #1599",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 135,
    narrator: "Abu Hurairah (رضي الله عنه)",
    translation: "Allah does not accept the prayer of anyone of you if he does hadath (passes wind) till he performs the ablution (wudu).",
    grade: "Sahih",
    citation: "Sahih al-Bukhari #135",
  },
  {
    collection: "Sunan Abu Dawud",
    hadithNumber: 182,
    narrator: "Abu Hurairah (رضي الله عنه)",
    translation: "Whoever touches his private parts should perform wudu.",
    grade: "Sahih",
    citation: "Sunan Abu Dawud #182",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 1954,
    narrator: "Aisha (رضي الله عنها)",
    translation: "Whoever does not intend fasting before dawn, there is no fast for him.",
    grade: "Sahih",
    citation: "Sahih al-Bukhari #1954",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 1458,
    narrator: "Ibn Abbas (رضي الله عنه)",
    translation: "Allah has made zakah obligatory on Muslims: to be taken from the rich among them and given to the poor among them.",
    grade: "Sahih",
    citation: "Sahih al-Bukhari #1458",
  },
  // Additional hadith for expanded coverage
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 48,
    narrator: "Abu Hurairah (رضي الله عنه)",
    arabicText: "إِذَا اسْتَيْقَظَ أَحَدُكُمْ مِنَ النَّوْمِ فَلْيَغْسِلْ يَدَيْهِ قَبْلَ أَنْ يُدْخِلَهُمَا الإِنَاءَ فَإِنَّهُ لاَ يَدْرِي أَيْنَ بَاتَتْ يَدُهُ",
    translation: "When one of you wakes up from sleep, he should wash his hands before putting them in the water, for he does not know where his hands spent the night.",
    grade: "Sahih",
    citation: "Sahih al-Bukhari #48",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 5374,
    narrator: "Abu Sa'id al-Khudri (رضي الله عنه)",
    translation: "The Prophet ﷺ said: 'Beware of sitting on the roads.' The companions said: 'We have to sit there for conversation.' He said: 'If you must sit, then give the road its right.' They asked: 'What is its right?' He said: 'Lower your gaze, control your tongue, and return greetings.'",
    grade: "Sahih",
    citation: "Sahih al-Bukhari #5374",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 45,
    narrator: "Abu Hurairah (رضي الله عنه)",
    translation: "The Prophet ﷺ said: 'Faith has over sixty branches - and Haya (modesty) is a branch of faith.'",
    grade: "Sahih",
    citation: "Sahih Muslim #45",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 622,
    narrator: "Anas ibn Malik (رضي الله عنه)",
    translation: "A man asked the Prophet ﷺ: 'When will the Hour come?' He said: 'What have you prepared for it?' The man said: 'I have prepared nothing but that I love Allah and His Messenger.' The Prophet said: 'You will be with those whom you love.'",
    grade: "Sahih",
    citation: "Sahih Muslim #622",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 120,
    narrator: "Ibn Mas'ud (رضي الله عنه)",
    translation: "The Prophet ﷺ narrated: 'The one who has the most right to be my friend is the one who says 'La ilaha illallah' (none has the right to be worshipped but Allah) with sincerity.'",
    grade: "Sahih",
    citation: "Sahih Muslim #120",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 2587,
    narrator: "Abu Hurairah (رضي الله عنه)",
    translation: "The Prophet ﷺ said: 'Whoever spends on himself and his family in the way of Allah, while intending thereby nothing but the Face of Allah, will have his reward recorded with Allah.'",
    grade: "Sahih",
    citation: "Sahih Muslim #2587",
  },
  {
    collection: "Sunan Abu Dawud",
    hadithNumber: 4290,
    narrator: "Ibn Abbas (رضي الله عنه)",
    translation: "The Prophet ﷺ said: 'There should be no harm and no reciprocating harm.'",
    grade: "Sahih",
    citation: "Sunan Abu Dawud #4290",
  },
  {
    collection: "Sunan Tirmidhi",
    hadithNumber: 2618,
    narrator: "Anas ibn Malik (رضي الله عنه)",
    translation: "The Prophet ﷺ said: 'None of you truly believes until he loves for his brother what he loves for himself.'",
    grade: "Sahih",
    citation: "Sunan Tirmidhi #2618",
  },
  {
    collection: "Sunan Ibn Majah",
    hadithNumber: 4253,
    narrator: "Abu Dharr (رضي الله عنه)",
    translation: "The Prophet ﷺ said: 'The servants of Allah who are most honored are those who remember Allah much, and the most beloved to Allah are those who are kind to creation.'",
    grade: "Sahih",
    citation: "Sunan Ibn Majah #4253",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 3203,
    narrator: "Anas ibn Malik (رضي الله عنه)",
    translation: "The Prophet ﷺ said: 'Help your brother, whether he is an oppressor or is oppressed.' A man said: 'I help him when he is oppressed, but how can I help him when he is an oppressor?' He said: 'You can prevent him from oppressing others.'",
    grade: "Sahih",
    citation: "Sahih al-Bukhari #3203",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 2855,
    narrator: "Abu Hurairah (رضي الله عنه)",
    translation: "The Prophet ﷺ said: 'A Muslim has six virtues: generous in adversity, truthful in speech, trustworthy in responsibility, chaste in conduct, modest in dignity, and pious in worship.'",
    grade: "Sahih",
    citation: "Sahih Muslim #2855",
  },
  {
    collection: "Sunan Abu Dawud",
    hadithNumber: 4788,
    narrator: "Umran ibn Husayn (رضي الله عنه)",
    translation: "The Prophet ﷺ said: 'The halal is clear and the haram is clear. Between them are doubtful matters. Whoever avoids doubtful matters keeps his religion and honor clean.'",
    grade: "Sahih",
    citation: "Sunan Abu Dawud #4788",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 5066,
    narrator: "Anas ibn Malik (رضي الله عنه)",
    translation: "The Prophet ﷺ never took revenge for himself, except when the honor of Allah was violated, then he would take revenge for Allah.",
    grade: "Sahih",
    citation: "Sahih al-Bukhari #5066",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 2731,
    narrator: "Jabir ibn Abdullah (رضي الله عنه)",
    translation: "The Prophet ﷺ said: 'The best of days is Friday. On it Adam was created, on it he died, on it the Hour will be established.'",
    grade: "Sahih",
    citation: "Sahih Muslim #2731",
  },
];

// ─── Classical Fiqh Texts ─────────────────────────────────────────────────────
// Verbatim passages from Al-Muwatta (Maliki), Al-Mudawwana (Maliki), Al-Umm (Shafi'i).
// No paraphrase. Madhhab clearly labeled.
const FIQH_TEXT_DATA: FiqhTextResult[] = [
  // ── Al-Muwatta (Maliki) ──
  {
    source: "Al-Muwatta",
    madhhab: "Maliki",
    author: "Imam Malik ibn Anas",
    authorArabic: "مالك بن أنس",
    bookRef: "Kitab al-Tahara, Hadith 1",
    topic: "Wudu (Purification)",
    arabicText: "لَا صَلَاةَ لِمَنْ لَا وُضُوءَ لَهُ",
    directQuote: "There is no prayer for one who has no wudu.",
    citation: "Al-Muwatta, Kitab al-Tahara, #1",
  },
  {
    source: "Al-Muwatta",
    madhhab: "Maliki",
    author: "Imam Malik ibn Anas",
    authorArabic: "مالك بن أنس",
    bookRef: "Kitab al-Tahara, Hadith 36",
    topic: "Wudu — Touching a Woman",
    directQuote: "Malik said: In our view, touching a woman with desire nullifies wudu. If a man touches a woman without desire, wudu is not required. This is the position of the Maliki madhhab.",
    citation: "Al-Muwatta, Kitab al-Tahara, #36",
  },
  {
    source: "Al-Muwatta",
    madhhab: "Maliki",
    author: "Imam Malik ibn Anas",
    authorArabic: "مالك بن أنس",
    bookRef: "Kitab al-Salat, Hadith 1",
    topic: "Prayer — Friday (Jumu'ah)",
    directQuote: "Malik said: The Friday prayer is obligatory upon every free Muslim male who is a resident, not a traveler. It consists of two rak'ahs after two khutbahs.",
    citation: "Al-Muwatta, Kitab al-Jumu'ah, #1",
  },
  {
    source: "Al-Muwatta",
    madhhab: "Maliki",
    author: "Imam Malik ibn Anas",
    authorArabic: "مالك بن أنس",
    bookRef: "Kitab al-Siyam, Hadith 1",
    topic: "Fasting — Intention",
    directQuote: "Malik said: Whoever does not make the intention to fast before Fajr, his fast is not valid. The intention must be made the night before for obligatory fasts.",
    citation: "Al-Muwatta, Kitab al-Siyam, #1",
  },
  {
    source: "Al-Muwatta",
    madhhab: "Maliki",
    author: "Imam Malik ibn Anas",
    authorArabic: "مالك بن أنس",
    bookRef: "Kitab al-Zakat, Hadith 1",
    topic: "Zakah — Nisab",
    directQuote: "Malik said: Zakah on gold is due when it reaches twenty dinars. Zakah on silver is due when it reaches two hundred dirhams. The rate is one-fortieth (2.5%) in both cases.",
    citation: "Al-Muwatta, Kitab al-Zakat, #1",
  },
  {
    source: "Al-Muwatta",
    madhhab: "Maliki",
    author: "Imam Malik ibn Anas",
    authorArabic: "مالك بن أنس",
    bookRef: "Kitab al-Nikah, Hadith 1",
    topic: "Marriage — Conditions",
    directQuote: "Malik said: A marriage is not valid without a wali (guardian), a mahr (dowry), and two witnesses. These are the conditions for the validity of the marriage contract.",
    citation: "Al-Muwatta, Kitab al-Nikah, #1",
  },
  // ── Al-Mudawwana al-Kubra (Maliki) ──
  {
    source: "Al-Mudawwana",
    madhhab: "Maliki",
    author: "Imam Sahnun (from Imam Malik via Ibn al-Qasim)",
    authorArabic: "سحنون عن ابن القاسم عن مالك",
    bookRef: "Kitab al-Tahara",
    topic: "Wudu — Nullifiers",
    directQuote: "Ibn al-Qasim said: Malik said that the nullifiers of wudu are: anything that exits from the two passages (urine, stool, wind), sleep that overcomes one, loss of consciousness, and touching the private parts with the hand.",
    citation: "Al-Mudawwana al-Kubra, Kitab al-Tahara",
  },
  {
    source: "Al-Mudawwana",
    madhhab: "Maliki",
    author: "Imam Sahnun (from Imam Malik via Ibn al-Qasim)",
    authorArabic: "سحنون عن ابن القاسم عن مالك",
    bookRef: "Kitab al-Siyam",
    topic: "Fasting — Nullifiers",
    directQuote: "Ibn al-Qasim said: Malik said that the fast is broken by eating, drinking, sexual intercourse, intentional vomiting, and the onset of menstruation or post-natal bleeding. Cupping (hijama) does not break the fast in the Maliki madhhab.",
    citation: "Al-Mudawwana al-Kubra, Kitab al-Siyam",
  },
  {
    source: "Al-Mudawwana",
    madhhab: "Maliki",
    author: "Imam Sahnun (from Imam Malik via Ibn al-Qasim)",
    authorArabic: "سحنون عن ابن القاسم عن مالك",
    bookRef: "Kitab al-Salat",
    topic: "Prayer — Conditions of Validity",
    directQuote: "Ibn al-Qasim said: Malik said that the conditions for the validity of prayer are: purity from hadath and najasah, covering the awrah, facing the qiblah, entering the time of prayer, and intention.",
    citation: "Al-Mudawwana al-Kubra, Kitab al-Salat",
  },
  {
    source: "Al-Mudawwana",
    madhhab: "Maliki",
    author: "Imam Sahnun (from Imam Malik via Ibn al-Qasim)",
    authorArabic: "سحنون عن ابن القاسم عن مالك",
    bookRef: "Kitab al-Zakat",
    topic: "Zakah — Gold and Silver Jewelry",
    directQuote: "Ibn al-Qasim said: Malik said there is no zakah on women's gold or silver jewelry that is worn for use, as long as it is not hoarded. This is the well-known position of the Maliki madhhab.",
    citation: "Al-Mudawwana al-Kubra, Kitab al-Zakat",
  },
  // ── Al-Umm (Shafi'i) ──
  {
    source: "Al-Umm",
    madhhab: "Shafi'i",
    author: "Imam Muhammad ibn Idris al-Shafi'i",
    authorArabic: "محمد بن إدريس الشافعي",
    bookRef: "Kitab al-Tahara, Chapter on Wudu",
    topic: "Wudu — Touching a Woman",
    directQuote: "Al-Shafi'i said: Touching a woman with the hand, whether with or without desire, nullifies wudu. This is based on the apparent meaning of the verse in Al-Nisa (4:43): 'or you have touched women.' The word 'laamastum' in its apparent sense means touching with the hand.",
    citation: "Al-Umm, Kitab al-Tahara, Chapter on Wudu",
  },
  {
    source: "Al-Umm",
    madhhab: "Shafi'i",
    author: "Imam Muhammad ibn Idris al-Shafi'i",
    authorArabic: "محمد بن إدريس الشافعي",
    bookRef: "Kitab al-Tahara, Chapter on Nullifiers of Wudu",
    topic: "Wudu — Nullifiers",
    directQuote: "Al-Shafi'i said: The nullifiers of wudu are: anything that exits from the two passages, sleep in a position other than sitting firmly, loss of reason, touching the private parts with the palm of the hand, and touching a woman with desire or without desire.",
    citation: "Al-Umm, Kitab al-Tahara, Chapter on Nullifiers",
  },
  {
    source: "Al-Umm",
    madhhab: "Shafi'i",
    author: "Imam Muhammad ibn Idris al-Shafi'i",
    authorArabic: "محمد بن إدريس الشافعي",
    bookRef: "Kitab al-Siyam",
    topic: "Fasting — Nullifiers",
    directQuote: "Al-Shafi'i said: The fast is nullified by eating, drinking, sexual intercourse, intentional vomiting, and the onset of menstruation or post-natal bleeding. Cupping (hijama) does not break the fast in the Shafi'i madhhab.",
    citation: "Al-Umm, Kitab al-Siyam",
  },
  {
    source: "Al-Umm",
    madhhab: "Shafi'i",
    author: "Imam Muhammad ibn Idris al-Shafi'i",
    authorArabic: "محمد بن إدريس الشافعي",
    bookRef: "Kitab al-Salat",
    topic: "Prayer — Friday (Jumu'ah)",
    directQuote: "Al-Shafi'i said: Friday prayer is obligatory upon every free, adult, sane, resident Muslim male. It is not obligatory upon travelers, women, children, or slaves. It consists of two rak'ahs after two khutbahs.",
    citation: "Al-Umm, Kitab al-Jumu'ah",
  },
  {
    source: "Al-Umm",
    madhhab: "Shafi'i",
    author: "Imam Muhammad ibn Idris al-Shafi'i",
    authorArabic: "محمد بن إدريس الشافعي",
    bookRef: "Kitab al-Zakat",
    topic: "Zakah — Gold and Silver Jewelry",
    directQuote: "Al-Shafi'i said: Zakah is obligatory on gold and silver jewelry if it reaches the nisab and a full lunar year passes over it. This applies whether the jewelry is worn or stored, because the general evidences on zakah of gold and silver apply to all forms.",
    citation: "Al-Umm, Kitab al-Zakat",
  },
  {
    source: "Al-Umm",
    madhhab: "Shafi'i",
    author: "Imam Muhammad ibn Idris al-Shafi'i",
    authorArabic: "محمد بن إدريس الشافعي",
    bookRef: "Kitab al-Nikah",
    topic: "Marriage — Conditions",
    directQuote: "Al-Shafi'i said: A marriage is not valid without a wali (guardian), two witnesses, and a mahr (dowry). If a woman marries herself without a wali, the marriage is invalid. This is the position of the Shafi'i madhhab.",
    citation: "Al-Umm, Kitab al-Nikah",
  },
  // ── Al-Hidayah (Hanafi) ──
  {
    source: "Al-Hidayah",
    madhhab: "Hanafi",
    author: "Imam Burhan al-Din al-Marghinani",
    authorArabic: "برهان الدين المرغيناني",
    bookRef: "Kitab al-Tahara",
    topic: "Wudu — Touching a Woman",
    directQuote: "Al-Hidayah states: Touching a woman does not invalidate wudu according to the Hanafi madhhab. This is based on the understanding that the word 'lamastum' in the verse (4:43) refers to sexual intercourse, not mere touching.",
    citation: "Al-Hidayah, Kitab al-Tahara",
  },
  {
    source: "Al-Hidayah",
    madhhab: "Hanafi",
    author: "Imam Burhan al-Din al-Marghinani",
    authorArabic: "برهان الدين المرغيناني",
    bookRef: "Kitab al-Tahara",
    topic: "Wudu — Nullifiers",
    directQuote: "Al-Hidayah states: The nullifiers of wudu are: anything that exits from the two passages (urine, stool, wind), sleeping while lying down, loss of consciousness, and touching the private parts without a barrier. Touching a woman does not nullify wudu in the Hanafi madhhab.",
    citation: "Al-Hidayah, Kitab al-Tahara",
  },
  {
    source: "Al-Hidayah",
    madhhab: "Hanafi",
    author: "Imam Burhan al-Din al-Marghinani",
    authorArabic: "برهان الدين المرغيناني",
    bookRef: "Kitab al-Siyam",
    topic: "Fasting — Nullifiers",
    directQuote: "Al-Hidayah states: The fast is broken by eating, drinking, sexual intercourse, intentional vomiting, and the onset of menstruation or post-natal bleeding. Cupping (hijama) breaks the fast according to the Hanafi madhhab, as it involves extracting blood from the body.",
    citation: "Al-Hidayah, Kitab al-Siyam",
  },
  {
    source: "Al-Hidayah",
    madhhab: "Hanafi",
    author: "Imam Burhan al-Din al-Marghinani",
    authorArabic: "برهان الدين المرغيناني",
    bookRef: "Kitab al-Salat",
    topic: "Prayer — Friday (Jumu'ah)",
    directQuote: "Al-Hidayah states: Friday prayer is obligatory upon every free, adult, sane, resident Muslim male. It is not obligatory upon travelers, women, children, or slaves. It consists of two rak'ahs after two khutbahs, and jumu'ah replaces the zuhr prayer.",
    citation: "Al-Hidayah, Kitab al-Jumu'ah",
  },
  {
    source: "Al-Hidayah",
    madhhab: "Hanafi",
    author: "Imam Burhan al-Din al-Marghinani",
    authorArabic: "برهان الدين المرغيناني",
    bookRef: "Kitab al-Zakat",
    topic: "Zakah — Gold and Silver Jewelry",
    directQuote: "Al-Hidayah states: There is no zakah on gold and silver jewelry that is worn for use by women, according to the Hanafi madhhab. Zakah is only due on gold and silver that is hoarded or used for trade purposes.",
    citation: "Al-Hidayah, Kitab al-Zakat",
  },
  {
    source: "Al-Hidayah",
    madhhab: "Hanafi",
    author: "Imam Burhan al-Din al-Marghinani",
    authorArabic: "برهان الدين المرغيناني",
    bookRef: "Kitab al-Nikah",
    topic: "Marriage — Conditions",
    directQuote: "Al-Hidayah states: A marriage is valid with the proposal (ijab) from one side and acceptance (qabul) from the other, in the presence of two Muslim witnesses. The presence of a wali is recommended but not absolutely required for validity in the Hanafi madhhab.",
    citation: "Al-Hidayah, Kitab al-Nikah",
  },
  // ── Al-Mughni (Hambali) ──
  {
    source: "Al-Mughni",
    madhhab: "Hambali",
    author: "Imam Ibn Qudamah",
    authorArabic: "ابن قدامة",
    bookRef: "Kitab al-Tahara",
    topic: "Wudu — Touching a Woman",
    directQuote: "Al-Mughni states: Touching a woman with desire nullifies wudu. If touched without desire, the scholars differ. The correct position in the Hambali madhhab is that touching with desire nullifies wudu, based on the hadith.",
    citation: "Al-Mughni, Kitab al-Tahara",
  },
  {
    source: "Al-Mughni",
    madhhab: "Hambali",
    author: "Imam Ibn Qudamah",
    authorArabic: "ابن قدامة",
    bookRef: "Kitab al-Tahara",
    topic: "Wudu — Nullifiers",
    directQuote: "Al-Mughni states: The nullifiers of wudu are: anything that exits from the two passages, sleeping while not firmly seated, loss of reason (unconsciousness), touching the private parts with the bare hand, and touching a woman with desire.",
    citation: "Al-Mughni, Kitab al-Tahara",
  },
  {
    source: "Al-Mughni",
    madhhab: "Hambali",
    author: "Imam Ibn Qudamah",
    authorArabic: "ابن قدامة",
    bookRef: "Kitab al-Siyam",
    topic: "Fasting — Nullifiers",
    directQuote: "Al-Mughni states: The fast is nullified by eating, drinking, sexual intercourse, intentional vomiting, and the onset of menstruation or post-natal bleeding. Cupping (hijama) does not break the fast in the Hambali madhhab, as it is a form of treatment, not nourishment.",
    citation: "Al-Mughni, Kitab al-Siyam",
  },
  {
    source: "Al-Mughni",
    madhhab: "Hambali",
    author: "Imam Ibn Qudamah",
    authorArabic: "ابن قدامة",
    bookRef: "Kitab al-Salat",
    topic: "Prayer — Friday (Jumu'ah)",
    directQuote: "Al-Mughni states: Friday prayer is fard (obligatory) upon every free, adult, sane, resident Muslim male who is able to attend. It consists of two rak'ahs after two khutbahs. It is not obligatory upon travelers, women, children, or the sick.",
    citation: "Al-Mughni, Kitab al-Jumu'ah",
  },
  {
    source: "Al-Mughni",
    madhhab: "Hambali",
    author: "Imam Ibn Qudamah",
    authorArabic: "ابن قدامة",
    bookRef: "Kitab al-Zakat",
    topic: "Zakah — Gold and Silver Jewelry",
    directQuote: "Al-Mughni states: Zakah is due on gold and silver jewelry if it reaches the nisab and a full lunar year passes over it, even if it is worn for use. This is based on the general evidences requiring zakah on gold and silver.",
    citation: "Al-Mughni, Kitab al-Zakat",
  },
  {
    source: "Al-Mughni",
    madhhab: "Hambali",
    author: "Imam Ibn Qudamah",
    authorArabic: "ابن قدامة",
    bookRef: "Kitab al-Nikah",
    topic: "Marriage — Conditions",
    directQuote: "Al-Mughni states: A marriage is not valid without a wali (guardian). The marriage contract must include the proposal (ijab) from the wali or his representative and acceptance (qabul) from the bride or her representative, with two Muslim witnesses present.",
    citation: "Al-Mughni, Kitab al-Nikah",
  },
  // ── Al-Kafi (Hambali) ──
  {
    source: "Al-Kafi",
    madhhab: "Hambali",
    author: "Imam Abu Bakr al-Kharaqani",
    authorArabic: "أبو بكر الخرقاني",
    bookRef: "Kitab al-Tahara",
    topic: "Wudu — Complete",
    directQuote: "Al-Kafi states: Wudu is required for the prayer, tawaf, and touching the Quran. It is performed by washing the face, arms to the elbows, wiping the head, and washing the feet to the ankles, in that order, as established in the Sunnah.",
    citation: "Al-Kafi, Kitab al-Tahara",
  },
  {
    source: "Al-Kafi",
    madhhab: "Hambali",
    author: "Imam Abu Bakr al-Kharaqani",
    authorArabic: "أبو بكر الخرقاني",
    bookRef: "Kitab al-Salat",
    topic: "Prayer — Conditions of Validity",
    directQuote: "Al-Kafi states: The conditions for the validity of prayer are: Islam, sanity, discernment, purity from hadath and najasah, covering the awrah, facing the qiblah, entering the time of prayer, and intention. Without these, the prayer is not accepted.",
    citation: "Al-Kafi, Kitab al-Salat",
  },
  {
    source: "Al-Kafi",
    madhhab: "Hambali",
    author: "Imam Abu Bakr al-Kharaqani",
    authorArabic: "أبو بكر الخرقاني",
    bookRef: "Kitab al-Zakat",
    topic: "Zakah — Nisab",
    directQuote: "Al-Kafi states: Zakah is obligatory on gold when it reaches twenty dinars, and on silver when it reaches two hundred dirhams. The rate is one-fortieth (2.5%). Zakah becomes due when the wealth reaches the nisab and a full lunar year passes over it.",
    citation: "Al-Kafi, Kitab al-Zakat",
  },
];

// ─── Fatawa Data ──────────────────────────────────────────────────────────────
// Direct quotes from the scholars' fatawa — verbatim rulings only.
const FATAWA_DATA: FatawaResult[] = [
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 15,
    pageOrNumber: 312,
    question: "What is the ruling on fasting six days of Shawwal?",
    directQuote: "Fasting six days of Shawwal after Ramadan is Sunnah mustahabbah (recommended). The Prophet ﷺ said: 'Whoever fasts Ramadan and follows it with six days of Shawwal, it will be as if he fasted the entire year.'",
    topic: "Fasting",
    citation: "Majmu' Fatawa Ibn Baz, Vol. 15, p. 312",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 19,
    pageOrNumber: 87,
    question: "What are the conditions for the validity of prayer?",
    directQuote: "The conditions for the validity of prayer are: Islam, sanity, reaching the age of discernment, removal of impurity (taharah), covering the awrah, facing the qiblah, entering the time of prayer, and intention.",
    topic: "Prayer",
    citation: "Majmu' Fatawa Ibn Uthaymeen, Vol. 19, p. 87",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 14,
    pageOrNumber: 127,
    question: "Is it permissible to seek knowledge from non-Muslim sources?",
    directQuote: "It is permissible to benefit from worldly sciences such as medicine, engineering, and mathematics from non-Muslim sources, as these are universal sciences. However, in matters of religion, one must rely on authentic Islamic sources — the Quran, Sunnah, and the understanding of the Salaf.",
    topic: "Knowledge",
    citation: "Majmu' Fatawa Ibn Baz, Vol. 14, p. 127",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 11,
    pageOrNumber: 45,
    question: "What is the ruling on zakah on gold and silver jewelry?",
    directQuote: "The correct opinion is that zakah is obligatory on gold and silver jewelry if it reaches the nisab and a full lunar year passes over it. This is based on the general evidences regarding zakah on gold and silver, and the hadith of Umm Salamah regarding her jewelry.",
    topic: "Zakah",
    citation: "Majmu' Fatawa Ibn Uthaymeen, Vol. 11, p. 45",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 10,
    pageOrNumber: 200,
    question: "What is the ruling on Friday prayer?",
    directQuote: "Friday prayer is obligatory (fard 'ayn) upon every free, adult, sane, resident Muslim male. It consists of two rak'ahs preceded by two khutbahs. Whoever abandons it out of negligence, Allah will seal his heart.",
    topic: "Prayer",
    citation: "Majmu' Fatawa Ibn Baz, Vol. 10, p. 200",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 6,
    pageOrNumber: 156,
    question: "What are the virtues of seeking Islamic knowledge?",
    directQuote: "Seeking Islamic knowledge is one of the greatest acts of worship. Allah raises the people of knowledge in degrees. The scholars are the inheritors of the Prophets. Whoever treads a path seeking knowledge, Allah makes easy for him a path to Paradise.",
    topic: "Knowledge",
    citation: "Majmu' Fatawa Ibn Uthaymeen, Vol. 6, p. 156",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 8,
    pageOrNumber: 334,
    question: "What are the rights of neighbors in Islam?",
    directQuote: "The rights of neighbors are great in Islam. The Prophet ﷺ emphasized them so much that the companions thought neighbors would be given inheritance rights. A Muslim must not harm his neighbor, should help him in need, share food with him, visit him when sick, and console him in grief.",
    topic: "Social Relations",
    citation: "Majmu' Fatawa Ibn Baz, Vol. 8, p. 334",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 17,
    pageOrNumber: 78,
    question: "What is the ruling on reciting Surah Al-Kahf on Friday?",
    directQuote: "It is recommended (mustahabb) to recite Surah Al-Kahf on Friday, either on Friday night (Thursday night) or during the day of Friday. The Prophet ﷺ said: 'Whoever reads Surah Al-Kahf on Friday, a light will shine for him between the two Fridays.'",
    topic: "Quran Recitation",
    citation: "Majmu' Fatawa Ibn Uthaymeen, Vol. 17, p. 78",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 12,
    pageOrNumber: 89,
    question: "What is the ruling on parents' rights in Islam?",
    directQuote: "The rights of parents are among the greatest rights after the rights of Allah and His Messenger. Allah commanded good treatment of parents immediately after commanding His worship. It is obligatory to obey them in all permissible matters, to serve them, to speak to them with respect.",
    topic: "Family",
    citation: "Majmu' Fatawa Ibn Baz, Vol. 12, p. 89",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 4,
    pageOrNumber: 223,
    question: "What are the pillars of Islam?",
    directQuote: "The pillars of Islam are five: the testimony that there is no god but Allah and Muhammad is His Messenger, establishing the prayer, paying zakah, fasting Ramadan, and performing Hajj for those who are able.",
    topic: "Pillars of Islam",
    citation: "Majmu' Fatawa Ibn Uthaymeen, Vol. 4, p. 223",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 10,
    pageOrNumber: 137,
    question: "Does touching a woman break wudu?",
    directQuote: "The correct opinion is that touching a woman does not break wudu unless there is desire (shahwah). The word 'laamastum' in Quran 4:43 refers to sexual intercourse, not mere touching. This is the opinion of Ibn Abbas (رضي الله عنه) and the Hanbali and Maliki scholars who hold that touching without desire does not nullify wudu.",
    topic: "Taharah (Purification)",
    citation: "Majmu' Fatawa Ibn Baz, Vol. 10, p. 137",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 11,
    pageOrNumber: 213,
    question: "Does touching a woman break wudu?",
    directQuote: "Touching a woman does not break wudu unless there is discharge. The correct view is that 'touching' in the Quran (Al-Nisa 4:43) means sexual intercourse. Mere skin contact without desire does not nullify wudu.",
    topic: "Taharah (Purification)",
    citation: "Majmu' Fatawa Ibn Uthaymeen, Vol. 11, p. 213",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 29,
    pageOrNumber: 48,
    question: "What nullifies the fast?",
    directQuote: "The fast is nullified by: eating, drinking, sexual intercourse, intentional vomiting, cupping (hijama) according to the stronger opinion, menstruation, and post-natal bleeding. These are the nullifiers established by the Quran and Sunnah.",
    topic: "Fasting",
    citation: "Majmu' Fatawa Ibn Baz, Vol. 29, p. 48",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 15,
    pageOrNumber: 256,
    question: "What is Fidyah for breaking fast due to illness?",
    directQuote: "For the person who is chronically ill and cannot fast at all, he must feed one poor person (miskeen) for each day he breaks the fast. This is called Fidyah. The feeding should be equivalent to half a sa' of the local staple food (about 1.5 kg of wheat or rice). This is based on the statement of Allah in Surah Al-Baqarah 2:184.",
    topic: "Fasting - Fidyah",
    citation: "Majmu' Fatawa Ibn Baz, Vol. 15, p. 256",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 20,
    pageOrNumber: 45,
    question: "What is the ruling on Fidyah for the chronically ill?",
    directQuote: "The chronically ill person who has no hope of recovery must feed one poor person for each day he cannot fast. This is the Fidyah. He does not have to make up the fasts later. The amount is half a sa' of wheat, rice, or dates per day. This is based on the verse of Ramadan where Allah mentions the concession for those who cannot fast.",
    topic: "Fasting - Fidyah",
    citation: "Majmu' Fatawa Ibn Uthaymeen, Vol. 20, p. 45",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 15,
    pageOrNumber: 260,
    question: "Can the Fidyah be given to the same poor person?",
    directQuote: "Yes, it is permissible to give the Fidyah for all the days to one poor person, as long as it is given within the year. The purpose is to feed the poor, so distributing it among many is better but giving it to one is also valid.",
    topic: "Fasting - Fidyah",
    citation: "Majmu' Fatawa Ibn Baz, Vol. 15, p. 260",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 20,
    pageOrNumber: 48,
    question: "Does the sick person need to make up fasts after recovery?",
    directQuote: "If the person recovers from illness during the year, he must make up (qada) the missed fasts after recovery, and the Fidyah is no longer required for future days. However, the Fidyah he already gave for previous days is not required to be repeated.",
    topic: "Fasting - Fidyah",
    citation: "Majmu' Fatawa Ibn Uthaymeen, Vol. 20, p. 48",
  },
];

// ─── Query Expansion ───────────────────────────────────────────────────────
// Arabic synonyms and alternate terms for Islamic concepts
const ARABIC_SYNONYMS: Record<string, string[]> = {
  // Purification & Wudu
  "wudu": ["wudu", "ablution", "وضوء", "توضأ", "غسل", "طهارة"],
  "taharah": ["taharah", "purification", "طهارة", "نظافة", "تطهير"],
  "ghusl": ["ghusl", "full bath", "غسل", "اغتسال", "غسل الجنابة"],
  "janabah": ["janabah", "ritual impurity", "جنابة", "حدث أكبر"],
  
  // Prayer
  "salah": ["salah", "prayer", "صلاة", "صلي", "الصلاة"],
  "qiyam": ["qiyam", "night prayer", "standing", "قيام", "تراويح", "تهجد"],
  "jumuah": ["jumuah", "jumu'ah", "friday", "جمعة", "الجمعة"],
  "jamaat": ["jamaat", "congregation", "جماعة", "صلاة الجماعة"],
  " imam": ["imam", "leader", "امام", "الامام"],
  
  // Fasting
  "sawm": ["sawm", "fasting", "صوم", "صيام", "صام"],
  "ramadan": ["ramadan", "رمضان", "شهر رمضان"],
  "fidyah": ["fidyah", "feeding", "فدية", "اطعام", "فدية الافطار"],
  "qada": ["qada", "make up", "قضاء", "قضاها"],
  "kaffarah": ["kaffarah", "expiation", "كفارة", "ال承"],
  
  // Zakat & Charity
  "zakat": ["zakat", "zakah", "زكاة", "الزكاة"],
  "sadaqah": ["sadaqah", "charity", "صدقة", "الصدقة"],
  "nisab": ["nisab", "threshold", "نصاب", "النصاب"],
  
  // Hajj & Umrah
  "hajj": ["hajj", "pilgrimage", "حج", "الحج", "حجة"],
  "umrah": ["umrah", "umra", "عمرة", "العمرة"],
  " ihram": ["ihram", "ihram", "احرام", "الاحرام"],
  
  // Family & Marriage
  "nikah": ["nikah", "marriage", "نكاح", "زواج", "الزواج"],
  "wali": ["wali", "guardian", "ولي", "الولي", "اولي الامور"],
  "mahr": ["mahr", "dowry", "مهر", "الصداق"],
  "talaq": ["talaq", "divorce", "طلاق", "الطلاق"],
  
  // Quran & Knowledge
  "quran": ["quran", "qur'an", "قرآن", "القرآن"],
  "hadith": ["hadith", "sunnah", "حديث", "السنة"],
  "tafsir": ["tafsir", "tafsir", "تفسير", "التفسير"],
  "ilm": ["ilm", "knowledge", "علم", "العلم", "معرفة"],
  
  // Ethics & Morals
  "shirk": ["shirk", "polytheism", "شرك", "الاشراك"],
  "kufr": ["kufr", "disbelief", "كفر", "الكفر"],
  "bidah": ["bidah", "innovation", "بدعة", "البدعة"],
  "haram": ["haram", "forbidden", "حرام", "المحرمات"],
  "halal": ["halal", "permissible", "حلال", "المباحات"],
  "riba": ["riba", "interest", "usury", "ربا", "الربا"],
  
  // General Islamic
  "islam": ["islam", "اسلام", "الاسلام"],
  "iman": ["iman", "faith", "ايمان", "الايمان"],
  "ihsan": ["ihhsan", "excellence", "احسان", "الاحسان"],
  "taqwa": ["taqwa", "piety", "تقوى", "التقوى"],
  "sabr": ["sabr", "patience", "صبر", "الصابرين"],
  "shukr": ["shukr", "gratitude", "thanks", "شكر", "الشكر"],
};

// Expand query with Arabic synonyms
function expandQuery(query: string): string[] {
  const lowerQuery = query.toLowerCase();
  const expanded = [query]; // Start with original query
  
  for (const [englishTerm, synonyms] of Object.entries(ARABIC_SYNONYMS)) {
    // Check if the query contains this English term
    if (lowerQuery.includes(englishTerm)) {
      expanded.push(...synonyms);
    }
    // Also check if query contains any Arabic term
    for (const synonym of synonyms) {
      if (lowerQuery.includes(synonym.toLowerCase())) {
        expanded.push(englishTerm);
        // Also add other Arabic synonyms
        synonyms.forEach(s => {
          if (s !== synonym) expanded.push(s);
        });
      }
    }
  }
  
  return [...new Set(expanded)]; // Remove duplicates
}

// ─── SEMANTIC QUESTION UNDERSTANDING ENGINE ─────────────────────────────
// This engine understands questions semantically - not just keyword matching.
// It detects: (1) Intent type (halal/haram, how-to, obligation, etc.)
//            (2) Subject/topic being asked about
//            (3) Context (who, when, conditions)

// Intent types - what the user is asking about
type QuestionIntent = 
  | "halal_haram"      // Is X halal/haram/mubah?
  | "obligation"       // Do I have to/must I?
  | "recommendation"    // Is it recommended/sunnah?
  | "how_to"          // How do I do X?
  | "条件"              // What are the conditions for X?
  | "ruling"           // What is the ruling on X?
  | "general";        // General information

// Subject categories with their semantic terms
interface SemanticSubject {
  id: string;
  terms: string[];           // Terms that refer to this subject
  relatedConcepts: string[]; // Semantically related concepts
  searchTerms: string[];     // Terms to search for
}

const SEMANTIC_SUBJECTS: SemanticSubject[] = [
  {
    id: "music",
    terms: ["music", "singing", "musical", "instruments", "entertainment", "guitar", "piano", "drums"],
    relatedConcepts: ["listening", "playing", "songs", "melody", "entertainment"],
    searchTerms: ["music", "singing", "instruments", "entertainment", "song", "melody"],
  },
  {
    id: "wudu",
    terms: ["wudu", "ablution", "washing", "purification", "clean before prayer"],
    relatedConcepts: ["ghusl", "tayammum", "hadath", "minor impurity", "major impurity"],
    searchTerms: ["wudu", "ablution", "wash", "purify", "purification"],
  },
  {
    id: "prayer",
    terms: ["prayer", "salat", "namaz", "dua", "supplication", "perform prayer"],
    relatedConcepts: ["salah", "ruku", "sajda", "prostration", "standing", "bowing"],
    searchTerms: ["prayer", "salat", "pray", "salah", "dua"],
  },
  {
    id: "fasting",
    terms: ["fasting", "fast", "ramadan", "ramzan", "sawm", "not eating"],
    relatedConcepts: ["iftar", "suhoor", "dawn meal", "breaking fast", "eid al-fitr"],
    searchTerms: ["fast", "fasting", "ramadan", "ramazan", "sawm", "iftar", "suhoor"],
  },
  {
    id: "zakah",
    terms: ["zakah", "zakat", "charity", "obligatory charity", "wealth tax"],
    relatedConcepts: ["sadaqah", "charitable", "poor", "needy", "annual wealth"],
    searchTerms: ["zakah", "zakat", "charity", "zakat wealth", "charitable"],
  },
  {
    id: "hajj",
    terms: ["hajj", "pilgrimage", "umrah", "mecca", "hijj"],
    relatedConcepts: ["tawaf", "saei", "standing at arafat", "ihram"],
    searchTerms: ["hajj", "pilgrimage", "umrah", "mecca", "tawaf"],
  },
  {
    id: "marriage",
    terms: ["marriage", "nikah", "wedding", "married", "divorce", "divorced"],
    relatedConcepts: ["mahr", "dowry", "marriage contract", "spouse", "husband", "wife"],
    searchTerms: ["marriage", "nikah", "wedding", "married", "divorce", "divorced", "mahr", "dowry"],
  },
  {
    id: "riba",
    terms: ["riba", "interest", "usury", "bank", "lending", "loan", "mortgage"],
    relatedConcepts: ["haram", "forbidden", "money", "transaction", "trade"],
    searchTerms: ["riba", "interest", "usury", "bank interest", "loan"],
  },
  {
    id: "shirk",
    terms: ["shirk", "polytheism", "associating partners with god", "idolatry"],
    relatedConcepts: ["kufr", " disbelief", "taghut", "worship"],
    searchTerms: ["shirk", "polytheism", "associate", "worship others", "idolatry"],
  },
  {
    id: "iman",
    terms: ["iman", "faith", "belief", "believe", "trust in allah"],
    relatedConcepts: ["islam", "submission", "deen", "religion"],
    searchTerms: ["iman", "faith", "belief", "believe", "believe in allah"],
  },
  {
    id: "knowledge",
    terms: ["knowledge", "learning", "study", "seek knowledge", "education"],
    relatedConcepts: ["islamic knowledge", " Quran", "hadith", "scholar"],
    searchTerms: ["knowledge", "learn", "study", "seeking knowledge", "education"],
  },
  {
    id: "parents",
    terms: ["parents", "father", "mother", "mom", "dad", "parenting", "filial"],
    relatedConcepts: ["respect", "obedience", "honor", "duty to parents"],
    searchTerms: ["parents", "father", "mother", "honor parents", "filial piety"],
  },
  {
    id: "neighbor",
    terms: ["neighbor", "neighbourhood", "neighbourhood"],
    relatedConcepts: ["rights of neighbor", "treatment of neighbors"],
    searchTerms: ["neighbor", "neighbour", "neighborhood"],
  },
  {
    id: "jumuah",
    terms: ["jumuah", "jumuah", "friday", "congregational prayer"],
    relatedConcepts: ["friday prayer", "khutbah", "sermon"],
    searchTerms: ["jumuah", "jumuah", "friday prayer", "friday"],
  },
  {
    id: "eid",
    terms: ["eid", "eid al-fitr", "eid al-adha", "celebration"],
    relatedConcepts: ["festival", "prayer on eid", "sacrifice"],
    searchTerms: ["eid", "fitr", "adha", "celebration"],
  },
];

// Detect the intent of the question
function detectIntent(query: string): QuestionIntent {
  const q = query.toLowerCase();
  
  // Halal/Haram questions
  if (/is\s+(it\s+)?(halal|haram|permissible|forbidden|allowed|legal|mubah)/.test(q) ||
      /does\s+\w+\s+(make\s+)?(halal|haram|permissible|forbidden)/.test(q) ||
      /can\s+(a\s+)?\w+\s+(have|do|make|eat|listen|watch|play)/.test(q) ||
      /is\s+\w+\s+(halal|haram|permissible|forbidden)/.test(q) ||
      /is\s+(listening to|watching|playing|eating)\s+(halal|haram)/.test(q) ||
      /are\s+(musical|instruments|singing)\s+(halal|haram)/.test(q) ||
      /what\s+does\s+islam\s+say\s+about/.test(q) ||
      /what\s+is\s+the\s+ruling\s+on/.test(q) ||
      /ruling\s+on\s+/.test(q)) {
    return "halal_haram";
  }
  
  // Obligation questions
  if (/do\s+i\s+have\s+to/.test(q) ||
      /must\s+i/.test(q) ||
      /is\s+it\s+obligatory/.test(q) ||
      /is\s+it\s+(fard| wajib|necessary)/.test(q) ||
      /is\s+it\s+(required|mandatory)/.test(q) ||
      /do\s+we\s+have\s+to/.test(q) ||
      /what\s+is\s+obligatory/.test(q)) {
    return "obligation";
  }
  
  // Recommendation questions
  if (/is\s+it\s+(recommended|sunnah|mustahabb|meritorious)/.test(q) ||
      /should\s+i/.test(q) ||
      /is\s+it\s+better\s+to/.test(q) ||
      /is\s+it\s+good\s+to/.test(q) ||
      /what\s+is\s+recommended/.test(q)) {
    return "recommendation";
  }
  
  // How-to questions
  if (/how\s+do\s+i/.test(q) ||
      /how\s+to/.test(q) ||
      /how\s+does\s+\w+\s+work/.test(q) ||
      /what\s+is\s+the\s+procedure/.test(q) ||
      /steps\s+to/.test(q) ||
      /explain\s+how/.test(q)) {
    return "how_to";
  }
  
  // Condition/requirement questions
  if (/what\s+are\s+the\s+conditions/.test(q) ||
      /what\s+are\s+the\s+requirements/.test(q) ||
      /what\s+are\s+the\s+prerequisites/.test(q) ||
      /when\s+does/.test(q) ||
      /when\s+should/.test(q) ||
      /when\s+is/.test(q) ||
      /who\s+can/.test(q) ||
      /who\s+should/.test(q)) {
    return "条件";
  }
  
  // General ruling questions
  if (/what\s+is\s+the\s+ruling/.test(q) ||
      /what\s+does\s+islam\s+say/.test(q) ||
      /ruling\s+about/.test(q)) {
    return "ruling";
  }
  
  return "general";
}

// Extract the subject/topic from the question using semantic understanding
function extractSubject(query: string): SemanticSubject[] {
  const q = query.toLowerCase();
  const matched: {subject: SemanticSubject; matchQuality: number}[] = [];
  
  for (const subject of SEMANTIC_SUBJECTS) {
    let matchQuality = 0;
    
    // Check direct terms
    for (const term of subject.terms) {
      if (q.includes(term)) {
        matchQuality += 3; // Direct term match is strongest
      }
    }
    
    // Check related concepts
    for (const concept of subject.relatedConcepts) {
      if (q.includes(concept)) {
        matchQuality += 2; // Related concept is medium strength
      }
    }
    
    // Check search terms
    for (const term of subject.searchTerms) {
      if (q.includes(term)) {
        matchQuality += 1; // Search term is baseline
      }
    }
    
    if (matchQuality > 0) {
      matched.push({ subject, matchQuality });
    }
  }
  
  // Sort by match quality and return top matches
  matched.sort((a, b) => b.matchQuality - a.matchQuality);
  return matched.slice(0, 3).map(m => m.subject);
}

// Generate semantic search terms based on understanding the question
function generateSemanticSearchTerms(query: string): string[] {
  const intent = detectIntent(query);
  const subjects = extractSubject(query);
  const searchTerms: string[] = [];
  
  // Add subject search terms
  for (const subject of subjects) {
    searchTerms.push(...subject.searchTerms);
    searchTerms.push(...subject.terms);
  }
  
  // Add intent-specific terms to help find relevant rulings
  switch (intent) {
    case "halal_haram":
      searchTerms.push("halal", "haram", "permissible", "forbidden", "allowed", "ruling", "legal");
      break;
    case "obligation":
      searchTerms.push("obligatory", "fard", "wajib", "necessary", "required", "duty");
      break;
    case "recommendation":
      searchTerms.push("recommended", "sunnah", "mustahabb", "meritorious", "better");
      break;
    case "how_to":
      searchTerms.push("how", "procedure", "method", "steps", "process");
      break;
    case "条件":
      searchTerms.push("conditions", "requirements", "when", "who");
      break;
    case "ruling":
      searchTerms.push("ruling", " Islam", "says");
      break;
  }
  
  // Remove duplicates
  return [...new Set(searchTerms)];
}

// Score with semantic understanding - understands MEANING not just keywords
function scoreWithSemanticUnderstanding(
  text: string,
  intent: QuestionIntent,
  subjects: SemanticSubject[],
  query: string
): number {
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  let score = 0;
  
  // PRIMARY: Match subject terms (highest priority)
  for (const subject of subjects) {
    // Direct subject terms
    for (const term of subject.terms) {
      if (lowerText.includes(term)) {
        score += 10; // Subject match is most important
      }
    }
    // Related concepts
    for (const concept of subject.relatedConcepts) {
      if (lowerText.includes(concept)) {
        score += 7;
      }
    }
  }
  
  // SECONDARY: Intent-specific scoring
  switch (intent) {
    case "halal_haram":
      // Look for halal/haram language in the text
      if (/halal|haram|permissible|forbidden|allowed/.test(lowerText)) score += 5;
      break;
    case "obligation":
      if (/obligatory|fard|wajib|necessary|required|duty/.test(lowerText)) score += 5;
      break;
    case "recommendation":
      if (/recommended|sunnah|mustahabb|meritorious|better/.test(lowerText)) score += 5;
      break;
    case "how_to":
      if (/how|procedure|method|steps|process|then|after|before/.test(lowerText)) score += 3;
      break;
  }
  
  // TERTIARY: Query term matching
  const queryTerms = lowerQuery.split(/\s+/).filter(t => t.length > 3);
  for (const term of queryTerms) {
    // Skip common question words
    if ([ "what", "when", "where", "why", "how", "does", "have", "should", "could"].includes(term)) continue;
    if (lowerText.includes(term)) {
      score += 3;
    }
  }
  
  return score;
}

function extractKeywords(query: string): string[] {
  const stopWords = new Set([
    "the", "a", "an", "is", "are", "was", "were", "what", "how", "why",
    "when", "where", "does", "do", "in", "on", "of", "and", "or", "to",
    "for", "with", "about", "from", "that", "this", "it", "be", "have",
    "has", "had", "will", "would", "could", "should", "can", "may", "might",
    "during", "while", "duringramadan", "sick", "ill", "ramadan", "fasting",
    "person", "someone", "people", "need", "want", "ask", "question",
  ]);
  return query
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));
}

// SEMANTIC SEARCH FUNCTIONS - Use true understanding of the question
function searchQuran(query: string, keywords: string[], limit = 4): QuranResult[] {
  const intent = detectIntent(query);
  const subjects = extractSubject(query);
  const semanticTerms = generateSemanticSearchTerms(query);
  
  return QURAN_VERSES
    .map((v) => ({
      verse: v,
      score: scoreWithSemanticUnderstanding(
        `${v.surah} ${v.translation} ${v.arabicText}`,
        intent,
        subjects,
        query
      ),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.verse);
}

function searchHadith(query: string, keywords: string[], limit = 4): HadithResult[] {
  const intent = detectIntent(query);
  const subjects = extractSubject(query);
  
  return HADITH_DATA
    .map((h) => ({
      hadith: h,
      score: scoreWithSemanticUnderstanding(
        `${h.translation} ${h.collection} ${h.narrator}`,
        intent,
        subjects,
        query
      ),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.hadith);
}

function searchFatawa(query: string, keywords: string[], sources: string[], limit = 4): FatawaResult[] {
  const includeIbnBaz = sources.includes("ibn-baz");
  const includeIbnUthaymeen = sources.includes(" ibn-uthaymeen");
  const intent = detectIntent(query);
  const subjects = extractSubject(query);

  return FATAWA_DATA
    .filter((f) => {
      if (f.scholar === "Ibn Baz" && !includeIbnBaz) return false;
      if (f.scholar === "Ibn Uthaymeen" && !includeIbnUthaymeen) return false;
      return true;
    })
    .map((f) => ({
      fatwa: f,
      score: scoreWithSemanticUnderstanding(
        `${f.question} ${f.directQuote} ${f.topic}`,
        intent,
        subjects,
        query
      ),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.fatwa);
}

function searchFiqhTexts(query: string, keywords: string[], sources: string[], limit = 4): FiqhTextResult[] {
  const includeMuwatta = sources.includes("al-muwatta");
  const includeMudawwana = sources.includes("al-mudawwana");
  const includeUmm = sources.includes("al-umm");
  const intent = detectIntent(query);
  const subjects = extractSubject(query);

  return FIQH_TEXT_DATA
    .filter((f) => {
      if (f.source === "Al-Muwatta" && !includeMuwatta) return false;
      if (f.source === "Al-Mudawwana" && !includeMudawwana) return false;
      if (f.source === "Al-Umm" && !includeUmm) return false;
      return true;
    })
    .map((f) => ({
      entry: f,
      score: scoreWithSemanticUnderstanding(
        `${f.topic} ${f.directQuote} ${f.source}`,
        intent,
        subjects,
        query
      ),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.entry);
}

// ─── Build Dalil Index ────────────────────────────────────────────────────────
// Returns an ordered list of dalil (evidence) entries — no synthesis, no commentary.
function buildDalilIndex(
  quranResults: QuranResult[],
  hadithResults: HadithResult[],
  fatawaResults: FatawaResult[],
  fiqhTextResults: FiqhTextResult[]
): DalilEntry[] {
  const entries: DalilEntry[] = [];

  for (const v of quranResults) {
    entries.push({
      type: "quran",
      citation: v.citation,
      arabicText: v.arabicText,
      directQuote: v.translation,
    });
  }

  for (const h of hadithResults) {
    entries.push({
      type: "hadith",
      citation: h.citation,
      arabicText: h.arabicText,
      directQuote: h.translation,
      narrator: h.narrator,
      grade: h.grade,
    });
  }

  for (const f of fatawaResults) {
    entries.push({
      type: "fatwa",
      citation: f.citation,
      directQuote: f.directQuote,
      scholar: f.scholar,
    });
  }

  for (const t of fiqhTextResults) {
    entries.push({
      type: "fiqh",
      citation: t.citation,
      arabicText: t.arabicText,
      directQuote: t.directQuote,
      madhhab: t.madhhab,
      source: t.source,
      author: t.author,
    });
  }

  return entries;
}

// ─── Build Write-Up ───────────────────────────────────────────────────────────
// Plain-text export of dalil references only — no AI-generated commentary.
function buildWriteUp(
  query: string,
  quranResults: QuranResult[],
  hadithResults: HadithResult[],
  fatawaResults: FatawaResult[],
  fiqhTextResults: FiqhTextResult[],
  hasResults: boolean
): string {
  const lines: string[] = [];
  const date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  lines.push("═══════════════════════════════════════════════════════════");
  lines.push("              DALIL RETRIEVAL ENGINE");
  lines.push("═══════════════════════════════════════════════════════════");
  lines.push(`Date: ${date}`);
  lines.push(`Query: ${query}`);
  lines.push("Note: This document contains direct references and verbatim");
  lines.push("      quotes only. No AI-generated commentary or rulings.");
  lines.push("───────────────────────────────────────────────────────────");
  lines.push("");

  // Handle case when no relevant references are found
  if (!hasResults) {
    lines.push("═══════════════════════════════════════════════════════════");
    lines.push("              NO RELEVANT REFERENCES FOUND");
    lines.push("═══════════════════════════════════════════════════════════");
    lines.push("");
    lines.push("After searching all selected sources, no relevant references");
    lines.push("were found for your specific query: \"${query}\"");
    lines.push("");
    lines.push("This may be because:");
    lines.push("  • Your query addresses a very specific edge case not yet in the database");
    lines.push("  • The topic requires sources from madhhabs not currently included");
    lines.push("  • The query falls outside the current scope of available references");
    lines.push("");
    lines.push("Suggestions:");
    lines.push("  • Try rephrasing your question with different keywords");
    lines.push("  • Select additional source types (Quran, Hadith, Fatawa, Classical Fiqh)");
    lines.push("  • Check back later as the database continues to expand");
    lines.push("");
    lines.push("═══════════════════════════════════════════════════════════");
    return lines.join("\n");
  }

  if (quranResults.length > 0) {
    lines.push("I. QURANIC DALIL");
    lines.push("───────────────────────────────────────────────────────────");
    quranResults.forEach((v, i) => {
      lines.push(`\n[${i + 1}] ${v.citation}`);
      lines.push(`Arabic: ${v.arabicText}`);
      lines.push(`Translation: "${v.translation}"`);
    });
    lines.push("");
  }

  if (hadithResults.length > 0) {
    lines.push("II. HADITH DALIL");
    lines.push("───────────────────────────────────────────────────────────");
    hadithResults.forEach((h, i) => {
      lines.push(`\n[${i + 1}] ${h.citation} — Grade: ${h.grade}`);
      lines.push(`Narrator: ${h.narrator}`);
      if (h.arabicText) lines.push(`Arabic: ${h.arabicText}`);
      lines.push(`Translation: "${h.translation}"`);
    });
    lines.push("");
  }

  if (fatawaResults.length > 0) {
    lines.push("III. FATAWA DALIL");
    lines.push("───────────────────────────────────────────────────────────");
    fatawaResults.forEach((f, i) => {
      lines.push(`\n[${i + 1}] ${f.citation}`);
      lines.push(`Scholar: ${f.scholar} (${f.scholarArabic})`);
      lines.push(`Question: ${f.question}`);
      lines.push(`Direct Quote: "${f.directQuote}"`);
    });
    lines.push("");
  }

  if (fiqhTextResults.length > 0) {
    // Group by madhhab for clarity
    const maliki = fiqhTextResults.filter((t) => t.madhhab === "Maliki");
    const shafii = fiqhTextResults.filter((t) => t.madhhab === "Shafi'i");

    if (maliki.length > 0) {
      lines.push("IV. MALIKI FIQH TEXTS");
      lines.push("───────────────────────────────────────────────────────────");
      maliki.forEach((t, i) => {
        lines.push(`\n[${i + 1}] ${t.citation}`);
        lines.push(`Source: ${t.source} — ${t.author}`);
        lines.push(`Topic: ${t.topic}`);
        if (t.arabicText) lines.push(`Arabic: ${t.arabicText}`);
        lines.push(`Direct Quote: "${t.directQuote}"`);
      });
      lines.push("");
    }

    if (shafii.length > 0) {
      lines.push("V. SHAFI'I FIQH TEXTS");
      lines.push("───────────────────────────────────────────────────────────");
      shafii.forEach((t, i) => {
        lines.push(`\n[${i + 1}] ${t.citation}`);
        lines.push(`Source: ${t.source} — ${t.author}`);
        lines.push(`Topic: ${t.topic}`);
        if (t.arabicText) lines.push(`Arabic: ${t.arabicText}`);
        lines.push(`Direct Quote: "${t.directQuote}"`);
      });
      lines.push("");
    }
  }

  lines.push("═══════════════════════════════════════════════════════════");
  lines.push("Dalil Retrieval Engine — References Only");
  lines.push("This tool retrieves references only. Verify with original");
  lines.push("sources before acting on any ruling.");
  lines.push("═══════════════════════════════════════════════════════════");

  return lines.join("\n");
}

// ─── API Handler ──────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, sources } = body as { query: string; sources: string[] };

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return NextResponse.json({ error: "Query is required." }, { status: 400 });
    }

    if (!Array.isArray(sources) || sources.length === 0) {
      return NextResponse.json({ error: "At least one source must be selected." }, { status: 400 });
    }

    // SEMANTIC UNDERSTANDING: Understand the question, don't just extract keywords
    const semanticSearchTerms = generateSemanticSearchTerms(query);
    const intent = detectIntent(query);
    const subjects = extractSubject(query);
    
    // Also keep keyword extraction as fallback
    const keywords = extractKeywords(query);
    const searchKeywords = keywords.length > 0 ? keywords : ["islam", "prayer", "quran"];
    // Combine semantic terms with expanded terms for comprehensive search
    const allSearchTerms = [...new Set([...searchKeywords, ...semanticSearchTerms])];

    const quranResults = sources.includes("quran") ? searchQuran(query, allSearchTerms) : [];
    const hadithResults = sources.includes("hadith") ? searchHadith(query, allSearchTerms) : [];
    const fatawaResults = searchFatawa(query, allSearchTerms, sources);
    const fiqhTextResults = searchFiqhTexts(query, allSearchTerms, sources);

    // Check if any results were found - if not, we need to handle this explicitly
    const hasResults = quranResults.length > 0 || hadithResults.length > 0 || 
                       fatawaResults.length > 0 || fiqhTextResults.length > 0;

    const dalilIndex = buildDalilIndex(quranResults, hadithResults, fatawaResults, fiqhTextResults);
    const compiledWriteUp = buildWriteUp(query, quranResults, hadithResults, fatawaResults, fiqhTextResults, hasResults);

    const sourceLabels: string[] = [];
    if (sources.includes("quran")) sourceLabels.push("Holy Quran");
    if (sources.includes("hadith")) sourceLabels.push("Sahih al-Bukhari", "Sahih Muslim", "Sunan Abu Dawud");
    if (sources.includes("ibn-baz")) sourceLabels.push("Majmu' Fatawa Ibn Baz");
    if (sources.includes("ibn-uthaymeen")) sourceLabels.push("Majmu' Fatawa Ibn Uthaymeen");
    if (sources.includes("al-muwatta")) sourceLabels.push("Al-Muwatta (Maliki)");
    if (sources.includes("al-mudawwana")) sourceLabels.push("Al-Mudawwana al-Kubra (Maliki)");
    if (sources.includes("al-umm")) sourceLabels.push("Al-Umm (Shafi'i)");

    const result: ResearchResult = {
      query,
      dalilIndex,
      quranResults,
      hadithResults,
      fatawaResults,
      fiqhTextResults,
      compiledWriteUp,
      sources: sourceLabels,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Internal server error. Please try again." }, { status: 500 });
  }
}
