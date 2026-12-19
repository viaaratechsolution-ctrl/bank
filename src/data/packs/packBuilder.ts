import {
  ContentPack,
  PackDashboardDataset,
  PackTask,
  PackProjectStage,
} from './types';

export type PackLocale = 'en' | 'ar' | 'fr' | 'es';

export interface PackSeedInput {
  id: string;
  short: string;
  company: string;
  marketingName: string;
  softwareName: string;
  userRole: string;
  emailDomain: string;
  inviteCode: string;
  phoneNumber: string;
  spaces: [string, string, string];
  joinPreviewName: string;
  mainMeeting: string;
  mainMeetingPlace: string;
  mainGoal: string;
  mainGoalKr1: { label: string; current: number; target: number };
  mainGoalKr2: { label: string; current: number; target: number };
  secondGoal: string;
  doneGoal: string;
  mainProject: string;
  stages: [string, string, string, string, string];
  secondProject: string;
  doneProject: string;
  archiveProject: string;
  // Tasks
  doneMorningTask: string;
  amberQuoteTask: string;
  redOverdueTask: string;
  lavenderPlanTask: string;
  personalTask: string;
  shootTask: string;
  upcoming1: string;
  upcoming2: string;
  upcoming3: string;
  upcoming4: string;
  voiceFirstPart: string;
  voiceSecondPart: string;
  voiceChip1: string;
  voiceTask1Title: string;
  voiceTask2Title: string;
  // Stage task titles (20 tasks across 5 stages — stages 1..5 each get 4 real tasks)
  stageTasks: [
    [string, string, string, string],
    [string, string, string, string],
    [string, string, string, string],
    [string, string, string, string],
    [string, string, string, string]
  ];
  // Meetings (5 meetings)
  meetings: [string, string, string, string, string];
  // Chat
  chatPreview1: string;
  chatPreview2: string;
  chatHeardTaskTitle: string;
  chatMsg1: string;
  chatMsg2: string;
  chatReplies: [string, string, string];
  // Placeholders typed in sheets
  placeholders: {
    newTask: string;
    newEvent: string;
    newGoal: string;
    newProject: string;
    newStage: string;
    newSpace: string;
  };
  // Events
  holiday1: string;
  holiday2: string;
  // Optional overrides for exact verbatim All pack
  userEmailOverride?: string;
  dashboardOverride?: Record<'This week' | 'Month' | '3 months', PackDashboardDataset>;
}

const BUILDER_COPY: Record<
  PackLocale,
  {
    userNameSuffix: string;
    dec: string;
    nov: string;
    oct: string;
    jan: string;
    withAhmedMona: string;
    prepareDeck: string;
    checkPrices: string;
    confirmDelivery: string;
    dueIn3Hours: (sp: string) => string;
    verifyLineItems: string;
    attachSheet: string;
    lateSinceYesterday: string;
    reviewFinalDraft: string;
    updateNextWeekList: string;
    personal: string;
    tomorrow: string;
    checkSetupChecklist: string;
    reviewDeliverablesNote: string;
    maadiOffice: string;
    weeklyCheckInNote: string;
    onlineCall: string;
    quickAlignmentNote: string;
    companyWide: string;
    allStaff: string;
    scheduledHolidayNote: string;
    yearEndBreakNote: string;
    keyPoints: (title: string, sp1: string, sp2: string) => string[];
    decisions: (mainProject: string, sp3: string) => string[];
    transcript: (title: string, st1: string, st3: string, sp3: string) => {
      sp1Text: string;
      sp2Text: string;
      sp3Text: string;
      sp4Text: string;
      sp5Text: string;
    };
    barLabels: string[];
    ahmedFull: string;
    monaFull: string;
    karimFull: string;
    mainOperations: string;
    internalSystems: string;
    meetingDates: [string, string, string, string, string];
    recLines: (mainMeeting: string, sp1: string, sp2: string) => [string, string, string, string];
    summaryPoints: (mainProject: string, sp1: string, sp2: string) => string[];
    recDecisions: (mainGoal: string, sp3: string) => string[];
    peopleCountLabel: (n: number) => string;
    tomorrow11: string;
    karimVoicePreview: string;
    thanksSoMuch: string;
    yesterday: string;
    zekyWrote4: string;
    imOnMyWay: string;
    saturday: string;
    q4DaysLeft: string;
    dec31: string;
    weeklyReviewsCompleted: string;
    completedLastMonth: string;
    nov30: string;
    finalChecklistSigned: string;
    stageKickoff: string;
    stageRollout: string;
    stageSummary: string;
    stageWrapUp: string;
    ahmedName: string;
    heyZekyPrefix: string;
  }
