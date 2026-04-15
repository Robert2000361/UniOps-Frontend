import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Globe,
  Server,
  Clock,
  RefreshCw,
  Filter,
  Download,
  TrendingUp,
  TrendingDown,
  Activity,
  Ban,
  Eye,
  Key,
  Database,
  Lock,
  Building2,
  Wifi,
} from 'lucide-react';
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { clsx } from 'clsx';

const threats = [
  {
    id: 'THR-001',
    type: 'intrusion',
    severity: 'critical',
    source: '185.142.53.179',
    target: 'api-gateway.production',
    description: 'SQL Injection attempt via Public API',
    time: '5m ago',
    status: 'active',
    tactic: 'Initial Access',
    technique: 'T1190',
  },
  {
    id: 'THR-002',
    type: 'bruteforce',
    severity: 'high',
    source: '91.108.4.0/22',
    target: 'auth-service.production',
    description: 'SSH brute-force — 2,847 failed attempts',
    time: '23m ago',
    status: 'mitigated',
    tactic: 'Credential Access',
    technique: 'T1110',
  },
  {
    id: 'THR-003',
    type: 'privilege_escalation',
    severity: 'high',
    source: 'internal-worker-3',
    target: 'k8s-api-server',
    description: 'Unauthorized RBAC escalation attempt',
    time: '1h ago',
    status: 'investigating',
    tactic: 'Privilege Escalation',
    technique: 'T1611',
  },
  {
    id: 'THR-004',
    type: 'ddos',
    severity: 'medium',
    source: '203.0.113.0/24',
    target: 'cdn-edge-01',
    description: 'DDoS traffic spike — 45k req/s',
    time: '3h ago',
    status: 'mitigated',
    tactic: 'Impact',
    technique: 'T1498',
  },
];

const complianceFrameworks = [
  { name: 'SOC 2 Type II', passed: 47, total: 50, status: 'compliant', score: 94, lastAudit: '2026-03-15' },
  { name: 'ISO 27001', passed: 38, total: 43, status: 'compliant', score: 88, lastAudit: '2026-02-20' },
  { name: 'PCI DSS', passed: 11, total: 12, status: 'in_progress', score: 92, lastAudit: '2026-04-01' },
  { name: 'GDPR', passed: 9, total: 12, status: 'non_compliant', score: 75, lastAudit: '2026-01-10' },
];

const scoreBreakdown = [
  { category: 'App Security', score: 82, weight: 30 },
  { category: 'Infrastructure', score: 71, weight: 25 },
  { category: 'Compliance', score: 87, weight: 20 },
  { category: 'Threat Detection', score: 65, weight: 15 },
  { category: 'IAM', score: 78, weight: 10 },
];

const radarData = scoreBreakdown.map((s) => ({ subject: s.category, score: s.score, fullMark: 100 }));

const vulnerabilities = [
  { id: 'CVE-2024-1234', severity: 'critical', component: 'nginx:1.22.0', title: 'Buffer overflow in HTTP/2 handler', affected: 3, patched: false },
  { id: 'CVE-2024-5678', severity: 'high', component: 'openssl:3.0.8', title: 'TLS session renegotiation DoS', affected: 8, patched: false },
  { id: 'CVE-2023-9012', severity: 'medium', component: 'node:18.16', title: 'Prototype pollution via querystring', affected: 2, patched: true },
  { id: 'CVE-2023-3456', severity: 'low', component: 'lodash:4.17.20', title: 'ReDoS vulnerability in template', affected: 5, patched: true },
];

const threatTrend = Array.from({ length: 14 }, (_, i) => ({
  day: `Apr ${i + 1}`,
  critical: Math.floor(Math.random() * 5),
  high: Math.floor(Math.random() * 10) + 2,
  medium: Math.floor(Math.random() * 15) + 5,
}));

const severityBadge: Record<string, string> = {
  critical: 'badge-critical',
  high: 'badge-high',
  medium: 'badge-medium',
  low: 'badge-low',
};

const statusColor: Record<string, string> = {
  active: 'text-red-400',
  mitigated: 'text-green-400',
  investigating: 'text-yellow-400',
};

const complianceStatusColor: Record<string, string> = {
  compliant: 'text-green-400',
  non_compliant: 'text-red-400',
  in_progress: 'text-yellow-400',
};

type Tab = 'overview' | 'threats' | 'vulnerabilities' | 'compliance';

