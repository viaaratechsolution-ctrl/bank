# Banks Demo — Guided Tour Script & Step Narration Texts

> Complete export of all step explanations and localized narration texts for the **Al-Waha Commercial Bank (بنك الواحة التجاري)** interactive guided tour (`/banks`).

- **Total Chapters:** 7 (`01` – `07`)
- **Total Actions:** 144
- **Total Duration (1x):** 4:52 (292.4s)
- **Languages Included:** Arabic (`ar`), English (`en`), French (`fr`), Spanish (`es`)
- **URL Parameters:** `?chapter=1..7`, `?step=<card>.<action>`, `?speed=0.75|1|1.5|2`, `?recording=1`, `?layout=vertical`, `?coverage=1`, `?autoplay=0`

## Chapters Overview

| Chapter | Screen | Start (1x) | Actions | Card Title (AR / EN) |
| :--- | :--- | :--- | :---: | :--- |
| **01** | `home` | 0:00 | 26 | نظرة عامة ولوحة المتابعة / Overview & Snapshot |
| **02** | `tasks` | 0:50 | 21 | قائمة المهام والفروع / Tasks & Branches |
| **03** | `task-details` | 1:32 | 21 | تفاصيل المهمة والخطوات / Task Details & Steps |
| **04** | `create-task` | 2:17 | 20 | إنشاء وإسناد مهمة / Create & Assign Task |
| **05** | `my-task` | 2:58 | 9 | مهامي والتنفيذ الميداني / My Tasks & Execution |
| **06** | `team-chat` | 3:17 | 32 | محادثة الفريق المدمجة / Team Channel Chat |
| **07** | `performance` | 4:19 | 15 | الأداء ومؤشر الفريق / Performance & Team IQ |

---

## Chapter 01 — Overview & Snapshot / نظرة عامة ولوحة المتابعة

- **Screen:** `home`
- **Start Time (1x):** 0:00
- **Default Card Description (AR):** ملخص طلبات الفروع المفتوحة، الأعطال العاجلة، وإنجاز أعضاء الفريق.
- **Default Card Description (EN):** Snapshot of open branch requests, ATM tickets, and staff progress.

### Step 01.1 (`0:00` · `wait` → `home.summary-strip`)
- **Inventory Covered:** `header.avatar`, `home.summary-strip`
- **AR:** تبدأ الشاشة الرئيسية لبنك الواحة بشريط ملخص لحظي يوضح نسبة الإنجاز والمهام المفتوحة والمتأخرة وعدد الفريق.
- **EN:** The Al-Waha Bank overview opens with a live strip showing completion rate, open requests, overdue alerts, and active staff.
- **FR:** L'accueil d'Al-Waha Bank affiche d'emblée le taux d'achèvement, les demandes ouvertes, les retards et l'effectif actif.
- **ES:** La pantalla principal de Al-Waha Bank abre con un resumen en vivo de avance, solicitudes abiertas, atrasos y equipo activo.

### Step 01.2 (`0:03` · `tap` → `home.period.today`)
- **Inventory Covered:** `home.period.today`
- **AR:** نضغط على فلتر «اليوم» ليعزل مدير الفروع طلبات اليوم العاجلة وأعطال الصرافات دون تشتيت.
- **EN:** Tapping Today isolates urgent same-day branch requests and ATM tickets without clutter.
- **FR:** Filtrer sur Aujourd'hui isole immédiatement les demandes urgentes du jour et les tickets DAB.
- **ES:** Al tocar Hoy se aíslan al instante las solicitudes urgentes del día y fallas de cajeros ATM.

### Step 01.3 (`0:05` · `tap` → `home.period.week`)
- **Inventory Covered:** `home.period.week`
- **AR:** وننتقل إلى «هذا الأسبوع» لمتابعة عبء العمل الأسبوعي عبر الفروع الأربعة.
- **EN:** Switching to This Week reveals the weekly branch workload across all four desks.
- **FR:** Passer à Cette semaine permet de suivre la charge hebdomadaire sur les quatre pôles.
- **ES:** Cambiar a Esta semana muestra la carga semanal acumulada en las cuatro áreas.

### Step 01.4 (`0:07` · `tap` → `home.period.month`)
- **Inventory Covered:** `home.period.month`
- **AR:** ثم نستعرض «هذا الشهر» لمقارنة تقدم المهام الشهرية ومراقبة أي تأخير مبكراً.
- **EN:** Checking This Month helps branch leadership spot monthly progress and early bottlenecks.
- **FR:** Ce mois-ci offre une vue mensuelle pour repérer rapidement tout ralentissement.
- **ES:** Este mes brinda visibilidad mensual para detectar cuellos de botella con anticipación.

### Step 01.5 (`0:09` · `tap` → `home.period.all`)
- **Inventory Covered:** `home.period.all`
- **AR:** نعود إلى «الكل» لعرض الصورة التشغيلية الكاملة لجميع الفروع.
- **EN:** Returning to All Time restores the complete operational picture across every branch.
- **FR:** Revenir à Tout restaure la vue opérationnelle complète de l'ensemble des agences.
- **ES:** Volver a Todo restablece el panorama completo de operaciones en todas las sucursales.

### Step 01.6 (`0:11` · `tap` → `home.more-btn`)
- **Inventory Covered:** `home.more-btn`
- **AR:** نضغط زر التفاصيل للتأكد من عدد الأعضاء النشطين داخل مساحة عمل البنك.
- **EN:** Tapping the workspace menu confirms how many branch officers are currently active.
- **FR:** Le bouton de détails confirme le nombre de collaborateurs actifs dans l'espace bancaire.
- **ES:** El botón de detalles confirma cuántos ejecutivos están activos en el espacio del banco.

### Step 01.7 (`0:13` · `tap` → `header.sync-btn`)
- **Inventory Covered:** `header.sync-btn`
- **AR:** نضغط أيقونة التحديث في الأعلى لمزامنة حالات الفروع وأجهزة الصراف لحظياً.
- **EN:** Tapping Sync in the header refreshes branch request statuses and ATM updates in real time.
- **FR:** L'icône de synchronisation actualise en direct les demandes d'agence et l'état des DAB.
- **ES:** El botón Sincronizar en la cabecera actualiza en vivo el estado de sucursales y ATM.

### Step 01.8 (`0:15` · `wait` → `home.team-snapshot`)
- **Inventory Covered:** `home.team-snapshot`
- **AR:** تعرض بطاقة ملخص الفريق نسبة إنجاز كل موظف من مصطفى القاضي حتى مهندس الـ ATM كريم منير.
- **EN:** The Team Snapshot card displays live completion bars for Mostafa, Heba, Ziad, and ATM engineer Karim.
- **FR:** L'aperçu d'équipe montre la progression en direct de Mostafa, Heba, Ziad et Karim.
- **ES:** El resumen de equipo muestra el avance de Mostafa, Heba, Ziad y el técnico ATM Karim.

### Step 01.9 (`0:18` · `tap` → `home.invite-btn`)
- **Inventory Covered:** `home.invite-btn`
- **AR:** لإضافة موظف فرع جديد، نفتح نافذة «دعوة عضو» وتحديد صلاحياته بدقة.
- **EN:** To onboard a new branch officer, we open the Invite sheet to configure access permissions.
- **FR:** Pour intégrer un nouveau collaborateur, on ouvre la fenêtre d'invitation et de droits.
- **ES:** Para sumar un nuevo ejecutivo, abrimos la hoja Invitar y definimos sus permisos.

### Step 01.10 (`0:19` · `tap` → `home.invite-role.viewer`)
- **Inventory Covered:** `home.invite-role.viewer`
- **AR:** تتيح صلاحية «مشاهد» للمدققين متابعة التقارير قراءةً فقط دون تعديل المهام.
- **EN:** Viewer access lets compliance auditors inspect tasks in read-only mode without editing.
- **FR:** Le rôle Lecteur permet aux auditeurs de consulter les dossiers sans les modifier.
- **ES:** El rol Lector permite a auditores revisar tareas en solo lectura sin editarlas.

### Step 01.11 (`0:21` · `tap` → `home.invite-close-btn`)
- **Inventory Covered:** `home.invite-close-btn`
- **AR:** يمكن إغلاق نافذة الدعوة في أي وقت عبر زر الإغلاق دون إرسال طلبات غير مكتملة.
- **EN:** You can dismiss the Invite sheet cleanly at any time without sending an incomplete invite.
- **FR:** On peut fermer la fenêtre à tout moment sans envoyer une invitation incomplète.
- **ES:** Puedes cerrar la hoja en cualquier momento sin enviar una invitación incompleta.

### Step 01.12 (`0:23` · `tap` → `home.invite-btn`)
- **Inventory Covered:** `home.invite-btn`
- **AR:** نعيد فتح الدعوة لإرسال دعوة فعلية لمسؤولة فرع جديدة.
- **EN:** Let us reopen Invite to onboard a new branch supervisor.
- **FR:** Rouvrons l'invitation pour ajouter une nouvelle responsable d'agence.
- **ES:** Reabrimos Invitar para agregar a una nueva supervisora de sucursal.

### Step 01.13 (`0:24` · `type` → `home.invite-email-input`)
- **Input / Selection:** nadia.hassan@alwaha.eg
- **Inventory Covered:** `home.invite-email-input`
- **AR:** نكتب البريد المؤسسي للموظفة الجديدة للانضمام إلى مساحة عمل البنك.
- **EN:** We enter the corporate email address for the incoming branch colleague.
- **FR:** Nous saisissons l'adresse professionnelle de la nouvelle collègue.
- **ES:** Escribimos el correo corporativo de la nueva integrante del banco.

### Step 01.14 (`0:27` · `tap` → `home.invite-role.admin`)
- **Inventory Covered:** `home.invite-role.admin`
- **AR:** صلاحية «مدير» مخصصة لإدارة الأعضاء وإعدادات الفروع بالكامل.
- **EN:** Admin grants full control over branch members and workspace configuration.
- **FR:** Le rôle Admin donne la gestion complète des membres et des réglages d'agence.
- **ES:** Admin otorga control total sobre miembros y ajustes de las sucursales.

