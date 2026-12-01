'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import ContextualMonetizationBar from './ContextualMonetizationBar';
import {
  FaAnchor,
  FaArrowRight,
  FaBookOpen,
  FaBroadcastTower,
  FaCheckCircle,
  FaCompass,
  FaExclamationTriangle,
  FaGraduationCap,
  FaLightbulb,
  FaRedo,
  FaShip,
  FaTimesCircle,
  FaVolumeUp,
  FaWind,
} from 'react-icons/fa';
import {
  BEAUFORT_SCALE,
  COLREG_RULES,
  ESSENTIAL_KNOTS,
  EXAM_QUIZ_QUESTIONS,
  IALA_REGION_A_MARKS,
  LIGHTS_AND_SHAPES,
  NATO_ALPHABET,
  SOUND_SIGNALS,
  VHF_TEMPLATES,
  type ColregCategoryId,
  type LightDotColor,
  type LocaleCode,
  type VhfTemplateCard,
} from '@/lib/yachting-school';

interface YachtingSchoolHubProps {
  locale: LocaleCode;
}

const SCHOOL_UI: Record<
  LocaleCode,
  {
    studyBannerTitle: string;
    studyBannerBody: string;
    colregEyebrow: string;
    colregTitle: string;
    colregDesc: string;
    filterAll: string;
    catSailing: string;
    catPower: string;
    catHierarchy: string;
    catChannels: string;
    standOnLabel: string;
    giveWayLabel: string;
    mnemonicLabel: string;
    lightsEyebrow: string;
    lightsTitle: string;
    lightsDesc: string;
    tabLightsSounds: string;
    tabIala: string;
    dayShapeLabel: string;
    soundTitle: string;
    topmarkLabel: string;
    lightRhythmLabel: string;
    vhfEyebrow: string;
    vhfTitle: string;
    vhfDesc: string;
    whenToUseLabel: string;
    englishScriptLabel: string;
    natoTitle: string;
    natoDesc: string;
    beaufortEyebrow: string;
    beaufortTitle: string;
    beaufortDesc: string;
    thForce: string;
    thKnots: string;
    thWave: string;
    thTerm: string;
    thAction: string;
    knotsEyebrow: string;
    knotsTitle: string;
    knotsDesc: string;
    knotUseLabel: string;
    knotTieLabel: string;
    knotMistakeLabel: string;
    quizEyebrow: string;
    quizTitle: string;
    quizDesc: string;
    questionWord: string;
    ofWord: string;
    scoreLabel: string;
    nextQuestionBtn: string;
    finishQuizBtn: string;
    restartQuizBtn: string;
    correctBadge: string;
    wrongBadge: string;
    quizDoneTitle: string;
    quizPassHint: string;
    quizRetryHint: string;
    crossNavTitle: string;
    crossNavDesc: string;
    pilotCta: string;
    fleetCta: string;
    hubCta: string;
  }
