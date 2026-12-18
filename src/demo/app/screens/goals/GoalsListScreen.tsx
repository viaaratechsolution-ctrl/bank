import React, { useMemo, useState } from 'react';
import { ChevronLeft, Plus, Search } from 'lucide-react';
import { ChipsRow } from '../../components/Controls';
import { ProgressSegments } from '../../components/ProgressSegments';
import { SearchField } from '../../components/SearchField';
import { useZekyStore } from '../../store';

export const GoalsListScreen: React.FC = () => {
  const { data, nav, dict, setGoalsTab, openGoal, getGoalStats } = useZekyStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const goals = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.goals.filter((g) => {
      const stats = getGoalStats(g);
      const isDone = g.status === 'done' || (stats.total > 0 && stats.done >= stats.total);
      if (data.goalsTab === 'Done' && !isDone) return false;
      if (data.goalsTab !== 'Done' && isDone) return false;
      if (q && !g.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [data.goals, data.goalsTab, getGoalStats, query]);

  const tabItems = [dict.goals.tabs.Mine, dict.goals.tabs.Team, dict.goals.tabs.Done];
  const activeChip =
    data.goalsTab === 'Done' ? dict.goals.tabs.Done : dict.goals.tabs.Mine;

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={dict.goals.searchGoals}
            onClick={() => {
              setSearchOpen((v) => {
                if (v) setQuery('');
                return !v;
              });
            }}
            className="p-1 rounded-lg hover:bg-[#F3F4F8] text-[#0C0C1A] cursor-pointer"
          >
            <Search className="size-[19px] stroke-[2]" />
          </button>
          <button
            type="button"
            aria-label={dict.goals.newGoal}
            onClick={() => nav.openSheet('new-goal')}
            className="p-1 rounded-lg hover:bg-[#F3F4F8] text-[#0C0C1A] cursor-pointer"
          >
            <Plus className="size-[22px] stroke-[2.2]" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder={dict.goals.searchGoals}
          autoFocus
          className="mb-3"
        />
      )}

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-3">
        {dict.goals.title}
      </h1>

      <ChipsRow
        items={tabItems}
        active={activeChip}
        onSelect={(item) => {
          if (item === dict.goals.tabs.Team) {
            setGoalsTab('Team');
            nav.push('team-progress');
          } else if (item === dict.goals.tabs.Done) {
            setGoalsTab('Done');
          } else {
            setGoalsTab('Mine');
          }
        }}
        className="mb-4"
      />

      {goals.length === 0 ? (
        <p className="text-[13px] font-medium text-[#8B90A6] py-10 text-center">
          {dict.common.nothingHere}
        </p>
      ) : (
        <div className="space-y-3">
          {goals.map((g) => {
            const stats = getGoalStats(g);
            const totalSegs = Math.max(1, Math.min(20, stats.total || 10));
            const filledSegs = Math.round((stats.pct / 100) * totalSegs);
            return (
              <button
                key={g.id}
                type="button"
                data-demo-id={`goal-card-${g.id}`}
                onClick={() => openGoal(g.id)}
                className="w-full text-start rounded-[16px] bg-[#F3F4F8] px-4 py-4 cursor-pointer hover:bg-[#EAECEF] transition-colors"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <p className="text-[15.5px] font-bold text-[#0C0C1A] leading-snug">
                      {g.title}
                    </p>
                    <p className="text-[12px] font-medium text-[#767B93] mt-0.5">{g.subtitle}</p>
                  </div>
                  <span className="text-[12.5px] font-bold text-[#232CE6] tabular-nums whitespace-nowrap pt-0.5">
                    {stats.pct}%
                  </span>
                </div>
                <ProgressSegments filled={filledSegs} total={totalSegs} height={7} />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