### Step 01.15 (`0:28` · `tap` → `home.invite-role.member`)
- **Inventory Covered:** `home.invite-role.member`
- **AR:** وصلاحية «عضو» مناسبة لموظفي خدمة العملاء لتنفيذ خطوات المهام اليومية.
- **EN:** Member is tailored for customer care officers executing daily checklists.
- **FR:** Membre convient aux chargés de clientèle qui exécutent les tâches quotidiennes.
- **ES:** Miembro es ideal para ejecutivos de atención que completan listas diarias.

### Step 01.16 (`0:30` · `tap` → `home.invite-role.manager`)
- **Inventory Covered:** `home.invite-role.manager`
- **AR:** نختار صلاحية «مشرف» لتمكينها من توزيع المهام ومراجعة تقارير الفرع.
- **EN:** We select Manager so she can assign branch tasks and track performance reports.
- **FR:** Nous choisissons Manager pour lui permettre de répartir les tâches et suivre les rapports.
- **ES:** Elegimos Gerente para que pueda asignar tareas y revisar reportes de sucursal.

### Step 01.17 (`0:32` · `tap` → `home.invite-copy-code-btn`)
- **Inventory Covered:** `home.invite-copy-code-btn`
- **AR:** ننسخ كود الانضمام السريع لمشاركته مباشرة عبر القنوات الداخلية.
- **EN:** We copy the workspace join code for fast internal onboarding.
- **FR:** Nous copions le code d'invitation pour un accès interne rapide.
- **ES:** Copiamos el código de invitación para compartirlo internamente al instante.

### Step 01.18 (`0:33` · `tap` → `home.invite-send-btn`)
- **Inventory Covered:** `home.invite-send-btn`
- **AR:** نرسل الدعوة فيصل إشعار التأكيد فوراً وتُغلق النافذة.
- **EN:** Sending the invite displays an instant confirmation toast and returns to Home.
- **FR:** L'envoi déclenche une confirmation immédiate et referme le panneau.
- **ES:** Al enviar la invitación aparece la confirmación inmediata y volvemos al inicio.

### Step 01.19 (`0:35` · `scroll` → `home.scroll-body`)
- **Inventory Covered:** `home.scroll-body`
- **AR:** نمرر للأسفل لاستعراض أزرار الوصول السريع وقائمة المهام ذات الأولوية.
- **EN:** Scrolling down reveals the quick-report buttons and top priority branch tasks.
- **FR:** Le défilement vers le bas affiche les raccourcis de rapport et les tâches prioritaires.
- **ES:** Al bajar vemos los accesos rápidos a reportes y las tareas prioritarias.

### Step 01.20 (`0:38` · `tap` → `home.view-reports-btn`)
- **Inventory Covered:** `home.view-reports-btn`
- **AR:** نختبر زر «عرض التقارير» للانتقال بلمسة واحدة إلى لوحة أداء الفروع.
- **EN:** Tapping View Reports jumps directly into the live branch analytics screen.
- **FR:** Voir rapports ouvre en un geste le tableau de bord analytique.
- **ES:** Ver reportes abre con un toque el panel de analítica de sucursales.

### Step 01.21 (`0:40` · `tap` → `header.back-btn`)
- **Inventory Covered:** `header.back-btn`
- **AR:** نرجع من سهم الهيدر إلى الشاشة الرئيسية لاستكمال جولة النظرة العامة.
- **EN:** The header back arrow brings us right back to the Home overview.
- **FR:** La flèche retour de l'en-tête ramène instantanément à l'accueil.
- **ES:** La flecha de regreso nos devuelve de inmediato al resumen principal.

### Step 01.22 (`0:42` · `tap` → `home.priority-task-bnk-t1`)
- **Inventory Covered:** `home.priority-task-card`
- **AR:** من قسم المهام ذات الأولوية، يمكن فتح ملف حساب المعادي #312 مباشرة، ثم نعود للرئيسية.
- **EN:** From Priority Tasks, tapping Maadi account #312 opens its file immediately.
- **FR:** Depuis les tâches prioritaires, un clic sur le compte Maadi #312 ouvre le dossier.
- **ES:** Desde Tareas prioritarias, tocar la cuenta Maadi #312 abre su expediente directo.

### Step 01.23 (`0:44` · `tap` → `header.back-btn`)
- **Inventory Covered:** `header.back-btn`
- **AR:** نعود للرئيسية لاختبار زر الإضافة العائم (+) أسفل الشاشة.
- **EN:** We step back to Home to test the floating (+) quick-create button.
- **FR:** Retour à l'accueil pour tester le bouton flottant (+) de création rapide.
- **ES:** Volvemos a Inicio para probar el botón flotante (+) de creación rápida.

### Step 01.24 (`0:45` · `tap` → `home.fab-add-btn`)
- **Inventory Covered:** `home.fab-add-btn`
- **AR:** يفتح الزر العائم (+) نموذج إنشاء مهمة من أي شاشة، وسنعود لاستعراض قائمة المهام أولاً.
- **EN:** The floating (+) button opens task creation from anywhere; let us step back to explore Tasks first.
- **FR:** Le bouton flottant (+) ouvre la création de tâche ; revenons explorer la liste des tâches.
- **ES:** El botón (+) abre el creador de tareas; volvamos para explorar primero la lista de tareas.

### Step 01.25 (`0:47` · `tap` → `header.back-btn`)
- **Inventory Covered:** `header.back-btn`
- **AR:** نغادر شاشة الإنشاء مؤقتاً للوصول إلى قائمة المهام الكاملة.
- **EN:** Returning to Home to open the full Tasks & Branches directory.
- **FR:** Retour à l'accueil pour accéder à la liste complète des tâches et agences.
- **ES:** Regresamos a Inicio para abrir el directorio completo de tareas y sucursales.

### Step 01.26 (`0:49` · `tap` → `home.all-tasks-btn`)
- **Inventory Covered:** `home.all-tasks-btn`
- **AR:** نضغط «كل المهام» للانتقال إلى شاشة المهام اليومية عبر فروع البنك.
- **EN:** Tapping All tasks navigates into the full branch task directory.
- **FR:** Cliquer sur Toutes ouvre le répertoire complet des tâches par agence.
- **ES:** Tocar Todas nos lleva al listado completo de tareas por sucursal.

---

## Chapter 02 — Tasks & Branches / قائمة المهام والفروع

- **Screen:** `tasks`
- **Start Time (1x):** 0:50
- **Default Card Description (AR):** تصفية المهام حسب الفرع (المعادي، مصر الجديدة، الشيخ زايد، خدمة العملاء) أو الحالة.
- **Default Card Description (EN):** Filter branch tasks by location (Maadi, Heliopolis, Sheikh Zayed, Customer Care) or status.

### Step 02.1 (`0:50` · `tap` → `tasks.counter.pending`)
- **Inventory Covered:** `tasks.counter.pending`
- **AR:** نضغط عداد «معلق» لعرض الطلبات المنتظرة والمتأخرة مثل شكوى البطاقة #709.
- **EN:** Tapping the Pending counter isolates waiting and overdue items such as card complaint #709.
- **FR:** Le compteur Attente isole les dossiers en attente et en retard comme la réclamation #709.
- **ES:** Tocar Pendiente filtra solicitudes en espera y atrasadas como la queja de tarjeta #709.

### Step 02.2 (`0:52` · `tap` → `tasks.counter.active`)
- **Inventory Covered:** `tasks.counter.active`
- **AR:** ونضغط عداد «نشط» لعرض المهام الجاري تنفيذها حالياً داخل الفروع.
- **EN:** Tapping Active shows branch workflows currently in progress.
- **FR:** Le compteur En cours affiche les dossiers actuellement traités en agence.
- **ES:** Tocar Activa muestra los trámites bancarios que están actualmente en curso.

### Step 02.3 (`0:54` · `tap` → `tasks.counter.done`)
- **Inventory Covered:** `tasks.counter.done`
- **AR:** ثم عداد «مكتمل» لمراجعة قوائم فتح الفرع اليومي وتأهيل الموظفين المنجزة.
- **EN:** Tapping Done reviews completed checklists like daily branch opening and teller onboarding.
- **FR:** Le compteur Faites vérifie les checklists terminées d'ouverture d'agence et d'intégration.
- **ES:** Tocar Hecha revisa listas completadas como la apertura diaria y la inducción de cajeros.

### Step 02.4 (`0:56` · `tap` → `tasks.status.all`)
- **Inventory Covered:** `tasks.status.all`
- **AR:** نعيد فلتر الحالة إلى «الكل» لإظهار جميع المهام قبل التصفية حسب الفرع.
- **EN:** Resetting status to All restores the full list before filtering by branch.
- **FR:** Réinitialiser le statut sur Toutes affiche toute la liste avant de filtrer par agence.
- **ES:** Volver el filtro de estado a Todas restaura la lista antes de filtrar por sucursal.

### Step 02.5 (`0:58` · `tap` → `tasks.branch.maadi`)
- **Inventory Covered:** `tasks.branch.maadi`
- **AR:** التصفية حسب فرع «المعادي» تُمكّن مدير الفرع من رؤية حساب #312 وقائمة فتح المعادي فقط.
- **EN:** Filtering by Maadi lets its branch manager focus strictly on account #312 and Maadi opening.
- **FR:** Filtrer sur Maadi permet au directeur de voir uniquement le compte #312 et son ouverture.
- **ES:** Filtrar por Maadi permite a su gerente ver solo la cuenta #312 y la apertura de sucursal.

### Step 02.6 (`1:00` · `tap` → `tasks.branch.heliopolis`)
- **Inventory Covered:** `tasks.branch.heliopolis`
- **AR:** ننتقل لفرع «مصر الجديدة» لمتابعة ملف التمويل #618 ومراجعة KYC #214.
- **EN:** Switching to Heliopolis displays personal loan #618 and high-value transfer KYC #214.
- **FR:** Héliopolis regroupe le dossier de prêt #618 et la vérification KYC #214.
- **ES:** Heliópolis agrupa el expediente de crédito #618 y la validación KYC #214.

### Step 02.7 (`1:02` · `tap` → `tasks.branch.sheikh-zayed`)
- **Inventory Covered:** `tasks.branch.sheikh-zayed`
- **AR:** ونختار «الشيخ زايد» لمتابعة عطل طابعة إيصالات ATM #104 ومناوبات نهاية الأسبوع.
- **EN:** Sheikh Zayed surfaces ATM #104 printer servicing alongside the weekend shift roster.
- **FR:** Sheikh Zayed isole la panne du DAB #104 et le planning du week-end.
- **ES:** Sheikh Zayed muestra la falla del ATM #104 junto al rol de turnos de fin de semana.

