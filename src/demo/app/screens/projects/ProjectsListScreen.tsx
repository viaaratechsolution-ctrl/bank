import React, { useMemo, useState } from 'react';
import { ChevronLeft, Plus, Search } from 'lucide-react';
import { ChipsRow } from '../../components/Controls';
import { ProgressSegments } from '../../components/ProgressSegments';
import { SearchField } from '../../components/SearchField';
import { useZekyStore } from '../../store';

export const ProjectsListScreen: React.FC = () => {
  const { data, nav, dict, setProjectsTab, openProject, getProjectStats, getSpaceName } =
    useZekyStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const activeCount = useMemo(
    () => data.projects.filter((p) => p.status === 'active').length,
    [data.projects]
  );

  const projects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.projects.filter((p) => {
      if (data.projectsTab === 'Active' && p.status !== 'active') return false;
      if (data.projectsTab === 'Done' && p.status !== 'done') return false;
      if (data.projectsTab === 'Archive' && p.status !== 'archive') return false;
      if (q && !p.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [data.projects, data.projectsTab, query]);

  const activeLabel = `${dict.projects.tabs.Active} ${activeCount}`;
  const currentChip =
    data.projectsTab === 'Active'
      ? activeLabel
      : dict.projects.tabs[data.projectsTab];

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
            aria-label={dict.projects.searchProjects}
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
            aria-label={dict.projects.newProject}
            onClick={() => nav.openSheet('new-project')}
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
          placeholder={dict.projects.searchProjects}
          autoFocus
          className="mb-3"
        />
      )}

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight mb-3">
        {dict.projects.title}
      </h1>

      <ChipsRow
        items={[activeLabel, dict.projects.tabs.Done, dict.projects.tabs.Archive]}
        active={currentChip}
        onSelect={(item) => {
          if (item === activeLabel) setProjectsTab('Active');
          else if (item === dict.projects.tabs.Done) setProjectsTab('Done');
          else setProjectsTab('Archive');
        }}
        className="mb-4"
      />

      {projects.length === 0 ? (
        <p className="text-[13px] font-medium text-[#8B90A6] py-10 text-center">
          {dict.common.nothingHere}
        </p>
      ) : (
        <div className="space-y-3">
          {projects.map((p) => {
            const stats = getProjectStats(p);
            const filledSegs = Math.round((stats.pct / 100) * 20);
            return (
              <button
                key={p.id}
                type="button"
                data-demo-id={`project-card-${p.id}`}
                onClick={() => openProject(p.id)}
                className="w-full text-start rounded-[16px] bg-[#F3F4F8] px-4 py-4 cursor-pointer hover:bg-[#EAECEF] transition-colors"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <p className="text-[15.5px] font-bold text-[#0C0C1A] leading-snug">
                      {p.title}
                    </p>
                    <p className="text-[12px] font-medium text-[#767B93] mt-0.5">
                      {dict.projects.dueComma(getSpaceName(p.spaceId), p.dueDate)}
                    </p>
                  </div>
                  <span className="text-[12.5px] font-bold text-[#232CE6] tabular-nums whitespace-nowrap pt-0.5">
                    {stats.pct}%
                  </span>
                </div>
                <ProgressSegments filled={filledSegs} total={20} height={7} />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
