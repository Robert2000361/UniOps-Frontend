import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Server,
  Cloud,
  Database,
  Network,
  Cpu,
  Package,
  RefreshCw,
  Filter,
  Download,
  Lightbulb,
  Activity,
  Globe,
  HardDrive,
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
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import { clsx } from 'clsx';

const services = [
  { name: 'EC2 Instances', cost: 4850, prev: 4600, pct: 39, provider: 'aws', icon: Server, color: '#3b82f6' },
  { name: 'S3 Storage', cost: 1450, prev: 980, pct: 12, provider: 'aws', icon: HardDrive, color: '#8b5cf6' },
  { name: 'RDS Databases', cost: 2100, prev: 2050, pct: 17, provider: 'aws', icon: Database, color: '#10b981' },
  { name: 'CloudFront CDN', cost: 820, prev: 790, pct: 7, provider: 'aws', icon: Globe, color: '#f59e0b' },
  { name: 'GKE Cluster', cost: 1960, prev: 1820, pct: 16, provider: 'gcp', icon: Cloud, color: '#06b6d4' },
  { name: 'Networking', cost: 620, prev: 600, pct: 5, provider: 'azure', icon: Network, color: '#ec4899' },
  { name: 'Lambda Functions', cost: 480, prev: 460, pct: 4, provider: 'aws', icon: Cpu, color: '#f97316' },
];

const pieData = services.map((s) => ({ name: s.name, value: s.cost, color: s.color }));

const forecastData = Array.from({ length: 30 }, (_, i) => ({
  day: `Apr ${i + 1}`,
  actual: i < 18 ? 350 + Math.random() * 100 : undefined,
  predicted: 380 + Math.random() * 80 + (i > 18 ? i * 2 : 0),
  upper: 450 + Math.random() * 60 + i * 2,
  lower: 300 + Math.random() * 40 + i,
}));

const anomalies = [
  {
    id: 'ANM-001',
    service: 'EC2 Instances',
    description: 'Sudden +45% cost spike',
    expected: 3200,
    actual: 4640,
    deviation: 45,
    severity: 'high',
    status: 'new',
    cause: 'Instances running outside peak hours',
    fix: 'Enable auto-scaling to reduce off-peak instances',
  },
  {
    id: 'ANM-002',
    service: 'S3 Storage',
    description: 'Unexpected storage growth',
    expected: 980,
    actual: 1450,
    deviation: 48,
    severity: 'medium',
    status: 'investigating',
    cause: 'Stale log files accumulating',
    fix: 'Enable lifecycle policy to move data to Glacier',
  },
  {
    id: 'ANM-003',
    service: 'Data Transfer',
    description: 'Cross-region transfer surge',
    expected: 420,
    actual: 780,
    deviation: 86,
    severity: 'high',
    status: 'new',
    cause: 'Misconfigured replication job',
    fix: 'Use VPC endpoints and optimize replication config',
  },
];

const savings = [
  { title: 'Reserved Instance Coverage', potential: 1840, effort: 'low', category: 'Compute', icon: Server },
  { title: 'Stale EBS Volumes (23)', potential: 360, effort: 'low', category: 'Storage', icon: HardDrive },
  { title: 'Oversized RDS Instances', potential: 620, effort: 'medium', category: 'Database', icon: Database },
  { title: 'Idle NAT Gateways (3)', potential: 270, effort: 'low', category: 'Networking', icon: Network },
];

const severityBadge: Record<string, string> = {
  critical: 'badge-critical',
  high: 'badge-high',
  medium: 'badge-medium',
  low: 'badge-low',
};

type Tab = 'overview' | 'services' | 'forecast' | 'optimization';