### Step 02.8 (`1:04` · `tap` → `tasks.status.completed`)
- **Inventory Covered:** `tasks.status.completed`
- **AR:** عند الجمع بين «الشيخ زايد» وحالة «مكتمل» تظهر شاشة الحالة الفارغة بوضوح.
- **EN:** Combining Sheikh Zayed with Done demonstrates the helpful empty-state prompt.
- **FR:** Combiner Sheikh Zayed et Terminées affiche clairement le message de liste vide.
- **ES:** Combinar Sheikh Zayed con Hechas muestra el aviso claro de lista sin coincidencias.

### Step 02.9 (`1:06` · `tap` → `tasks.empty-reset-btn`)
- **Inventory Covered:** `tasks.empty-reset-btn`
- **AR:** نضغط «عرض كل المهام» لإلغاء الفلاتر دفعة واحدة والعودة لكامل القائمة.
- **EN:** Tapping Show all tasks clears every active filter in one tap.
- **FR:** Afficher toutes les tâches réinitialise tous les filtres en un seul clic.
- **ES:** Mostrar todas limpia todos los filtros activos con un solo toque.

### Step 02.10 (`1:08` · `tap` → `tasks.branch.customer-care`)
- **Inventory Covered:** `tasks.branch.customer-care`
- **AR:** نختار «خدمة العملاء» لمراقبة شكوى البطاقة المتأخرة #709 وتأهيل الموظفين الجدد.
- **EN:** Filtering by Customer Care surfaces overdue card complaint #709 and teller induction.
- **FR:** Service Client affiche la réclamation carte #709 en retard et la formation conseiller.
- **ES:** Atención al Cliente muestra la queja atrasada #709 y la inducción de cajeros.

### Step 02.11 (`1:10` · `tap` → `tasks.status.in-progress`)
- **Inventory Covered:** `tasks.status.in-progress`
- **AR:** يمكن أيضاً استخدام شريط الحالة في الأعلى لاختيار «جاري التنفيذ».
- **EN:** The top status bar also lets managers filter by Active workflows.
- **FR:** La barre supérieure permet aussi de filtrer directement par statut En cours.
- **ES:** La barra superior también permite filtrar directamente por estado Activas.

### Step 02.12 (`1:12` · `tap` → `tasks.status.pending`)
- **Inventory Covered:** `tasks.status.pending`
- **AR:** أو التبديل إلى «معلق» لمتابعة البنود التي لم تُغلق بعد.
- **EN:** Or switch to Pending to focus on items awaiting completion.
- **FR:** Ou basculer sur En attente pour cibler les dossiers non clôturés.
- **ES:** O cambiar a Pendientes para enfocarse en los casos aún sin cerrar.

### Step 02.13 (`1:13` · `tap` → `tasks.branch.all`)
- **Inventory Covered:** `tasks.branch.all`
- **AR:** نعيد شريحة الفروع إلى «الكل».
- **EN:** We clear the branch filter back to All.
- **FR:** Nous remettons le filtre agence sur Toutes.
- **ES:** Restablecemos el filtro de sucursal a Todas.

### Step 02.14 (`1:15` · `tap` → `tasks.status.all`)
- **Inventory Covered:** `tasks.status.all`
- **AR:** ونعيد شريحة الحالة إلى «الكل» لاستعراض المهام الثماني كاملة.
- **EN:** And reset the status chip to All to inspect all eight branch tasks.
- **FR:** Et le statut sur Toutes pour afficher les huit tâches complètes.
- **ES:** Y el estado a Todas para mostrar las ocho tareas bancarias completas.

### Step 02.15 (`1:17` · `scroll` → `tasks.scroll-body`)
- **Inventory Covered:** `tasks.scroll-body`
- **AR:** نمرر للأسفل لاستعراض جميع البطاقات بما فيها فحص KYC ومناوبات الشيخ زايد.
- **EN:** Scrolling down reveals all branch cards including KYC #214 and Sheikh Zayed roster.
- **FR:** Défiler vers le bas dévoile toute la liste, dont le contrôle KYC #214 et le planning.
- **ES:** Al bajar vemos toda la lista, incluyendo la revisión KYC #214 y los turnos.

### Step 02.16 (`1:20` · `scroll` → `tasks.scroll-body`)
- **Inventory Covered:** `tasks.scroll-body`
- **AR:** ونصعد للأعلى لتجربة عرض التقويم الشهري.
- **EN:** Scrolling back up lets us switch to the monthly Calendar view.
- **FR:** Remonter permet de passer à la vue Calendrier mensuelle.
- **ES:** Subimos de nuevo para probar la vista de Calendario mensual.

### Step 02.17 (`1:23` · `tap` → `tasks.view-calendar-btn`)
- **Inventory Covered:** `tasks.view-calendar-btn`
- **AR:** يعرض التقويم مواعيد استحقاق مهام الفروع موزعة على أيام الشهر مع تمييز اليوم.
- **EN:** Calendar view maps branch due dates across the month with Today highlighted.
- **FR:** La vue Calendrier répartit les échéances sur le mois en mettant Aujourd'hui en évidence.
- **ES:** El Calendario distribuye los vencimientos del mes destacando el día de Hoy.

### Step 02.18 (`1:25` · `tap` → `tasks.calendar-day-today`)
- **Inventory Covered:** `tasks.calendar-day-today`
- **AR:** بالضغط على يوم اليوم داخل التقويم ننتقل فوراً لأول مهمة مستحقة اليوم.
- **EN:** Tapping Today on the calendar grid jumps straight to today’s first due task.
- **FR:** Cliquer sur Aujourd'hui dans la grille ouvre la première tâche due ce jour.
- **ES:** Tocar el día de Hoy en el calendario abre de inmediato la primera tarea del día.

### Step 02.19 (`1:27` · `tap` → `header.back-btn`)
- **Inventory Covered:** `header.back-btn`
- **AR:** نرجع من الهيدر لاختيار المهمة مباشرة من عرض القائمة أيضاً.
- **EN:** Stepping back lets us switch cleanly back to List view.
- **FR:** Revenons en arrière pour repasser en mode Liste.
- **ES:** Regresamos para volver limpiamente a la vista de Lista.

### Step 02.20 (`1:29` · `tap` → `tasks.view-list-btn`)
- **Inventory Covered:** `tasks.view-list-btn`
- **AR:** نعود لعرض «قائمة» ثم نفتح ملف حساب العميل #312 بفرع المعادي.
- **EN:** Back in List view, we select Maadi account onboarding #312 to inspect its details.
- **FR:** De retour en mode Liste, ouvrons le dossier d’ouverture de compte #312 à Maadi.
- **ES:** De vuelta en Lista, seleccionamos la apertura de cuenta #312 en Maadi.

### Step 02.21 (`1:30` · `tap` → `tasks.card.bnk-t1`)
- **Inventory Covered:** `tasks.card`
- **AR:** نفتح بطاقة مهمة المعادي #312 لمتابعة مستنداتها وخطوات التحقق.
- **EN:** Opening task card #312 takes us into full document and step verification.
- **FR:** Ouvrir la carte #312 donne accès aux pièces et aux étapes de vérification.
- **ES:** Al abrir la tarjeta #312 entramos al detalle completo de documentos y pasos.

---

## Chapter 03 — Task Details & Steps / تفاصيل المهمة والخطوات

- **Screen:** `task-details`
- **Start Time (1x):** 1:32
- **Default Card Description (AR):** متابعة مستندات الحساب، خطوات التحقق، والملاحظات الميدانية من نفس الشاشة.
- **Default Card Description (EN):** Inspect account documents, verification checklist steps, and field notes.

### Step 03.1 (`1:32` · `wait` → `detail.header-card`)
- **Inventory Covered:** `detail.header-card`
- **AR:** تُظهر البطاقة الأولى أولوية المهمة (عاجل) وتصنيف فتح الحساب ومكتب خدمة العملاء بالمعادي.
- **EN:** The top card clarifies Urgent priority, Accounts category, and the Maadi Onboarding Desk.
- **FR:** La carte supérieure précise la priorité Haute, la catégorie Comptes et le guichet Maadi.
- **ES:** La tarjeta superior muestra prioridad Alta, categoría Cuentas y la mesa de Maadi.

### Step 03.2 (`1:35` · `wait` → `detail.assignment-card`)
- **Inventory Covered:** `detail.assignment-card`
- **AR:** توضح بطاقة التكليف أن المهمة مُسندة من مدير الفرع مصطفى القاضي إلى أ. هبة عبدالرحمن.
- **EN:** The Assignment card traces accountability from Senior Manager Mostafa El-Kady to Heba Abdelrahman.
- **FR:** La section Attribution trace le suivi de Mostafa El-Kady vers Heba Abdelrahman.
- **ES:** La tarjeta Asignación muestra el flujo de Mostafa El-Kady hacia Heba Abdelrahman.

### Step 03.3 (`1:38` · `wait` → `detail.progress-card`)
- **Inventory Covered:** `detail.progress-card`
- **AR:** يعرض مؤشر المراحل وشريط التقدم الخماسي أن المهمة في مرحلة التنفيذ بنسبة 67%.
- **EN:** The 3-stage tracker and 5-dot bar show the onboarding file is In Progress at 67%.
- **FR:** Le suivi en 3 étapes et la barre à 5 points indiquent un avancement en cours de 67 %.
- **ES:** El indicador de 3 etapas y barra de 5 puntos muestran el expediente en curso al 67%.

### Step 03.4 (`1:41` · `scroll` → `detail.scroll-body`)
- **Inventory Covered:** `detail.scroll-body`
- **AR:** نمرر للأسفل للوصول إلى خطوات قائمة التحقق والمرفقات والتعليقات.
- **EN:** Scrolling down brings the checklist steps and uploaded documents into view.
- **FR:** Descendons vers les étapes de contrôle et les pièces justificatives.
- **ES:** Bajamos hacia los pasos de verificación y documentos adjuntos.

