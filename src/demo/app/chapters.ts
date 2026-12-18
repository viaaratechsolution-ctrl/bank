import { TabIconKey } from '../demoTypes';
import { ZekyScreenKey } from './types';

export interface LocalizedChapterText {
  ar: string;
  en: string;
  fr: string;
  es: string;
}

export interface ZekyChapterDef {
  id: string;
  card: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  num: string;
  icon: TabIconKey;
  title: LocalizedChapterText;
  description: LocalizedChapterText;
  startScreen: ZekyScreenKey;
  sequence: ZekyScreenKey[];
}

export interface ZekyTryChipDef {
  id: string;
  target: ZekyScreenKey;
  label: LocalizedChapterText;
}

export const SCREEN_DURATION_MS = 3000;

export const ZEKY_CHAPTERS: ZekyChapterDef[] = [
  {
    id: 'home-spaces-voice',
    card: 1,
    num: '01',
    icon: 'layoutGrid',
    title: {
      ar: 'اليوم والمساحات والأمر الصوتي',
      en: 'Today, Spaces & Voice',
      fr: 'Aujourd’hui, espaces et voix',
      es: 'Hoy, espacios y voz',
    },
    description: {
      ar: 'يومك ومهامك والفرق في مكان واحد. اضغط مطولاً للتحدث وسيحوّل زيكي صوتك إلى مهام.',
      en: 'Your day, tasks and teams in one place. Hold to talk and Zeky turns your voice into tasks.',
      fr: 'Votre journée, vos tâches et vos équipes au même endroit. Maintenez pour parler et Zeky crée les tâches.',
      es: 'Tu día, tareas y equipos en un solo lugar. Mantén para hablar y Zeky crea las tareas.',
    },
    startScreen: 'today',
    sequence: [
      'today',
      'tasks',
      'task-detail',
      'new-task',
      'listening',
      'got-it',
      'listening-lock',
      'spaces',
      'space-marketing',
      'new-space',
      'join-space',
    ],
  },
  {
    id: 'calendar-events',
    card: 2,
    num: '02',
    icon: 'listChecks',
    title: {
      ar: 'التقويم والمواعيد',
      en: 'Calendar & Events',
      fr: 'Calendrier et événements',
      es: 'Calendario y eventos',
    },
    description: {
      ar: 'المواعيد والمهام في تقويم واحد، مع جاهزية زيكي لتسجيل الاجتماع.',
      en: 'Events and tasks in one calendar, with Zeky ready to record the meeting.',
      fr: 'Événements et tâches dans un seul calendrier, prêt pour l’enregistrement Zeky.',
      es: 'Eventos y tareas en un solo calendario, con Zeky listo para grabar la reunión.',
    },
    startScreen: 'calendar-month',
    sequence: ['calendar-month', 'calendar-day', 'event-details', 'connect-calendar', 'new-event'],
  },
  {
    id: 'chats-calls',
    card: 3,
    num: '03',
    icon: 'messagesSquare',
    title: {
      ar: 'المحادثات والمكالمات',
      en: 'Chats & Calls',
      fr: 'Discussions et appels',
      es: 'Chats y llamadas',
    },
    description: {
      ar: 'محادثات ومكالمات الفريق حيث يلتقط زيكي المهام ويرسلها فوراً.',
      en: 'Team chats and calls where Zeky hears the tasks and sends them on.',
      fr: 'Discussions et appels d’équipe où Zeky capte les tâches et les transmet.',
      es: 'Chats y llamadas de equipo donde Zeky detecta las tareas y las envía.',
    },
    startScreen: 'chats',
    sequence: [
      'chats',
      'chat-marketing',
      'send-task',
      'incoming-call',
      'active-call',
      'new-chat',
      'chat-empty',
    ],
  },
  {
    id: 'goals',
    card: 4,
    num: '04',
    icon: 'fileCheck2',
    title: {
      ar: 'الأهداف',
      en: 'Goals',
      fr: 'Objectifs',
      es: 'Objetivos',
    },
    description: {
      ar: 'حدّد هدفاً، اربط المهام به، وتابع تقدّم الفريق أولاً بأول.',
      en: "Set a goal, link the tasks and follow the team's progress.",
      fr: 'Fixez un objectif, liez les tâches et suivez la progression de l’équipe.',
      es: 'Define una meta, vincula las tareas y sigue el avance del equipo.',
    },
    startScreen: 'goals',
    sequence: ['goals', 'goal-detail', 'link-task', 'team-progress', 'new-goal'],
  },
  {
    id: 'meetings-summary',
    card: 5,
    num: '05',
    icon: 'clipboardCheck',
    title: {
      ar: 'الاجتماعات والملخص الذكي',
      en: 'Meetings & AI Summary',
      fr: 'Réunions et résumé IA',
      es: 'Reuniones y resumen IA',
    },
    description: {
      ar: 'سجّل اجتماعاً. يكتب زيكي الملخص والنص الكامل والمهام تلقائياً.',
      en: 'Record a meeting. Zeky writes the summary, the transcript and the tasks.',
      fr: 'Enregistrez une réunion. Zeky rédige le résumé, la transcription et les tâches.',
      es: 'Graba una reunión. Zeky escribe el resumen, la transcripción y las tareas.',
    },
    startScreen: 'meetings',
    sequence: [
      'meetings',
      'who-in-room',
      'recording',
      'meeting-summary',
      'review-tasks',
      'transcript',
      'share-summary',
    ],
  },
  {
    id: 'projects-stages',
    card: 6,
    num: '06',
    icon: 'filePlus2',
    title: {
      ar: 'المشاريع والمراحل',
      en: 'Projects & Stages',
      fr: 'Projets et étapes',
      es: 'Proyectos y etapas',
    },
    description: {
      ar: 'قسّم المشروع إلى مراحل وتابعه كقائمة أو لوحة أو خط زمني.',
      en: 'Break a project into stages and follow it as a list, board or timeline.',
      fr: 'Découpez un projet en étapes et suivez-le en liste, tableau ou chronologie.',
      es: 'Divide un proyecto en etapas y síguelo como lista, tablero o cronograma.',
    },
    startScreen: 'projects',
    sequence: [
      'projects',
      'project-stages',
      'project-board',
      'stage-design',
      'project-timeline',
      'new-stage',
      'new-project',
    ],
  },
  {
    id: 'people-roles-account',
    card: 7,
    num: '07',
    icon: 'trendingUp',
    title: {
      ar: 'الفريق والأداء والحساب',
      en: 'Team, Dashboard & Account',
      fr: 'Équipe, tableau et compte',
      es: 'Equipo, panel y cuenta',
    },
    description: {
      ar: 'ادعُ فريقك، اضبط الصلاحيات، وتابع أرقام الفريق وإعدادات حسابك وصوتك.',
      en: 'Invite people, set roles, watch the numbers, and customize your account and voice.',
      fr: 'Invitez des membres, gérez les rôles, suivez les chiffres et réglez votre compte.',
      es: 'Invita personas, define roles, revisa los números y ajusta tu cuenta y voz.',
    },
    startScreen: 'people',
    sequence: [
      'people',
      'org-mekk',
      'roles',
      'dashboard',
      'account',
      'my-details',
      'settings',
      'notifications',
      'your-voice',
      'help',
      'support',
      'privacy',
    ],
  },
];