> = {
  en: {
    userNameSuffix: 'Zeky',
    dec: 'Dec',
    nov: 'Nov',
    oct: 'Oct',
    jan: 'Jan',
    withAhmedMona: 'With Ahmed and Mona, 1 hour',
    prepareDeck: 'Prepare the deck',
    checkPrices: 'Check the prices',
    confirmDelivery: 'Confirm delivery time',
    dueIn3Hours: (sp) => `${sp}, due in 3 hours`,
    verifyLineItems: 'Verify line items',
    attachSheet: 'Attach updated sheet',
    lateSinceYesterday: 'Late since yesterday',
    reviewFinalDraft: 'Review final draft',
    updateNextWeekList: 'Update next week list',
    personal: 'Personal',
    tomorrow: 'Tomorrow',
    checkSetupChecklist: 'Check setup checklist',
    reviewDeliverablesNote: 'Review key deliverables and next week schedule before signing off.',
    maadiOffice: 'Maadi office',
    weeklyCheckInNote: 'Weekly check-in on open items.',
    onlineCall: 'Online call',
    quickAlignmentNote: 'Quick alignment before next week.',
    companyWide: 'Company-wide',
    allStaff: 'All staff',
    scheduledHolidayNote: 'Scheduled company holiday.',
    yearEndBreakNote: 'Year-end holiday break.',
    keyPoints: (title, sp1, sp2) => [
      `Aligned scope and priorities for ${title.toLowerCase()}.`,
      `Confirmed timeline milestones across ${sp1} and ${sp2}.`,
      `Assigned owners for pending follow-ups due this week.`,
    ],
    decisions: (mainProject, sp3) => [
      `Proceed with the approved plan for ${mainProject}.`,
      `Hold the next check-in with ${sp3} on Monday at 10:00.`,
    ],
    transcript: (title, st1, st3, sp3) => ({
      sp1Text: `Let us start ${title.toLowerCase()} with our status update.`,
      sp2Text: `We will finalize ${st1.toLowerCase()} by tomorrow.`,
      sp3Text: `Please send the updated deck to ${sp3} before noon.`,
      sp4Text: `I can handle ${st3.toLowerCase()} once confirmed.`,
      sp5Text: `Great, let us review progress on Monday morning.`,
    }),
    barLabels: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    ahmedFull: 'Ahmed Ali',
    monaFull: 'Mona Hassan',
    karimFull: 'Karim Samy',
    mainOperations: 'Main operations',
    internalSystems: 'Internal systems',
    meetingDates: [
      'Today, 42 minutes',
      'Yesterday, 28 minutes',
      'Mon 30 Nov, 35 minutes',
      'Thu 26 Nov, 22 minutes',
      'Tue 24 Nov, 48 minutes',
    ],
    recLines: (mainMeeting, sp1, sp2) => [
      `Let us confirm the priority items for ${mainMeeting.toLowerCase()}.`,
      `I will send the updated files to ${sp1} by tomorrow.`,
      `Book the review session with ${sp2} for Thursday.`,
      `Follow up on the pending quote before end of day.`,
    ],
    summaryPoints: (mainProject, sp1, sp2) => [
      `Reviewed key milestones for ${mainProject}.`,
      `Synced handoff dates between ${sp1} and ${sp2}.`,
      `Confirmed next check-in time and owner list.`,
    ],
    recDecisions: (mainGoal, sp3) => [
      `Lock current targets for ${mainGoal}.`,
      `Share weekly summary automatically with ${sp3}.`,
    ],
    peopleCountLabel: (n) => `${n} people`,
    tomorrow11: 'Tomorrow, 11:00',
    karimVoicePreview: 'Karim sent a voice message',
    thanksSoMuch: 'Thanks so much',
    yesterday: 'Yesterday',
    zekyWrote4: 'Zeky wrote 4 tasks from the meeting',
    imOnMyWay: "I'm on my way",
    saturday: 'Saturday',
    q4DaysLeft: 'Q4 · 29 days left',
    dec31: '31 December',
    weeklyReviewsCompleted: 'Weekly reviews completed',
    completedLastMonth: 'Completed last month',
    nov30: '30 November',
    finalChecklistSigned: 'Final checklist signed',
    stageKickoff: 'Kickoff',
    stageRollout: 'Rollout',
    stageSummary: 'Summary',
    stageWrapUp: 'Wrap-up',
    ahmedName: 'Ahmed',
    heyZekyPrefix: 'Hey Zeky, ',
  },
  ar: {
    userNameSuffix: 'زيكي',
    dec: 'ديسمبر',
    nov: 'نوفمبر',
    oct: 'أكتوبر',
    jan: 'يناير',
    withAhmedMona: 'مع أحمد ومنى، ساعة واحدة',
    prepareDeck: 'تجهيز العرض',
    checkPrices: 'مراجعة الأسعار',
    confirmDelivery: 'تأكيد موعد التسليم',
    dueIn3Hours: (sp) => `${sp}، خلال 3 ساعات`,
    verifyLineItems: 'التحقق من البنود',
    attachSheet: 'إرفاق الملف المحدّث',
    lateSinceYesterday: 'متأخرة منذ الأمس',
    reviewFinalDraft: 'مراجعة المسودة النهائية',
    updateNextWeekList: 'تحديث قائمة الأسبوع القادم',
    personal: 'شخصي',
    tomorrow: 'غداً',
    checkSetupChecklist: 'مراجعة قائمة التجهيز',
    reviewDeliverablesNote: 'مراجعة المخرجات الرئيسية وجدول الأسبوع القادم قبل الاعتماد.',
    maadiOffice: 'مكتب المعادي',
    weeklyCheckInNote: 'متابعة أسبوعية للبنود المفتوحة.',
    onlineCall: 'مكالمة أونلاين',
    quickAlignmentNote: 'تنسيق سريع قبل الأسبوع القادم.',
    companyWide: 'على مستوى الشركة',
    allStaff: 'جميع الموظفين',
    scheduledHolidayNote: 'إجازة مجدولة للشركة.',
    yearEndBreakNote: 'عطلة نهاية العام.',
    keyPoints: (title, sp1, sp2) => [
      `مواءمة النطاق والأولويات لـ ${title}.`,
      `تأكيد مواعيد المراحل بين ${sp1} و${sp2}.`,
      `تحديد المسؤولين عن المتابعات المستحقة هذا الأسبوع.`,
    ],
    decisions: (mainProject, sp3) => [
      `المضي قدماً في الخطة المعتمدة لـ ${mainProject}.`,
      `عقد المتابعة القادمة مع ${sp3} يوم الإثنين الساعة 10:00.`,
    ],
    transcript: (title, st1, st3, sp3) => ({
      sp1Text: `لنبدأ ${title} بتحديث الحالة الحالية.`,
      sp2Text: `سننتهي من ${st1} بحلول الغد.`,
      sp3Text: `يرجى إرسال العرض المحدّث إلى ${sp3} قبل الظهر.`,
      sp4Text: `سأتولى ${st3} بمجرد التأكيد.`,
      sp5Text: `ممتاز، نراجع التقدّم صباح الإثنين.`,
    }),
    barLabels: ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'],
    ahmedFull: 'أحمد علي',
    monaFull: 'منى حسن',
    karimFull: 'كريم سامي',
    mainOperations: 'العمليات الرئيسية',
    internalSystems: 'الأنظمة الداخلية',
    meetingDates: [
      'اليوم، 42 دقيقة',
      'أمس، 28 دقيقة',
      'الإثنين 30 نوفمبر، 35 دقيقة',
      'الخميس 26 نوفمبر، 22 دقيقة',
      'الثلاثاء 24 نوفمبر، 48 دقيقة',
    ],
    recLines: (mainMeeting, sp1, sp2) => [
      `لنؤكد البنود ذات الأولوية لـ ${mainMeeting}.`,
      `سأرسل الملفات المحدّثة إلى ${sp1} بحلول الغد.`,
      `احجز جلسة المراجعة مع ${sp2} يوم الخميس.`,
      `متابعة العرض المعلّق قبل نهاية اليوم.`,
    ],
    summaryPoints: (mainProject, sp1, sp2) => [
      `تمت مراجعة المراحل الرئيسية لمشروع ${mainProject}.`,
      `تنسيق مواعيد التسليم بين ${sp1} و${sp2}.`,
      `تأكيد موعد المتابعة القادمة وقائمة المسؤولين.`,
    ],
    recDecisions: (mainGoal, sp3) => [
      `تثبيت المستهدفات الحالية لهدف ${mainGoal}.`,
      `مشاركة الملخص الأسبوعي تلقائياً مع ${sp3}.`,
    ],
    peopleCountLabel: (n) => `${n} أشخاص`,
    tomorrow11: 'غداً، 11:00',
    karimVoicePreview: 'أرسل كريم رسالة صوتية',
    thanksSoMuch: 'شكراً جزيلاً',
    yesterday: 'أمس',
    zekyWrote4: 'كتب زيكي 4 مهام من الاجتماع',
    imOnMyWay: 'أنا في طريقي',
    saturday: 'السبت',
    q4DaysLeft: 'الربع الرابع · متبقي 29 يوماً',
    dec31: '31 ديسمبر',
    weeklyReviewsCompleted: 'المراجعات الأسبوعية المنجزة',
    completedLastMonth: 'مكتمل الشهر الماضي',
    nov30: '30 نوفمبر',
    finalChecklistSigned: 'اعتماد القائمة النهائية',
    stageKickoff: 'الانطلاقة',
    stageRollout: 'الإطلاق',
    stageSummary: 'الملخص',
    stageWrapUp: 'الإغلاق',
    ahmedName: 'أحمد',
    heyZekyPrefix: 'يا زيكي، ',
  },
  fr: {
    userNameSuffix: 'Zeky',
    dec: 'déc.',
    nov: 'nov.',
    oct: 'oct.',
    jan: 'janv.',
    withAhmedMona: 'Avec Ahmed et Mona, 1 heure',
    prepareDeck: 'Préparer la présentation',
    checkPrices: 'Vérifier les tarifs',
    confirmDelivery: 'Confirmer le délai',
    dueIn3Hours: (sp) => `${sp}, dans 3 heures`,
    verifyLineItems: 'Vérifier les lignes',
    attachSheet: 'Joindre le fichier à jour',
    lateSinceYesterday: 'En retard depuis hier',
    reviewFinalDraft: 'Relire la version finale',
    updateNextWeekList: 'Mettre à jour la liste suivante',
    personal: 'Personnel',
    tomorrow: 'Demain',
    checkSetupChecklist: 'Vérifier la liste de mise en place',
    reviewDeliverablesNote: 'Passer en revue les livrables clés et le planning de la semaine prochaine.',
    maadiOffice: 'Bureau de Maadi',
    weeklyCheckInNote: 'Point hebdomadaire sur les sujets ouverts.',
    onlineCall: 'Appel en ligne',
    quickAlignmentNote: 'Alignement rapide avant la semaine prochaine.',
    companyWide: 'Toute l’entreprise',
    allStaff: 'Toute l’équipe',
    scheduledHolidayNote: 'Journée de congé d’entreprise.',
    yearEndBreakNote: 'Congés de fin d’année.',
    keyPoints: (title, sp1, sp2) => [
      `Périmètre et priorités alignés pour ${title.toLowerCase()}.`,
      `Jalons confirmés entre ${sp1} et ${sp2}.`,
      `Responsables assignés pour les suivis de cette semaine.`,
    ],
    decisions: (mainProject, sp3) => [
      `Poursuivre selon le plan validé pour ${mainProject}.`,
      `Planifier le prochain point avec ${sp3} lundi à 10:00.`,
    ],
    transcript: (title, st1, st3, sp3) => ({
      sp1Text: `Commençons ${title.toLowerCase()} par le point d’avancement.`,
      sp2Text: `Nous finaliserons « ${st1.toLowerCase()} » d’ici demain.`,
      sp3Text: `Merci d’envoyer le support à jour à ${sp3} avant midi.`,
      sp4Text: `Je m’occupe de « ${st3.toLowerCase()} » dès confirmation.`,
      sp5Text: `Parfait, on fait le point sur l’avancement lundi matin.`,
    }),
    barLabels: ['D', 'L', 'M', 'M', 'J', 'V', 'S'],
    ahmedFull: 'Ahmed Ali',
    monaFull: 'Mona Hassan',
    karimFull: 'Karim Samy',
    mainOperations: 'Opérations principales',
    internalSystems: 'Systèmes internes',
    meetingDates: [
      'Aujourd’hui, 42 minutes',
      'Hier, 28 minutes',
      'Lun 30 nov., 35 minutes',
      'Jeu 26 nov., 22 minutes',
      'Mar 24 nov., 48 minutes',
    ],
    recLines: (mainMeeting, sp1, sp2) => [
      `Confirmons les points prioritaires pour ${mainMeeting.toLowerCase()}.`,
      `J’enverrai les fichiers à jour à ${sp1} d’ici demain.`,
      `Planifiez le point de revue avec ${sp2} pour jeudi.`,
      `Relancez l’offre en attente avant la fin de journée.`,
    ],
    summaryPoints: (mainProject, sp1, sp2) => [
      `Revue des jalons clés pour ${mainProject}.`,
      `Synchronisation des dates entre ${sp1} et ${sp2}.`,
      `Confirmation du prochain point et des responsables.`,
    ],
    recDecisions: (mainGoal, sp3) => [
      `Figer les objectifs actuels pour ${mainGoal}.`,
      `Partager automatiquement le résumé hebdomadaire avec ${sp3}.`,
    ],
    peopleCountLabel: (n) => `${n} personnes`,
    tomorrow11: 'Demain, 11:00',
    karimVoicePreview: 'Karim a envoyé un message vocal',
    thanksSoMuch: 'Merci beaucoup',
    yesterday: 'Hier',
    zekyWrote4: 'Zeky a créé 4 tâches depuis la réunion',
    imOnMyWay: 'Je suis en route',
    saturday: 'Samedi',
    q4DaysLeft: 'T4 · 29 jours restants',
    dec31: '31 décembre',
    weeklyReviewsCompleted: 'Revues hebdomadaires terminées',
    completedLastMonth: 'Terminé le mois dernier',
    nov30: '30 novembre',
    finalChecklistSigned: 'Liste finale validée',
    stageKickoff: 'Lancement',
    stageRollout: 'Déploiement',
    stageSummary: 'Bilan',
    stageWrapUp: 'Clôture',
    ahmedName: 'Ahmed',
    heyZekyPrefix: 'Dis Zeky, ',
  },
  es: {
    userNameSuffix: 'Zeky',
    dec: 'dic',
    nov: 'nov',
    oct: 'oct',
    jan: 'ene',
    withAhmedMona: 'Con Ahmed y Mona, 1 hora',
    prepareDeck: 'Preparar la presentación',
    checkPrices: 'Revisar los precios',
    confirmDelivery: 'Confirmar fecha de entrega',
    dueIn3Hours: (sp) => `${sp}, vence en 3 horas`,
    verifyLineItems: 'Verificar partidas',
    attachSheet: 'Adjuntar archivo actualizado',
    lateSinceYesterday: 'Atrasada desde ayer',
    reviewFinalDraft: 'Revisar borrador final',
    updateNextWeekList: 'Actualizar lista de la próxima semana',
    personal: 'Personal',
    tomorrow: 'Mañana',
    checkSetupChecklist: 'Revisar lista de preparación',
    reviewDeliverablesNote: 'Revisar entregables clave y agenda de la próxima semana antes de aprobar.',
    maadiOffice: 'Oficina de Maadi',
    weeklyCheckInNote: 'Seguimiento semanal de temas abiertos.',
    onlineCall: 'Llamada en línea',
    quickAlignmentNote: 'Alineación rápida antes de la próxima semana.',
    companyWide: 'Toda la empresa',
    allStaff: 'Todo el equipo',
    scheduledHolidayNote: 'Feriado programado de la empresa.',
    yearEndBreakNote: 'Receso de fin de año.',
    keyPoints: (title, sp1, sp2) => [
      `Alcance y prioridades alineadas para ${title.toLowerCase()}.`,
      `Hitos de cronograma confirmados entre ${sp1} y ${sp2}.`,
      `Responsables asignados para los seguimientos de esta semana.`,
    ],
    decisions: (mainProject, sp3) => [
      `Avanzar con el plan aprobado para ${mainProject}.`,
      `Hacer el próximo seguimiento con ${sp3} el lunes a las 10:00.`,
    ],
    transcript: (title, st1, st3, sp3) => ({
      sp1Text: `Empecemos ${title.toLowerCase()} con el estado actual.`,
      sp2Text: `Finalizaremos ${st1.toLowerCase()} para mañana.`,
      sp3Text: `Por favor envíen la presentación actualizada a ${sp3} antes del mediodía.`,
      sp4Text: `Puedo encargarme de ${st3.toLowerCase()} apenas se confirme.`,
      sp5Text: `Genial, revisamos el avance el lunes por la mañana.`,
    }),
    barLabels: ['D', 'L', 'M', 'X', 'J', 'V', 'S'],
    ahmedFull: 'Ahmed Ali',
    monaFull: 'Mona Hassan',
    karimFull: 'Karim Samy',
    mainOperations: 'Operaciones principales',
    internalSystems: 'Sistemas internos',
    meetingDates: [
      'Hoy, 42 minutos',
      'Ayer, 28 minutos',
      'Lun 30 nov, 35 minutos',
      'Jue 26 nov, 22 minutos',
      'Mar 24 nov, 48 minutos',
    ],
    recLines: (mainMeeting, sp1, sp2) => [
      `Confirmemos los puntos prioritarios para ${mainMeeting.toLowerCase()}.`,
      `Enviaré los archivos actualizados a ${sp1} para mañana.`,
      `Reserva la sesión de revisión con ${sp2} el jueves.`,
      `Haz seguimiento a la oferta pendiente antes del cierre.`,
    ],
    summaryPoints: (mainProject, sp1, sp2) => [
      `Revisión de hitos clave para ${mainProject}.`,
      `Sincronización de entregas entre ${sp1} y ${sp2}.`,
      `Confirmación del próximo control y responsables.`,
    ],
    recDecisions: (mainGoal, sp3) => [
      `Fijar las metas actuales para ${mainGoal}.`,
      `Compartir el resumen semanal automáticamente con ${sp3}.`,
    ],
    peopleCountLabel: (n) => `${n} personas`,
    tomorrow11: 'Mañana, 11:00',
    karimVoicePreview: 'Karim envió un mensaje de voz',
    thanksSoMuch: 'Muchas gracias',
    yesterday: 'Ayer',
    zekyWrote4: 'Zeky creó 4 tareas de la reunión',
    imOnMyWay: 'Voy en camino',
    saturday: 'Sábado',
    q4DaysLeft: 'T4 · quedan 29 días',
    dec31: '31 de diciembre',
    weeklyReviewsCompleted: 'Revisiones semanales completadas',
    completedLastMonth: 'Completado el mes pasado',
    nov30: '30 de noviembre',
    finalChecklistSigned: 'Lista final firmada',
    stageKickoff: 'Inicio',
    stageRollout: 'Despliegue',
    stageSummary: 'Resumen',
    stageWrapUp: 'Cierre',
    ahmedName: 'Ahmed',
    heyZekyPrefix: 'Oye Zeky, ',
  },
};