### Step 03.5 (`1:44` · `tap` → `detail.step.ba1`)
- **Inventory Covered:** `detail.step-checkbox`
- **AR:** إذا احتاجت بطاقة الرقم القومي لإعادة مطابقة، يمكن إلغاء التأشير لتتراجع النسبة إلى 33%.
- **EN:** If the national ID needs re-checking, unchecking step 1 immediately drops progress to 33%.
- **FR:** Si la pièce d'identité doit être revérifiée, décocher l'étape 1 ramène l'avancement à 33 %.
- **ES:** Si la identificación requiere revalidación, desmarcar el paso 1 baja el avance a 33%.

### Step 03.6 (`1:45` · `tap` → `detail.step.ba1`)
- **Inventory Covered:** `detail.step-checkbox`
- **AR:** نعيد تأكيد مطابقة الرقم القومي وإثبات الدخل لترتفع النسبة مجدداً إلى 67%.
- **EN:** Re-checking step 1 restores verification progress back to 67%.
- **FR:** Recocher l'étape 1 rétablit l'avancement vérifié à 67 %.
- **ES:** Volver a marcar el paso 1 restaura el progreso verificado al 67%.

### Step 03.7 (`1:47` · `tap` → `detail.step.ba2`)
- **Inventory Covered:** `detail.step-checkbox`
- **AR:** ونراجع خطوة مسح نموذج التوقيع المعتمد ضوئياً قبل اعتماد التفعيل.
- **EN:** We similarly verify the authorized signature specimen step can be reopened if needed.
- **FR:** On contrôle de même la numérisation du carton de signature certifié.
- **ES:** Verificamos igual el paso del escaneo de firma autorizada por si requiere ajuste.

### Step 03.8 (`1:49` · `tap` → `detail.step.ba2`)
- **Inventory Covered:** `detail.step-checkbox`
- **AR:** نؤكد وضوح نموذج التوقيع ضوئياً فتصبح الخطوتان الأوليان مكتملتين.
- **EN:** Re-confirming the signature scan locks both prerequisite KYC steps.
- **FR:** La confirmation du spécimen valide les deux premières étapes KYC.
- **ES:** Confirmar el escaneo de firma deja listos ambos pasos previos de KYC.

### Step 03.9 (`1:50` · `tap` → `detail.upload-btn`)
- **Inventory Covered:** `detail.upload-btn`
- **AR:** نضغط «رفع» لإرفاق تقرير التحقق النهائي بصيغة PDF داخل ملف العميل.
- **EN:** Tapping Upload attaches a fresh PDF verification report directly to the account file.
- **FR:** Ajouter joint un nouveau rapport PDF de vérification directement au dossier client.
- **ES:** Subir adjunta un nuevo informe PDF de verificación directo al expediente.

### Step 03.10 (`1:52` · `scroll` → `detail.scroll-body`)
- **Inventory Covered:** `detail.scroll-body`
- **AR:** نمرر لأسفل الشاشة لإضافة تعليق تدقيق وضبط جدولة التذكيرات.
- **EN:** Scrolling to the bottom reveals the audit comments and reminder schedule.
- **FR:** En bas de l’écran figurent les commentaires d’audit et les rappels.
- **ES:** Al final de la pantalla encontramos comentarios de auditoría y recordatorios.

### Step 03.11 (`1:55` · `type` → `detail.comment-input`)
- **Input / Selection:** AR: "تمت مطابقة التوقيع وإرفاق التقرير النهائي." | EN: "Signature specimen verified and final report attached." | FR: "Spécimen de signature validé et rapport final joint." | ES: "Firma verificada e informe final adjuntado."
- **Inventory Covered:** `detail.comment-input`
- **AR:** نكتب تعليقاً يوثق مطابقة التوقيع وإرفاق المستند لفريق المراجعة.
- **EN:** We write a field comment documenting signature verification for the audit trail.
- **FR:** Nous rédigeons un commentaire documentant la validation pour la piste d’audit.
- **ES:** Escribimos un comentario documentando la validación para el historial del caso.

### Step 03.12 (`1:59` · `tap` → `detail.comment-send-btn`)
- **Inventory Covered:** `detail.comment-send-btn`
- **AR:** نرسل التعليق ليظهر فوراً باسم المسؤول والتوقيت الحالي.
- **EN:** Submitting the comment logs it immediately with author name and timestamp.
- **FR:** L'envoi enregistre aussitôt la note avec auteur et horodatage.
- **ES:** Al enviarlo queda registrado al instante con autor y hora actual.

### Step 03.13 (`2:00` · `tap` → `detail.reminder-btn`)
- **Inventory Covered:** `detail.reminder-btn`
- **AR:** يمكن تشغيل أو إيقاف التذكير المجدول بلمسة واحدة حسب أولوية العميل.
- **EN:** Branch officers can toggle the scheduled reminder on or off with one tap.
- **FR:** Le rappel planifié peut être activé ou désactivé en un seul clic.
- **ES:** Se puede activar o desactivar el recordatorio programado con un solo toque.

### Step 03.14 (`2:02` · `tap` → `detail.alarm-btn`)
- **Inventory Covered:** `detail.alarm-btn`
- **AR:** وكذلك تفعيل تنبيه المتابعة العاجل لضمان عدم تجاوز زمن الخدمة.
- **EN:** And toggle the urgent SLA alarm so response times never slip.
- **FR:** Et basculer l'alarme urgente pour respecter les délais de service.
- **ES:** Y alternar la alarma urgente para no exceder los tiempos de atención.

### Step 03.15 (`2:04` · `scroll` → `detail.scroll-body`)
- **Inventory Covered:** `detail.scroll-body`
- **AR:** نصعد مجدداً لخطوة التفعيل الأخيرة لمتابعة اكتمال الشريط حتى 100%.
- **EN:** Scrolling back up lets us watch the progress bar fill to 100% on the final step.
- **FR:** Remontons vers la dernière étape pour voir la jauge atteindre 100 %.
- **ES:** Subimos hacia el paso final para ver la barra llenarse al 100%.

### Step 03.16 (`2:06` · `tap` → `detail.step.ba3`)
- **Inventory Covered:** `detail.step-checkbox`
- **AR:** نُؤشّر «تفعيل الحساب وإرسال رقم المرجع» فتقفز النسبة إلى 100% وتتحول المهمة إلى مكتملة!
- **EN:** Checking the final activation step pushes progress to 100% and pops a live KPI toast!
- **FR:** Cocher l'activation finale porte l'avancement à 100 % et affiche une alerte KPI !
- **ES:** Marcar la activación final lleva el progreso al 100% y muestra el aviso de KPI.

### Step 03.17 (`2:08` · `tap` → `toast.action-btn`)
- **Inventory Covered:** `toast.action-btn`
- **AR:** نضغط زر «الأداء» داخل الإشعار المنبثق للتحقق مباشرة من تحديث مؤشرات البنك.
- **EN:** Tapping Reports right inside the toast jumps straight to updated bank metrics.
- **FR:** Cliquer sur Rapports dans la notification ouvre aussitôt les indicateurs mis à jour.
- **ES:** Tocar Reportes dentro del aviso nos lleva directo a las métricas actualizadas.

### Step 03.18 (`2:10` · `tap` → `header.back-btn`)
- **Inventory Covered:** `header.back-btn`
- **AR:** نعود لشاشة تفاصيل المهمة لاستعراض أزرار الإجراء السفلية.
- **EN:** Returning to Task Details shows the pinned bottom action footer.
- **FR:** Revenons aux détails de la tâche pour voir les boutons d’action en bas.
- **ES:** Volvemos a Detalle de tarea para probar los botones fijos inferiores.

### Step 03.19 (`2:12` · `tap` → `detail.complete-btn`)
- **Inventory Covered:** `detail.complete-btn`
- **AR:** يمكن للمشرف أيضاً اعتماد الإغلاق مباشرة من زر «إتمام المهمة» السفلي.
- **EN:** Supervisors can also approve completion directly via the bottom Complete Task button.
- **FR:** Un responsable peut aussi approuver directement via Terminer en pied de page.
- **ES:** Los supervisores también pueden aprobar el cierre desde el botón Completar inferior.

### Step 03.20 (`2:14` · `tap` → `detail.start-btn`)
- **Inventory Covered:** `detail.start-btn`
- **AR:** ويفتح زر «ابدأ» شاشة التنفيذ الميداني فوراً، ثم نعود للمهام لإنشاء مهمة جديدة.
- **EN:** The Start button launches field execution; let us head back to Tasks to create a new ticket.
- **FR:** Démarrer ouvre l'exécution terrain ; retournons aux Tâches pour en créer une nouvelle.
- **ES:** Iniciar abre la ejecución en campo; volvamos a Tareas para crear una nueva.

### Step 03.21 (`2:16` · `tap` → `nav.tasks`)
- **Inventory Covered:** `nav.tasks`
- **AR:** نضغط تبويب «المهام» في الشريط السفلي للانتقال إلى إنشاء مهمة مصرفية جديدة.
- **EN:** Tapping Tasks in the bottom bar prepares us to create and assign a new request.
- **FR:** Appuyons sur Tâches en bas pour créer et assigner un nouveau dossier.
- **ES:** Tocamos Tareas en la barra inferior para crear y asignar una nueva solicitud.

---

## Chapter 04 — Create & Assign Task / إنشاء وإسناد مهمة

- **Screen:** `create-task`
- **Start Time (1x):** 2:17
- **Default Card Description (AR):** إسناد طلب فتح حساب، مراجعة ملف تمويل، أو بلاغ صيانة ATM فوراً.
- **Default Card Description (EN):** Assign a new onboarding file, loan check, or ATM maintenance ticket.

### Step 04.1 (`2:17` · `tap` → `tasks.fab-add-btn`)
- **Inventory Covered:** `tasks.fab-add-btn`
- **AR:** نضغط الزر العائم (+) في شاشة المهام لفتح نموذج إنشاء وإسناد مهمة جديدة.
- **EN:** Tapping the floating (+) button on Tasks launches the New Task builder.
- **FR:** Le bouton flottant (+) sur Tâches ouvre le formulaire de création de tâche.
- **ES:** El botón flotante (+) en Tareas abre el formulario de Nueva tarea.

