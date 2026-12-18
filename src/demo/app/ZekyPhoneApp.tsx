import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { StatusBar } from './components/StatusBar';
import { TabBar } from './components/TabBar';
import { useZekyStore } from './store';
import { DARK_SCREENS, TAB_BAR_SCREENS } from './types';

// Home & Tasks (6)
import { TodayScreen } from './screens/home/TodayScreen';
import { GotItSheet } from './screens/home/GotItSheet';
import { TasksScreen } from './screens/home/TasksScreen';
import { TaskDetailScreen } from './screens/home/TaskDetailScreen';
import { NewTaskSheet } from './screens/home/NewTaskSheet';
import { ListeningLockScreen } from './screens/home/ListeningLockScreen';

// Spaces (9)
import { SpacesListScreen } from './screens/spaces/SpacesListScreen';
import { ListeningScreen } from './screens/spaces/ListeningScreen';
import { MarketingSpaceScreen } from './screens/spaces/MarketingSpaceScreen';
import { PeopleScreen } from './screens/spaces/PeopleScreen';
import { OrgMekkScreen } from './screens/spaces/OrgMekkScreen';
import { RolesScreen } from './screens/spaces/RolesScreen';
import { DashboardScreen } from './screens/spaces/DashboardScreen';
import { NewSpaceSheet } from './screens/spaces/NewSpaceSheet';
import { JoinSpaceSheet } from './screens/spaces/JoinSpaceSheet';

// Calendar (5)
import { CalendarMonthScreen } from './screens/calendar/CalendarMonthScreen';
import { CalendarDayScreen } from './screens/calendar/CalendarDayScreen';
import { EventDetailsScreen } from './screens/calendar/EventDetailsScreen';
import { ConnectCalendarScreen } from './screens/calendar/ConnectCalendarScreen';
import { NewEventSheet } from './screens/calendar/NewEventSheet';

// Chats & Calls (7)
import { ChatsListScreen } from './screens/chats/ChatsListScreen';
import { ChatEmptyScreen } from './screens/chats/ChatEmptyScreen';
import { MarketingChatScreen } from './screens/chats/MarketingChatScreen';
import { IncomingCallScreen } from './screens/chats/IncomingCallScreen';
import { ActiveCallScreen } from './screens/chats/ActiveCallScreen';
import { NewChatSheet } from './screens/chats/NewChatSheet';
import { SendTaskSheet } from './screens/chats/SendTaskSheet';

// Goals (5)
import { GoalsListScreen } from './screens/goals/GoalsListScreen';
import { GoalDetailScreen } from './screens/goals/GoalDetailScreen';
import { TeamProgressScreen } from './screens/goals/TeamProgressScreen';
import { NewGoalSheet } from './screens/goals/NewGoalSheet';
import { LinkTaskSheet } from './screens/goals/LinkTaskSheet';

// Meetings (7)
import { MeetingsListScreen } from './screens/meetings/MeetingsListScreen';
import { RecordingScreen } from './screens/meetings/RecordingScreen';
import { MeetingSummaryScreen } from './screens/meetings/MeetingSummaryScreen';
import { ReviewTasksScreen } from './screens/meetings/ReviewTasksScreen';
import { TranscriptScreen } from './screens/meetings/TranscriptScreen';
import { WhoInRoomSheet } from './screens/meetings/WhoInRoomSheet';
import { ShareSummarySheet } from './screens/meetings/ShareSummarySheet';

// Projects (7)
import { ProjectsListScreen } from './screens/projects/ProjectsListScreen';
import { ProjectStagesScreen } from './screens/projects/ProjectStagesScreen';
import { ProjectBoardScreen } from './screens/projects/ProjectBoardScreen';
import { StageDesignScreen } from './screens/projects/StageDesignScreen';
import { ProjectTimelineScreen } from './screens/projects/ProjectTimelineScreen';
import { NewProjectSheet } from './screens/projects/NewProjectSheet';
import { NewStageSheet } from './screens/projects/NewStageSheet';

