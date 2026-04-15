import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Server,
  Shield,
  DollarSign,
  Brain,
  Settings,
  Activity,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '@/store';
import { clsx } from 'clsx';

const menuItems = [
  {
    path: '/command',
    icon: LayoutDashboard,
    label: 'Command Center',
    shortcut: '⌘1',
  },
  {
    path: '/devops',
    icon: Server,
    label: 'DevOps',
    shortcut: '⌘2',
  },
  {
    path: '/security',
    icon: Shield,
    label: 'SecOps',
    shortcut: '⌘3',
  },
  {
    path: '/cost',
    icon: DollarSign,
    label: 'FinOps',
    shortcut: '⌘4',
  },
  {
    path: '/insights',
    icon: Brain,
    label: 'ML Insights',
    shortcut: '⌘5',
  },
];

export const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar } = useStore();

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 72 : 240 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className="fixed left-0 top-0 h-full flex flex-col z-50 glass border-r border-border overflow-hidden"
      style={{ background: 'hsl(230 18% 6% / 0.95)', backdropFilter: 'blur(16px)' }}
    >
      {/* Logo */}
      <div className="flex items-center h-14 px-3 border-b border-border flex-shrink-0">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, hsl(220 90% 55%), hsl(260 70% 60%))' }}>
          <Activity className="w-5 h-5 text-white" />
        </div>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="ml-3 min-w-0"
            >
              <div className="font-bold text-sm tracking-tight text-gradient">UniOps</div>
              <div className="text-xs text-muted-foreground">Control Tower</div>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={toggleSidebar}
          className={clsx(
            'ml-auto flex-shrink-0 w-7 h-7 rounded-md flex items-center justify-center transition-colors',
            'text-muted-foreground hover:text-foreground hover:bg-accent'
          )}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={sidebarCollapsed ? item.label : undefined}
            className={({ isActive }) =>
              clsx(
                'flex items-center rounded-lg transition-all duration-150 group relative overflow-hidden',
                sidebarCollapsed ? 'justify-center p-2.5' : 'px-3 py-2.5',
                isActive
                  ? 'text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: 'hsl(220 90% 60% / 0.15)' }}
                    transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                  />
                )}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full"
                    style={{ background: 'hsl(var(--primary))' }} />
                )}
                <item.icon
                  className={clsx('w-5 h-5 flex-shrink-0 relative z-10',
                    isActive ? 'text-primary' : '')}
                />
                <AnimatePresence>
                  {!sidebarCollapsed && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="flex-1 flex items-center justify-between ml-3 min-w-0 relative z-10"
                    >
                      <span className="text-sm font-medium truncate">{item.label}</span>
                      <span className={clsx(
                        'text-xs ml-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity',
                        isActive ? 'text-primary/70' : 'text-muted-foreground'
                      )}>
                        {item.shortcut}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-2 border-t border-border flex-shrink-0">
        <button
          title={sidebarCollapsed ? 'Settings' : undefined}
          className={clsx(
            'w-full flex items-center rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-accent',
            sidebarCollapsed ? 'justify-center p-2.5' : 'px-3 py-2.5 gap-3'
          )}
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm font-medium"
              >
                Settings
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
};