### Step 04.2 (`2:19` · `tap` → `create.type.appointment`)
- **Inventory Covered:** `create.type.appointment`
- **AR:** يمكن اختيار «موعد» لجدولة لقاء عميل في الفرع أو زيارة صيانة.
- **EN:** Selecting Appointment schedules a timed branch meeting or site visit.
- **FR:** Rendez-vous planifie un entretien client en agence ou une visite technique.
- **ES:** Cita programa una reunión presencial en sucursal o visita de mantenimiento.

### Step 04.3 (`2:21` · `tap` → `create.type.todo`)
- **Inventory Covered:** `create.type.todo`
- **AR:** أو اختيار «قائمة» لبند تحقق سريع في بداية أو نهاية اليوم.
- **EN:** Choosing To-do creates a lightweight daily verification item.
- **FR:** Liste crée un point de contrôle rapide pour la journée.
- **ES:** Lista crea un elemento rápido de verificación diaria.

### Step 04.4 (`2:22` · `tap` → `create.type.task`)
- **Inventory Covered:** `create.type.task`
- **AR:** نحدد نوع «مهمة» لتتبع خطواتها ونسبة إنجازها في تقارير الفروع.
- **EN:** We pick Task so its checklist steps and progress feed live branch KPIs.
- **FR:** Nous choisissons Tâche afin de suivre ses étapes et son avancement dans les KPI.
- **ES:** Elegimos Tarea para dar seguimiento a sus pasos y avance en los indicadores.

### Step 04.5 (`2:24` · `tap` → `create.submit-btn`)
- **Inventory Covered:** `create.title-error`
- **AR:** عند الضغط على «إضافة المهمة» بدون عنوان، ينبّه النظام فوراً لتجنب المهام الناقصة.
- **EN:** Submitting without a title triggers instant validation so no incomplete task slips through.
- **FR:** Valider sans titre déclenche un contrôle immédiat pour éviter les tâches incomplètes.
- **ES:** Enviar sin título muestra validación inmediata para evitar tareas incompletas.

### Step 04.6 (`2:26` · `type` → `create.title-input`)
- **Input / Selection:** AR: "مراجعة ملف تمويل عقاري #805 — الشيخ زايد" | EN: "Mortgage Loan File Review #805 — Sheikh Zayed" | FR: "Revue dossier crédit immobilier #805 — Sheikh Zayed" | ES: "Revisión crédito hipotecario #805 — Sheikh Zayed"
- **Inventory Covered:** `create.title-input`
- **AR:** نكتب عنوان المهمة بوضوح: مراجعة ملف تمويل عقاري #805 لفرع الشيخ زايد.
- **EN:** We enter a clear task title: Mortgage Loan File Review #805 for Sheikh Zayed.
- **FR:** Nous saisissons un titre clair : Revue dossier crédit immobilier #805 à Sheikh Zayed.
- **ES:** Escribimos un título claro: Revisión crédito hipotecario #805 en Sheikh Zayed.

### Step 04.7 (`2:29` · `select` → `create.branch-select`)
- **Input / Selection:** sheikh-zayed
- **Inventory Covered:** `create.branch-select`
- **AR:** نختار فرع «الشيخ زايد» من القائمة المنسدلة لتصنيف الطلب تحت الفرع الصحيح.
- **EN:** Selecting Sheikh Zayed from the branch dropdown routes the request to that branch queue.
- **FR:** Sélectionner l'agence Sheikh Zayed classe le dossier dans la bonne file.
- **ES:** Seleccionar Sheikh Zayed en el menú enruta la solicitud a esa sucursal.

### Step 04.8 (`2:31` · `select` → `create.assignee-select`)
- **Input / Selection:** bnk-3
- **Inventory Covered:** `create.assignee-select`
- **AR:** ونسند المهمة إلى أ. زياد الشربيني، أخصائي الائتمان والامتثال.
- **EN:** We assign the file to Ziad El-Sherbiny, our Credit & KYC Specialist.
- **FR:** Nous assignons le dossier à Ziad El-Sherbiny, spécialiste crédit et KYC.
- **ES:** Asignamos el expediente a Ziad El-Sherbiny, especialista de crédito y KYC.

### Step 04.9 (`2:33` · `scroll` → `create.scroll-body`)
- **Inventory Covered:** `create.scroll-body`
- **AR:** نمرر للأسفل لضبط الموعد الزمني والتصنيف ومستوى الأولوية.
- **EN:** Scrolling down brings the schedule, category chips, priority, and details into view.
- **FR:** Descendons pour régler la date, la catégorie, la priorité et les précisions.
- **ES:** Bajamos para definir fecha, categoría, prioridad y detalles de ejecución.

### Step 04.10 (`2:36` · `select` → `create.day-select`)
- **Input / Selection:** 0
- **Inventory Covered:** `create.day-select`
- **AR:** نحدد يوم الاستحقاق «اليوم» ليظهر الملف فوراً في متابعة اليوم.
- **EN:** Setting the due date to Today ensures the review appears in today’s live KPIs.
- **FR:** Choisir Aujourd'hui comme échéance inclut ce dossier dans le suivi du jour.
- **ES:** Fijar el vencimiento para Hoy incluye el trámite en las métricas del día.

### Step 04.11 (`2:38` · `select` → `create.time-select`)
- **Input / Selection:** __index:2
- **Inventory Covered:** `create.time-select`
- **AR:** ونختار الساعة 02:00 ظهراً كموعد تسليم قبل إغلاق لجنة الائتمان.
- **EN:** And pick the afternoon 2:00 PM slot ahead of credit committee sign-off.
- **FR:** Et sélectionnons le créneau de 14h00 avant le comité de crédit.
- **ES:** Y elegimos el horario de las 14:00 antes del cierre del comité de crédito.

### Step 04.12 (`2:40` · `tap` → `create.category.loans`)
- **Inventory Covered:** `create.category-chip`
- **AR:** نختار تصنيف «ملفات التمويل» لربط المهمة بمسار الائتمان البنكي.
- **EN:** Picking the Loans category tags the request under credit operations.
- **FR:** Choisir la catégorie Crédits associe la demande au pôle financement.
- **ES:** Elegir la categoría Créditos etiqueta el caso dentro del flujo crediticio.

### Step 04.13 (`2:41` · `tap` → `create.priority.low`)
- **Inventory Covered:** `create.priority.low`
- **AR:** نستعرض مستويات الأولوية من «عادي»...
- **EN:** We preview priority levels from Low...
- **FR:** Nous passons en revue les priorités de Basse...
- **ES:** Revisamos los niveles de prioridad desde Baja...

### Step 04.14 (`2:43` · `tap` → `create.priority.medium`)
- **Inventory Covered:** `create.priority.medium`
- **AR:** إلى «متوسط» للمتابعة الاعتيادية...
- **EN:** through Medium for standard turnarounds...
- **FR:** à Moyenne pour le suivi standard...
- **ES:** pasando por Media para seguimiento estándar...

### Step 04.15 (`2:44` · `tap` → `create.priority.high`)
- **Inventory Covered:** `create.priority.high`
- **AR:** ونختار «عاجل» لتفعيل التنبيه التلقائي ومتابعة الملف بأقصى سرعة.
- **EN:** And lock High (Urgent) so the team receives an automatic alarm.
- **FR:** Et sélectionnons Haute pour déclencher l’alerte prioritaire.
- **ES:** Y marcamos Alta (Urgente) para activar la alarma automática del caso.

### Step 04.16 (`2:46` · `type` → `create.details-textarea`)
- **Input / Selection:** AR: "مراجعة تقييم العقار ومستندات الدخل قبل الاعتماد." | EN: "Verify property appraisal and income docs prior to approval." | FR: "Vérifier l'expertise du bien et les justificatifs de revenus." | ES: "Validar avalúo del inmueble y comprobantes de ingresos."
- **Inventory Covered:** `create.details-textarea`
- **AR:** نضيف تعليمات المراجعة المطلوبة في خانة التفاصيل.
- **EN:** We add clear review instructions in the Details box.
- **FR:** Nous ajoutons les consignes de vérification dans Détails.
- **ES:** Agregamos las instrucciones de revisión en el campo Detalles.

### Step 04.17 (`2:50` · `tap` → `create.voice-btn`)
- **Inventory Covered:** `create.voice-btn`
- **AR:** يوفر زر الميكروفون إملاءً صوتياً سريعاً للمديرين أثناء التنقل في تطبيق الجوال.
- **EN:** The mic button supports hands-free voice dictation in the native mobile app.
- **FR:** Le micro permet la dictée vocale rapide en mobilité sur l'app native.
- **ES:** El botón de micrófono ofrece dictado por voz en la aplicación móvil nativa.

### Step 04.18 (`2:52` · `tap` → `create.submit-btn`)
- **Inventory Covered:** `create.submit-btn`
- **AR:** نضغط «إضافة المهمة» فتُنشأ المهمة #805 وتُرسل تلقائياً لقناة الفريق مع شارة تنبيه!
- **EN:** Clicking Add task creates #805, posts it to Team Chat, and opens its details immediately!
- **FR:** Ajouter la tâche crée le dossier #805, le publie dans le chat et ouvre sa fiche !
- **ES:** Al pulsar Crear tarea se genera #805, se publica en el chat y se abre su ficha.

### Step 04.19 (`2:54` · `tap` → `nav.tasks`)
- **Inventory Covered:** `nav.tasks`
- **AR:** نفتح قائمة «المهام» لنتأكد من ظهور المهمة الجديدة #805 في صدارة القائمة وارتفاع العدادات.
- **EN:** Checking Tasks confirms the new #805 loan review now sits at the top of the list.
- **FR:** Ouvrir Tâches confirme que la nouvelle tâche #805 apparaît bien en tête de liste.
- **ES:** Entrar a Tareas confirma que la nueva tarea #805 ya encabeza la lista.

### Step 04.20 (`2:56` · `tap` → `tasks.card.latest`)
- **Inventory Covered:** `tasks.card`
- **AR:** نفتح المهمة #805 لنبدأ تنفيذها ميدانياً في شاشة «مهامي».
- **EN:** We open #805 to jump straight into field execution in My Tasks.
- **FR:** Ouvrons #805 pour passer à son exécution dans Mes tâches.
- **ES:** Abrimos #805 para pasar directo a su ejecución en Mis tareas.

---

## Chapter 05 — My Tasks & Execution / مهامي والتنفيذ الميداني

