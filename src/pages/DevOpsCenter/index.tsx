import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  Activity,
  GitBranch,
  Server,
  Zap,
  RefreshCw,
  Filter,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  Cpu,
  HardDrive,
  Network,
  Box,
  Layers,
  GitCommit,
  User,
  ChevronDown,
  ChevronRight,
  Play,
  RotateCcw,
  ExternalLink,
  Eye,
  AlertCircle,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { clsx } from 'clsx';

const generateMetrics = () =>
  Array.from({ length: 20 }, (_, i) => ({
    time: `${i}:00`,
    cpu: 30 + Math.random() * 50,
    memory: 40 + Math.random() * 35,
    network: 20 + Math.random() * 60,
  }));

const pipelines = [
  {
    id: 'PL-001',
    name: 'api-gateway',
    branch: 'main',
    status: 'success',
    author: 'Sarah Chen',
    commit: 'a1b2c3d',
    message: 'feat: add rate limiting middleware',
    duration: '4m 12s',
    started: '2h ago',
    stages: ['Build ✓', 'Test ✓', 'Deploy ✓'],
  },
  {
    id: 'PL-002',
    name: 'auth-service',
    branch: 'feature/oauth',
    status: 'running',
    author: 'Marco Lima',
    commit: 'e4f5g6h',
    message: 'feat: OAuth2 PKCE support',
    duration: '1m 45s',
    started: '5m ago',
    stages: ['Build ✓', 'Test ✓', 'Deploy ...'],
  },
  {
    id: 'PL-003',
    name: 'ml-pipeline',
    branch: 'main',
    status: 'failed',
    author: 'Priya Sharma',
    commit: 'i7j8k9l',
    message: 'fix: model inference timeout',
    duration: '2m 33s',
    started: '1h ago',
    stages: ['Build ✓', 'Test ✗', 'Deploy —'],
  },
  {
    id: 'PL-004',
    name: 'notification-svc',
    branch: 'main',
    status: 'success',
    author: 'Alex Johnson',
    commit: 'm0n1o2p',
    message: 'chore: bump dependencies',
    duration: '3m 08s',
    started: '4h ago',
    stages: ['Build ✓', 'Test ✓', 'Deploy ✓'],
  },
];

const pods = [
  { name: 'api-gateway-7d8f-abc12', namespace: 'production', status: 'Running', restarts: 0, cpu: '125m', memory: '256Mi' },
  { name: 'auth-service-5c9e-def34', namespace: 'production', status: 'Running', restarts: 1, cpu: '89m', memory: '128Mi' },
  { name: 'ml-engine-3a7b-ghi56', namespace: 'production', status: 'CrashLoopBackOff', restarts: 3, cpu: '0m', memory: '64Mi' },
  { name: 'cost-optimizer-2f4c-jkl78', namespace: 'production', status: 'Running', restarts: 0, cpu: '45m', memory: '96Mi' },
  { name: 'security-scanner-1e3d-mno90', namespace: 'staging', status: 'Pending', restarts: 0, cpu: '0m', memory: '0Mi' },
];

const deployments = [
  { id: 'DEP-001', service: 'api-gateway', version: 'v2.1.0', env: 'production', status: 'success', author: 'Sarah Chen', time: '2h ago', duration: '4m' },
  { id: 'DEP-002', service: 'auth-service', version: 'v1.8.3', env: 'staging', status: 'in-progress', author: 'Marco Lima', time: '5m ago', duration: '—' },
  { id: 'DEP-003', service: 'ml-pipeline', version: 'v3.2.1', env: 'production', status: 'failed', author: 'Priya Sharma', time: '1h ago', duration: '2m' },
  { id: 'DEP-004', service: 'notification-svc', version: 'v1.2.0', env: 'production', status: 'success', author: 'Alex Johnson', time: '4h ago', duration: '3m' },
];

const statusIcon: Record<string, React.ElementType> = {
  success: CheckCircle,
  failed: XCircle,
  running: Clock,
  'in-progress': Clock,
};

