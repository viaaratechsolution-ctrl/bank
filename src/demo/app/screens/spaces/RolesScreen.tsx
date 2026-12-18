import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { Toggle } from '../../components/Controls';
import { ROLE_TABS } from '../../constants';
import { useZekyStore } from '../../store';
import { RolePermissionState, ZekyRoleTab } from '../../types';

const PERM_KEYS: (keyof RolePermissionState)[] = [
  'addTasks',
  'assignTasks',
  'deleteOthers',
  'invitePeople',
  'changeRoles',
  'seeDashboard',
  'manageBilling',
];

export const RolesScreen: React.FC = () => {
  const { data, nav, dict, setActiveRole, toggleRolePerm } = useZekyStore();
  const permissions = data.rolePermissions[data.activeRole];

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-white overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
      <div className="mb-3">
        <button
          type="button"
          data-demo-id="nav-back"
          aria-label={dict.common.back}
          onClick={nav.pop}
          className="p-1 -ms-1 text-[#0C0C1A] active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="size-[22px] stroke-[2.2] rtl:rotate-180" />
        </button>
      </div>

      <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[#0C0C1A] leading-tight">
        {dict.spaces.rolesTitle}
      </h1>
      <p className="text-[12.5px] font-medium text-[#767B93] mt-0.5 mb-3.5">
        {data.company} · {data.userName} ({dict.spaces.roleTabs[data.activeRole]})
      </p>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-4">
        {ROLE_TABS.map((role) => {
          const isActive = role === data.activeRole;
          return (
            <button
              key={role}
              type="button"
              data-demo-id={`role-tab-${role}`}
              onClick={() => setActiveRole(role as ZekyRoleTab)}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold whitespace-nowrap transition-colors active:scale-95 cursor-pointer ${
                isActive
                  ? 'bg-[#232CE6] text-white'
                  : 'bg-[#F3F4F8] text-[#4E536E] hover:bg-[#E7E9F2]'
              }`}
            >
              {dict.spaces.roleTabs[role]}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[#ECEEF5]">
        {PERM_KEYS.map((key) => {
          const label = dict.spaces.rolePerms[key];
          return (
            <div key={key} className="flex items-center justify-between py-3.5 gap-3">
              <span className="text-[14px] font-semibold text-[#0C0C1A]">{label}</span>
              <Toggle
                dataDemoId={`role-perm-${key}`}
                checked={permissions[key]}
                onChange={() => toggleRolePerm(key)}
                ariaLabel={label}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
