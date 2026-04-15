import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  Activity,
  Shield,
  DollarSign,
  Brain,
  Server,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Zap,
  GitBranch,
  Globe,
  Clock,
  RefreshCw,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { clsx } from 'clsx';

const generateTimeSeries = () =>
  Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    cpu: 30 + Math.random() * 40,
    memory: 45 + Math.random() * 30,
    requests: 800 + Math.random() * 400,
  }));

const serviceNodes = [
  { id: 'api-gateway', name: 'API Gateway', status: 'healthy', cpu: 45, latency: 120 },
  { id: 'devops-engine', name: 'DevOps Engine', status: 'healthy', cpu: 38, latency: 95 },
  { id: 'security-engine', name: 'Security Engine', status: 'warning', cpu: 72, latency: 210 },
  { id: 'ml-engine', name: 'ML Engine', status: 'healthy', cpu: 58, latency: 340 },
  { id: 'cost-optimizer', name: 'Cost Optimizer', status: 'healthy', cpu: 22, latency: 80 },
];

const recentEvents = [
  { type: 'critical', message: 'SQL Injection blocked from 185.142.53.179', time: '5m ago', icon: Shield },
  { type: 'success', message: 'Deployment api-gateway v2.1.0 succeeded', time: '2h ago', icon: GitBranch },
  { type: 'warning', message: 'EC2 spend +45% above forecast threshold', time: '3h ago', icon: DollarSign },
  { type: 'info', message: 'ML analysis: 24 patterns discovered, 92% accuracy', time: '5h ago', icon: Brain },
  { type: 'success', message: 'Compliance scan completed — SOC2: 94%', time: '6h ago', icon: CheckCircle },
];

const statusColor: Record<string, string> = {
  healthy: '#10b981',
  warning: '#f59e0b',
  critical: '#ef4444',
};

const eventColors: Record<string, string> = {
  critical: 'text-red-400',
  warning: 'text-yellow-400',
  success: 'text-green-400',
  info: 'text-blue-400',
};

const eventBg: Record<string, string> = {
  critical: 'bg-red-500/10',
  warning: 'bg-yellow-500/10',
  success: 'bg-green-500/10',
  info: 'bg-blue-500/10',
};

const healthData = [
  { name: 'Healthy', value: 38, color: '#10b981' },
  { name: 'Warning', value: 5, color: '#f59e0b' },
  { name: 'Critical', value: 1, color: '#ef4444' },
];

export default function CommandCenter() {
  const [timeSeries] = useState(generateTimeSeries);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [now, setNow] = useState(new Date());

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise((r) => setTimeout(r, 1200));
    setNow(new Date());
    setIsRefreshing(false);
  };

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const summaryCards = [
    {
      title: 'Services Running',
      value: '44',
      sub: '1 degraded',
      icon: Server,
      trend: 'up',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      title: 'Active Threats',
      value: '3',
      sub: '↓ 2 since yesterday',
      icon: Shield,
      trend: 'down',
      color: 'text-red-400',
      bg: 'bg-red-500/10',
    },
    {
      title: 'Monthly Spend',
      value: '$12.4k',
      sub: '71% of budget',
      icon: DollarSign,
      trend: 'up',
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10',
    },
    {
      title: 'ML Patterns',
      value: '24',
      sub: '92% prediction accuracy',
      icon: Brain,
      trend: 'up',
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Command Center</h1>
          <p className="page-subtitle">
            Unified operational intelligence — {now.toLocaleTimeString('en-US', { hour12: true })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleRefresh} className="action-btn" disabled={isRefreshing}>
            <RefreshCw className={clsx('w-4 h-4', isRefreshing && 'animate-spin')} />
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {summaryCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="card-base flex items-start gap-4"
          >
            <div className={clsx('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', card.bg)}>
              <card.icon className={clsx('w-5 h-5', card.color)} />
            </div>
            <div>
              <div className="stat-value">{card.value}</div>
              <div className="stat-label">{card.title}</div>
              <div className={clsx('text-xs mt-0.5', card.trend === 'down' ? 'text-green-400' : 'text-muted-foreground')}>
                {card.sub}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        {/* Time Series Chart */}
        <div className="xl:col-span-2 card-base">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">Infrastructure Metrics (24h)</h2>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />CPU</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500 inline-block" />Memory</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={timeSeries}>
              <defs>
                <linearGradient id="cpuGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="memGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 15% 14%)" />
              <XAxis dataKey="time" tick={{ fill: 'hsl(215 16% 47%)', fontSize: 11 }} tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fill: 'hsl(215 16% 47%)', fontSize: 11 }} tickLine={false} axisLine={false} domain={[0, 100]} unit="%" />
              <Tooltip
                contentStyle={{ background: 'hsl(230 18% 10%)', border: '1px solid hsl(230 15% 14%)', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: 'hsl(213 31% 91%)' }}
              />
              <Area type="monotone" dataKey="cpu" stroke="#3b82f6" strokeWidth={2} fill="url(#cpuGrad)" name="CPU" />
              <Area type="monotone" dataKey="memory" stroke="#8b5cf6" strokeWidth={2} fill="url(#memGrad)" name="Memory" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Health Donut */}
        <div className="card-base flex flex-col">
          <h2 className="text-sm font-semibold text-foreground mb-4">Service Health</h2>
          <div className="flex-1 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={healthData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={3} dataKey="value">
                  {healthData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'hsl(230 18% 10%)', border: '1px solid hsl(230 15% 14%)', borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2 mt-2 w-full">
              {healthData.map((h) => (
                <div key={h.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: h.color }} />
                    <span className="text-muted-foreground">{h.name}</span>
                  </div>
                  <span className="font-medium text-foreground">{h.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Service Nodes */}
        <div className="card-base">
          <h2 className="text-sm font-semibold text-foreground mb-4">Service Status</h2>
          <div className="space-y-2">
            {serviceNodes.map((node) => (
              <div key={node.id} className="flex items-center gap-3 p-3 rounded-lg bg-surface-1 border border-border/50">
                <span className="status-dot" style={{ background: statusColor[node.status] }} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-foreground">{node.name}</div>
                  <div className="text-xs text-muted-foreground">{node.latency}ms latency</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-medium text-foreground">{node.cpu}%</div>
                  <div className="text-xs text-muted-foreground">CPU</div>
                </div>
                <div className="w-16">
                  <div className="progress-bar-base">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${node.cpu}%`,
                        background: node.cpu > 70 ? '#ef4444' : node.cpu > 50 ? '#f59e0b' : '#10b981',
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Events */}
        <div className="card-base">
          <h2 className="text-sm font-semibold text-foreground mb-4">Recent Events</h2>
          <div className="space-y-2">
            {recentEvents.map((event, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-surface-1 border border-border/50">
                <div className={clsx('w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5', eventBg[event.type])}>
                  <event.icon className={clsx('w-3.5 h-3.5', eventColors[event.type])} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground leading-tight">{event.message}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {event.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
