
export enum View {
  Dashboard = 'DASHBOARD',
  SpeechPractice = 'SPEECH_PRACTICE',
  GrammarCheck = 'GRAMMAR_CHECK',
  TextTranslation = 'TEXT_TRANSLATION',
  SpeechTranslation = 'SPEECH_TRANSLATION',
}

export interface GrammarError {
  incorrectPhrase: string;
  correction: string;
  explanation: string;
}