- **Screen:** `my-task`
- **Start Time (1x):** 2:58
- **Default Card Description (AR):** قائمة تنفيذ واضحة لمسؤول خدمة العملاء أو فني الصيانة الميداني.
- **Default Card Description (EN):** Focused checklist for customer care officers and ATM field technicians.

### Step 05.1 (`2:58` · `tap` → `header.execute-btn`)
- **Inventory Covered:** `header.execute-btn`
- **AR:** نضغط «تنفيذ» من شريط الهيدر للانتقال مباشرة إلى واجهة «مهامي» المركزة.
- **EN:** Tapping Execute in the header launches the focused My Tasks checklist view.
- **FR:** Exécuter dans l'en-tête ouvre directement l'espace ciblé Mes tâches.
- **ES:** Tocar Ejecutar en la cabecera abre la vista enfocada de Mis tareas.

### Step 05.2 (`3:00` · `wait` → `mytask.progress-card`)
- **Inventory Covered:** `mytask.progress-card`
- **AR:** تظهر المهمة الجديدة #805 جاهزة للتنفيذ بنسبة 0% وخطوتين بانتظار التحقق.
- **EN:** Our newly created #805 task appears here at 0% with 2 checklist steps ready.
- **FR:** Notre tâche #805 apparaît ici à 0 % avec 2 étapes prêtes à être validées.
- **ES:** La nueva tarea #805 aparece aquí al 0% con sus 2 pasos listos para ejecutar.

### Step 05.3 (`3:02` · `tap` → `mytask.step.0`)
- **Inventory Covered:** `mytask.step-checkbox`
- **AR:** يُؤشّر أ. زياد الخطوة الأولى فترتفع نسبة إنجاز المهمة الجديدة إلى 50% لحظياً.
- **EN:** Ziad checks off the first step on #805, immediately updating progress to 50%.
- **FR:** Ziad coche la première étape de #805, faisant grimper l’avancement à 50 %.
- **ES:** Ziad marca el primer paso de #805 y el avance sube de inmediato al 50%.

### Step 05.4 (`3:04` · `tap` → `mytask.chip.bnk-t3`)
- **Inventory Covered:** `mytask.chip`
- **AR:** نستخدم شريط التنقل السريع بالأعلى للانتقال إلى صيانة ماكينة ATM/104 بالشيخ زايد.
- **EN:** The top task chips let field staff switch seamlessly to ATM #104 in Sheikh Zayed.
- **FR:** Les onglets en haut permettent de basculer aussitôt vers le DAB #104 à Sheikh Zayed.
- **ES:** Las fichas superiores permiten cambiar rápido al mantenimiento del ATM #104.

### Step 05.5 (`3:06` · `tap` → `mytask.step.bm2`)
- **Inventory Covered:** `mytask.step-checkbox`
- **AR:** يُنهي م. كريم خطوة اختبار السحب التجريبي فترتفع نسبة صيانة الـ ATM إلى 67%.
- **EN:** Engineer Karim checks off the test dispense check, moving ATM #104 to 67%.
- **FR:** L'ingénieur Karim valide le test de distribution, portant le DAB #104 à 67 %.
- **ES:** El técnico Karim marca la prueba de dispensación, subiendo el ATM #104 al 67%.

### Step 05.6 (`3:08` · `type` → `mytask.note-input`)
- **Input / Selection:** AR: "تم اختبار السحب التجريبي وتصفير العداد." | EN: "Test dispense passed and cassette counter verified." | FR: "Test de retrait réussi et compteur cassette vérifié." | ES: "Prueba de dispensación aprobada y contador verificado."
- **Inventory Covered:** `mytask.note-input`
- **AR:** يسجل الفني ملاحظته الميدانية مباشرة من الموقع دون الحاجة للاتصال بالفرع.
- **EN:** The field technician logs an on-site execution note directly from mobile.
- **FR:** Le technicien saisit une note d'intervention sur place depuis son mobile.
- **ES:** El técnico registra una nota de campo directamente desde el lugar de servicio.

### Step 05.7 (`3:12` · `tap` → `mytask.note-send-btn`)
- **Inventory Covered:** `mytask.note-send-btn`
- **AR:** نحفظ الملاحظة الميدانية لتُضاف فوراً إلى سجل صيانة الماكينة.
- **EN:** Saving the field note appends it immediately to the ATM maintenance log.
- **FR:** Enregistrer la note l’ajoute instantanément au journal de maintenance DAB.
- **ES:** Al guardar la nota queda registrada al instante en la bitácora del ATM.

### Step 05.8 (`3:13` · `tap` → `mytask.complete-btn`)
- **Inventory Covered:** `mytask.complete-btn`
- **AR:** نضغط «إتمام المهمة» لتعود ماكينة 104 للخدمة بنسبة 100% وتتحدث مؤشرات البنك.
- **EN:** Tapping Complete Task brings ATM #104 to 100% online and updates branch KPIs.
- **FR:** Terminer la tâche remet le DAB #104 en ligne à 100 % et actualise les KPI.
- **ES:** Tocar Completar tarea deja el ATM #104 al 100% en línea y actualiza los KPI.

### Step 05.9 (`3:15` · `tap` → `mytask.reports-btn`)
- **Inventory Covered:** `mytask.reports-btn`
- **AR:** يتيح زر «التقارير» التحقق السريع من أثر التنفيذ قبل الانتقال لمحادثة الفريق.
- **EN:** The Reports shortcut previews the KPI impact right before we open Team Chat.
- **FR:** Le raccourci Rapports permet de voir l'impact avant d'ouvrir le Chat d'équipe.
- **ES:** El botón Reportes previsualiza el impacto antes de pasar al Chat de equipo.

---

## Chapter 06 — Team Channel Chat / محادثة الفريق المدمجة

- **Screen:** `team-chat`
- **Start Time (1x):** 3:17
- **Default Card Description (AR):** قناة تواصل مباشرة بين مدير الفرع وخدمة العملاء والائتمان وفني الـ ATM.
- **Default Card Description (EN):** Direct team channel linking Branch Ops, Customer Care, Credit, and ATM Tech.

### Step 06.1 (`3:17` · `tap` → `nav.chat`)
- **Inventory Covered:** `nav.chat`
- **AR:** نفتح تبويب «المحادثة» الذي يحمل شارة الرسالة الجديدة المرتبطة بالمهمة #805.
- **EN:** Tapping Chat opens the team channel, clearing the unread badge triggered by task #805.
- **FR:** Le bouton Chat ouvre le canal d’équipe et acquitte le badge de la tâche #805.
- **ES:** Al tocar Chat abrimos el canal del equipo y limpiamos la insignia de la tarea #805.

### Step 06.2 (`3:19` · `tap` → `chat.attached-task.latest`)
- **Inventory Covered:** `chat.attached-task`
- **AR:** تظهر المهمة المضافة #805 كبطاقة تفاعلية داخل المحادثة؛ بضغطة «عرض» تفتح تفاصيلها مباشرة.
- **EN:** Task #805 appears linked right inside the thread—tapping View opens its file directly.
- **FR:** La tâche #805 est liée dans le fil ; cliquer sur Voir ouvre directement sa fiche.
- **ES:** La tarea #805 aparece vinculada en el hilo; tocar Ver abre su ficha directa.

### Step 06.3 (`3:21` · `tap` → `header.back-btn`)
- **Inventory Covered:** `header.back-btn`
- **AR:** نعود بسلاسة إلى قناة المحادثة لاستكمال التواصل مع الفريق.
- **EN:** We step right back into the team channel to continue coordinating.
- **FR:** Nous revenons dans le fil de discussion pour poursuivre la coordination.
- **ES:** Regresamos al hilo del canal para seguir coordinando con el equipo.

### Step 06.4 (`3:23` · `tap` → `chat.secure-banner-close`)
- **Inventory Covered:** `chat.secure-banner-close`
- **AR:** بعد الاطلاع على تنبيه «محادثة آمنة»، نغلقه لتوسيع مساحة قراءة الرسائل.
- **EN:** We dismiss the Secure chat banner to maximize thread reading space.
- **FR:** Nous masquons la bannière de chiffrement pour agrandir la zone de lecture.
- **ES:** Ocultamos el aviso de Chat seguro para ampliar el espacio de lectura.

### Step 06.5 (`3:25` · `tap` → `chat.info-btn`)
- **Inventory Covered:** `chat.info-btn`, `chat.info-view`
- **AR:** نفتح معلومات القناة (⋮) لاستعراض إجمالي المهام وأدوار أعضاء الفرع الأربعة.
- **EN:** Opening Channel Info shows total branch tasks and all four team members with roles.
- **FR:** Les infos du canal affichent le total des tâches et les quatre membres avec leurs rôles.
- **ES:** La información del canal muestra el total de tareas y los cuatro integrantes con su rol.

### Step 06.6 (`3:27` · `tap` → `chat.info-back-btn`)
- **Inventory Covered:** `chat.info-back-btn`
- **AR:** نعود من معلومات القناة إلى سجل المحادثة الرئيسي.
- **EN:** Returning from Channel Info brings us back to the active message thread.
- **FR:** Revenir des infos du canal ramène au fil de discussion actif.
- **ES:** Volver desde Información del canal nos regresa a la conversación activa.

### Step 06.7 (`3:29` · `tap` → `chat.emoji-btn`)
- **Inventory Covered:** `chat.emoji-btn`
- **AR:** نرسل تفاعلاً سريعاً (👍) لتأكيد استلام تحديث المهندس كريم.
- **EN:** Sending a quick 👍 reaction acknowledges Karim’s ATM update in one tap.
- **FR:** Un pouce levé rapide 👍 accuse réception de la mise à jour de Karim.
- **ES:** Un toque rápido en 👍 confirma la recepción del reporte de Karim.

### Step 06.8 (`3:31` · `type` → `chat.text-input`)
- **Input / Selection:** AR: "شكراً كريم، برجاء متابعة ملف #805 مع زياد." | EN: "Thanks Karim, Ziad please prioritize loan file #805 next." | FR: "Merci Karim, Ziad merci de prioriser le dossier #805." | ES: "Gracias Karim, Ziad por favor prioriza el crédito #805."
- **Inventory Covered:** `chat.text-input`
- **AR:** نكتب رسالة توجيه واضحة في حقل المحادثة لتنسيق الخطوة التالية.
- **EN:** We type a direct coordination message for the credit specialist.
- **FR:** Nous rédigeons un message clair pour coordonner l’étape suivante.
- **ES:** Escribimos un mensaje directo para coordinar el siguiente paso.

