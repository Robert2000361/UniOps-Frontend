import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  Brain,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  RefreshCw,
  Download,
  Activity,
  Zap,
  Network,
  BarChart2,
} from 'lucide-react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  Cell,
} from 'recharts';
import { clsx } from 'clsx';

const correlations = [
  { x: 45, y: 0.87, label: 'CPU vs Latency' },
  { x: 62, y: 0.73, label: 'Memory vs Errors' },
  { x: 33, y: 0.61, label: 'Network vs Throughput' },
  { x: 78, y: 0.92, label: 'Disk I/O vs Latency' },
  { x: 55, y: 0.44, label: 'CPU vs Errors' },
  { x: 41, y: 0.58, label: 'Memory vs CPU' },
  { x: 90, y: 0.95, label: 'Requests vs Latency' },
  { x: 20, y: 0.32, label: 'Pods vs Memory' },
];

const predictions = Array.from({ length: 48 }, (_, i) => ({
  hour: `${i}:00`,
  actual: i < 24 ? 400 + Math.sin(i / 4) * 150 + Math.random() * 50 : undefined,
  predicted: 400 + Math.sin(i / 4) * 150 + Math.random() * 30 + i * 1.5,
  upper: 520 + Math.sin(i / 4) * 150 + i * 2,
  lower: 300 + Math.sin(i / 4) * 100 + i,
}));

const patterns = [
  {
    id: 'PAT-001',
    type: 'Periodic Spike',
    description: 'CPU spikes every 6h correlating with batch jobs — 98% confidence',
    severity: 'medium',
    confidence: 98,
    impact: 'Performance',
    services: ['batch-processor', 'ml-engine'],
    discovered: '2h ago',
  },
  {
    id: 'PAT-002',
    type: 'Resource Leak',
    description: 'Memory usage grows 2.3% per hour without restart — 94% confidence',
    severity: 'high',
    confidence: 94,
    impact: 'Stability',
    services: ['auth-service'],
    discovered: '5h ago',
  },
  {
    id: 'PAT-003',
    type: 'Cost Drift',
    description: 'S3 costs doubling every 12 days — log accumulation pattern',
    severity: 'medium',
    confidence: 87,
    impact: 'Cost',
    services: ['storage-sync'],
    discovered: '1d ago',
  },
  {
    id: 'PAT-004',
    type: 'Traffic Anomaly',
    description: 'Unusual traffic pattern from EU region — possible scraping',
    severity: 'high',
    confidence: 91,
    impact: 'Security',
    services: ['api-gateway', 'cdn-edge'],
    discovered: '3h ago',
  },
];

const recommendations = [
  {
    id: 'REC-001',
    category: 'Performance',
    title: 'Enable connection pooling on auth-service',
    impact: 'Reduce p95 latency by 35ms',
    effort: 'low',
    priority: 'high',
    confidence: 96,
  },
  {
    id: 'REC-002',
    category: 'Cost',
    title: 'Switch 8 EC2 instances to ARM (Graviton3)',
    impact: 'Save ~$1,200/month with same performance',
    effort: 'medium',
    priority: 'high',
    confidence: 89,
  },
  {
    id: 'REC-003',
    category: 'Security',
    title: 'Apply network segmentation to ml-engine namespace',
    impact: 'Reduce attack surface by 60%',
    effort: 'medium',
    priority: 'critical',
    confidence: 92,
  },
  {
    id: 'REC-004',
    category: 'Reliability',
    title: 'Add circuit breaker to payment-service calls',
    impact: 'Prevent cascading failures in checkout flow',
    effort: 'low',
    priority: 'medium',
    confidence: 85,
  },
];

const anomalyMetrics = Array.from({ length: 20 }, (_, i) => ({
  time: `T-${20 - i}h`,
  normal: 300 + Math.sin(i / 3) * 50,
  anomaly: i === 5 || i === 14 ? 450 + Math.random() * 100 : null,
}));

const radarData = [
  { subject: 'Performance', score: 82 },
  { subject: 'Reliability', score: 76 },
  { subject: 'Security', score: 68 },
  { subject: 'Cost Efficiency', score: 71 },
  { subject: 'Scalability', score: 85 },
  { subject: 'Observability', score: 79 },
];

const priorityColor: Record<string, string> = {
  critical: 'text-red-400',
  high: 'text-yellow-400',
  medium: 'text-blue-400',
  low: 'text-green-400',
};

const severityBadge: Record<string, string> = {
  critical: 'badge-critical',
  high: 'badge-high',
  medium: 'badge-medium',
  low: 'badge-low',
};

const effortBadge: Record<string, string> = {
  low: 'badge-low',
  medium: 'badge-medium',
  high: 'badge-high',
};

type Tab = 'correlation' | 'predictive' | 'patterns' | 'recommendations';