export default function SecurityCenter() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [score] = useState(78);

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
    { id: 'threats' as Tab, label: 'Active Threats', icon: AlertTriangle },
    { id: 'vulnerabilities' as Tab, label: 'Vulnerabilities', icon: Eye },
    { id: 'compliance' as Tab, label: 'Compliance', icon: CheckCircle },
  ];

  const summaryCards = [
    { title: 'Security Score', value: `${score}`, sub: '+3 from last week', icon: Shield, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { title: 'Active Threats', value: '3', sub: '1 critical, 2 high', icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' },
    { title: 'Open CVEs', value: '12', sub: '2 critical, 4 high', icon: Eye, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    { title: 'Compliance', value: '94%', sub: 'SOC2 Type II', icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Security Center</h1>
          <p className="page-subtitle">Threat intelligence, vulnerabilities & compliance monitoring</p>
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

      {/* Summary */}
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

      {/* Tabs */}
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
          {/* Radar Chart */}
          <div className="card-base">
            <h2 className="text-sm font-semibold text-foreground mb-4">Security Score Breakdown</h2>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(230 15% 14%)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(215 16% 47%)', fontSize: 11 }} />
                <Radar name="Score" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-2 mt-2">
              <div className="text-3xl font-bold text-gradient">{score}</div>
              <div className="text-sm text-muted-foreground">/ 100</div>
            </div>
          </div>

          {/* Threat Trend */}
          <div className="card-base">
            <h2 className="text-sm font-semibold text-foreground mb-4">Threat Trend (14d)</h2>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={threatTrend}>
                <defs>
                  <linearGradient id="critG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="highG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 15% 14%)" />
                <XAxis dataKey="day" tick={{ fill: 'hsl(215 16% 47%)', fontSize: 10 }} tickLine={false} axisLine={false} interval={2} />
                <YAxis tick={{ fill: 'hsl(215 16% 47%)', fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: 'hsl(230 18% 10%)', border: '1px solid hsl(230 15% 14%)', borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="critical" stroke="#ef4444" strokeWidth={2} fill="url(#critG)" name="Critical" />
                <Area type="monotone" dataKey="high" stroke="#f59e0b" strokeWidth={2} fill="url(#highG)" name="High" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'threats' && (
        <div className="card-base overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">Active Threats</h2>
            <span className="text-xs text-muted-foreground">{threats.length} threats detected</span>
          </div>
          <div className="space-y-3">
            {threats.map((t) => (
              <div key={t.id} className="p-4 rounded-lg border border-border bg-surface-1">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-md bg-red-500/10 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <code className="text-xs text-muted-foreground font-mono">{t.id}</code>
                          <span className={severityBadge[t.severity]}>{t.severity}</span>
                          <span className={clsx('text-xs font-medium', statusColor[t.status])}>{t.status}</span>
                        </div>
                        <p className="text-sm font-medium text-foreground mt-1">{t.description}</p>
                      </div>
                      <span className="text-xs text-muted-foreground flex-shrink-0">{t.time}</span>
                    </div>
                    <div className="flex items-center gap-4 mt-2 flex-wrap">
                      <span className="text-xs text-muted-foreground">
                        <span className="text-foreground">Source:</span> {t.source}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        <span className="text-foreground">Target:</span> {t.target}
                      </span>
                      <span className="text-xs text-muted-foreground font-mono">
                        {t.tactic} · {t.technique}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'vulnerabilities' && (
        <div className="card-base overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>CVE</th>
                <th>Severity</th>
                <th>Component</th>
                <th>Description</th>
                <th>Affected</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {vulnerabilities.map((v) => (
                <tr key={v.id}>
                  <td><code className="text-xs font-mono text-blue-400">{v.id}</code></td>
                  <td><span className={severityBadge[v.severity]}>{v.severity}</span></td>
                  <td><code className="text-xs font-mono text-muted-foreground">{v.component}</code></td>
                  <td><span className="text-xs text-muted-foreground">{v.title}</span></td>
                  <td><span className="text-xs text-foreground">{v.affected} services</span></td>
                  <td>
                    <span className={clsx('flex items-center gap-1.5 text-xs font-medium', v.patched ? 'text-green-400' : 'text-red-400')}>
                      {v.patched ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {v.patched ? 'Patched' : 'Open'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'compliance' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {complianceFrameworks.map((fw) => (
            <div key={fw.name} className="card-base">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{fw.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Last audit: {fw.lastAudit}</p>
                </div>
                <div className={clsx('text-2xl font-bold', complianceStatusColor[fw.status])}>
                  {fw.score}%
                </div>
              </div>
              <div className="progress-bar-base mb-2">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${fw.score}%`,
                    background: fw.score >= 90 ? '#10b981' : fw.score >= 75 ? '#f59e0b' : '#ef4444',
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{fw.passed}/{fw.total} controls passed</span>
                <span className={clsx('font-medium capitalize', complianceStatusColor[fw.status])}>
                  {fw.status.replace('_', ' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
