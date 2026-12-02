import ahmedHassanImg from "../../assets/images/ahmed.webp";
import saraMohamedImg from "../../assets/images/sara.webp";
import omarKhaledImg from "../../assets/images/omar.webp";
import noorAhmedImg from "../../assets/images/noor.webp";
import {
  BilingualText,
  IndustryTabConfig,
  TaskStatusFilter,
} from "../../demo/demoTypes";

export { ahmedHassanImg, saraMohamedImg, omarKhaledImg, noorAhmedImg };

export const DEFAULT_STATUS_FILTERS: { id: TaskStatusFilter; label: BilingualText }[] = [
  { id: "all", label: { ar: "الكل", en: "All" } },
  { id: "in-progress", label: { ar: "جاري التنفيذ", en: "Active" } },
  { id: "completed", label: { ar: "مكتملة", en: "Done" } },
  { id: "pending", label: { ar: "قيد الانتظار", en: "Pending" } },
];

export function buildIndustryTabs(custom: {
  homeDesc: BilingualText;
  tasksDesc: BilingualText;
  detailDesc: BilingualText;
  createDesc: BilingualText;
  myTaskDesc: BilingualText;
  chatDesc: BilingualText;
  perfDesc: BilingualText;
}): IndustryTabConfig[] {
  return [
    {
      id: "home",
      num: "01",
      icon: "layoutGrid",
      title: { ar: "نظرة عامة ولوحة المتابعة", en: "Overview & Snapshot" },
      description: custom.homeDesc,
    },
    {
      id: "tasks",
      num: "02",
      icon: "listChecks",
      title: { ar: "قائمة المهام والفروع", en: "Tasks & Branches" },
      description: custom.tasksDesc,
    },
    {
      id: "task-details",
      num: "03",
      icon: "fileCheck2",
      title: { ar: "تفاصيل المهمة والخطوات", en: "Task Details & Steps" },
      description: custom.detailDesc,
    },
    {
      id: "create-task",
      num: "04",
      icon: "filePlus2",
      title: { ar: "إنشاء وإسناد مهمة", en: "Create & Assign Task" },
      description: custom.createDesc,
    },
    {
      id: "my-task",
      num: "05",
      icon: "clipboardCheck",
      title: { ar: "مهامي والتنفيذ الميداني", en: "My Tasks & Execution" },
      description: custom.myTaskDesc,
    },
    {
      id: "team-chat",
      num: "06",
      icon: "messagesSquare",
      title: { ar: "محادثة الفريق المدمجة", en: "Team Channel Chat" },
      description: custom.chatDesc,
    },
    {
      id: "performance",
      num: "07",
      icon: "trendingUp",
      title: { ar: "الأداء ومؤشر الفريق", en: "Performance & Team IQ" },
      description: custom.perfDesc,
    },
  ];
}
