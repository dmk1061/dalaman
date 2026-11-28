export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type ColregCategoryId = 'sailing' | 'power' | 'hierarchy' | 'channels';

export interface ColregRuleCard {
  id: string;
  ruleNumber: string;
  category: ColregCategoryId;
  title: LocalizedText;
  standOn: LocalizedText;
  giveWay: LocalizedText;
  ruleSummary: LocalizedText;
  mnemonic: LocalizedText;
}

export type LightDotColor = 'white' | 'red' | 'green' | 'yellow';

export interface LightShapeCard {
  id: string;
  lights: LightDotColor[];
  dayShape: LocalizedText;
  title: LocalizedText;
  recognition: LocalizedText;
  mnemonic: LocalizedText;
  actionHint: LocalizedText;
}

export interface SoundSignalRow {
  id: string;
  pattern: string;
  meaning: LocalizedText;
}

export interface IalaMarkCard {
  id: string;
  kind: 'lateral' | 'cardinal';
  code: string;
  badgeColor: 'red' | 'green' | 'yellow-black';
  title: LocalizedText;
  lightRhythm: string;
  topmark: LocalizedText;
  rule: LocalizedText;
}

export interface VhfTemplateCard {
  id: string;
  priority: 'distress' | 'urgency' | 'safety' | 'routine';
  callWord: string;
  channel: string;
  title: LocalizedText;
  whenToUse: LocalizedText;
  englishScript: string[];
  note: LocalizedText;
}

export interface BeaufortRow {
  force: number;
  knots: string;
  ms: string;
  waveM: string;
  term: LocalizedText;
  seaState: LocalizedText;
  yachtAction: LocalizedText;
  severity: 'calm' | 'ideal' | 'reef' | 'gale';
}

export interface KnotCard {
  id: string;
  name: LocalizedText;
  englishName: string;
  primaryUse: LocalizedText;
  howToTie: LocalizedText;
  commonMistake: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: LocalizedText;
  options: Record<LocaleCode, string[]>;
  correctIndex: number;
  explanation: LocalizedText;
}
