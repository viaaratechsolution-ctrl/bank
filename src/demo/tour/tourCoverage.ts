import { CoverageRow, TourInventoryItem, TourStepConfig } from './tourTypes';

/**
 * Complete audit inventory of EVERY interactive element and stateful region
 * across the Banks demo components (Header, Bottom Nav, 7 screens, and Toast).
 * Verified directly against DemoHeader, DemoBottomNav, HomeScreen, TasksScreen,
 * TaskDetailScreen, CreateTaskScreen, MyTaskScreen, TeamChatScreen,
 * PerformanceScreen, and DeviceFrame.
 */
export const TOUR_INVENTORY: TourInventoryItem[] = [
  // Header (DemoHeader.tsx)
  {
    id: 'header.avatar',
    screen: 'header',
    label: { ar: 'شعار ومساحة عمل البنك في الهيدر', en: 'Workspace avatar & title in header' },
  },
  {
    id: 'header.back-btn',
    screen: 'header',
    label: { ar: 'زر الرجوع في الهيدر', en: 'Header back arrow button' },
  },
  {
    id: 'header.sync-btn',
    screen: 'header',
    label: { ar: 'زر تحديث ومزامنة البيانات', en: 'Header sync / refresh button' },
  },
  {
    id: 'header.bell-btn',
    screen: 'header',
    label: { ar: 'جرس الإشعارات وشارة التنبيهات', en: 'Notification bell button & unread dot' },
  },
  {
    id: 'header.notif-dropdown',
    screen: 'header',
    label: { ar: 'قائمة الإشعارات المنسدلة', en: 'Notifications dropdown panel' },
  },
  {
    id: 'header.notif-item',
    screen: 'header',
    label: { ar: 'فتح تنبيه من قائمة الإشعارات', en: 'Notification item click (opens linked task)' },
  },
  {
    id: 'header.notif-mark-read',
    screen: 'header',
    label: { ar: 'زر تحديد الكل كمقروء', en: 'Mark all notifications as read button' },
  },
  {
    id: 'header.execute-btn',
    screen: 'header',
    label: { ar: 'زر «تنفيذ» في هيدر تفاصيل المهمة', en: 'Header Execute shortcut on Task Details' },
  },

  // Bottom Navigation (DemoBottomNav.tsx)
  {
    id: 'nav.home',
    screen: 'bottom-nav',
    label: { ar: 'تبويب الرئيسية السفلي', en: 'Bottom nav: Home' },
  },
  {
    id: 'nav.tasks',
    screen: 'bottom-nav',
    label: { ar: 'تبويب المهام السفلي', en: 'Bottom nav: Tasks' },
  },
  {
    id: 'nav.chat',
    screen: 'bottom-nav',
    label: { ar: 'تبويب المحادثة السفلي مع شارة غير المقروء', en: 'Bottom nav: Chat with unread badge' },
  },
  {
    id: 'nav.performance',
    screen: 'bottom-nav',
    label: { ar: 'تبويب الأداء السفلي', en: 'Bottom nav: Performance' },
  },

  // HomeScreen.tsx
  {
    id: 'home.period.all',
    screen: 'home',
    label: { ar: 'فلتر الفترة: الكل', en: 'Period chip: All Time' },
  },
  {
    id: 'home.period.today',
    screen: 'home',
    label: { ar: 'فلتر الفترة: اليوم', en: 'Period chip: Today' },
  },
  {
    id: 'home.period.week',
    screen: 'home',
    label: { ar: 'فلتر الفترة: هذا الأسبوع', en: 'Period chip: This Week' },
  },
  {
    id: 'home.period.month',
    screen: 'home',
    label: { ar: 'فلتر الفترة: هذا الشهر', en: 'Period chip: This Month' },
  },
  {
    id: 'home.more-btn',
    screen: 'home',
    label: { ar: 'زر تفاصيل مساحة العمل (...)', en: 'Workspace details (...) button' },
  },
  {
    id: 'home.summary-strip',
    screen: 'home',
    label: { ar: 'شريط الملخص الرباعي (الإنجاز/مفتوحة/متأخرة/الأعضاء)', en: '4-column KPI summary strip' },
  },
  {
    id: 'home.team-snapshot',
    screen: 'home',
    label: { ar: 'بطاقة ملخص تقدم فريق البنك', en: 'Team Snapshot card with member bars' },
  },
  {
    id: 'home.view-reports-btn',
    screen: 'home',
    label: { ar: 'زر «عرض التقارير» المختصر', en: 'View Reports shortcut button' },
  },
  {
    id: 'home.invite-btn',
    screen: 'home',
    label: { ar: 'زر «دعوة عضو»', en: 'Invite teammate button' },
  },
  {
    id: 'home.invite-email-input',
    screen: 'home',
    label: { ar: 'حقل البريد الإلكتروني في نافذة الدعوة', en: 'Invite modal email input' },
  },
  {
    id: 'home.invite-role.viewer',
    screen: 'home',
    label: { ar: 'خيار صلاحية: مشاهد', en: 'Invite role: Viewer' },
  },
  {
    id: 'home.invite-role.member',
    screen: 'home',
    label: { ar: 'خيار صلاحية: عضو', en: 'Invite role: Member' },
  },
  {
    id: 'home.invite-role.manager',
    screen: 'home',
    label: { ar: 'خيار صلاحية: مشرف', en: 'Invite role: Manager' },
  },
  {
    id: 'home.invite-role.admin',
    screen: 'home',
    label: { ar: 'خيار صلاحية: مدير', en: 'Invite role: Admin' },
  },
  {
    id: 'home.invite-copy-code-btn',
    screen: 'home',
    label: { ar: 'زر نسخ كود الدعوة', en: 'Invite copy code button' },
  },
  {
    id: 'home.invite-send-btn',
    screen: 'home',
    label: { ar: 'زر إرسال الدعوة', en: 'Send invite button' },
  },
  {
    id: 'home.invite-close-btn',
    screen: 'home',
    label: { ar: 'زر إغلاق نافذة الدعوة', en: 'Close invite modal button' },
  },
  {
    id: 'home.all-tasks-btn',
    screen: 'home',
    label: { ar: 'رابط «كل المهام» في الرئيسية', en: 'All tasks link on Home' },
  },
  {
    id: 'home.priority-task-card',
    screen: 'home',
    label: { ar: 'بطاقة مهمة ذات أولوية في الرئيسية', en: 'Priority task card on Home' },
  },
  {
    id: 'home.scroll-body',
    screen: 'home',
    label: { ar: 'تمرير شاشة الرئيسية', en: 'Home screen scroll' },
  },
  {
    id: 'home.fab-add-btn',
    screen: 'home',
    label: { ar: 'زر الإضافة العائم (+) في الرئيسية', en: 'Floating (+) button on Home' },
  },

  // TasksScreen.tsx
  {
    id: 'tasks.view-list-btn',
    screen: 'tasks',
    label: { ar: 'تبديل العرض إلى «قائمة»', en: 'Segmented toggle: List view' },
  },
  {
    id: 'tasks.view-calendar-btn',
    screen: 'tasks',
    label: { ar: 'تبديل العرض إلى «تقويم»', en: 'Segmented toggle: Calendar view' },
  },
  {
    id: 'tasks.calendar-day-today',
    screen: 'tasks',
    label: { ar: 'النقر على يوم في شبكة التقويم', en: 'Calendar day cell tap' },
  },
  {
    id: 'tasks.status.all',
    screen: 'tasks',
    label: { ar: 'شريحة حالة: الكل', en: 'Status chip: All' },
  },
  {
    id: 'tasks.status.in-progress',
    screen: 'tasks',
    label: { ar: 'شريحة حالة: جاري التنفيذ', en: 'Status chip: Active' },
  },
  {
    id: 'tasks.status.pending',
    screen: 'tasks',
    label: { ar: 'شريحة حالة: معلق', en: 'Status chip: Pending' },
  },
  {
    id: 'tasks.status.completed',
    screen: 'tasks',
    label: { ar: 'شريحة حالة: مكتمل', en: 'Status chip: Done' },
  },
  {
    id: 'tasks.branch.all',
    screen: 'tasks',
    label: { ar: 'شريحة فرع: الكل', en: 'Branch chip: All' },
  },
  {
    id: 'tasks.branch.maadi',
    screen: 'tasks',
    label: { ar: 'شريحة فرع: المعادي', en: 'Branch chip: Maadi' },
  },
  {
    id: 'tasks.branch.heliopolis',
    screen: 'tasks',
    label: { ar: 'شريحة فرع: مصر الجديدة', en: 'Branch chip: Heliopolis' },
  },
  {
    id: 'tasks.branch.sheikh-zayed',
    screen: 'tasks',
    label: { ar: 'شريحة فرع: الشيخ زايد', en: 'Branch chip: Sheikh Zayed' },
  },
  {
    id: 'tasks.branch.customer-care',
    screen: 'tasks',
    label: { ar: 'شريحة فرع: خدمة العملاء', en: 'Branch chip: Customer Care' },
  },
  {
    id: 'tasks.counter.pending',
    screen: 'tasks',
    label: { ar: 'بطاقة عداد المهام المعلقة', en: '3-col counter: Pending' },
  },
  {
    id: 'tasks.counter.active',
    screen: 'tasks',
    label: { ar: 'بطاقة عداد المهام النشطة', en: '3-col counter: Active' },
  },
  {
    id: 'tasks.counter.done',
    screen: 'tasks',
    label: { ar: 'بطاقة عداد المهام المكتملة', en: '3-col counter: Done' },
  },
  {
    id: 'tasks.empty-reset-btn',
    screen: 'tasks',
    label: { ar: 'زر «عرض كل المهام» عند خلو النتائج', en: 'Empty state Show All Tasks button' },
  },
  {
    id: 'tasks.scroll-body',
    screen: 'tasks',
    label: { ar: 'تمرير قائمة المهام للأسفل والأعلى', en: 'Task list scroll' },
  },
  {
    id: 'tasks.card',
    screen: 'tasks',
    label: { ar: 'فتح بطاقة مهمة من القائمة', en: 'Task card tap (opens details)' },
  },
  {
    id: 'tasks.fab-add-btn',
    screen: 'tasks',
    label: { ar: 'زر الإضافة العائم (+) في المهام', en: 'Floating (+) button on Tasks' },
  },

  // TaskDetailScreen.tsx
  {
    id: 'detail.header-card',
    screen: 'task-details',
    label: { ar: 'بطاقة عنوان المهمة والأولوية والتصنيف', en: 'Task priority, title & category card' },
  },
  {
    id: 'detail.assignment-card',
    screen: 'task-details',
    label: { ar: 'بطاقة التكليف من المدير إلى المسؤول', en: 'Assignment flow card' },
  },
  {
    id: 'detail.progress-card',
    screen: 'task-details',
    label: { ar: 'مؤشر المراحل الثلاث وشريط التقدم الخماسي', en: '3-stage status & 5-dot progress bar' },
  },
  {
    id: 'detail.step-checkbox',
    screen: 'task-details',
    label: { ar: 'مربعات خطوات التحقق والتنفيذ (جميع الخطوات)', en: 'Checklist step checkboxes (all steps)' },
  },
  {
    id: 'detail.upload-btn',
    screen: 'task-details',
    label: { ar: 'زر رفع وإرفاق مستند PDF', en: 'Upload attachment button' },
  },
  {
    id: 'detail.comment-input',
    screen: 'task-details',
    label: { ar: 'حقل كتابة تعليق متابعة', en: 'Comment text input' },
  },
  {
    id: 'detail.comment-send-btn',
    screen: 'task-details',
    label: { ar: 'زر إرسال التعليق', en: 'Send comment button' },
  },
  {
    id: 'detail.reminder-btn',
    screen: 'task-details',
    label: { ar: 'زر تبديل جدولة التذكير', en: '1 reminder toggle button' },
  },
  {
    id: 'detail.alarm-btn',
    screen: 'task-details',
    label: { ar: 'زر تبديل التنبيه العاجل', en: '1 alarm toggle button' },
  },
  {
    id: 'detail.scroll-body',
    screen: 'task-details',
    label: { ar: 'تمرير شاشة تفاصيل المهمة', en: 'Task Details scroll' },
  },
  {
    id: 'detail.start-btn',
    screen: 'task-details',
    label: { ar: 'زر «ابدأ» للانتقال للتنفيذ الميداني', en: 'Start execution button' },
  },
  {
    id: 'detail.complete-btn',
    screen: 'task-details',
    label: { ar: 'زر «إتمام المهمة» لاعتماد الإغلاق', en: 'Complete Task button' },
  },
  {
    id: 'detail.delete-btn',
    screen: 'task-details',
    label: { ar: 'زر حذف المهمة', en: 'Delete task button' },
  },

  // CreateTaskScreen.tsx
  {
    id: 'create.type.task',
    screen: 'create-task',
    label: { ar: 'نوع البند: مهمة', en: 'Type selector: Task' },
  },
  {
    id: 'create.type.appointment',
    screen: 'create-task',
    label: { ar: 'نوع البند: موعد', en: 'Type selector: Appointment' },
  },
  {
    id: 'create.type.todo',
    screen: 'create-task',
    label: { ar: 'نوع البند: قائمة', en: 'Type selector: To-do' },
  },
  {
    id: 'create.title-error',
    screen: 'create-task',
    label: { ar: 'رسالة التحقق عند إرسال عنوان فارغ', en: 'Required title validation state' },
  },
  {
    id: 'create.title-input',
    screen: 'create-task',
    label: { ar: 'حقل عنوان المهمة', en: 'Task title input' },
  },
  {
    id: 'create.branch-select',
    screen: 'create-task',
    label: { ar: 'قائمة اختيار الفرع', en: 'Branch dropdown select' },
  },
  {
    id: 'create.assignee-select',
    screen: 'create-task',
    label: { ar: 'قائمة اختيار المسؤول', en: 'Assignee dropdown select' },
  },
  {
    id: 'create.day-select',
    screen: 'create-task',
    label: { ar: 'قائمة اختيار يوم الاستحقاق', en: 'Due day dropdown select' },
  },
  {
    id: 'create.time-select',
    screen: 'create-task',
    label: { ar: 'قائمة اختيار الموعد الزمني', en: 'Time slot dropdown select' },
  },
  {
    id: 'create.category-chip',
    screen: 'create-task',
    label: { ar: 'شرائح تصنيف المهمة البنكية', en: 'Bank category selector chips' },
  },
  {
    id: 'create.priority.low',
    screen: 'create-task',
    label: { ar: 'أولوية: عادي', en: 'Priority: Low' },
  },
  {
    id: 'create.priority.medium',
    screen: 'create-task',
    label: { ar: 'أولوية: متوسط', en: 'Priority: Medium' },
  },
  {
    id: 'create.priority.high',
    screen: 'create-task',
    label: { ar: 'أولوية: عاجل', en: 'Priority: High' },
  },
  {
    id: 'create.details-textarea',
    screen: 'create-task',
    label: { ar: 'حقل تفاصيل وتعليمات المهمة', en: 'Task details textarea' },
  },
  {
    id: 'create.voice-btn',
    screen: 'create-task',
    label: { ar: 'زر الإملاء الصوتي للمهمة', en: 'Voice input mic button' },
  },
  {
    id: 'create.scroll-body',
    screen: 'create-task',
    label: { ar: 'تمرير نموذج إنشاء المهمة', en: 'Create Task form scroll' },
  },
  {
    id: 'create.submit-btn',
    screen: 'create-task',
    label: { ar: 'زر «إضافة المهمة» وحفظها', en: 'Add task submit button' },
  },

  // MyTaskScreen.tsx
  {
    id: 'mytask.chip',
    screen: 'my-task',
    label: { ar: 'شريط التبديل السريع بين المهام المسندة', en: 'Task switcher chips in My Tasks' },
  },
  {
    id: 'mytask.progress-card',
    screen: 'my-task',
    label: { ar: 'بطاقة نسبة إنجاز المهمة الحالية', en: 'Active execution progress card' },
  },
  {
    id: 'mytask.step-checkbox',
    screen: 'my-task',
    label: { ar: 'تأشير خطوات التنفيذ في مهامي', en: 'Checklist step toggle in My Tasks' },
  },
  {
    id: 'mytask.note-input',
    screen: 'my-task',
    label: { ar: 'حقل الملاحظة الميدانية', en: 'Execution note input' },
  },
  {
    id: 'mytask.note-send-btn',
    screen: 'my-task',
    label: { ar: 'زر حفظ الملاحظة الميدانية', en: 'Save execution note button' },
  },
  {
    id: 'mytask.complete-btn',
    screen: 'my-task',
    label: { ar: 'زر «إتمام المهمة» في شاشة مهامي', en: 'Complete Task button in My Tasks' },
  },
  {
    id: 'mytask.reports-btn',
    screen: 'my-task',
    label: { ar: 'زر «التقارير» في شاشة مهامي', en: 'Reports button in My Tasks' },
  },

  // TeamChatScreen.tsx
  {
    id: 'chat.back-btn',
    screen: 'team-chat',
    label: { ar: 'زر الرجوع من شاشة المحادثة', en: 'Chat header back button' },
  },
  {
    id: 'chat.info-btn',
    screen: 'team-chat',
    label: { ar: 'زر معلومات القناة (⋮)', en: 'Channel info (⋮) button' },
  },
  {
    id: 'chat.info-view',
    screen: 'team-chat',
    label: { ar: 'عرض معلومات القناة وقائمة الأعضاء', en: 'Channel Info subview & members list' },
  },
  {
    id: 'chat.info-back-btn',
    screen: 'team-chat',
    label: { ar: 'زر الرجوع من معلومات القناة', en: 'Back from Channel Info subview' },
  },
  {
    id: 'chat.secure-banner-close',
    screen: 'team-chat',
    label: { ar: 'إغلاق شريط المحادثة الآمنة', en: 'Dismiss secure chat banner button' },
  },
  {
    id: 'chat.attached-task',
    screen: 'team-chat',
    label: { ar: 'فتح المهمة المرتبطة من داخل المحادثة', en: 'Linked task card pill in thread' },
  },
  {
    id: 'chat.thread-scroll',
    screen: 'team-chat',
    label: { ar: 'تمرير سجل رسائل القناة', en: 'Chat thread scroll' },
  },
  {
    id: 'chat.emoji-btn',
    screen: 'team-chat',
    label: { ar: 'زر الإيموجي السريع (👍)', en: 'Quick emoji (👍) button' },
  },
  {
    id: 'chat.text-input',
    screen: 'team-chat',
    label: { ar: 'حقل كتابة رسالة في القناة', en: 'Chat message text input' },
  },
  {
    id: 'chat.send-btn',
    screen: 'team-chat',
    label: { ar: 'زر إرسال الرسالة وظهور رد الزميل', en: 'Send message button & scripted reply' },
  },
  {
    id: 'chat.mic-record-btn',
    screen: 'team-chat',
    label: { ar: 'زر التسجيل الصوتي (ضغط مطول، مؤقت وموجة، إفلات للإرسال)', en: 'Voice record mic (press & hold, timer & waveform, release to send)' },
  },
  {
    id: 'chat.attach-btn',
    screen: 'team-chat',
    label: { ar: 'زر المرفقات والإجراءات السريعة', en: 'Attach / quick actions paperclip button' },
  },
  {
    id: 'chat.sheet.gallery',
    screen: 'team-chat',
    label: { ar: 'خيار معرض الصور في نافذة المرفقات', en: 'Attachment sheet: Gallery' },
  },
  {
    id: 'chat.sheet.camera',
    screen: 'team-chat',
    label: { ar: 'خيار الكاميرا في نافذة المرفقات', en: 'Attachment sheet: Camera' },
  },
  {
    id: 'chat.sheet.video',
    screen: 'team-chat',
    label: { ar: 'خيار الفيديو في نافذة المرفقات', en: 'Attachment sheet: Video' },
  },
  {
    id: 'chat.sheet.file',
    screen: 'team-chat',
    label: { ar: 'خيار الملفات في نافذة المرفقات', en: 'Attachment sheet: File' },
  },
  {
    id: 'chat.sheet.add-task',
    screen: 'team-chat',
    label: { ar: 'إجراء سريع: إضافة مهمة من المحادثة', en: 'Attachment sheet: Add Task' },
  },
  {
    id: 'chat.sheet.add-appointment',
    screen: 'team-chat',
    label: { ar: 'إجراء سريع: إضافة موعد من المحادثة', en: 'Attachment sheet: Add Appointment' },
  },
  {
    id: 'chat.sheet.quick-reminder',
    screen: 'team-chat',
    label: { ar: 'إجراء سريع: تذكير سريع للقناة', en: 'Attachment sheet: Quick Reminder' },
  },
  {
    id: 'chat.sheet.close-btn',
    screen: 'team-chat',
    label: { ar: 'زر إغلاق نافذة المرفقات', en: 'Attachment sheet: Close' },
  },

  // PerformanceScreen.tsx
  {
    id: 'perf.period.all',
    screen: 'performance',
    label: { ar: 'فلتر فترة الأداء: الكل', en: 'Performance period: All Time' },
  },
  {
    id: 'perf.period.today',
    screen: 'performance',
    label: { ar: 'فلتر فترة الأداء: اليوم', en: 'Performance period: Today' },
  },
  {
    id: 'perf.period.week',
    screen: 'performance',
    label: { ar: 'فلتر فترة الأداء: هذا الأسبوع', en: 'Performance period: This Week' },
  },
  {
    id: 'perf.period.month',
    screen: 'performance',
    label: { ar: 'فلتر فترة الأداء: هذا الشهر', en: 'Performance period: This Month' },
  },
  {
    id: 'perf.team-iq-card',
    screen: 'performance',
    label: { ar: 'حلقة ومقياس كفاءة الفريق (Team IQ)', en: 'Team IQ SVG gauge ring & score' },
  },
  {
    id: 'perf.metrics-strip',
    screen: 'performance',
    label: { ar: 'مقاييس الأداء الأربعة (الإنجاز/مكتمل/مفتوح/متأخر)', en: '4-column Performance Metrics strip' },
  },
  {
    id: 'perf.member-ranking',
    screen: 'performance',
    label: { ar: 'ترتيب أداء أعضاء الفريق (1–4)', en: 'Member Performance Ranking list (all 4)' },
  },
  {
    id: 'perf.kpis-list',
    screen: 'performance',
    label: { ar: 'مؤشرات البنوك الحية الأربعة (الطلبات/الزمن/الشكاوى/ATM)', en: 'Live Bank KPIs list (4 metrics)' },
  },
  {
    id: 'perf.scroll-body',
    screen: 'performance',
    label: { ar: 'تمرير شاشة تقارير الأداء', en: 'Performance screen scroll' },
  },
  {
    id: 'perf.export-btn',
    screen: 'performance',
    label: { ar: 'زر «تصدير التقرير»', en: 'Export Report button' },
  },

  // DeviceFrame Toast Action
  {
    id: 'toast.action-btn',
    screen: 'toast',
    label: { ar: 'زر الإجراء السريع داخل الإشعار المنبثق (Toast)', en: 'Interactive toast action button' },
  },
];

export function buildCoverageReport(
  exercisedSteps: Map<string, string[]>,
  script: TourStepConfig[]
): {
  rows: CoverageRow[];
  exercisedCount: number;
  totalCount: number;
  percent: number;
} {
  // Fallback map from script for reference, but exercisedCount comes from actual runtime hits
  const rows: CoverageRow[] = TOUR_INVENTORY.map((item) => {
    const runtimeHits = exercisedSteps.get(item.id) || [];
    return {
      item,
      exercised: runtimeHits.length > 0,
      coveredBy:
        runtimeHits.length > 0
          ? runtimeHits
          : script.filter((s) => s.covers.includes(item.id)).map((s) => s.id),
    };
  });

  const exercisedCount = rows.filter((r) => r.exercised).length;
  const totalCount = rows.length;
  const percent = totalCount > 0 ? Math.round((exercisedCount / totalCount) * 100) : 100;

  return { rows, exercisedCount, totalCount, percent };
}