### Step 06.9 (`3:34` · `tap` → `chat.send-btn`)
- **Inventory Covered:** `chat.send-btn`, `chat.thread-scroll`
- **AR:** نرسل الرسالة فيظهر مؤشر الكتابة الحي ويصل رد الزميل في القناة فوراً.
- **EN:** Sending displays the colleague typing dots followed by a live reply in the thread.
- **FR:** L'envoi affiche les points de saisie puis la réponse en direct d'un collègue.
- **ES:** Al enviar aparecen los puntos de escritura y la respuesta en vivo del equipo.

### Step 06.10 (`3:37` · `hold` → `chat.mic-record-btn`)
- **Inventory Covered:** `chat.mic-record-btn`
- **AR:** نضغط مطولاً على زر الميكروفون لتسجيل رسالة صوتية مع المؤقت والموجة الصوتية، ثم نفلت للإرسال.
- **EN:** Pressing and holding the mic records a voice note with live timer and waveform—release to send.
- **FR:** Un appui long sur le micro enregistre une note vocale avec minuterie et onde, puis envoie.
- **ES:** Mantener pulsado el micrófono graba una nota de voz con temporizador y onda, y al soltar se envía.

### Step 06.11 (`3:42` · `tap` → `chat.attach-btn`)
- **Inventory Covered:** `chat.attach-btn`
- **AR:** نفتح قائمة المرفقات والإجراءات السريعة من أيقونة المشبك.
- **EN:** Tapping the paperclip opens the Send or Create quick-actions sheet.
- **FR:** Le trombone ouvre la feuille Envoyer ou Créer.
- **ES:** El clip abre el menú rápido de Enviar o Crear.

### Step 06.12 (`3:44` · `tap` → `chat.sheet.gallery`)
- **Inventory Covered:** `chat.sheet.gallery`
- **AR:** يمكن إرسال صور من «معرض» الهاتف لتوثيق المستندات المصرفية.
- **EN:** Teams can pick photos from Gallery to share scanned branch receipts.
- **FR:** La Galerie permet de partager des photos de justificatifs.
- **ES:** Galería permite compartir fotos de comprobantes o documentos.

### Step 06.13 (`3:45` · `tap` → `chat.attach-btn`)
- **Inventory Covered:** `chat.attach-btn`
- **AR:** نفتح القائمة مجدداً لاختبار خيار الكاميرا الميدانية.
- **EN:** Reopening the sheet lets us preview instant Camera capture.
- **FR:** Rouvrons la feuille pour tester l'option Caméra terrain.
- **ES:** Reabrimos el menú para probar la captura con Cámara.

### Step 06.14 (`3:47` · `tap` → `chat.sheet.camera`)
- **Inventory Covered:** `chat.sheet.camera`
- **AR:** تفتح «كاميرا» التصوير المباشر لتوثيق أعطال الصراف الآلي فورياً.
- **EN:** Camera launches direct photo capture for ATM field diagnostics.
- **FR:** Caméra lance la prise de vue directe pour documenter une panne DAB.
- **ES:** Cámara abre la toma directa para documentar incidencias en cajeros.

### Step 06.15 (`3:49` · `tap` → `chat.attach-btn`)
- **Inventory Covered:** `chat.attach-btn`
- **AR:** نفتح المرفقات لاستعراض خيار إرسال الفيديو.
- **EN:** Opening attachments again to preview Video sharing.
- **FR:** Ouvrons de nouveau les pièces pour voir le partage Vidéo.
- **ES:** Abrimos de nuevo para revisar el envío de Video.

### Step 06.16 (`3:50` · `tap` → `chat.sheet.video`)
- **Inventory Covered:** `chat.sheet.video`
- **AR:** يتيح خيار «فيديو» إرسال مقطع قصير لحالة الماكينة أو صالة العملاء.
- **EN:** Video shares short diagnostic clips directly inside the channel.
- **FR:** Vidéo permet d’envoyer une courte séquence de diagnostic dans le canal.
- **ES:** Video permite compartir clips cortos de diagnóstico en el canal.

### Step 06.17 (`3:52` · `tap` → `chat.attach-btn`)
- **Inventory Covered:** `chat.attach-btn`
- **AR:** ونستعرض خيار إرفاق «ملف» من القائمة نفسها.
- **EN:** We reopen the sheet to test attaching a File.
- **FR:** Rouvrons le menu pour l'option Fichier.
- **ES:** Abrimos el menú para probar la opción Archivo.

### Step 06.18 (`3:53` · `tap` → `chat.sheet.file`)
- **Inventory Covered:** `chat.sheet.file`
- **AR:** يرفع خيار «ملف» نماذج الاعتماد والمستندات الرسمية بين الإدارات.
- **EN:** File attaches PDF forms and compliance memos across departments.
- **FR:** Fichier permet de transmettre formulaires PDF et notes de conformité.
- **ES:** Archivo adjunta formularios PDF y memorandos entre áreas del banco.

### Step 06.19 (`3:55` · `tap` → `chat.attach-btn`)
- **Inventory Covered:** `chat.attach-btn`
- **AR:** نفتح القائمة لاختبار الإجراءات السريعة داخل المحادثة.
- **EN:** Reopening the sheet highlights the quick workflow actions below.
- **FR:** Ouvrons le menu pour les actions rapides en bas de feuille.
- **ES:** Abrimos de nuevo para probar las acciones rápidas del canal.

### Step 06.20 (`3:57` · `tap` → `chat.sheet.quick-reminder`)
- **Inventory Covered:** `chat.sheet.quick-reminder`
- **AR:** يُفعّل «تذكير سريع» تنبيهاً فورياً لجميع أعضاء القناة دون مغادرة الدردشة.
- **EN:** Quick Reminder sets an instant channel alert without leaving the conversation.
- **FR:** Rappel rapide programme une alerte immédiate sans quitter la discussion.
- **ES:** Recordatorio activa una alerta rápida para todo el canal sin salir del chat.

### Step 06.21 (`3:58` · `tap` → `chat.attach-btn`)
- **Inventory Covered:** `chat.attach-btn`
- **AR:** نفتح القائمة أيضاً لتجربة إنشاء مهمة مباشرة من المحادثة.
- **EN:** Let us also verify creating a Task directly from Team Chat.
- **FR:** Testons également la création directe de tâche depuis le chat.
- **ES:** Probemos también la creación directa de tarea desde el chat.

### Step 06.22 (`4:00` · `tap` → `chat.sheet.add-task`)
- **Inventory Covered:** `chat.sheet.add-task`
- **AR:** ينقلنا زر «إضافة مهمة» فوراً لنموذج التكليف، ثم نعود للمحادثة.
- **EN:** Add Task jumps straight to task creation, and we can return cleanly anytime.
- **FR:** Ajouter tâche ouvre la création, puis nous revenons au chat.
- **ES:** Crear tarea abre el creador al instante; volvemos al chat.

### Step 06.23 (`4:02` · `tap` → `header.back-btn`)
- **Inventory Covered:** `header.back-btn`
- **AR:** نرجع للمحادثة لإنشاء موعد مؤقت وحذفه كتجربة كاملة لدورة حياة المهمة.
- **EN:** Returning to Chat lets us test Add Appointment and full task deletion.
- **FR:** De retour dans le chat, testons Ajouter RDV puis la suppression d'un dossier.
- **ES:** De vuelta al chat, probamos Crear cita y la eliminación de una tarea.

### Step 06.24 (`4:03` · `tap` → `chat.attach-btn`)
- **Inventory Covered:** `chat.attach-btn`
- **AR:** نفتح قائمة الإجراءات السريعة لاختيار «إضافة موعد».
- **EN:** Opening the sheet to pick Add Appointment.
- **FR:** Ouvrons le menu pour choisir Ajouter RDV.
- **ES:** Abrimos el menú para elegir Crear cita.

### Step 06.25 (`4:05` · `tap` → `chat.sheet.add-appointment`)
- **Inventory Covered:** `chat.sheet.add-appointment`
- **AR:** ننشئ بنداً تجريبياً من اختصار «إضافة موعد» لتجربة الحذف الآمن.
- **EN:** Add Appointment opens the builder so we can demonstrate safe task deletion.
- **FR:** Ajouter RDV ouvre le formulaire pour montrer ensuite la suppression sécurisée.
- **ES:** Crear cita abre el formulario para demostrar luego el borrado seguro.

### Step 06.26 (`4:06` · `type` → `create.title-input`)
- **Input / Selection:** AR: "معاينة مؤقتة للفرع" | EN: "Temp Branch Inspection" | FR: "Visite agence temporaire" | ES: "Inspección temporal sucursal"
- **Inventory Covered:** `create.title-input`
- **AR:** نكتب عنوان الموعد المؤقت ثم نحفظه لنستعرض خيار الحذف.
- **EN:** We enter a temporary appointment title and save it to test deletion.
- **FR:** Nous saisissons un titre temporaire et validons pour tester la suppression.
- **ES:** Escribimos un título temporal y guardamos para probar la eliminación.

### Step 06.27 (`4:09` · `tap` → `create.submit-btn`)
- **Inventory Covered:** `create.submit-btn`
- **AR:** بعد الحفظ، يظهر زر سلة المهملات في الشريط السفلي لإزالة المهام الملغاة.
- **EN:** Once saved, the trash icon in the footer lets managers remove cancelled items.
- **FR:** Une fois créé, l'icône corbeille en bas permet de retirer un dossier annulé.
- **ES:** Una vez creado, el ícono de papelera abajo permite eliminar casos cancelados.

### Step 06.28 (`4:10` · `tap` → `detail.delete-btn`)
- **Inventory Covered:** `detail.delete-btn`
- **AR:** نحذف الموعد المؤقت ليبقى سجل الفروع نظيفاً وتظل مهمة #805 نشطة.
- **EN:** Deleting the temporary item keeps the branch log clean while task #805 remains active.
- **FR:** Supprimer cet élément temporaire garde le journal propre tout en conservant #805.
- **ES:** Eliminar el registro temporal mantiene la lista limpia conservando la tarea #805.