export default function MLInsights() {
  const [activeTab, setActiveTab] = useState<Tab>('correlation');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    await new Promise((r) => setTimeout(r, 2000));
    setIsAnalyzing(false);
  };

  const tabs = [
    { id: 'correlation' as Tab, label: 'Correlations', icon: Network },
    { id: 'predictive' as Tab, label: 'Predictions', icon: TrendingUp },
    { id: 'patterns' as Tab, label: 'Patterns', icon: Brain },
    { id: 'recommendations' as Tab, label: 'Recommendations', icon: Lightbulb },
  ];

  const stats = [
    { label: 'Patterns Found', value: '24', icon: Brain, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { label: 'Prediction Accuracy', value: '92%', icon: TrendingUp, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Critical Forecasts', value: '8', icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' },
    { label: 'Smart Recommendations', value: '12', icon: Lightbulb, color: 'text-green-400', bg: 'bg-green-500/10' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Brain className="w-5 h-5 text-purple-400" />
            <h1 className="page-title">ML Insights</h1>
          </div>
          <p className="page-subtitle">AI-powered pattern discovery & predictive analytics</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="action-btn"><Download className="w-4 h-4" />Export Report</button>
          <button onClick={handleAnalyze} className="action-btn-primary" disabled={isAnalyzing}>
            {isAnalyzing ? (
              <><RefreshCw className="w-4 h-4 animate-spin" />Analyzing...</>
            ) : (
              <><Sparkles className="w-4 h-4" />Run Analysis</>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card-base flex items-center gap-4">
            <div className={clsx('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', s.bg)}>
              <s.icon className={clsx('w-5 h-5', s.color)} />
            </div>
            <div>
              <div className="stat-value text-xl">{s.value}</div>
              <div className="stat-label">{s.label}</div>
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

      {activeTab === 'correlation' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="card-base">
            <h2 className="text-sm font-semibold text-foreground mb-4">Metric Correlation Map</h2>
            <ResponsiveContainer width="100%" height={240}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 15% 14%)" />
                <XAxis dataKey="x" name="Value (%)" tick={{ fill: 'hsl(215 16% 47%)', fontSize: 10 }} tickLine={false} axisLine={false} unit="%" label={{ value: 'Metric Value', position: 'insideBottom', fill: 'hsl(215 16% 47%)', fontSize: 10 }} />
                <YAxis dataKey="y" name="Correlation" tick={{ fill: 'hsl(215 16% 47%)', fontSize: 10 }} tickLine={false} axisLine={false} domain={[0, 1]} label={{ value: 'Correlation', angle: -90, position: 'insideLeft', fill: 'hsl(215 16% 47%)', fontSize: 10 }} />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{ background: 'hsl(230 18% 10%)', border: '1px solid hsl(230 15% 14%)', borderRadius: 8, fontSize: 12 }}
                  formatter={(val: number, name: string) => [val.toFixed ? val.toFixed(2) : val, name]}
                />
                <Scatter data={correlations} fill="#8b5cf6" />
              </ScatterChart>
            </ResponsiveContainer>
            <div className="mt-3 space-y-1.5">
              {correlations.slice(0, 4).map((c) => (
                <div key={c.label} className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{c.label}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 progress-bar-base">
                      <div className="h-full rounded-full bg-purple-500" style={{ width: `${c.y * 100}%` }} />
                    </div>
                    <span className="text-foreground w-8 text-right">{c.y.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card-base">
            <h2 className="text-sm font-semibold text-foreground mb-4">System Health Radar</h2>
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(230 15% 14%)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(215 16% 47%)', fontSize: 11 }} />
                <Radar name="Score" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'predictive' && (
        <div className="card-base">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">48-Hour Workload Prediction</h2>
              <p className="text-xs text-muted-foreground mt-0.5">LSTM model — 92% accuracy</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />Actual</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-purple-500 inline-block" />Predicted</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={predictions}>
              <defs>
                <linearGradient id="mlActG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="mlPredG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 15% 14%)" />
              <XAxis dataKey="hour" tick={{ fill: 'hsl(215 16% 47%)', fontSize: 10 }} tickLine={false} axisLine={false} interval={5} />
              <YAxis tick={{ fill: 'hsl(215 16% 47%)', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: 'hsl(230 18% 10%)', border: '1px solid hsl(230 15% 14%)', borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} fill="url(#mlActG)" name="Actual" connectNulls={false} />
              <Area type="monotone" dataKey="predicted" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 3" fill="url(#mlPredG)" name="Predicted" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeTab === 'patterns' && (
        <div className="space-y-3">
          {patterns.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-base"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                  <Brain className="w-4 h-4 text-purple-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <code className="text-xs text-muted-foreground font-mono">{p.id}</code>
                    <span className={severityBadge[p.severity]}>{p.severity}</span>
                    <span className="badge-medium">{p.type}</span>
                    <span className="text-xs text-muted-foreground ml-auto flex-shrink-0">{p.discovered}</span>
                  </div>
                  <p className="text-sm text-foreground">{p.description}</p>
                  <div className="flex items-center gap-4 mt-2 flex-wrap">
                    <span className="text-xs text-muted-foreground">Impact: <span className="text-foreground">{p.impact}</span></span>
                    <span className="text-xs text-muted-foreground">Confidence: <span className="text-purple-400 font-medium">{p.confidence}%</span></span>
                    <div className="flex items-center gap-1.5">
                      {p.services.map((s) => (
                        <code key={s} className="text-xs text-blue-400 font-mono">{s}</code>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2 progress-bar-base">
                    <div className="h-full rounded-full bg-purple-500" style={{ width: `${p.confidence}%` }} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'recommendations' && (
        <div className="space-y-3">
          {recommendations.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="card-base">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-4 h-4 text-green-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <code className="text-xs text-muted-foreground font-mono">{r.id}</code>
                    <span className={clsx('text-xs font-medium', priorityColor[r.priority])}>{r.priority} priority</span>
                    <span className="badge-medium">{r.category}</span>
                    <span className={effortBadge[r.effort]}>{r.effort} effort</span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">{r.title}</h3>
                  <p className="text-xs text-green-400 mt-0.5">{r.impact}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-muted-foreground">Confidence: <span className="text-purple-400 font-medium">{r.confidence}%</span></span>
                    <button className="text-xs text-primary hover:text-primary/80 transition-colors">Apply recommendation →</button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