export default function CostCenter() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const totalCost = services.reduce((a, s) => a + s.cost, 0);
  const prevTotal = services.reduce((a, s) => a + s.prev, 0);
  const changePercent = (((totalCost - prevTotal) / prevTotal) * 100).toFixed(1);
  const budget = 17000;
  const utilization = ((totalCost / budget) * 100).toFixed(1);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsRefreshing(false);
  };

  useEffect(() => {
    const t = setInterval(handleRefresh, 30000);
    return () => clearInterval(t);
  }, []);

  const tabs = [
    { id: 'overview' as Tab, label: 'Overview', icon: Activity },
    { id: 'services' as Tab, label: 'By Service', icon: Server },
    { id: 'forecast' as Tab, label: 'Forecast', icon: TrendingUp },
    { id: 'optimization' as Tab, label: 'Savings', icon: Lightbulb },
  ];

  const summaryCards = [
    { title: 'MTD Spend', value: `$${(totalCost / 1000).toFixed(1)}k`, sub: `${changePercent}% vs last month`, icon: DollarSign, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { title: 'Budget Used', value: `${utilization}%`, sub: `$${((budget - totalCost) / 1000).toFixed(1)}k remaining`, icon: Activity, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    { title: 'Cost Anomalies', value: '3', sub: '2 high severity', icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' },
    { title: 'Savings Available', value: '$3.1k', sub: '4 opportunities', icon: Lightbulb, color: 'text-green-400', bg: 'bg-green-500/10' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Cost Center</h1>
          <p className="page-subtitle">Cloud spend analysis, anomaly detection & optimization</p>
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

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
        {summaryCards.map((m, i) => (
          <motion.div key={m.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card-base flex items-center gap-4">
            <div className={clsx('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', m.bg)}>
              <m.icon className={clsx('w-5 h-5', m.color)} />
            </div>
            <div>
              <div className="stat-value text-xl">{m.value}</div>
              <div className="stat-label">{m.title}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{m.sub}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="tab-bar mb-5">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={clsx('tab-btn', activeTab === tab.id && 'active')}>
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {/* Budget gauge */}
          <div className="card-base">
            <h2 className="text-sm font-semibold text-foreground mb-4">Budget Utilization — April 2026</h2>
            <div className="flex items-center gap-6 mb-4">
              <div>
                <div className="text-3xl font-bold text-foreground">${(totalCost / 1000).toFixed(1)}k</div>
                <div className="text-xs text-muted-foreground">Spent of ${(budget / 1000).toFixed(0)}k budget</div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="text-foreground font-medium">{utilization}%</span>
                </div>
                <div className="progress-bar-base h-3">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${utilization}%`,
                      background: Number(utilization) > 85 ? '#ef4444' : Number(utilization) > 70 ? '#f59e0b' : '#10b981',
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Daily Average', value: `$${(totalCost / 18 / 1000).toFixed(2)}k` },
                { label: 'Projected Month', value: `$${((totalCost / 18) * 30 / 1000).toFixed(1)}k` },
                { label: 'Remaining Budget', value: `$${((budget - totalCost) / 1000).toFixed(1)}k` },
                { label: 'YTD Spend', value: `$${(totalCost * 3.5 / 1000).toFixed(0)}k` },
              ].map((s) => (
                <div key={s.label} className="p-3 rounded-lg bg-surface-1 border border-border/50">
                  <div className="text-lg font-semibold text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Pie */}
          <div className="card-base">
            <h2 className="text-sm font-semibold text-foreground mb-4">Spend by Service</h2>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={2} dataKey="value">
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: number) => [`$${(val / 1000).toFixed(2)}k`]} contentStyle={{ background: 'hsl(230 18% 10%)', border: '1px solid hsl(230 15% 14%)', borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1.5 mt-2">
              {services.slice(0, 4).map((s) => (
                <div key={s.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
                  <span className="truncate">{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'services' && (
        <div className="card-base overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Provider</th>
                <th>MTD Cost</th>
                <th>vs Last Month</th>
                <th>% of Total</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => {
                const change = (((s.cost - s.prev) / s.prev) * 100).toFixed(1);
                const isUp = s.cost > s.prev;
                return (
                  <tr key={s.name}>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: s.color + '20' }}>
                          <s.icon className="w-3.5 h-3.5" style={{ color: s.color }} />
                        </div>
                        <span className="font-medium text-foreground">{s.name}</span>
                      </div>
                    </td>
                    <td><span className="text-xs text-muted-foreground uppercase font-mono">{s.provider}</span></td>
                    <td><span className="font-medium text-foreground">${(s.cost / 1000).toFixed(2)}k</span></td>
                    <td>
                      <span className={clsx('flex items-center gap-1 text-xs font-medium', isUp ? 'text-red-400' : 'text-green-400')}>
                        {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {isUp ? '+' : ''}{change}%
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-16 progress-bar-base">
                          <div className="h-full rounded-full" style={{ width: `${s.pct}%`, background: s.color }} />
                        </div>
                        <span className="text-xs text-muted-foreground">{s.pct}%</span>
                      </div>
                    </td>
                    <td>
                      {isUp
                        ? <TrendingUp className="w-4 h-4 text-red-400" />
                        : <TrendingDown className="w-4 h-4 text-green-400" />}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'forecast' && (
        <div className="card-base">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">30-Day Cost Forecast</h2>
              <p className="text-xs text-muted-foreground mt-0.5">ML-powered prediction with confidence bounds</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />Actual</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-purple-500 inline-block" />Predicted</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="actG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="predG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 15% 14%)" />
              <XAxis dataKey="day" tick={{ fill: 'hsl(215 16% 47%)', fontSize: 10 }} tickLine={false} axisLine={false} interval={4} />
              <YAxis tick={{ fill: 'hsl(215 16% 47%)', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
              <Tooltip formatter={(val: number) => [`$${val.toFixed(0)}`]} contentStyle={{ background: 'hsl(230 18% 10%)', border: '1px solid hsl(230 15% 14%)', borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} fill="url(#actG)" name="Actual" connectNulls={false} />
              <Area type="monotone" dataKey="predicted" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 3" fill="url(#predG)" name="Predicted" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeTab === 'optimization' && (
        <div className="space-y-4">
          <div className="card-base">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-foreground">Savings Opportunities</h2>
              <div className="text-sm font-medium text-green-400">
                ${savings.reduce((a, s) => a + s.potential, 0).toLocaleString()}/mo potential
              </div>
            </div>
            <div className="space-y-3">
              {savings.map((s) => (
                <div key={s.title} className="flex items-center gap-4 p-4 rounded-lg bg-surface-1 border border-border/50">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0">
                    <s.icon className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground">{s.title}</div>
                    <div className="text-xs text-muted-foreground">{s.category} · {s.effort} effort</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-base font-bold text-green-400">-${s.potential}/mo</div>
                    <button className="text-xs text-primary hover:text-primary/80 transition-colors mt-0.5">Apply →</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-base">
            <h2 className="text-sm font-semibold text-foreground mb-4">Cost Anomalies</h2>
            <div className="space-y-3">
              {anomalies.map((a) => (
                <div key={a.id} className="p-4 rounded-lg border border-border bg-surface-1">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-md bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-4 h-4 text-yellow-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <code className="text-xs text-muted-foreground font-mono">{a.id}</code>
                        <span className={severityBadge[a.severity]}>{a.severity}</span>
                        <span className="text-xs text-muted-foreground capitalize">{a.status}</span>
                      </div>
                      <p className="text-sm font-medium text-foreground mt-1">{a.service}: {a.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span>Expected: <span className="text-foreground">${a.expected.toLocaleString()}</span></span>
                        <span>Actual: <span className="text-red-400">${a.actual.toLocaleString()}</span></span>
                        <span>Deviation: <span className="text-red-400">+{a.deviation}%</span></span>
                      </div>
                      {a.fix && (
                        <div className="mt-2 text-xs text-muted-foreground">
                          <span className="text-green-400">Fix:</span> {a.fix}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