### Step 06.29 (`4:12` · `tap` → `nav.chat`)
- **Inventory Covered:** `nav.chat`
- **AR:** نعود للمحادثة لإغلاق نافذة المرفقات بشكل صريح.
- **EN:** Back in Chat, let us also verify dismissing the attachment sheet via Close.
- **FR:** De retour dans le chat, vérifions la fermeture de la feuille via Fermer.
- **ES:** De vuelta en el chat, comprobemos el cierre del menú mediante Cerrar.

### Step 06.30 (`4:14` · `tap` → `chat.attach-btn`)
- **Inventory Covered:** `chat.attach-btn`
- **AR:** نفتح النافذة ثم نضغط زر «إغلاق».
- **EN:** Opening the sheet so we can tap Close.
- **FR:** Ouvrons la feuille pour cliquer sur Fermer.
- **ES:** Abrimos la hoja para pulsar Cerrar.

### Step 06.31 (`4:15` · `tap` → `chat.sheet.close-btn`)
- **Inventory Covered:** `chat.sheet.close-btn`
- **AR:** يُغلق زر «إغلاق» نافذة الوسائط بسلاسة.
- **EN:** Tapping Close dismisses the Send or Create sheet cleanly.
- **FR:** Fermer replie proprement la feuille d’actions.
- **ES:** Cerrar oculta limpiamente el menú de acciones.

### Step 06.32 (`4:17` · `tap` → `chat.back-btn`)
- **Inventory Covered:** `chat.back-btn`
- **AR:** نغادر المحادثة عبر سهم الرجوع في الهيدر قبل مراجعة تقارير الأداء النهائية.
- **EN:** We use the chat header back arrow before opening the Performance & Team IQ dashboard.
- **FR:** La flèche retour du chat nous ramène avant d’ouvrir les statistiques Performance.
- **ES:** Usamos la flecha atrás del chat antes de revisar el panel final de Desempeño.

---

## Chapter 07 — Performance & Team IQ / الأداء ومؤشر الفريق

- **Screen:** `performance`
- **Start Time (1x):** 4:19
- **Default Card Description (AR):** مؤشرات تجريبية للطلبات المنجزة وزمن المعالجة وجاهزية أجهزة الصراف.
- **Default Card Description (EN):** Demo metrics for processed requests, handling time, and ATM availability.

### Step 07.1 (`4:19` · `tap` → `nav.performance`)
- **Inventory Covered:** `nav.performance`
- **AR:** ننتقل لتبويب «الأداء» لمشاهدة انعكاس المهام المنجزة والمهمة الجديدة #805 لحظياً.
- **EN:** Opening Performance reflects our completed tasks and newly created #805 request live.
- **FR:** Performance reflète en temps réel nos tâches achevées et le nouveau dossier #805.
- **ES:** Al abrir Desempeño vemos reflejados en vivo los cierres y el nuevo crédito #805.

### Step 07.2 (`4:21` · `wait` → `perf.team-iq-card`)
- **Inventory Covered:** `perf.team-iq-card`, `perf.metrics-strip`
- **AR:** يجمع مؤشر كفاءة الفريق الدائري نسبة الإنجاز وتوازن المهام وتقليل التأخيرات مع مقاييس الأداء الأربعة.
- **EN:** The Team IQ ring and 4-column metrics combine completion, balance, and delay reduction live.
- **FR:** L'anneau Team IQ et les 4 métriques combinent achèvement, charge et réduction des retards.
- **ES:** El anillo Team IQ y las 4 métricas combinan cumplimiento, balance y control de atrasos.

### Step 07.3 (`4:24` · `tap` → `perf.period.today`)
- **Inventory Covered:** `perf.period.today`
- **AR:** نفلتر التقارير حسب «اليوم» لقياس كفاءة الفروع اليومية بما فيها ملف #805.
- **EN:** Filtering analytics by Today updates Team IQ strictly for today’s workload including #805.
- **FR:** Filtrer sur Aujourd'hui recalcule le Team IQ uniquement sur les tâches du jour dont #805.
- **ES:** Filtrar por Hoy recalcula Team IQ estrictamente con la carga de hoy, incluido #805.

### Step 07.4 (`4:26` · `tap` → `perf.period.week`)
- **Inventory Covered:** `perf.period.week`
- **AR:** ثم نختار «هذا الأسبوع» لمقارنة أداء الفروع خلال الأسبوع الجاري.
- **EN:** Switching to This Week compares branch throughput across the current week.
- **FR:** Cette semaine compare le rendement des agences sur la semaine en cours.
- **ES:** Esta semana compara el rendimiento de las sucursales en la semana actual.

### Step 07.5 (`4:28` · `tap` → `perf.period.month`)
- **Inventory Covered:** `perf.period.month`
- **AR:** و«هذا الشهر» لمراجعة الاتجاه الشهري العام.
- **EN:** And This Month reviews broader monthly branch velocity.
- **FR:** Et Ce mois-ci examine la tendance mensuelle globale.
- **ES:** Y Este mes revisa la tendencia mensual general.

### Step 07.6 (`4:29` · `tap` → `perf.period.all`)
- **Inventory Covered:** `perf.period.all`
- **AR:** نعود إلى «الكل» لاستعراض الترتيب الكامل لأعضاء الفريق ومؤشرات القطاع.
- **EN:** Returning to All Time prepares the full member ranking and bank KPI breakdown.
- **FR:** Revenir à Tout affiche le classement complet des membres et les KPI bancaires.
- **ES:** Volver a Todo muestra el ranking completo del equipo y los KPI bancarios.

### Step 07.7 (`4:31` · `scroll` → `perf.scroll-body`)
- **Inventory Covered:** `perf.scroll-body`, `perf.member-ranking`
- **AR:** نمرر لقسم «أداء الأعضاء» لمشاهدة ترتيب فريق البنك الأربعة مع نسب الإنجاز المحدّثة.
- **EN:** Scrolling down reveals the 4-member ranking with live completion percentages.
- **FR:** Défiler dévoile le classement des 4 membres avec leurs pourcentages actualisés.
- **ES:** Al bajar vemos el ranking de los 4 integrantes con sus porcentajes en vivo.

### Step 07.8 (`4:35` · `scroll` → `perf.scroll-body`)
- **Inventory Covered:** `perf.kpis-list`
- **AR:** ونتابع للأسفل لقراءة مؤشرات البنوك الحية: الطلبات المنجزة، زمن المعالجة، الشكاوى، وجاهزية الـ ATM.
- **EN:** At the bottom sit the four bank KPIs: Requests Processed, Avg Handling Time, Open Complaints, and ATMs Online.
- **FR:** En bas figurent les 4 KPI bancaires : demandes, délai moyen, réclamations et disponibilité DAB.
- **ES:** Abajo aparecen los 4 KPI bancarios: solicitudes, tiempo promedio, quejas y ATM activos.

### Step 07.9 (`4:39` · `tap` → `perf.export-btn`)
- **Inventory Covered:** `perf.export-btn`
- **AR:** نضغط «تصدير التقرير» لإخراج ملخص الأداء التنفيذي للفترة المحددة.
- **EN:** Tapping Export Report generates an executive summary for the active period.
- **FR:** Exporter le rapport génère la synthèse exécutive de la période choisie.
- **ES:** Exportar reporte genera el resumen ejecutivo para el periodo seleccionado.

### Step 07.10 (`4:41` · `tap` → `header.bell-btn`)
- **Inventory Covered:** `header.bell-btn`, `header.notif-dropdown`
- **AR:** نفتح جرس الإشعارات في الهيدر لمتابعة التنبيهات غير المقروءة عبر الفروع.
- **EN:** Opening the header Notification Bell reveals unread alerts across branches.
- **FR:** La cloche en en-tête ouvre la liste des alertes non lues dans les agences.
- **ES:** La campana en la cabecera muestra las alertas pendientes de las sucursales.

### Step 07.11 (`4:43` · `tap` → `header.notif-item-bnk-n1`)
- **Inventory Covered:** `header.notif-item`
- **AR:** بالنقر على تنبيه الشكوى المتأخرة #709، يفتح التطبيق ملفها فوراً ويحدده كمقروء.
- **EN:** Tapping the overdue #709 alert opens that complaint directly and marks it read.
- **FR:** Cliquer sur l'alerte #709 ouvre directement la réclamation et la marque comme lue.
- **ES:** Tocar la alerta #709 abre la queja directamente y la marca como leída.

### Step 07.12 (`4:45` · `tap` → `header.back-btn`)
- **Inventory Covered:** `header.back-btn`
- **AR:** نعود من ملف الشكوى إلى شاشة الأداء لإكمال تصفية باقي التنبيهات.
- **EN:** Returning from the complaint file brings back the Performance header.
- **FR:** Revenir du dossier ramène à l’en-tête des statistiques Performance.
- **ES:** Volver del expediente nos regresa a la cabecera de Desempeño.

### Step 07.13 (`4:46` · `tap` → `header.bell-btn`)
- **Inventory Covered:** `header.bell-btn`
- **AR:** نفتح جرس الإشعارات مرة أخرى لتصفية باقي التنبيهات.
- **EN:** We reopen the Notification Bell to clear the remaining alerts.
- **FR:** Rouvrons les notifications pour acquitter les alertes restantes.
- **ES:** Reabrimos la campana para limpiar el resto de las alertas.

### Step 07.14 (`4:48` · `tap` → `header.notif-mark-read`)
- **Inventory Covered:** `header.notif-mark-read`
- **AR:** نضغط «تحديد كمقروء» ليصبح صندوق التنبيهات صفراً وتختفي النقطة الحمراء.
- **EN:** Tapping Mark read clears all remaining alerts and removes the unread badge.
- **FR:** Tout lu acquitte les notifications restantes et retire le point rouge.
- **ES:** Leídas limpia todas las alertas restantes y quita el punto indicador.

### Step 07.15 (`4:50` · `tap` → `nav.home`)
- **Inventory Covered:** `nav.home`
- **AR:** نعود إلى الرئيسية بعد إتمام جولة كاملة لعمليات بنك الواحة، ويمكن إعادة التشغيل في أي وقت.
- **EN:** Returning to Home completes the full Al-Waha Bank operations walkthrough.
- **FR:** Retour à l'accueil : le parcours complet d'Al-Waha Bank est terminé.
- **ES:** Volver a Inicio completa todo el recorrido operativo de Al-Waha Bank.

---
