export type TextRun = {
  type: 'text';
  text: string;
  bold?: boolean;
  italic?: boolean;
};

export type MathRun = {
  type: 'math';
  latex: string;
  display?: boolean;
};

export type InlineRun = TextRun | MathRun;

export type ParagraphBlock = {
  type: 'paragraph';
  style: string;
  isList: boolean;
  runs: InlineRun[];
  text: string;
};

export type TableCell = {
  runs: InlineRun[];
  text: string;
};

export type TableBlock = {
  type: 'table';
  headers: TableCell[];
  rows: TableCell[][];
  rowCount: number;
  colCount: number;
};

export type ContentBlock = ParagraphBlock | TableBlock;

export type SectionKind =
  | 'summary'
  | 'glossary'
  | 'tables'
  | 'distinctions'
  | 'scenarios'
  | 'connections'
  | 'references'
  | 'generic';

export type UnitSection = {
  id: string;
  kind: SectionKind;
  title: string;
  titleRuns: InlineRun[];
  blocks: ContentBlock[];
};

export type GlossaryTerm = {
  id: string;
  tr: string;
  en: string;
  definitionRuns: InlineRun[];
  definitionText: string;
  unitId: string;
  unitTitle: string;
  domainId: string;
  letter: string;
};

export type PairItem = {
  label: string;
  runs: InlineRun[];
  text: string;
  linkedUnitIds?: string[];
};

export type LessonListItem = {
  runs: InlineRun[];
  text: string;
  level: number;
};

export type LessonBlock =
  | {
      type: 'heading';
      level: number;
      id: string;
      runs: InlineRun[];
      text: string;
    }
  | {
      type: 'paragraph';
      runs: InlineRun[];
      text: string;
    }
  | {
      type: 'quote';
      runs: InlineRun[];
      text: string;
    }
  | {
      type: 'list';
      ordered: boolean;
      items: LessonListItem[];
    }
  | TableBlock
  | {
      type: 'image';
      src: string;
      alt: string;
    };

export type LessonTocItem = {
  id: string;
  level: number;
  text: string;
};

export type LessonData = {
  sourceFile: string;
  title: string;
  wordCount: number;
  readingMinutes: number;
  headingCount: number;
  tableCount: number;
  mathCount: number;
  imageCount: number;
  toc: LessonTocItem[];
  blocks: LessonBlock[];
};

export type UnitData = {
  id: string;
  slug: string;
  domainId: string;
  sourceFile: string;
  fullTitle: string;
  titleRuns: InlineRun[];
  title: string;
  shortTitle: string;
  coreQuestion: string;
  matrixTheorists: string;
  matrixCriticalConcepts: string;
  summaryExcerpt: string;
  wordCount: number;
  readingMinutes: number;
  tableCount: number;
  mathCount: number;
  glossaryCount: number;
  distinctionCount: number;
  scenarioCount: number;
  relatedUnitIds: string[];
  sections: UnitSection[];
  glossaryTerms: GlossaryTerm[];
  distinctions: PairItem[];
  scenarios: PairItem[];
  connections: PairItem[];
  references: ParagraphBlock[];
  lesson?: LessonData | null;
};

export type DomainInfo = {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  color: string;
  unitIds: string[];
};

export type UnitSummary = {
  id: string;
  slug: string;
  domainId: string;
  title: string;
  shortTitle: string;
  coreQuestion: string;
  summaryExcerpt: string;
  wordCount: number;
  readingMinutes: number;
  tableCount: number;
  mathCount: number;
  glossaryCount: number;
  distinctionCount: number;
  scenarioCount: number;
  relatedUnitIds: string[];
  hasLesson?: boolean;
  lessonWordCount?: number;
};

export type ManifestData = {
  domains: DomainInfo[];
  units: UnitSummary[];
  totals: {
    domains: number;
    units: number;
    words: number;
    tables: number;
    formulas: number;
    emptyFormulas: number;
    glossaryTerms: number;
    thinkers: number;
    bridges: number;
    quizQuestions: number;
    searchRecords: number;
    lessonsWithNarrative?: number;
  };
};

export type MatrixRow = {
  unitId: string;
  domainId: string;
  shortTitle: string;
  unitCell: TableCell;
  coreQuestion: TableCell;
  theorists: TableCell;
  criticalConcepts: TableCell;
  connections: TableCell;
  linkedUnitIds: string[];
};

export type CrossBridge = {
  id: string;
  number: number;
  title: string;
  descriptionRuns: InlineRun[];
  descriptionText: string;
  unitIds: string[];
};

export type MatrixData = {
  title: string;
  subtitle: string;
  introRuns: InlineRun[];
  introText: string;
  headers: string[];
  rows: MatrixRow[];
  bridges: CrossBridge[];
  mathCount: number;
};

export type ThinkerEntry = {
  id: string;
  name: string;
  displayLabel: string;
  category: 'kuramci' | 'model' | 'yasa';
  primaryUnitIds: string[];
  mentionedUnitIds: string[];
  contextNotes: string[];
  unitCount: number;
};

export type ReferenceGroup = {
  unitId: string;
  domainId: string;
  title: string;
  items: ParagraphBlock[];
};

export type QuizQuestion = {
  id: string;
  unitId: string;
  domainId: string;
  type: 'vaka' | 'ayrim' | 'islem' | 'mevzuat' | 'yorum' | 'kavram' | 'matris';
  topicTag?: string;
  examStyle?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  examHint?: string;
  sourceLabel: string;
};

export type SearchRecord = {
  id: string;
  kind: 'unit' | 'glossary' | 'distinction' | 'table' | 'thinker' | 'bridge' | 'lesson';
  title: string;
  subtitle: string;
  unitId: string;
  domainId: string;
  folded: string;
};

export type ViewName =
  | 'home'
  | 'reader'
  | 'matrix'
  | 'graph'
  | 'glossary'
  | 'thinkers'
  | 'study'
  | 'references';

export type ThemeMode = 'light' | 'sepia' | 'dark';
export type ProseFont = 'serif' | 'sans';