> = {
  ru: {
    studyBannerTitle: 'УЧЕБНАЯ ШПАРГАЛКА IYT / RYA • НЕ ДЛЯ НАВИГАЦИИ',
    studyBannerBody:
      'Конспект международных конвенций (IMO COLREGs-72, IALA Region A, ITU VHF и шкала Бофорта) для подготовки к теоретическим экзаменам и повторения перед выходом. Не заменяет официальную морскую школу, карты SHOD и практику на борту.',
    colregEyebrow: 'МЕЖДУНАРОДНЫЕ ПРАВИЛА ПРЕДУПРЕЖДЕНИЯ СТОЛКНОВЕНИЙ СУДОВ (МППСС-72)',
    colregTitle: 'Правила расхождения COLREGs: кто уступает и кто сохраняет курс',
    colregDesc:
      '8 ключевых правил, которые проверяют у каждого кандидата на права Bareboat Skipper / Day Skipper и спрашивают в проливах Мармариса и Фетхие.',
    filterAll: 'Все 8 правил',
    catSailing: 'Парус',
    catPower: 'Мотор',
    catHierarchy: 'Иерархия',
    catChannels: 'Узкости / TSS',
    standOnLabel: 'Сохраняет курс (Stand-on):',
    giveWayLabel: 'Уступает дорогу (Give-way):',
    mnemonicLabel: 'Шпаргалка:',
    lightsEyebrow: 'ОГНИ, ДНЕВНЫЕ ЗНАКИ, ЗВУКИ И СИСТЕМА БУЁВ IALA-A (ТУРЦИЯ / ЕВРОПА)',
    lightsTitle: 'Ночные комбинации огней, звуки (Rule 34) и кардинальные знаки',
    lightsDesc:
      'Быстрое визуальное распознавание судов ночью, дневных чёрных знаков, гудков паромов и буёв IALA Region A.',
    tabLightsSounds: 'Огни (8), знаки и звуки (5)',
    tabIala: 'Буи IALA Region A (6)',
    dayShapeLabel: 'Днём:',
    soundTitle: 'Правило 34: базовые звуковые сигналы при прямой видимости',
    topmarkLabel: 'Топовая фигура:',
    lightRhythmLabel: 'Огонь:',
    vhfEyebrow: 'МОРСКАЯ РАДИОСВЯЗЬ VHF (GMDSS / ITU) И АЛФАВИТ НАТО',
    vhfTitle: 'Готовые радио-скрипты (MAYDAY, PAN-PAN, SÉCURITÉ, Марина) и алфавит A–Z',
    vhfDesc:
      'Тексты радиопереговоров на английском, которые реально читают на экзамене и при швартовке в маринах Гёчека и Мармариса.',
    whenToUseLabel: 'Когда применять:',
    englishScriptLabel: 'Что говорить в микрофон (EN):',
    natoTitle: 'Фонетический алфавит НАТО / IMO (26 букв)',
    natoDesc: 'Используется для диктовки названия яхты, позывного и бухт по рации VHF.',
    beaufortEyebrow: 'ШКАЛА БОФОРТА (0–12) ДЛЯ ЯХТСМЕНОВ',
    beaufortTitle: 'Скорость ветра в узлах, высота волны и когда пора рифиться',
    beaufortDesc:
      'Практический перевод баллов Бофорта в реальные действия на чартерной яхте в Эгейском и Средиземном морях.',
    thForce: 'Балл',
    thKnots: 'Узлы (kt)',
    thWave: 'Волна (м)',
    thTerm: 'Описание',
    thAction: 'Что делает экипаж чартерной яхты',
    knotsEyebrow: 'ТАКЕЛАЖНАЯ ПРАКТИКА • 7 ОБЯЗАТЕЛЬНЫХ УЗЛОВ',
    knotsTitle: 'Семь морских узлов, которых достаточно на 99% яхтенных задач',
    knotsDesc: 'Назначение, схема вязки и главная ошибка новичков, из-за которой узел закусывает.',
    knotUseLabel: 'Где применяется:',
    knotTieLabel: 'Как вязать:',
    knotMistakeLabel: 'Частая ошибка:',
    quizEyebrow: 'ИНТЕРАКТИВНЫЙ МИНИ-ЭКЗАМЕН IYT / RYA',
    quizTitle: 'Проверьте себя: 12 реальных экзаменационных вопросов',
    quizDesc: 'Выберите ответ — сразу увидите разбор правила со ссылкой на COLREGs / IALA / VHF.',
    questionWord: 'Вопрос',
    ofWord: 'из',
    scoreLabel: 'Счёт:',
    nextQuestionBtn: 'Следующий вопрос',
    finishQuizBtn: 'Показать результат',
    restartQuizBtn: 'Пройти тест заново',
    correctBadge: 'Верно!',
    wrongBadge: 'Неверно',
    quizDoneTitle: 'Мини-экзамен завершён',
    quizPassHint: 'Отличный результат: уверенная база теории Bareboat / Day Skipper!',
    quizRetryHint: 'Стоит ещё раз пробежаться по огням COLREGs и знакам IALA выше.',
    crossNavTitle: 'Все модули 2-го уровня яхтенного справочника',
    crossNavDesc:
      'Перейдите к официальным источникам лоций и Check-in, сравните 26 моделей лодок или вернитесь на 3D-карту марин.',
    pilotCta: 'Лоции, Mavi Kart и Check-in',
    fleetCta: 'Энциклопедия флота (26 моделей)',
    hubCta: 'Главный 3D-хаб яхтинга',
  },
  en: {
    studyBannerTitle: 'IYT / RYA STUDY CHEAT SHEET • NOT FOR NAVIGATION',
    studyBannerBody:
      'Study summary of IMO COLREGs-72, IALA Region A, ITU VHF radio procedure and Beaufort scale for Bareboat/Day Skipper exam prep. Does not replace certified sea school training or official SHOD charts.',
    colregEyebrow: 'INTERNATIONAL REGULATIONS FOR PREVENTING COLLISIONS AT SEA (COLREGs-72)',
    colregTitle: 'Steering & Sailing Rules: Who Stands On vs. Who Gives Way',
    colregDesc:
      'The 8 high-yield collision rules tested in every IYT Bareboat / RYA Day Skipper exam and vital around busy Marmaris and Fethiye straits.',
    filterAll: 'All 8 Rules',
    catSailing: 'Sailing',
    catPower: 'Power',
    catHierarchy: 'Hierarchy',
    catChannels: 'Channels / TSS',
    standOnLabel: 'Stand-On Vessel:',
    giveWayLabel: 'Give-Way Vessel:',
    mnemonicLabel: 'Exam Tip:',
    lightsEyebrow: 'LIGHTS, DAY SHAPES, SOUND SIGNALS & IALA REGION A (TURKEY / EUROPE)',
    lightsTitle: 'Night Light Arrays, Rule 34 Sound Blasts & Cardinal Buoyage',
    lightsDesc:
      'Visual night-light recognition cards, day shapes, ferry maneuvering blasts and IALA Region A buoy rules.',
    tabLightsSounds: 'Lights (8), Shapes & Sound (5)',
    tabIala: 'IALA Region A Marks (6)',
    dayShapeLabel: 'Day shape:',
    soundTitle: 'Rule 34: Maneuvering Sound Signals in Sight of One Another',
    topmarkLabel: 'Topmark:',
    lightRhythmLabel: 'Light:',
    vhfEyebrow: 'MARITIME VHF PROCEDURE (ITU / GMDSS) & NATO ALPHABET',
    vhfTitle: 'Verbatim English VHF Scripts (MAYDAY, PAN-PAN, SÉCURITÉ, Marina)',
    vhfDesc:
      'Exact call structure required for SRC radio exams and everyday Turkish marina approaches on working channels 72 & 73.',
    whenToUseLabel: 'When to transmit:',
    englishScriptLabel: 'Verbatim Radio Script:',
    natoTitle: 'NATO / IMO Phonetic Alphabet (A–Z)',
    natoDesc: 'Essential for spelling yacht names, callsigns and coastal waypoints cleanly over VHF.',
    beaufortEyebrow: 'BEAUFORT WIND FORCE SCALE (0–12) FOR SKIPPERS',
    beaufortTitle: 'Knots, Wave Height & Practical Charter Reefing Thresholds',
    beaufortDesc:
      'Translating forecast Beaufort numbers into sail trim and shelter decisions on Aegean/Med charter yachts.',
    thForce: 'Force',
    thKnots: 'Knots',
    thWave: 'Wave (m)',
    thTerm: 'WMO Term',
    thAction: 'Charter Yacht Action',
    knotsEyebrow: 'SEAMANSHIP ESSENTIALS • 7 MUST-KNOW KNOTS',
    knotsTitle: 'Seven Knots That Cover 99% of Mediterranean Charter Sailing',
    knotsDesc: 'Purpose, tying cue and the classic beginner trap that makes a knot jam under load.',
    knotUseLabel: 'Primary use:',
    knotTieLabel: 'How to tie:',
    knotMistakeLabel: 'Common mistake:',
    quizEyebrow: 'INTERACTIVE IYT / RYA MINI-EXAM',
    quizTitle: 'Test Your Knowledge: 12 Exam-Style Questions',
    quizDesc: 'Pick an option for instant feedback with the exact COLREG / IALA / VHF rule.',
    questionWord: 'Question',
    ofWord: 'of',
    scoreLabel: 'Score:',
    nextQuestionBtn: 'Next Question',
    finishQuizBtn: 'Finish & See Score',
    restartQuizBtn: 'Retake Quiz',
    correctBadge: 'Correct!',
    wrongBadge: 'Incorrect',
    quizDoneTitle: 'Mini-Exam Complete',
    quizPassHint: 'Strong score — solid Bareboat / Day Skipper theory foundation!',
    quizRetryHint: 'Worth reviewing the COLREG lights and IALA buoy cards above once more.',
    crossNavTitle: 'Explore All Level-2 Yachting Reference Hubs',
    crossNavDesc:
      'Jump to verified Turkish pilot sources & dockside check-in, compare 26 yacht models or return to the 3D marina map.',
    pilotCta: 'Pilots, Mavi Kart & Check-In',
    fleetCta: '26-Model Fleet Encyclopedia',
    hubCta: 'Main Yachting 3D Hub',
  },
  de: {
    studyBannerTitle: 'SEGELSCHUL-SPICKZETTEL (IYT / RYA) • NICHT FÜR NAVIGATION',
    studyBannerBody:
      'Lernübersicht internationaler Konventionen (KVR / COLREGs-72, IALA Region A, UKW-Sprechfunk & Beaufort-Skala) zur Prüfungsvorbereitung. Ersetzt weder Ausbildung noch amtliche Seekarten.',
    colregEyebrow: 'KOLLISIONSVERHÜTUNGSREGELN (KVR / COLREGs-72)',
    colregTitle: 'Ausweichregeln auf See: Kurshalter vs. Ausweichpflichtiger',
    colregDesc:
      'Die 8 wichtigsten KVR-Regeln für SKS / RYA Day Skipper / IYT Bareboat Prüfungen und sichere Fahrt vor Marmaris & Fethiye.',
    filterAll: 'Alle 8 Regeln',
    catSailing: 'Segel',
    catPower: 'Maschine',
    catHierarchy: 'Hierarchie',
    catChannels: 'Fahrwasser / VTG',
    standOnLabel: 'Kurshalter (Stand-on):',
    giveWayLabel: 'Ausweichpflichtig (Give-way):',
    mnemonicLabel: 'Eselsbrücke:',
    lightsEyebrow: 'LICHTERFÜHRUNG, SIGNALKÖRPER, SCHALL & IALA-A (TÜRKEI / EUROPA)',
    lightsTitle: 'Nacht-Lichterbilder, Schallsignale (Regel 34) & Kardinaltonnen',
    lightsDesc: 'Visuelle Lichterkombinationen, Tagessignale und das europäisch-türkische Tonnensystem IALA A.',
    tabLightsSounds: 'Lichter (8) & Schall (5)',
    tabIala: 'IALA Region A Tonnen (6)',
    dayShapeLabel: 'Tagsignal:',
    soundTitle: 'Regel 34: Manöversignale in Sichtweite',
    topmarkLabel: 'Toppzeichen:',
    lightRhythmLabel: 'Kennung:',
    vhfEyebrow: 'SEEFUNK-VERFAHREN (SRC / UKW) & NATO-BUCHSTABIERALPHABET',
    vhfTitle: 'Englische Funk-Vorlagen (MAYDAY, PAN-PAN, SÉCURITÉ, Marina)',
    vhfDesc:
      'Exakter englischer Wortlaut für SRC-Funkprüfungen und den Anruf türkischer Marinas auf Ch 72 / 73.',
    whenToUseLabel: 'Wann senden:',
    englishScriptLabel: 'Funk-Wortlaut (EN):',
    natoTitle: 'Internationales Buchstabieralphabet (A–Z)',
    natoDesc: 'Zum präzisen Buchstabieren von Yachtnamen, Rufzeichen und Buchten auf UKW.',
    beaufortEyebrow: 'BEAUFORT-SKALA (0–12) FÜR CHARTERCREWS',
    beaufortTitle: 'Knoten, Wellenhöhe & wann gerefft werden sollte',
    beaufortDesc: 'Praxisnahe Übersetzung der Windstärken in Reff- und Hafenentscheidungen für Ägäis & Mittelmeer.',
    thForce: 'Bft',
    thKnots: 'Knoten',
    thWave: 'Welle (m)',
    thTerm: 'Bezeichnung',
    thAction: 'Praxis an Bord einer Charteryacht',
    knotsEyebrow: 'SEEMANNSCHAFT • DIE 7 WICHTIGSTEN KNOTEN',
    knotsTitle: 'Sieben Knoten für 99 % aller Manöver beim Mittelmeer-Charter',
    knotsDesc: 'Einsatzzweck, Steckanleitung und typische Fehler, durch die Knoten klemmen.',
    knotUseLabel: 'Verwendung:',
    knotTieLabel: 'So geht’s:',
    knotMistakeLabel: 'Häufiger Fehler:',
    quizEyebrow: 'INTERAKTIVER IYT / RYA MINI-TEST',
    quizTitle: 'Wissenstest: 12 Prüfungsfragen mit direkter Auswertung',
    quizDesc: 'Antwort wählen und sofort die Regel-Erklärung nach KVR / IALA / UKW lesen.',
    questionWord: 'Frage',
    ofWord: 'von',
    scoreLabel: 'Punkte:',
    nextQuestionBtn: 'Nächste Frage',
    finishQuizBtn: 'Auswertung zeigen',
    restartQuizBtn: 'Test neu starten',
    correctBadge: 'Richtig!',
    wrongBadge: 'Falsch',
    quizDoneTitle: 'Mini-Test abgeschlossen',
    quizPassHint: 'Starkes Ergebnis — sehr sicheres Fundament für die Skipper-Theorie!',
    quizRetryHint: 'Werfen Sie oben noch einen kurzen Blick auf Nachtlichter & Kardinaltonnen.',
    crossNavTitle: 'Alle Vertiefungsmodule auf Ebene 2',
    crossNavDesc:
      'Wechseln Sie zu geprüften Revierquellen & Check-in, dem 26-Modelle-Flottenlexikon oder der 3D-Marina-Karte.',
    pilotCta: 'Revier-Quellen & Check-in',
    fleetCta: 'Flotten-Lexikon (26 Modelle)',
    hubCta: 'Haupt-Yachting-Hub (3D)',
  },
  tr: {
    studyBannerTitle: 'YELKEN OKULU ÖZET NOTLARI (IYT / RYA) • SEYİR AMAÇLI DEĞİLDİR',
    studyBannerBody:
      'Bareboat / Day Skipper sınavlarına hazırlık için uluslararası denizcilik kuralları (IMO COLREG-72, IALA Bölge A, VHF Telsiz ve Beaufort Ölçeği) özeti. Resmî eğitim ve SHOD haritalarının yerini almaz.',
    colregEyebrow: 'DENİZDE ÇATIŞMAYI ÖNLEME ULUSLARARASI KURALLARI (COLREG-72)',
    colregTitle: 'Yol Hakkı Kuralları: Kim Rotasını Korur, Kim Yol Verir?',
    colregDesc:
      'Tüm IYT / RYA ve ADB sınavlarında sorulan, Marmaris ve Fethiye boğazlarında hayati önem taşıyan 8 temel kural.',
    filterAll: 'Tüm 8 Kural',
    catSailing: 'Yelken',
    catPower: 'Motor',
    catHierarchy: 'Öncelik Sırası',
    catChannels: 'Kanal / TSS',
    standOnLabel: 'Yol Sahibi (Rotasını Koruyan):',
    giveWayLabel: 'Yol Verecek Tekne:',
    mnemonicLabel: 'Sınav İpucu:',
    lightsEyebrow: 'FENERLER, GÜNDÜZ İŞARETLERİ, SES VE IALA BÖLGE A (TÜRKİYE)',
    lightsTitle: 'Gece Fener Dizilimleri, Kural 34 Düdükleri ve Kardinal Şamandıralar',
    lightsDesc:
      'Gece tekne tanıma kartları, siyah gündüz şekilleri, feribot düdükleri ve Türkiye IALA Bölge A şamandıra sistemi.',
    tabLightsSounds: 'Fenerler (8) & Ses (5)',
    tabIala: 'IALA Bölge A Şamandıraları (6)',
    dayShapeLabel: 'Gündüz şekli:',
    soundTitle: 'Kural 34: Birbirini Gören Teknelerin Manevra Ses İşaretleri',
    topmarkLabel: 'Tepe işareti:',
    lightRhythmLabel: 'Fener:',
    vhfEyebrow: 'DENİZ VHF TELSİZ PROSEDÜRÜ (ITU) VE NATO ALFABESİ',
    vhfTitle: 'İngilizce Telsiz Şablonları (MAYDAY, PAN-PAN, SÉCURITÉ, Marina)',
    vhfDesc:
      'Telsiz sınavlarında ve Göcek / Marmaris marinalarına VHF Ch 72–73 üzerinden giriş çağrılarında kullanılan standart metinler.',
    whenToUseLabel: 'Ne zaman kullanılır:',
    englishScriptLabel: 'Telsizde Okunacak İngilizce Metin:',
    natoTitle: 'NATO / IMO Fonetik Alfabesi (A–Z)',
    natoDesc: 'Tekne adı, çağrı işareti ve koy isimlerini VHF üzerinden hatasız kodlamak için.',
    beaufortEyebrow: 'BEAUFORT RÜZGAR ÖLÇEĞİ (0–12)',
    beaufortTitle: 'Knot Hızı, Dalga Boyu ve Ne Zaman Camadan Vurulur?',
    beaufortDesc:
      'Hava raporundaki Beaufort değerlerinin Ege ve Akdeniz kiralık teknelerinde pratik karşılığı.',
    thForce: 'Bft',
    thKnots: 'Knot',
    thWave: 'Dalga (m)',
    thTerm: 'Tanım',
    thAction: 'Kiralık Yat Ekibinin Yapacağı',
    knotsEyebrow: 'GEMİCİLİK PRATİĞİ • 7 TEMEL DENİZCİ BAĞI',
    knotsTitle: 'Akdeniz Yelken Seyrinin %99’unu Çözen Yedi Bağ',
    knotsDesc: 'Kullanım yeri, bağlama özeti ve yük altında düğümü kilitleyen yaygın acemi hataları.',
    knotUseLabel: 'Kullanım alanı:',
    knotTieLabel: 'Nasıl atılır:',
    knotMistakeLabel: 'Sık yapılan hata:',
    quizEyebrow: 'İNTERAKTİF IYT / RYA MİNİ SINAVI',
    quizTitle: 'Kendini Test Et: 12 Sınav Düzeyi Soru',
    quizDesc: 'Bir şık seçin; COLREG / IALA / VHF kural açıklamasıyla anında geri bildirim alın.',
    questionWord: 'Soru',
    ofWord: '/',
    scoreLabel: 'Puan:',
    nextQuestionBtn: 'Sonraki Soru',
    finishQuizBtn: 'Sonucu Göster',
    restartQuizBtn: 'Testi Yeniden Başlat',
    correctBadge: 'Doğru!',
    wrongBadge: 'Yanlış',
    quizDoneTitle: 'Mini Sınav Tamamlandı',
    quizPassHint: 'Harika sonuç — IYT / RYA teorik altyapınız çok sağlam!',
    quizRetryHint: 'Yukarıdaki COLREG fenerleri ve IALA kartlarını bir kez daha gözden geçirebilirsiniz.',
    crossNavTitle: 'Seviye 2 Yatçılık Kaynaklarında Devam Edin',
    crossNavDesc:
      'Resmî harita/kılavuz kaynaklarına ve Check-in listesine, 26 tekne modeline veya 3D marina haritasına geçin.',
    pilotCta: 'Kılavuzlar, Mavi Kart & Check-in',
    fleetCta: '26 Tekne Filo Ansiklopedisi',
    hubCta: 'Ana 3D Yatçılık Portalı',
  },
};