export const ZEKY_TRY_CHIPS: ZekyTryChipDef[] = [
  {
    id: 'open-marketing',
    target: 'space-marketing',
    label: {
      ar: 'افتح مساحة الفريق',
      en: 'Open the main space',
      fr: 'Ouvrir l’espace principal',
      es: 'Abrir el espacio principal',
    },
  },
  {
    id: 'record-meeting',
    target: 'meetings',
    label: {
      ar: 'سجّل اجتماعاً',
      en: 'Record a meeting',
      fr: 'Enregistrer une réunion',
      es: 'Grabar una reunión',
    },
  },
  {
    id: 'check-dashboard',
    target: 'dashboard',
    label: {
      ar: 'استعرض لوحة الأداء',
      en: 'Check the Dashboard',
      fr: 'Voir le tableau de bord',
      es: 'Ver el panel de control',
    },
  },
];

export interface FlattenedStep {
  globalIndex: number;
  card: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  action: number;
  chapterTotal: number;
  screen: ZekyScreenKey;
}

export const ALL_ZEKY_STEPS: FlattenedStep[] = (() => {
  const list: FlattenedStep[] = [];
  let idx = 0;
  for (const ch of ZEKY_CHAPTERS) {
    ch.sequence.forEach((screen, localIdx) => {
      list.push({
        globalIndex: idx++,
        card: ch.card,
        action: localIdx + 1,
        chapterTotal: ch.sequence.length,
        screen,
      });
    });
  }
  return list;
})();

export const TOTAL_ZEKY_SCREENS = ALL_ZEKY_STEPS.length; // 54
export const TOTAL_DURATION_MS = TOTAL_ZEKY_SCREENS * SCREEN_DURATION_MS; // 162,000ms (2:42)

export function findStepByScreen(screen: ZekyScreenKey): FlattenedStep {
  return ALL_ZEKY_STEPS.find((s) => s.screen === screen) || ALL_ZEKY_STEPS[0];
}

export function getChapterByCard(card: number): ZekyChapterDef {
  return ZEKY_CHAPTERS.find((c) => c.card === card) || ZEKY_CHAPTERS[0];
}