export function buildPackFromSeed(s: PackSeedInput, locale: PackLocale = 'en'): ContentPack {
  const c = BUILDER_COPY[locale] ?? BUILDER_COPY.en;
  const isAr = locale === 'ar';
  const [sp1, sp2, sp3] = s.spaces;
  const userName = `${s.short} ${c.userNameSuffix}`;
  const userEmail = s.userEmailOverride ?? `sara@${s.emailDomain}`;
  const mainMeetingId = 'm-1';

  const makeStage = (
    idx: number,
    title: string,
    dateRange: string,
    startLabel: string,
    endLabel: string,
    owner: string,
    startDay: number,
    spanDays: number,
    archivedDone: number,
    archivedTotal: number
  ): PackProjectStage => ({
    id: `st-${idx + 1}`,
    title,
    dateRange,
    startLabel,
    endLabel,
    owner,
    startDay,
    spanDays,
    archivedDone,
    archivedTotal,
  });

  const dec = c.dec;
  const nov = c.nov;
  const oct = c.oct;
  const jan = c.jan;

  const stages: PackProjectStage[] = [
    makeStage(0, s.stages[0], `1 - 4 ${dec}`, `1 ${dec}`, `4 ${dec}`, 'Ahmed', 1, 5, 2, 2),
    makeStage(1, s.stages[1], `4 - 8 ${dec}`, `4 ${dec}`, `8 ${dec}`, 'Mona', 4, 5, 2, 2),
    makeStage(2, s.stages[2], `8 - 14 ${dec}`, `8 ${dec}`, `14 ${dec}`, 'Mona', 8, 7, 1, 2),
    makeStage(3, s.stages[3], `14 - 20 ${dec}`, `14 ${dec}`, `20 ${dec}`, 'Karim', 14, 6, 0, 1),
    makeStage(4, s.stages[4], `20 - 24 ${dec}`, `20 ${dec}`, `24 ${dec}`, 'You', 20, 5, 0, 1),
  ];

  // Real seeded tasks (20+ real tasks: Nov 30 .. Dec 6 + null, all 5 stages have 4 tasks each)
  const tasks: PackTask[] = [
    // Today (6 tasks shown on Tasks › Today & Timeline)
    {
      id: 't-main',
      title: s.mainMeeting,
      subLabel: c.withAhmedMona,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-1',
      goalId: 'g-1',
      boardColumn: 'doing',
      dateKey: '2026-12-02',
      time: '11:00',
      durationMin: 60,
      assignee: 'You',
      tone: 'blue',
      done: false,
      hasVoiceNote: true,
      voiceNoteTime: '08:42',
      reminder: '15 minutes before',
      repeat: 'Never',
      steps: [
        { id: 'step-1', title: c.prepareDeck, done: true },
        { id: 'step-2', title: c.checkPrices, done: false },
      ],
    },
    {
      id: 't-done-morning',
      title: s.doneMorningTask,
      subLabel: 'Done',
      spaceId: 'sp-2',
      projectId: 'p-1',
      stageId: 'st-1',
      goalId: 'g-1',
      boardColumn: 'done',
      dateKey: '2026-12-02',
      time: '09:10',
      durationMin: 30,
      assignee: 'You',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [{ id: 'dm-1', title: c.confirmDelivery, done: true }],
    },
    {
      id: 't-quote',
      title: s.amberQuoteTask,
      subLabel: c.dueIn3Hours(sp2),
      spaceId: 'sp-2',
      projectId: 'p-1',
      stageId: 'st-2',
      goalId: 'g-1',
      boardColumn: 'doing',
      dateKey: '2026-12-02',
      time: '13:30',
      durationMin: 45,
      assignee: 'Ahmed',
      tone: 'amber',
      done: false,
      reminder: '15 minutes before',
      repeat: 'Never',
      steps: [
        { id: 'q-1', title: c.verifyLineItems, done: true },
        { id: 'q-2', title: c.attachSheet, done: false },
      ],
    },
    {
      id: 't-overdue',
      title: s.redOverdueTask,
      subLabel: c.lateSinceYesterday,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-3',
      goalId: 'g-1',
      boardColumn: 'todo',
      dateKey: '2026-12-01', // Before NOW (2026-12-02 10:20) -> Overdue 1 live!
      time: '16:00',
      durationMin: 30,
      assignee: 'Ahmed',
      tone: 'red',
      done: false,
      reminder: '15 minutes before',
      repeat: 'Never',
      steps: [{ id: 'ov-1', title: c.reviewFinalDraft, done: false }],
    },
    {
      id: 't-plan',
      title: s.lavenderPlanTask,
      subLabel: sp1,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-2',
      goalId: 'g-2',
      boardColumn: 'todo',
      dateKey: '2026-12-02',
      time: '17:30',
      durationMin: 45,
      assignee: 'Mona',
      tone: 'lavender',
      done: false,
      reminder: '1 hour before',
      repeat: 'Weekly',
      steps: [{ id: 'pl-1', title: c.updateNextWeekList, done: false }],
    },
    {
      id: 't-personal',
      title: s.personalTask,
      subLabel: c.personal,
      spaceId: 'personal',
      dateKey: null,
      time: null,
      assignee: 'You',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    // Upcoming tasks across Dec 3..Dec 6
    {
      id: 't-shoot',
      title: s.shootTask,
      subLabel: c.tomorrow,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-4',
      boardColumn: 'todo',
      dateKey: '2026-12-03',
      time: '10:00',
      durationMin: 60,
      assignee: 'Karim',
      tone: 'blue',
      done: false,
      reminder: '1 hour before',
      repeat: 'Never',
      steps: [{ id: 'sh-1', title: c.checkSetupChecklist, done: false }],
    },
    {
      id: 't-up-1',
      title: s.upcoming1,
      subLabel: sp1,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-3',
      boardColumn: 'doing',
      dateKey: '2026-12-03',
      time: '15:00',
      assignee: 'Mona',
      tone: 'lavender',
      done: false,
      reminder: '15 minutes before',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-up-2',
      title: s.upcoming2,
      subLabel: sp2,
      spaceId: 'sp-2',
      projectId: 'p-1',
      stageId: 'st-4',
      boardColumn: 'todo',
      dateKey: '2026-12-04',
      time: '11:30',
      assignee: 'Nour',
      tone: 'amber',
      done: false,
      reminder: '15 minutes before',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-up-3',
      title: s.upcoming3,
      subLabel: sp3,
      spaceId: 'sp-3',
      projectId: 'p-1',
      stageId: 'st-5',
      boardColumn: 'todo',
      dateKey: '2026-12-05',
      time: '12:00',
      assignee: 'Omar',
      tone: 'lavender',
      done: false,
      reminder: '1 day before',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-up-4',
      title: s.upcoming4,
      subLabel: sp1,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-5',
      boardColumn: 'todo',
      dateKey: '2026-12-06',
      time: '14:00',
      assignee: 'You',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    // Done tasks across Nov 30 & Dec 1 (so every strip day has >= 1 item & Done >= 4)
    {
      id: 't-done-2',
      title: s.stageTasks[0][0],
      subLabel: 'Done',
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-1',
      boardColumn: 'done',
      dateKey: '2026-11-30',
      time: '10:00',
      assignee: 'Ahmed',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-done-3',
      title: s.stageTasks[0][1],
      subLabel: 'Done',
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-1',
      boardColumn: 'done',
      dateKey: '2026-11-30',
      time: '14:00',
      assignee: 'Mona',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-done-4',
      title: s.stageTasks[1][0],
      subLabel: 'Done',
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-2',
      boardColumn: 'done',
      dateKey: '2026-12-01',
      time: '11:00',
      assignee: 'Mona',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-done-5',
      title: s.stageTasks[1][1],
      subLabel: 'Done',
      spaceId: 'sp-2',
      projectId: 'p-1',
      stageId: 'st-2',
      boardColumn: 'done',
      dateKey: '2026-12-01',
      time: '15:30',
      assignee: 'Karim',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    // Extra stage tasks so Stage 3, 4, 5 each have 3–5 real tasks
    {
      id: 't-st3-1',
      title: s.stageTasks[2][0],
      subLabel: sp1,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-3',
      boardColumn: 'todo',
      dateKey: '2026-12-08',
      time: '10:30',
      assignee: 'Mona',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-st3-2',
      title: s.stageTasks[2][1],
      subLabel: 'Done',
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-3',
      boardColumn: 'done',
      dateKey: '2026-12-09',
      time: '13:00',
      assignee: 'Ahmed',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-st4-1',
      title: s.stageTasks[3][0],
      subLabel: sp2,
      spaceId: 'sp-2',
      projectId: 'p-1',
      stageId: 'st-4',
      boardColumn: 'todo',
      dateKey: '2026-12-14',
      time: '10:00',
      assignee: 'Karim',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-st4-2',
      title: s.stageTasks[3][1],
      subLabel: sp1,
      spaceId: 'sp-1',
      projectId: 'p-1',
      stageId: 'st-4',
      boardColumn: 'todo',
      dateKey: '2026-12-15',
      time: '12:00',
      assignee: 'Nour',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-st5-1',
      title: s.stageTasks[4][0],
      subLabel: sp3,
      spaceId: 'sp-3',
      projectId: 'p-1',
      stageId: 'st-5',
      boardColumn: 'todo',
      dateKey: '2026-12-20',
      time: '11:00',
      assignee: 'Omar',
      tone: 'lavender',
      done: false,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
    {
      id: 't-st5-2',
      title: s.stageTasks[4][1],
      subLabel: sp3,
      spaceId: 'sp-3',
      projectId: 'p-1',
      stageId: 'st-5',
      boardColumn: 'done',
      dateKey: '2026-12-21',
      time: '15:00',
      assignee: 'You',
      tone: 'gray',
      done: true,
      reminder: 'Never',
      repeat: 'Never',
      steps: [],
    },
  ];

  // Compute space archived offsets so initial numbers match 12/20, 5/14, 5/6
  const sp1RealDone = tasks.filter((t) => t.spaceId === 'sp-1' && t.done).length;
  const sp1RealTotal = tasks.filter((t) => t.spaceId === 'sp-1').length;
  const sp2RealDone = tasks.filter((t) => t.spaceId === 'sp-2' && t.done).length;
  const sp2RealTotal = tasks.filter((t) => t.spaceId === 'sp-2').length;
  const sp3RealDone = tasks.filter((t) => t.spaceId === 'sp-3' && t.done).length;
  const sp3RealTotal = tasks.filter((t) => t.spaceId === 'sp-3').length;

  const events = [
    {
      id: 'ev-main',
      title: s.mainMeeting,
      dateKey: '2026-12-02',
      startTime: '11:00',
      endTime: '12:00',
      place: s.mainMeetingPlace,
      people: 'Ahmed, Mona',
      reminder: '15 minutes before',
      calendar: 'work' as const,
      notes: c.reviewDeliverablesNote,
      spaceId: 'sp-1',
      isMainMeeting: true,
    },
    {
      id: 'ev-2',
      title: s.meetings[1],
      dateKey: '2026-12-03',
      startTime: '10:00',
      endTime: '10:45',
      place: c.maadiOffice,
      people: 'Ahmed, Karim',
      reminder: '15 minutes before',
      calendar: 'work' as const,
      notes: c.weeklyCheckInNote,
      spaceId: 'sp-2',
    },
    {
      id: 'ev-3',
      title: s.meetings[2],
      dateKey: '2026-12-05',
      startTime: '14:00',
      endTime: '15:00',
      place: c.onlineCall,
      people: 'Mona, Nour',
      reminder: '1 hour before',
      calendar: 'personal' as const,
      notes: c.quickAlignmentNote,
      spaceId: 'sp-1',
    },
    {
      id: 'ev-hol-1',
      title: s.holiday1,
      dateKey: '2026-12-12',
      startTime: '09:00',
      endTime: '17:00',
      place: c.companyWide,
      people: c.allStaff,
      reminder: '1 day before',
      calendar: 'holidays' as const,
      notes: c.scheduledHolidayNote,
      spaceId: 'sp-3',
    },
    {
      id: 'ev-hol-2',
      title: s.holiday2,
      dateKey: '2026-12-25',
      startTime: '09:00',
      endTime: '17:00',
      place: c.companyWide,
      people: c.allStaff,
      reminder: '1 day before',
      calendar: 'holidays' as const,
      notes: c.yearEndBreakNote,
      spaceId: 'sp-3',
    },
  ];

  const makeMeeting = (
    idx: number,
    title: string,
    dateLabel: string,
    durationMin: number,
    group: 'this-week' | 'last-week'
  ) => {
    const tr = c.transcript(title, s.stageTasks[1][0], s.stageTasks[3][0], sp3);
    return {
      id: idx === 0 ? mainMeetingId : `m-${idx + 1}`,
      title,
      dateLabel,
      durationMin,
      group,
      attendees: ['You', 'Ahmed', 'Mona', 'Karim'],
      keyPoints: c.keyPoints(title, sp1, sp2),
      decisions: c.decisions(s.mainProject, sp3),
      suggestedTasks: [
        { id: `${idx}-st-1`, title: s.stageTasks[0][0], assignee: 'You', dateLabel: 'Tomorrow', selected: true },
        { id: `${idx}-st-2`, title: s.stageTasks[1][0], assignee: 'Mona', dateLabel: 'Thu 3 Dec', selected: true },
        { id: `${idx}-st-3`, title: s.stageTasks[2][0], assignee: 'Ahmed', dateLabel: 'Fri 4 Dec', selected: true },
        { id: `${idx}-st-4`, title: s.stageTasks[3][0], assignee: 'Karim', dateLabel: 'Sat 5 Dec', selected: true },
        { id: `${idx}-st-5`, title: s.stageTasks[4][0], assignee: 'Nour', dateLabel: 'Next week', selected: false },
      ],
      transcript: [
        { id: `${idx}-tr-1`, speaker: 'Ahmed', time: '00:18', text: tr.sp1Text },
        { id: `${idx}-tr-2`, speaker: 'Mona', time: '01:05', text: tr.sp2Text, isTask: true, checked: true },
        { id: `${idx}-tr-3`, speaker: 'You', time: '02:14', text: tr.sp3Text, isTask: true, checked: true },
        { id: `${idx}-tr-4`, speaker: 'Karim', time: '03:40', text: tr.sp4Text },
        { id: `${idx}-tr-5`, speaker: 'Ahmed', time: '04:22', text: tr.sp5Text },
      ],
    };
  };

  const barLabels = c.barLabels;
  const ahmedFull = c.ahmedFull;
  const monaFull = c.monaFull;

  const dashboard: Record<'This week' | 'Month' | '3 months', PackDashboardDataset> =
    s.dashboardOverride ?? {
      'This week': {
        tasksDone: 48,
        onTimePct: 86,
        overdue: 3,
        meetingsRecorded: 5,
        bars: [
          { label: barLabels[0], pct: 38, active: false },
          { label: barLabels[1], pct: 58, active: false },
          { label: barLabels[2], pct: 46, active: false },
          { label: barLabels[3], pct: 92, active: true },
          { label: barLabels[4], pct: 64, active: false },
          { label: barLabels[5], pct: 36, active: false },
          { label: barLabels[6], pct: 28, active: false },
        ],
        team: [
          { id: 'ahmed', name: ahmedFull, done: 14 },
          { id: 'sara', name: userName, done: 12 },
          { id: 'mona', name: monaFull, done: 9 },
        ],
      },
      Month: {
        tasksDone: 186,
        onTimePct: 91,
        overdue: 6,
        meetingsRecorded: 18,
        bars: [
          { label: barLabels[0], pct: 54, active: false },
          { label: barLabels[1], pct: 72, active: false },
          { label: barLabels[2], pct: 80, active: false },
          { label: barLabels[3], pct: 96, active: true },
          { label: barLabels[4], pct: 68, active: false },
          { label: barLabels[5], pct: 48, active: false },
          { label: barLabels[6], pct: 42, active: false },
        ],
        team: [
          { id: 'ahmed', name: ahmedFull, done: 52 },
          { id: 'sara', name: userName, done: 46 },
          { id: 'mona', name: monaFull, done: 39 },
        ],
      },
      '3 months': {
        tasksDone: 524,
        onTimePct: 88,
        overdue: 9,
        meetingsRecorded: 51,
        bars: [
          { label: barLabels[0], pct: 62, active: false },
          { label: barLabels[1], pct: 75, active: false },
          { label: barLabels[2], pct: 70, active: false },
          { label: barLabels[3], pct: 88, active: true },
          { label: barLabels[4], pct: 78, active: false },
          { label: barLabels[5], pct: 58, active: false },
          { label: barLabels[6], pct: 50, active: false },
        ],
        team: [
          { id: 'ahmed', name: ahmedFull, done: 148 },
          { id: 'sara', name: userName, done: 132 },
          { id: 'mona', name: monaFull, done: 118 },
        ],
      },
    };

  const recTexts = c.recLines(s.mainMeeting, sp1, sp2);

  return {
    id: s.id,
    short: s.short,
    company: s.company,
    marketingName: s.marketingName,
    softwareName: s.softwareName,
    userName,
    userRole: s.userRole,
    emailDomain: s.emailDomain,
    userEmail,
    userPhone: s.phoneNumber,
    inviteLink: `zeky.app/j/${s.inviteCode}`,
    spaces: [
      {
        id: 'sp-1',
        name: sp1,
        peopleCount: 8,
        kind: 'Work team',
        archivedDone: Math.max(0, 12 - sp1RealDone),
        archivedTotal: Math.max(0, 20 - sp1RealTotal),
        linkJoin: true,
      },
      {
        id: 'sp-2',
        name: sp2,
        peopleCount: 5,
        kind: 'Work team',
        archivedDone: Math.max(0, 5 - sp2RealDone),
        archivedTotal: Math.max(0, 14 - sp2RealTotal),
        linkJoin: true,
      },
      {
        id: 'sp-3',
        name: sp3,
        peopleCount: 3,
        kind: 'Work team',
        archivedDone: Math.max(0, 5 - sp3RealDone),
        archivedTotal: Math.max(0, 6 - sp3RealTotal),
        linkJoin: false,
      },
    ],
    joinPreview: {
      name: s.joinPreviewName,
      peopleCount: 4,
      kind: 'Work team',
    },
    personalArchivedCount: 6, // + 1 real personal task = 7 tasks
    divisions: [
      { id: 'div-1', name: s.marketingName, members: 14, subtitle: c.mainOperations },
      { id: 'div-2', name: s.softwareName, members: 8, subtitle: c.internalSystems },
    ],
    tasks,
    events,
    meetings: [
      makeMeeting(0, s.meetings[0], c.meetingDates[0], 42, 'this-week'),
      makeMeeting(1, s.meetings[1], c.meetingDates[1], 28, 'this-week'),
      makeMeeting(2, s.meetings[2], c.meetingDates[2], 35, 'this-week'),
      makeMeeting(3, s.meetings[3], c.meetingDates[3], 22, 'last-week'),
      makeMeeting(4, s.meetings[4], c.meetingDates[4], 48, 'last-week'),
    ],
    recordingScript: {
      defaultTitle: s.mainMeeting,
      lines: [
        { id: 'rec-1', speaker: 'Ahmed', time: '00:04', text: recTexts[0] },
        { id: 'rec-2', speaker: 'Mona', time: '00:08', text: recTexts[1], isTask: true, checked: true },
        { id: 'rec-3', speaker: 'Karim', time: '00:12', text: recTexts[2], isTask: true, checked: true },
        { id: 'rec-4', speaker: 'You', time: '00:16', text: recTexts[3], isTask: true, checked: true },
      ],
      summaryPoints: c.summaryPoints(s.mainProject, sp1, sp2),
      decisions: c.recDecisions(s.mainGoal, sp3),
      suggestedTasks: [
        { id: 'rs-1', title: s.stageTasks[0][0], assignee: 'You', dateLabel: 'Tomorrow', selected: true },
        { id: 'rs-2', title: s.stageTasks[1][0], assignee: 'Mona', dateLabel: 'Thu 3 Dec', selected: true },
        { id: 'rs-3', title: s.stageTasks[2][0], assignee: 'Ahmed', dateLabel: 'Fri 4 Dec', selected: true },
        { id: 'rs-4', title: s.stageTasks[3][0], assignee: 'Karim', dateLabel: 'Sat 5 Dec', selected: true },
        { id: 'rs-5', title: s.stageTasks[4][0], assignee: 'Nour', dateLabel: 'Next week', selected: false },
      ],
    },
    chats: [
      {
        id: 'ch-sp1',
        name: sp1,
        kind: 'space',
        participantsLabel: c.peopleCountLabel(8),
        preview: s.chatPreview1,
        timeLabel: '10:42',
        lastTimestamp: 600,
        unread: 3,
        isMainChannel: true,
        messages: [
          { id: 'cm-1', sender: 'Mona', isSelf: false, text: s.chatMsg1, time: '10:36' },
          { id: 'cm-2', sender: 'Ahmed', isSelf: false, voiceDuration: '0:12', time: '10:38' },
          {
            id: 'cm-3',
            sender: 'Zeky',
            isSelf: false,
            heardTask: {
              title: s.chatHeardTaskTitle,
              meta: c.tomorrow11,
              dateKey: '2026-12-03',
              time: '11:00',
              assignee: 'Ahmed',
              added: false,
            },
          },
          { id: 'cm-4', sender: 'You', isSelf: true, text: s.chatMsg2, time: '10:41' },
        ],
        scriptedReplies: s.chatReplies,
      },
      {
        id: 'ch-ahmed',
        name: ahmedFull,
        kind: 'direct',
        preview: s.chatPreview2,
        timeLabel: '10:15',
        lastTimestamp: 500,
        unread: 1,
        isCallThread: true,
        messages: [
          { id: 'ca-1', sender: 'Ahmed', isSelf: false, text: s.chatPreview2, time: '10:15' },
        ],
        scriptedReplies: s.chatReplies,
      },
      {
        id: 'ch-sp2',
        name: sp2,
        kind: 'space',
        participantsLabel: c.peopleCountLabel(5),
        preview: c.karimVoicePreview,
        timeLabel: '9:50',
        lastTimestamp: 400,
        unread: 0,
        messages: [
          { id: 'cs-1', sender: 'Karim', isSelf: false, voiceDuration: '0:09', time: '09:50' },
        ],
        scriptedReplies: s.chatReplies,
      },
      {
        id: 'ch-mona',
        name: monaFull,
        kind: 'direct',
        preview: c.thanksSoMuch,
        timeLabel: c.yesterday,
        lastTimestamp: 300,
        unread: 0,
        messages: [
          { id: 'cmo-1', sender: 'Mona', isSelf: false, text: c.thanksSoMuch, time: '16:20' },
        ],
        scriptedReplies: s.chatReplies,
      },
      {
        id: 'ch-sp3',
        name: sp3,
        kind: 'space',
        participantsLabel: c.peopleCountLabel(3),
        preview: c.zekyWrote4,
        timeLabel: c.yesterday,
        lastTimestamp: 200,
        unread: 0,
        messages: [
          {
            id: 'cmg-1',
            sender: 'Omar',
            isSelf: false,
            text: c.zekyWrote4,
            time: '14:10',
          },
        ],
        scriptedReplies: s.chatReplies,
      },
      {
        id: 'ch-karim',
        name: c.karimFull,
        kind: 'direct',
        preview: c.imOnMyWay,
        timeLabel: c.saturday,
        lastTimestamp: 100,
        unread: 0,
        messages: [
          { id: 'ck-1', sender: 'Karim', isSelf: false, text: c.imOnMyWay, time: '11:05' },
        ],
        scriptedReplies: s.chatReplies,
      },
    ],
    goals: [
      {
        id: 'g-1',
        title: s.mainGoal,
        subtitle: c.q4DaysLeft,
        owner: 'You',
        measure: 'Percentage',
        dueDate: c.dec31,
        status: 'active',
        archivedDone: 5,
        archivedTotal: 10,
        keyResults: [
          { id: 'kr-1', label: s.mainGoalKr1.label, current: s.mainGoalKr1.current, target: s.mainGoalKr1.target },
          { id: 'kr-2', label: s.mainGoalKr2.label, current: s.mainGoalKr2.current, target: s.mainGoalKr2.target },
        ],
        linkedTaskIds: ['t-main', 't-done-morning', 't-quote', 't-overdue'],
      },
      {
        id: 'g-2',
        title: s.secondGoal,
        subtitle: c.q4DaysLeft,
        owner: 'Mona',
        measure: 'Tasks done',
        dueDate: c.dec31,
        status: 'active',
        archivedDone: 4,
        archivedTotal: 10,
        keyResults: [
          { id: 'kr-3', label: c.weeklyReviewsCompleted, current: 3, target: 6 },
        ],
        linkedTaskIds: ['t-plan'],
      },
      {
        id: 'g-3',
        title: s.doneGoal,
        subtitle: c.completedLastMonth,
        owner: 'Ahmed',
        measure: 'Percentage',
        dueDate: c.nov30,
        status: 'done',
        archivedDone: 8,
        archivedTotal: 8,
        keyResults: [
          { id: 'kr-4', label: c.finalChecklistSigned, current: 10, target: 10 },
        ],
        linkedTaskIds: [],
      },
    ],
    projects: [
      {
        id: 'p-1',
        title: s.mainProject,
        spaceId: 'sp-1',
        dueDate: `24 ${dec}`,
        peopleCount: 6,
        status: 'active',
        stages,
      },
      {
        id: 'p-2',
        title: s.secondProject,
        spaceId: 'sp-2',
        dueDate: `15 ${jan}`,
        peopleCount: 4,
        status: 'active',
        stages: [
          makeStage(10, c.stageKickoff, `1 - 5 ${dec}`, `1 ${dec}`, `5 ${dec}`, 'Ahmed', 1, 5, 1, 2),
          makeStage(11, c.stageRollout, `6 - 15 ${dec}`, `6 ${dec}`, `15 ${dec}`, 'Mona', 6, 9, 0, 2),
        ],
      },
      {
        id: 'p-3',
        title: s.doneProject,
        spaceId: 'sp-3',
        dueDate: `20 ${nov}`,
        peopleCount: 5,
        status: 'done',
        stages: [
          makeStage(20, c.stageSummary, `1 - 10 ${nov}`, `1 ${nov}`, `10 ${nov}`, 'You', 1, 10, 4, 4),
        ],
      },
      {
        id: 'p-4',
        title: s.archiveProject,
        spaceId: 'sp-1',
        dueDate: `10 ${oct}`,
        peopleCount: 3,
        status: 'archive',
        stages: [
          makeStage(30, c.stageWrapUp, `1 - 10 ${oct}`, `1 ${oct}`, `10 ${oct}`, 'Karim', 1, 10, 3, 3),
        ],
      },
    ],
    voiceCommand: {
      firstPart: s.voiceFirstPart,
      secondPart: s.voiceSecondPart,
      chips: [s.voiceChip1, c.ahmedName],
      draftTasks: [
        {
          id: 'vt-1',
          title: s.voiceTask1Title,
          dateKey: '2026-12-03',
          dayLabel: 'Tomorrow',
          time: '11:00',
          assignee: 'You',
          spaceId: 'sp-1',
          checked: false,
        },
        {
          id: 'vt-2',
          title: s.voiceTask2Title,
          dateKey: '2026-12-02',
          dayLabel: 'Today',
          time: '17:00',
          assignee: 'Ahmed',
          spaceId: 'sp-1',
          checked: false,
        },
      ],
      lockText: isAr
        ? `${c.heyZekyPrefix}${s.voiceFirstPart.replace(/[،,]$/, '')}`
        : `${c.heyZekyPrefix}${s.voiceFirstPart.charAt(0).toLowerCase()}${s.voiceFirstPart.slice(1).replace(/,$/, '')}`,
    },
    sheetPlaceholders: s.placeholders,
    dashboard,
  };
}