// Account (8)
import { AccountScreen } from './screens/account/AccountScreen';
import { MyDetailsScreen } from './screens/account/MyDetailsScreen';
import { SettingsScreen } from './screens/account/SettingsScreen';
import { NotificationsScreen } from './screens/account/NotificationsScreen';
import { YourVoiceScreen } from './screens/account/YourVoiceScreen';
import { HelpScreen } from './screens/account/HelpScreen';
import { SupportScreen } from './screens/account/SupportScreen';
import { PrivacyScreen } from './screens/account/PrivacyScreen';

export const ZekyPhoneApp: React.FC = () => {
  const { data, locale, isRtl, baseScreen, activeSheet, slideDir, nav } = useZekyStore();

  const isDark = DARK_SCREENS.has(baseScreen);
  const statusVariant =
    baseScreen === 'chat-empty' ? 'chat-empty' : isDark ? 'dark' : 'light';
  const showTabBar = TAB_BAR_SCREENS.has(baseScreen);

  const activeTab: 'today' | 'tasks' | 'spaces' | 'account' =
    baseScreen === 'today'
      ? 'today'
      : baseScreen === 'tasks'
        ? 'tasks'
        : baseScreen === 'account'
          ? 'account'
          : 'spaces';

  const renderBaseScreen = () => {
    switch (baseScreen) {
      // Home & Tasks
      case 'today':
        return <TodayScreen />;
      case 'tasks':
        return <TasksScreen />;
      case 'task-detail':
        return <TaskDetailScreen />;
      case 'listening-lock':
        return <ListeningLockScreen />;
      // Spaces
      case 'spaces':
        return <SpacesListScreen />;
      case 'listening':
        return <ListeningScreen />;
      case 'space-marketing':
        return <MarketingSpaceScreen />;
      case 'people':
        return <PeopleScreen />;
      case 'org-mekk':
        return <OrgMekkScreen />;
      case 'roles':
        return <RolesScreen />;
      case 'dashboard':
        return <DashboardScreen />;
      // Calendar
      case 'calendar-month':
        return <CalendarMonthScreen />;
      case 'calendar-day':
        return <CalendarDayScreen />;
      case 'event-details':
        return <EventDetailsScreen />;
      case 'connect-calendar':
        return <ConnectCalendarScreen />;
      // Chats & Calls
      case 'chats':
        return <ChatsListScreen />;
      case 'chat-empty':
        return <ChatEmptyScreen />;
      case 'chat-marketing':
        return <MarketingChatScreen />;
      case 'incoming-call':
        return <IncomingCallScreen />;
      case 'active-call':
        return <ActiveCallScreen />;
      // Goals
      case 'goals':
        return <GoalsListScreen />;
      case 'goal-detail':
        return <GoalDetailScreen />;
      case 'team-progress':
        return <TeamProgressScreen />;
      // Meetings
      case 'meetings':
        return <MeetingsListScreen />;
      case 'recording':
        return <RecordingScreen />;
      case 'meeting-summary':
        return <MeetingSummaryScreen />;
      case 'review-tasks':
        return <ReviewTasksScreen />;
      case 'transcript':
        return <TranscriptScreen />;
      // Projects
      case 'projects':
        return <ProjectsListScreen />;
      case 'project-stages':
        return <ProjectStagesScreen />;
      case 'project-board':
        return <ProjectBoardScreen />;
      case 'stage-design':
        return <StageDesignScreen />;
      case 'project-timeline':
        return <ProjectTimelineScreen />;
      // Account
      case 'account':
        return <AccountScreen />;
      case 'my-details':
        return <MyDetailsScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'your-voice':
        return <YourVoiceScreen />;
      case 'help':
        return <HelpScreen />;
      case 'support':
        return <SupportScreen />;
      case 'privacy':
        return <PrivacyScreen />;
    }
  };

  const renderSheet = () => {
    switch (activeSheet) {
      case 'got-it':
        return <GotItSheet key="got-it" />;
      case 'new-task':
        return <NewTaskSheet key="new-task" />;
      case 'new-space':
        return <NewSpaceSheet key="new-space" />;
      case 'join-space':
        return <JoinSpaceSheet key="join-space" />;
      case 'new-event':
        return <NewEventSheet key="new-event" />;
      case 'new-chat':
        return <NewChatSheet key="new-chat" />;
      case 'send-task':
        return <SendTaskSheet key="send-task" />;
      case 'new-goal':
        return <NewGoalSheet key="new-goal" />;
      case 'link-task':
        return <LinkTaskSheet key="link-task" />;
      case 'who-in-room':
        return <WhoInRoomSheet key="who-in-room" />;
      case 'share-summary':
        return <ShareSummarySheet key="share-summary" />;
      case 'new-project':
        return <NewProjectSheet key="new-project" />;
      case 'new-stage':
        return <NewStageSheet key="new-stage" />;
      default:
        return null;
    }
  };

  const pushEnterX = isRtl ? '-100%' : '100%';
  const pushExitX = isRtl ? '28%' : '-28%';
  const popEnterX = isRtl ? '28%' : '-28%';
  const popExitX = isRtl ? '-100%' : '100%';

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      lang={locale}
      data-zeky-phone="true"
      className={`zeky-phone relative flex h-full w-full flex-col overflow-hidden ${
        isDark ? 'bg-[#070720] text-white' : 'bg-white text-[#0C0C1A]'
      }`}
      style={{
        fontFamily: isRtl
          ? "'IBM Plex Sans Arabic', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          : "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        colorScheme: 'light',
      }}
    >
      <StatusBar variant={statusVariant} />

      <div className="relative flex-1 min-h-0 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false} custom={slideDir}>
          <motion.div
            key={baseScreen}
            custom={slideDir}
            initial={
              slideDir === 0
                ? { opacity: 0.92, x: 0 }
                : { x: slideDir > 0 ? pushEnterX : popEnterX, opacity: 1 }
            }
            animate={{ x: 0, opacity: 1 }}
            exit={
              slideDir === 0
                ? { opacity: 0, x: 0 }
                : { x: slideDir > 0 ? pushExitX : popExitX, opacity: 1 }
            }
            transition={{ duration: slideDir === 0 ? 0.14 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex flex-col min-h-0"
          >
            {renderBaseScreen()}
          </motion.div>
        </AnimatePresence>
      </div>

      {showTabBar && (
        <TabBar
          active={activeTab}
          onToday={() => nav.resetToTab('today')}
          onTasks={() => nav.resetToTab('tasks')}
          onSpaces={() => nav.resetToTab('spaces')}
          onAccount={() => nav.resetToTab('account')}
        />
      )}

      {/* Subtle in-phone feedback pill */}
      <AnimatePresence>
        {data.feedback && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none absolute left-1/2 bottom-[76px] -translate-x-1/2 z-40 rounded-full bg-[#070720]/92 px-4 py-2 text-[12px] font-bold text-white shadow-lg whitespace-nowrap"
          >
            {data.feedback}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Home Indicator inside isolated phone viewport */}
      <div
        className={`relative z-20 flex h-[22px] shrink-0 items-center justify-center select-none ${
          isDark ? 'bg-[#070720]' : 'bg-white'
        }`}
        aria-hidden="true"
      >
        <span
          className={`h-[4.5px] w-[128px] rounded-full ${
            isDark ? 'bg-white/95' : 'bg-[#0C0C1A]'
          }`}
        />
      </div>

      {/* Bottom Sheet Overlay */}
      <AnimatePresence>{activeSheet && renderSheet()}</AnimatePresence>
    </div>
  );
};