const statusColor: Record<string, string> = {
  success: 'text-green-400',
  failed: 'text-red-400',
  running: 'text-blue-400',
  'in-progress': 'text-blue-400',
  'rolled-back': 'text-yellow-400',
};

const podStatusColor: Record<string, string> = {
  Running: 'text-green-400',
  Pending: 'text-yellow-400',
  Failed: 'text-red-400',
  CrashLoopBackOff: 'text-red-400',
};

const envBadge: Record<string, string> = {
  production: 'badge-critical',
  staging: 'badge-medium',
  development: 'badge-low',
};

type Tab = 'overview' | 'pipelines' | 'kubernetes' | 'history';

export default function DevOpsCenter() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [metrics] = useState(generateMetrics);
  const [now, setNow] = useState(new Date());

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise((r) => setTimeout(r, 1200));
    setNow(new Date());
    setIsRefreshing(false);
  };

  useEffect(() => {
    const t = setInterval(handleRefresh, 30000);
    return () => clearInterval(t);
  }, []);

  const tabs = [
    { id: 'overview' as Tab, label: 'Overview', icon: Activity },
    { id: 'pipelines' as Tab, label: 'Pipelines', icon: GitBranch },
    { id: 'kubernetes' as Tab, label: 'Kubernetes', icon: Server },
    { id: 'history' as Tab, label: 'History', icon: Zap },
  ];

  const metricCards = [
    { title: 'CPU Usage', value: '45%', change: '+5.2%', icon: Cpu, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { title: 'Memory', value: '62%', change: '-2.1%', icon: HardDrive, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { title: 'Network I/O', value: '1.2 GB/s', change: '+12%', icon: Network, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { title: 'Pod Count', value: '44', change: '1 degraded', icon: Box, color: 'text-green-400', bg: 'bg-green-500/10' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">DevOps Center</h1>
          <p className="page-subtitle">Infrastructure, pipelines & continuous delivery</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="action-btn"><Filter className="w-4 h-4" />Filter</button>
          <button className="action-btn"><Download className="w-4 h-4" />Export</button>
          <button onClick={handleRefresh} className="action-btn" disabled={isRefreshing}>
            <RefreshCw className={clsx('w-4 h-4', isRefreshing && 'animate-spin')} />
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
        {metricCards.map((m, i) => (
          <motion.div key={m.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card-base flex items-center gap-4">
            <div className={clsx('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', m.bg)}>
              <m.icon className={clsx('w-5 h-5', m.color)} />
            </div>
            <div>
              <div className="stat-value text-xl">{m.value}</div>
              <div className="stat-label">{m.title}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{m.change}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tab-bar mb-5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={clsx('tab-btn', activeTab === tab.id && 'active')}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="card-base">
            <h2 className="text-sm font-semibold text-foreground mb-4">Resource Usage (24h)</h2>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={metrics}>
                <defs>
                  <linearGradient id="cpuG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="memG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 15% 14%)" />
                <XAxis dataKey="time" tick={{ fill: 'hsl(215 16% 47%)', fontSize: 10 }} tickLine={false} axisLine={false} interval={4} />
                <YAxis tick={{ fill: 'hsl(215 16% 47%)', fontSize: 10 }} tickLine={false} axisLine={false} unit="%" />
                <Tooltip contentStyle={{ background: 'hsl(230 18% 10%)', border: '1px solid hsl(230 15% 14%)', borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="cpu" stroke="#3b82f6" strokeWidth={2} fill="url(#cpuG)" name="CPU" />
                <Area type="monotone" dataKey="memory" stroke="#8b5cf6" strokeWidth={2} fill="url(#memG)" name="Memory" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="card-base">
            <h2 className="text-sm font-semibold text-foreground mb-4">Recent Pipelines</h2>
            <div className="space-y-2">
              {pipelines.slice(0, 4).map((p) => {
                const Icon = statusIcon[p.status] || Clock;
                return (
                  <div key={p.id} className="flex items-center gap-3 p-2 rounded-lg bg-surface-1 border border-border/50">
                    <Icon className={clsx('w-4 h-4 flex-shrink-0', statusColor[p.status])} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">{p.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{p.message}</div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-xs text-muted-foreground">{p.started}</div>
                      <div className="text-xs text-muted-foreground">{p.duration}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pipelines' && (
        <div className="card-base overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>Pipeline</th>
                <th>Status</th>
                <th>Author</th>
                <th>Branch</th>
                <th>Commit</th>
                <th>Duration</th>
                <th>Started</th>
              </tr>
            </thead>
            <tbody>
              {pipelines.map((p) => {
                const Icon = statusIcon[p.status] || Clock;
                return (
                  <tr key={p.id}>
                    <td>
                      <div className="font-medium text-foreground">{p.name}</div>
                      <div className="text-xs text-muted-foreground truncate max-w-[200px]">{p.message}</div>
                    </td>
                    <td>
                      <span className={clsx('flex items-center gap-1.5 text-xs font-medium', statusColor[p.status])}>
                        <Icon className="w-3.5 h-3.5" />
                        {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <User className="w-3 h-3" />
                        {p.author}
                      </span>
                    </td>
                    <td>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                        <GitBranch className="w-3 h-3" />
                        {p.branch}
                      </span>
                    </td>
                    <td>
                      <code className="text-xs text-muted-foreground font-mono">{p.commit}</code>
                    </td>
                    <td><span className="text-xs text-muted-foreground">{p.duration}</span></td>
                    <td><span className="text-xs text-muted-foreground">{p.started}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'kubernetes' && (
        <div className="card-base overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">Pod Status — Production Namespace</h2>
            <span className="text-xs text-muted-foreground">{pods.length} pods</span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Pod Name</th>
                <th>Namespace</th>
                <th>Status</th>
                <th>Restarts</th>
                <th>CPU</th>
                <th>Memory</th>
              </tr>
            </thead>
            <tbody>
              {pods.map((pod) => (
                <tr key={pod.name}>
                  <td><code className="text-xs font-mono text-foreground">{pod.name}</code></td>
                  <td><span className="text-xs text-muted-foreground">{pod.namespace}</span></td>
                  <td>
                    <span className={clsx('text-xs font-medium', podStatusColor[pod.status])}>
                      {pod.status}
                    </span>
                  </td>
                  <td>
                    <span className={clsx('text-xs', pod.restarts > 0 ? 'text-yellow-400' : 'text-muted-foreground')}>
                      {pod.restarts}
                    </span>
                  </td>
                  <td><span className="text-xs text-muted-foreground font-mono">{pod.cpu}</span></td>
                  <td><span className="text-xs text-muted-foreground font-mono">{pod.memory}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="card-base overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Service</th>
                <th>Version</th>
                <th>Environment</th>
                <th>Status</th>
                <th>Author</th>
                <th>Duration</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {deployments.map((d) => {
                const Icon = statusIcon[d.status] || Clock;
                return (
                  <tr key={d.id}>
                    <td><code className="text-xs text-muted-foreground font-mono">{d.id}</code></td>
                    <td><span className="text-sm font-medium text-foreground">{d.service}</span></td>
                    <td><code className="text-xs font-mono text-muted-foreground">{d.version}</code></td>
                    <td>
                      <span className={envBadge[d.env] || 'badge-low'}>{d.env}</span>
                    </td>
                    <td>
                      <span className={clsx('flex items-center gap-1.5 text-xs font-medium', statusColor[d.status])}>
                        <Icon className="w-3.5 h-3.5" />
                        {d.status}
                      </span>
                    </td>
                    <td><span className="text-xs text-muted-foreground">{d.author}</span></td>
                    <td><span className="text-xs text-muted-foreground">{d.duration}</span></td>
                    <td><span className="text-xs text-muted-foreground">{d.time}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer */}
      <div className="mt-4 text-xs text-muted-foreground text-right">
        Last updated: {now.toLocaleTimeString('en-US')}
      </div>
    </motion.div>
  );
}