const LIGHT_DOT_STYLES: Record<LightDotColor, { bg: string; glow: string }> = {
  white: { bg: 'bg-white border border-slate-300', glow: 'shadow-[0_0_12px_rgba(255,255,255,0.95)]' },
  red: { bg: 'bg-rose-500 border border-rose-300', glow: 'shadow-[0_0_12px_rgba(244,63,94,0.95)]' },
  green: { bg: 'bg-emerald-400 border border-emerald-200', glow: 'shadow-[0_0_12px_rgba(52,211,153,0.95)]' },
  yellow: { bg: 'bg-amber-400 border border-amber-200', glow: 'shadow-[0_0_12px_rgba(251,191,36,0.95)]' },
};

const PRIORITY_STYLE: Record<VhfTemplateCard['priority'], string> = {
  distress: 'bg-rose-600 text-white',
  urgency: 'bg-amber-500 text-slate-950',
  safety: 'bg-sky-600 text-white',
  routine: 'bg-emerald-600 text-white',
};

export default function YachtingSchoolHub({ locale }: YachtingSchoolHubProps) {
  const ui = SCHOOL_UI[locale];

  const [colregCat, setColregCat] = useState<'all' | ColregCategoryId>('all');
  const [navAidTab, setNavAidTab] = useState<'lights' | 'iala'>('lights');
  const [activeVhfId, setActiveVhfId] = useState<string>(VHF_TEMPLATES[0].id);

  // Quiz state
  const [qIndex, setQIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const filteredColregs = useMemo(
    () => (colregCat === 'all' ? COLREG_RULES : COLREG_RULES.filter((r) => r.category === colregCat)),
    [colregCat]
  );

  const activeVhf = useMemo(
    () => VHF_TEMPLATES.find((v) => v.id === activeVhfId) || VHF_TEMPLATES[0],
    [activeVhfId]
  );

  const currentQuestion = EXAM_QUIZ_QUESTIONS[qIndex];

  const handleChooseAnswer = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 >= EXAM_QUIZ_QUESTIONS.length) {
      setQuizFinished(true);
    } else {
      setQIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestartQuiz = () => {
    setQIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="portal-container py-10 md:py-14 space-y-14">
      {/* 0. Study-Only Disclaimer */}
      <section aria-label={ui.studyBannerTitle}>
        <div className="rounded-3xl border-2 border-indigo-200 bg-indigo-50/90 p-5 flex items-start gap-3.5 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <FaGraduationCap size={18} />
          </div>
          <div className="space-y-1">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-indigo-950">
              {ui.studyBannerTitle}
            </h2>
            <p className="text-xs sm:text-sm text-indigo-950/90 font-medium leading-relaxed">
              {ui.studyBannerBody}
            </p>
          </div>
        </div>
      </section>

      {/* 1. COLREGs-72 Core Rules */}
      <section id="colregs" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-sky-700">
            <FaCompass size={12} />
            <span>{ui.colregEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.colregTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.colregDesc}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ['all', ui.filterAll],
              ['sailing', ui.catSailing],
              ['power', ui.catPower],
              ['hierarchy', ui.catHierarchy],
              ['channels', ui.catChannels],
            ] as const
          ).map(([id, label]) => {
            const active = colregCat === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setColregCat(id)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                  active
                    ? 'bg-sky-600 border-sky-600 text-white shadow'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-sky-400'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredColregs.map((rule) => (
            <article
              key={rule.id}
              className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3.5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-sky-900 text-[11px] font-extrabold">
                    {rule.ruleNumber}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                  {rule.title[locale]}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {rule.ruleSummary[locale]}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-950">
                    <span className="font-extrabold block mb-0.5 text-emerald-800">
                      {ui.standOnLabel}
                    </span>
                    {rule.standOn[locale]}
                  </div>
                  <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                    <span className="font-extrabold block mb-0.5 text-amber-800">
                      {ui.giveWayLabel}
                    </span>
                    {rule.giveWay[locale]}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 px-3.5 py-2.5 text-xs font-semibold flex items-start gap-2">
                <FaLightbulb size={13} className="text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-amber-800 mr-1">{ui.mnemonicLabel}</strong>
                  {rule.mnemonic[locale]}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Lights, Day Shapes, Sound Signals & IALA Region A */}
      <section id="lights-iala" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-indigo-700">
              <FaLightbulb size={12} />
              <span>{ui.lightsEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.lightsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.lightsDesc}</p>
          </div>

          <div className="inline-flex rounded-2xl bg-slate-200/80 p-1 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setNavAidTab('lights')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-colors ${
                navAidTab === 'lights'
                  ? 'bg-sky-600 text-white shadow'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              {ui.tabLightsSounds}
            </button>
            <button
              type="button"
              onClick={() => setNavAidTab('iala')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-colors ${
                navAidTab === 'iala'
                  ? 'bg-sky-600 text-white shadow'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              {ui.tabIala}
            </button>
          </div>
        </div>

        {navAidTab === 'lights' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {LIGHTS_AND_SHAPES.map((card) => (
                <div
                  key={card.id}
                  className="rounded-3xl bg-white text-slate-900 border border-slate-200 p-5 flex flex-col justify-between gap-3.5 shadow-sm"
                >
                  <div className="space-y-3">
                    {/* Night light mast indicator */}
                    <div className="rounded-2xl bg-slate-900 border border-slate-800 py-3 px-4 flex items-center justify-center gap-3 min-h-[56px]">
                      {card.lights.map((dot, idx) => (
                        <span
                          key={idx}
                          className={`w-4 h-4 rounded-full ${LIGHT_DOT_STYLES[dot].bg} ${LIGHT_DOT_STYLES[dot].glow}`}
                        />
                      ))}
                    </div>

                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                      {card.title[locale]}
                    </h3>
                    <p className="text-[11px] font-bold text-amber-800">
                      <span className="text-slate-500 mr-1">{ui.dayShapeLabel}</span>
                      {card.dayShape[locale]}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {card.recognition[locale]}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-1.5 text-[11px]">
                    <p className="font-bold text-sky-700 leading-snug">{card.mnemonic[locale]}</p>
                    <p className="text-slate-600 leading-snug">{card.actionHint[locale]}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Sound Signals Strip */}
            <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-2 text-slate-900">
                <FaVolumeUp size={15} className="text-indigo-600" />
                <h3 className="text-base sm:text-lg font-extrabold">{ui.soundTitle}</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {SOUND_SIGNALS.map((sig) => (
                  <div
                    key={sig.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5"
                  >
                    <div className="text-xs font-extrabold text-indigo-700 font-mono">
                      {sig.pattern}
                    </div>
                    <p className="text-xs text-slate-700 font-medium leading-relaxed">
                      {sig.meaning[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {IALA_REGION_A_MARKS.map((mark) => {
              const badgeCls =
                mark.badgeColor === 'red'
                  ? 'bg-rose-600 text-white'
                  : mark.badgeColor === 'green'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-amber-400 text-slate-950 border border-slate-900/20';
              return (
                <div
                  key={mark.id}
                  className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold tracking-wide ${badgeCls}`}
                    >
                      {mark.code}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400 uppercase">
                      {mark.kind}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                    {mark.title[locale]}
                  </h3>
                  <div className="space-y-1 text-xs text-slate-700">
                    <p>
                      <strong className="text-slate-900">{ui.topmarkLabel}</strong>{' '}
                      {mark.topmark[locale]}
                    </p>
                    <p>
                      <strong className="text-slate-900">{ui.lightRhythmLabel}</strong>{' '}
                      <span className="font-mono text-indigo-700 font-bold">
                        {mark.lightRhythm}
                      </span>
                    </p>
                  </div>
                  <p className="rounded-2xl bg-slate-50 border border-slate-100 p-3 text-xs text-slate-700 leading-relaxed">
                    {mark.rule[locale]}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. VHF Radio Procedures & NATO Phonetic Alphabet */}
      <section id="vhf-radio" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-rose-700">
            <FaBroadcastTower size={12} />
            <span>{ui.vhfEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.vhfTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.vhfDesc}</p>
        </div>

        {/* Script Selector Pills */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {VHF_TEMPLATES.map((tpl) => {
            const active = tpl.id === activeVhf.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setActiveVhfId(tpl.id)}
                className={`text-left rounded-2xl p-4 border transition-all space-y-1.5 ${
                  active
                    ? 'bg-sky-600 border-sky-600 text-white shadow-md'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-sky-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${PRIORITY_STYLE[tpl.priority]}`}
                  >
                    {tpl.callWord}
                  </span>
                </div>
                <p className={`text-[11px] font-bold ${active ? 'text-sky-100' : 'text-slate-500'}`}>
                  {tpl.channel}
                </p>
                <p className="text-xs font-extrabold leading-snug line-clamp-2">
                  {tpl.title[locale]}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Script Card */}
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 p-6 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200 space-y-4">
            <div className="flex items-center gap-2">
              <span
                className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${PRIORITY_STYLE[activeVhf.priority]}`}
              >
                {activeVhf.callWord}
              </span>
              <span className="text-xs font-extrabold text-slate-700">{activeVhf.channel}</span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
              {activeVhf.title[locale]}
            </h3>
            <div className="space-y-1">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                {ui.whenToUseLabel}
              </p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {activeVhf.whenToUse[locale]}
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 font-semibold leading-relaxed flex items-start gap-2">
              <FaExclamationTriangle size={13} className="text-amber-600 shrink-0 mt-0.5" />
              <span>{activeVhf.note[locale]}</span>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 text-slate-900 space-y-3">
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-sky-700">
              {ui.englishScriptLabel}
            </p>
            <div className="rounded-2xl bg-white border border-sky-200/80 p-4 font-mono text-xs sm:text-sm space-y-2 leading-relaxed shadow-xs">
              {activeVhf.englishScript.map((line, i) => (
                <p key={i} className={line.startsWith('---') ? 'text-slate-500 italic' : 'text-emerald-800 font-semibold'}>
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* NATO Alphabet Compact Grid */}
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 space-y-3">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">{ui.natoTitle}</h3>
            <p className="text-xs text-slate-500 font-medium">{ui.natoDesc}</p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-13 gap-2">
            {NATO_ALPHABET.map((item) => (
              <div
                key={item.letter}
                className="rounded-xl bg-slate-50 border border-slate-200 px-2 py-1.5 text-center"
              >
                <span className="block text-sm font-extrabold text-sky-700">{item.letter}</span>
                <span className="block text-[11px] font-bold text-slate-700">{item.code}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Beaufort Scale & 7 Essential Knots */}
      <section id="beaufort-knots" className="scroll-mt-24 space-y-10">
        <div className="space-y-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-cyan-700">
              <FaWind size={12} />
              <span>{ui.beaufortEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.beaufortTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.beaufortDesc}</p>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-sky-50 text-slate-800 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider">
                  <th className="py-3 px-4">{ui.thForce}</th>
                  <th className="py-3 px-4">{ui.thKnots}</th>
                  <th className="py-3 px-4">{ui.thWave}</th>
                  <th className="py-3 px-4">{ui.thTerm}</th>
                  <th className="py-3 px-4">{ui.thAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {BEAUFORT_SCALE.map((row) => {
                  const rowBadge =
                    row.severity === 'ideal'
                      ? 'bg-emerald-100 text-emerald-900'
                      : row.severity === 'reef'
                        ? 'bg-amber-100 text-amber-900'
                        : row.severity === 'gale'
                          ? 'bg-rose-100 text-rose-900'
                          : 'bg-slate-100 text-slate-700';
                  return (
                    <tr key={row.force} className="hover:bg-slate-50/90">
                      <td className="py-2.5 px-4">
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-lg font-extrabold ${rowBadge}`}
                        >
                          {row.force}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 font-extrabold text-slate-900">
                        {row.knots} <span className="text-slate-400 font-normal">({row.ms} m/s)</span>
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-slate-700">{row.waveM}</td>
                      <td className="py-2.5 px-4">
                        <span className="font-extrabold text-slate-900 block">
                          {row.term[locale]}
                        </span>
                        <span className="text-slate-500">{row.seaState[locale]}</span>
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-slate-800">
                        {row.yachtAction[locale]}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 7 Essential Knots */}
        <div className="space-y-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-amber-700">
              <FaAnchor size={12} />
              <span>{ui.knotsEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.knotsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.knotsDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ESSENTIAL_KNOTS.map((knot) => (
              <div
                key={knot.id}
                className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
                    {knot.englishName}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                    {knot.name[locale]}
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">{ui.knotUseLabel}</strong>{' '}
                    {knot.primaryUse[locale]}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-900">{ui.knotTieLabel}</strong>{' '}
                    {knot.howToTie[locale]}
                  </p>
                </div>
                <div className="rounded-2xl bg-rose-50 border border-rose-200 px-3 py-2 text-[11px] text-rose-950 font-semibold leading-snug">
                  <strong className="font-extrabold mr-1">{ui.knotMistakeLabel}</strong>
                  {knot.commonMistake[locale]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive IYT / RYA Mini-Exam (12 Questions) */}
      <section id="exam-quiz" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-emerald-700">
            <FaGraduationCap size={13} />
            <span>{ui.quizEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.quizTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.quizDesc}</p>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-indigo-50/60 border border-sky-200/80 text-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
          {!quizFinished ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-200/80 pb-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">
                    {ui.questionWord} {qIndex + 1} {ui.ofWord} {EXAM_QUIZ_QUESTIONS.length}
                  </span>
                  <span className="text-xs font-bold text-sky-700">{currentQuestion.topic}</span>
                </div>
                <span className="text-xs font-extrabold text-emerald-700">
                  {ui.scoreLabel} {score} / {EXAM_QUIZ_QUESTIONS.length}
                </span>
              </div>

              <h3 className="text-base sm:text-xl font-extrabold text-slate-900 leading-snug">
                {currentQuestion.question[locale]}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentQuestion.options[locale].map((opt, idx) => {
                  const answered = selectedOption !== null;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const isChosen = idx === selectedOption;

                  let btnClass =
                    'bg-white hover:bg-sky-50 border-slate-200 text-slate-800 shadow-xs';
                  if (answered) {
                    if (isCorrect) {
                      btnClass = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                    } else if (isChosen) {
                      btnClass = 'bg-rose-50 border-rose-400 text-rose-950';
                    } else {
                      btnClass = 'bg-slate-50 border-slate-200 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleChooseAnswer(idx)}
                      className={`text-left rounded-2xl border p-4 text-xs sm:text-sm font-bold transition-all flex items-start justify-between gap-3 ${btnClass}`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && (
                        <FaCheckCircle size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      {answered && isChosen && !isCorrect && (
                        <FaTimesCircle size={15} className="text-rose-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
                  <div className="space-y-1">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded text-[11px] font-extrabold ${
                        selectedOption === currentQuestion.correctIndex
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-600 text-white'
                      }`}
                    >
                      {selectedOption === currentQuestion.correctIndex
                        ? ui.correctBadge
                        : ui.wrongBadge}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {currentQuestion.explanation[locale]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors"
                  >
                    <span>
                      {qIndex + 1 >= EXAM_QUIZ_QUESTIONS.length
                        ? ui.finishQuizBtn
                        : ui.nextQuestionBtn}
                    </span>
                    <FaArrowRight size={10} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-6 space-y-4 max-w-xl mx-auto">
              <div className="inline-flex px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold uppercase tracking-wider">
                {ui.quizDoneTitle}
              </div>
              <div className="text-4xl font-extrabold text-slate-900">
                {score} / {EXAM_QUIZ_QUESTIONS.length}
              </div>
              <p className="text-sm text-slate-600 font-medium">
                {score >= 9 ? ui.quizPassHint : ui.quizRetryHint}
              </p>
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors"
              >
                <FaRedo size={11} />
                <span>{ui.restartQuizBtn}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Cross-Links */}
      <section>
        <div className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 text-slate-900 shadow-sm p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <h3 className="text-lg font-extrabold text-sky-900">{ui.crossNavTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-600">{ui.crossNavDesc}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href={`/${locale}/yachting/pilot`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors"
            >
              <FaBookOpen size={12} />
              <span>{ui.pilotCta}</span>
            </Link>
            <Link
              href={`/${locale}/yachting/fleet`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors"
            >
              <FaShip size={12} />
              <span>{ui.fleetCta}</span>
            </Link>
            <Link
              href={`/${locale}/yachting`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-slate-800 text-xs font-extrabold transition-colors"
            >
              <FaCompass size={12} className="text-cyan-600" />
              <span>{ui.hubCta}</span>
            </Link>
          </div>
        </div>
      </section>

      <ContextualMonetizationBar locale={locale} preset="yachting_deep" />
    </div>
  );
}
