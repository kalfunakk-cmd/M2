import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { 
  Home, 
  Building2, 
  Globe, 
  Video, 
  UserCircle, 
  Search, 
  Bell, 
  User, 
  Mic, 
  MessageSquare, 
  FileText, 
  Bot,
  Ship,
  Plane,
  ShieldAlert,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Info,
  LogOut,
  Settings,
  History,
  Shield,
  Volume2,
  VolumeX,
  Copy,
  RefreshCcw,
  Cpu,
  Fingerprint,
  Lock,
  ArrowRight,
  ChevronRight,
  Activity,
  X,
  Zap,
  Send,
  ExternalLink,
  MicOff,
  LayoutDashboard,
  Map,
  MapPin,
  Library,
  Telescope,
  BarChart3,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Package,
  ArrowLeftRight,
  MoreHorizontal,
  ChevronLeft,
  Smartphone,
  ScanFace,
  Brain,
  Sparkles,
  Command,
  Terminal,
  Fingerprint as FingerprintIcon,
  CreditCard,
  Mail,
  Key,
  Facebook,
  Linkedin,
  Twitter,
  Github,
  Languages,
  Anchor,
  Box,
  Users,
  Truck,
  Navigation,
  ShieldCheck,
  Mountain,
  CloudRain,
  Sun,
  Wind,
  Clock,
  Download,
  List,
  Moon,
  Upload,
  ImagePlus,
  RotateCcw,
} from 'lucide-react';

import { GoogleGenAI, Modality, Type } from "@google/genai";
import * as d3 from 'd3';
import * as topojson from 'topojson-client';

// --- Types ---

interface ResilienceMetrics {
  overall: number;
  operational: number;
  logistics: number;
  human: number;
  technical: number;
  financial: number;
  reputation: number;
  customsResilience: number;
}

enum UserRole {
  DIRECTOR_GENERAL = 'DIRECTOR_GENERAL',
  EXECUTIVE_DIRECTOR = 'EXECUTIVE_DIRECTOR',
  DEPARTMENT_MANAGER = 'DEPARTMENT_MANAGER',
  CENTER_MANAGER = 'CENTER_MANAGER'
}

interface UserInfo {
  name: string;
  role: UserRole;
  department?: string;
  center?: string;
}

interface GlobalNews {
  id: string;
  title: string;
  summary: string;
  impactEconomy: string;
  impactDubaiCustoms: string;
  impactDepartments: string;
  impactCenters: string;
  timestamp: string;
  source: string;
  category: 'geopolitics' | 'economy' | 'trade' | 'technology';
}

interface StrategicAlert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  target: 'top_management' | 'departments' | 'centers' | 'all';
  message: string;
  timestamp: string;
}

interface MetricDelta {
  overall: number;
  operational: number;
  logistics: number;
  human: number;
  technical: number;
  financial: number;
  reputation: number;
  customsResilience: number;
}

// --- Components ---

const Skeleton = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse bg-gray-700/50 rounded ${className}`} />
);

const ValueDisplay = ({ value, delta = 0, suffix = "%", className = "", loading = false }: { value: number, delta?: number, suffix?: string, className?: string, loading?: boolean }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-end">
        <Skeleton className="h-8 w-16 mb-1" />
        <span className="text-[8px] text-dubai-gold animate-pulse uppercase tracking-tighter">Updating...</span>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-end">
      <motion.span
        key={value}
        initial={{ opacity: 0.5, scale: 1.1, color: '#fff' }}
        animate={{ opacity: 1, scale: 1, color: 'inherit' }}
        transition={{ duration: 0.5 }}
        className={`data-value ${className}`}
      >
        {value}{suffix}
      </motion.span>
      {delta !== 0 && (
        <motion.span 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-[10px] font-bold font-mono ${delta > 0 ? 'text-green-400' : 'text-red-400'}`}
        >
          {delta > 0 ? '▲' : '▼'} {Math.abs(delta)}%
        </motion.span>
      )}
    </div>
  );
};

const StatusDot = ({ color }: { color: 'green' | 'yellow' | 'red' }) => {
  const colors = {
    green: 'bg-[#2E7D32] shadow-[0_0_10px_#2E7D32]',
    yellow: 'bg-[#FBC02D] shadow-[0_0_10px_#FBC02D]',
    red: 'bg-[#D32F2F] shadow-[0_0_10px_#D32F2F]',
  };
  return <span className={`w-2.5 h-2.5 rounded-full inline-block ml-1.5 ${colors[color]}`} />;
};

const InsafLogo = ({ className = "" }: { className?: string }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    className={`relative ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.circle 
        cx="50" cy="50" r="45" 
        stroke="var(--color-dubai-gold)" 
        strokeWidth="1" 
        strokeDasharray="5 5"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.circle 
        cx="50" cy="50" r="38" 
        stroke="var(--color-dubai-gold)" 
        strokeWidth="0.5" 
        opacity="0.3"
      />
      <path d="M35 50 L50 35 L65 50 L50 65 Z" fill="var(--color-dubai-gold)" fillOpacity="0.1" stroke="var(--color-dubai-gold)" strokeWidth="2" />
      <text x="50" y="55" textAnchor="middle" fill="var(--color-dubai-gold)" fontSize="14" fontWeight="900" fontFamily="Tajawal">إنصاف</text>
    </svg>
    <motion.div 
      animate={{ opacity: [0.2, 0.5, 0.2] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute inset-0 bg-dubai-gold/20 blur-2xl rounded-full -z-10"
    />
  </motion.div>
);

const ResourceDeployment = ({ isActive }: { isActive: boolean }) => {
  const resources = [
    { name: 'مفتشين جمركيين', count: isActive ? 150 : 120, location: 'ميناء جبل علي', status: isActive ? 'deployment' : 'normal' },
    { name: 'أنظمة فحص ذكية', count: isActive ? 12 : 8, location: 'مطار دبي الدولي', status: isActive ? 'deployment' : 'normal' },
    { name: 'وحدات K9', count: isActive ? 25 : 20, location: 'المنافذ البرية', status: isActive ? 'deployment' : 'normal' },
  ];

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5">
      <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
        <Users size={14} className="text-dubai-gold" /> توزيع الموارد الاستراتيجي
      </h3>
      <div className="space-y-4">
        {resources.map((r, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
            <div className="flex items-center gap-4">
              <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-dubai-gold animate-pulse' : 'bg-gray-600'}`} />
              <div>
                <p className="text-xs font-bold text-white">{r.name}</p>
                <p className="text-[10px] text-gray-500">{r.location}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-black text-dubai-gold">{r.count}</p>
              {isActive && (
                <p className="text-[9px] font-black text-green-400 uppercase tracking-tighter">+ تعزيز نشط</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const RiskHeatmap = () => {
  const regions = [
    { name: 'جبل علي', risk: 85, trend: 'up' },
    { name: 'مطار دبي', risk: 42, trend: 'stable' },
    { name: 'المنافذ البرية', risk: 68, trend: 'down' },
    { name: 'المنطقة الحرة', risk: 30, trend: 'stable' },
  ];

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5">
      <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
        <Activity size={14} className="text-dubai-gold" /> خارطة المخاطر التشغيلية
      </h3>
      <div className="grid grid-cols-2 gap-4">
        {regions.map((r, i) => (
          <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 relative overflow-hidden group">
            <div className={`absolute inset-0 opacity-10 transition-opacity group-hover:opacity-20 ${r.risk > 70 ? 'bg-red-500' : r.risk > 40 ? 'bg-orange-500' : 'bg-green-500'}`} />
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold text-gray-400">{r.name}</span>
                <span className={`text-[10px] font-black ${r.trend === 'up' ? 'text-red-400' : r.trend === 'down' ? 'text-green-400' : 'text-gray-500'}`}>
                  {r.trend === 'up' ? '▲' : r.trend === 'down' ? '▼' : '●'}
                </span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-xl font-black text-white">{r.risk}%</span>
                <span className="text-[8px] text-gray-500 uppercase mb-1">Risk</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const CustomsNoticesTicker = () => {
  const notices = [
    "إعلان جمركي رقم (1) لسنة 2024 بشأن تنظيم إجراءات الاستيراد والتصدير",
    "تحديث قائمة السلع المقيدة والمحظورة - مارس 2024",
    "تسهيلات جديدة للشركات المعتمدة في برنامج المشغل الاقتصادي المعتمد",
    "إرشادات جمركية للمسافرين عبر منافذ دبي الجوية والبرية",
    "تفعيل نظام التخليص المسبق للشحنات البحرية لتقليل زمن الانتظار",
    "تنبيه: تحديث أنظمة التفتيش الذكية في مركز جمارك جبل علي",
    "إطلاق مبادرة 'الجمارك الخضراء' لتعزيز الاستدامة في العمليات الجمركية"
  ];

  return (
    <div className="bg-dubai-navy/90 backdrop-blur-xl border-b border-dubai-gold/30 py-2.5 overflow-hidden relative z-[100] shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-6">
        <div className="flex items-center gap-3 shrink-0 bg-dubai-gold/20 px-4 py-1.5 rounded-full border border-dubai-gold/40 shadow-[0_0_15px_rgba(201,163,87,0.2)]">
          <Bell size={14} className="text-dubai-gold animate-bounce" />
          <span className="text-[11px] font-black text-white uppercase tracking-widest whitespace-nowrap">الإعلانات الجمركية</span>
        </div>
        <div className="flex-1 overflow-hidden relative h-6 flex items-center">
          <motion.div 
            animate={{ x: ["100%", "-100%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute whitespace-nowrap flex gap-16 items-center"
          >
            {notices.map((notice, i) => (
              <a 
                key={i}
                href="https://www.dubaicustoms.gov.ae/ar/CustomsInformation/Pages/CustomsNotices.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] font-bold text-gray-200 hover:text-dubai-gold transition-all flex items-center gap-2 group"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-dubai-gold/40 group-hover:bg-dubai-gold transition-colors" />
                {notice}
              </a>
            ))}
          </motion.div>
        </div>
        <a 
          href="https://www.dubaicustoms.gov.ae/ar/CustomsInformation/Pages/CustomsNotices.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-[11px] font-black text-dubai-gold hover:text-white transition-colors flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full border border-white/10"
        >
          عرض كافة الإعلانات <ArrowRight size={14} />
        </a>
      </div>
    </div>
  );
};

const CustomsNoticesSection = () => {
  const notices = [
    { id: '1', title: 'تحديث إجراءات التفتيش للبضائع الحساسة', impact: 'عالي', category: 'حماية', date: '2026-03-15' },
    { id: '2', title: 'تسهيلات جديدة للمصدرين المعتمدين', impact: 'متوسط', category: 'تسهيل', date: '2026-03-14' },
    { id: '3', title: 'تعديل رسوم الخدمات الجمركية في الموانئ', impact: 'منخفض', category: 'مالي', date: '2026-03-12' },
  ];

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
          <FileText size={14} className="text-dubai-gold" /> الإعلانات الجمركية وتأثيرها
        </h3>
        <a 
          href="https://www.dubaicustoms.gov.ae/ar/CustomsInformation/Pages/CustomsNotices.aspx" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[10px] font-black text-dubai-gold hover:text-white transition-colors flex items-center gap-1"
        >
          الموقع الرسمي <ArrowRight size={10} />
        </a>
      </div>
      <div className="space-y-3">
        {notices.map((notice) => (
          <div key={notice.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-[11px] font-black text-white leading-relaxed">{notice.title}</h4>
              <span className={`text-[8px] font-black px-2 py-0.5 rounded-full ${
                notice.impact === 'عالي' ? 'bg-red-500/20 text-red-400' : 
                notice.impact === 'متوسط' ? 'bg-orange-500/20 text-orange-400' : 'bg-green-500/20 text-green-400'
              }`}>
                تأثير {notice.impact}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Clock size={12} className="text-gray-600" />
                <span className="text-[10px] text-gray-600 font-mono">{notice.date}</span>
              </div>
              <span className="text-[10px] font-black text-dubai-gold uppercase tracking-widest">{notice.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const DubaiCustomsCrisisMap = ({ activeScenario }: { activeScenario: string | null }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedCenter, setSelectedCenter] = useState<any>(null);

  const centers = useMemo(() => {
    const baseCenters = [
      { id: 'ja', name: 'مركز جمرك جبل علي', status: 'نشط', risk: 'منخفض', coords: [55.027, 24.985], type: 'maritime' },
      { id: 'pr', name: 'مركز جمارك ميناء راشد', status: 'نشط', risk: 'منخفض', coords: [55.275, 25.268], type: 'maritime' },
      { id: 'hm', name: 'مركز جمارك الحمرية', status: 'مزدحم', risk: 'متوسط', coords: [55.335, 25.285], type: 'maritime' },
      { id: 'kh', name: 'مركز جمارك الخور', status: 'نشط', risk: 'منخفض', coords: [55.310, 25.260], type: 'maritime' },
      { id: 'da', name: 'مركز جمارك المنطقة الحرة بمطار دبي', status: 'نشط', risk: 'منخفض', coords: [55.385, 25.260], type: 'air' },
      { id: 'cv', name: 'مركز جمارك قرية الشحن', status: 'نشط', risk: 'منخفض', coords: [55.355, 25.250], type: 'air' },
      { id: 'am', name: 'مركز جمارك مطار آل مكتوم الدولي', status: 'نشط', risk: 'منخفض', coords: [55.175, 24.895], type: 'air' },
      { id: 'ht', name: 'مركز جمارك منفذ حتا الحدودي', status: 'نشط', risk: 'منخفض', coords: [56.120, 24.810], type: 'land' },
      { id: 'dp', name: 'مركز جمارك الميناء الجاف', status: 'نشط', risk: 'منخفض', coords: [55.345, 25.210], type: 'land' },
      { id: 'ep', name: 'مركز جمارك بريد الإمارات', status: 'نشط', risk: 'منخفض', coords: [55.325, 25.240], type: 'logistics' },
      { id: 'dt', name: 'مركز جمارك سوق التنين', status: 'نشط', risk: 'منخفض', coords: [55.415, 25.175], type: 'logistics' },
      { id: 'gv', name: 'مركز جمارك القرية العالمية', status: 'نشط', risk: 'منخفض', coords: [55.305, 25.075], type: 'logistics' },
      { id: 'sc', name: 'مركز جمارك الأرصفة الساحلية', status: 'نشط', risk: 'منخفض', coords: [55.295, 25.275], type: 'maritime' },
      { id: 'dc', name: 'مركز جمارك دوكامز', status: 'نشط', risk: 'منخفض', coords: [55.395, 25.185], type: 'logistics' },
    ];

    return baseCenters.map(c => {
      let risk = 'منخفض';
      let status = 'نشط';

      if (activeScenario === 'hormuz' && c.type === 'maritime') {
        risk = 'عالي';
        status = 'تأهب قصوى';
      } else if (activeScenario === 'cyber') {
        risk = 'عالي';
        status = 'فحص أمني';
      } else if (activeScenario === 'pandemic' && c.type === 'air') {
        risk = 'عالي';
        status = 'إجراءات صحية';
      } else if (activeScenario === 'weather' && c.type === 'land') {
        risk = 'متوسط';
        status = 'ظروف جوية';
      } else if (activeScenario === 'policy_change') {
        risk = 'متوسط';
        status = 'تحديث أنظمة';
      }

      return { ...c, risk, status };
    });
  }, [activeScenario]);

  const routes = [
    { from: 'ja', to: 'da', type: 'شحن جوي' },
    { from: 'ja', to: 'dp', type: 'نقل بري' },
    { from: 'ht', to: 'dp', type: 'ترانزيت' },
    { from: 'pr', to: 'hm', type: 'بحري' },
    { from: 'am', to: 'ja', type: 'لوجستي' },
    { from: 'da', to: 'cv', type: 'تحويل داخلي' },
    { from: 'dt', to: 'ht', type: 'تصدير' },
  ];

  // Simplified UAE GeoJSON
  const uaeGeoJson: any = {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "UAE" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [51.5, 24.2], [52.5, 24.0], [53.5, 23.8], [54.5, 24.0], [55.5, 24.5],
            [56.2, 25.5], [56.4, 26.0], [56.2, 26.3], [55.8, 25.8], [55.0, 25.0],
            [54.0, 24.5], [53.0, 24.2], [52.0, 24.5], [51.5, 24.2]
          ]]
        }
      }
    ]
  };

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    svg.selectAll("*").remove();

    // Projection focused on UAE/Dubai
    const projection = d3.geoMercator()
      .center([54.5, 24.5])
      .scale(width * 8)
      .translate([width / 2, height / 2]);

    const path = d3.geoPath().projection(projection);

    // Draw UAE Map
    svg.append("g")
      .selectAll("path")
      .data(uaeGeoJson.features)
      .enter()
      .append("path")
      .attr("d", path as any)
      .attr("fill", "rgba(212, 175, 55, 0.05)")
      .attr("stroke", "rgba(212, 175, 55, 0.2)")
      .attr("stroke-width", 1);

    // Draw Routes
    const routeGroup = svg.append("g");
    routes.forEach(route => {
      const from = centers.find(c => c.id === route.from);
      const to = centers.find(c => c.id === route.to);
      if (from && to) {
        const p1 = projection(from.coords as [number, number]);
        const p2 = projection(to.coords as [number, number]);
        if (p1 && p2) {
          routeGroup.append("line")
            .attr("x1", p1[0])
            .attr("y1", p1[1])
            .attr("x2", p2[0])
            .attr("y2", p2[1])
            .attr("stroke", "rgba(212, 175, 55, 0.1)")
            .attr("stroke-width", 0.5);
        }
      }
    });

    // Draw Centers
    const centerGroup = svg.append("g");
    centers.forEach(center => {
      const p = projection(center.coords as [number, number]);
      if (p) {
        const g = centerGroup.append("g")
          .attr("transform", `translate(${p[0]}, ${p[1]})`)
          .style("cursor", "pointer")
          .on("mouseenter", () => setSelectedCenter(center))
          .on("mouseleave", () => setSelectedCenter(null));

        // Pulse
        g.append("circle")
          .attr("r", 3)
          .attr("fill", center.risk === 'عالي' ? '#ef4444' : center.risk === 'متوسط' ? '#f97316' : '#d4af37')
          .attr("opacity", 0.8);

        g.append("circle")
          .attr("r", 3)
          .attr("fill", center.risk === 'عالي' ? '#ef4444' : center.risk === 'متوسط' ? '#f97316' : '#d4af37')
          .append("animate")
          .attr("attributeName", "r")
          .attr("values", "3;8;3")
          .attr("dur", "2s")
          .attr("repeatCount", "indefinite");
      }
    });

  }, [centers]);

  return (
    <div className="relative w-full h-[500px] bg-dubai-navy/20 rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
      <svg ref={svgRef} className="w-full h-full" />
      
      {/* Legend */}
      <div className="absolute bottom-6 right-6 glass-panel p-4 space-y-2">
        <h4 className="text-[10px] font-black text-white uppercase tracking-widest mb-2">خارطة المراكز الجمركية - دولة الإمارات</h4>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-dubai-gold" />
          <span className="text-[9px] text-gray-400">مركز نشط</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500" />
          <span className="text-[9px] text-gray-400">ضغط عمليات</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-[9px] text-gray-400">تنبيه أمني</span>
        </div>
      </div>

      {/* Selected Center Info */}
      <AnimatePresence>
        {selectedCenter && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-6 left-6 glass-card p-6 border-dubai-gold/30 w-64"
          >
            <h3 className="text-sm font-black text-white mb-2">{selectedCenter.name}</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-gray-500 uppercase">الحالة التشغيلية</span>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
                  selectedCenter.status === 'نشط' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'
                }`}>{selectedCenter.status}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-gray-500 uppercase">مستوى المخاطر</span>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
                  selectedCenter.risk === 'عالي' ? 'bg-red-500/20 text-red-400' : 
                  selectedCenter.risk === 'متوسط' ? 'bg-orange-500/20 text-orange-400' : 'bg-dubai-gold/20 text-dubai-gold'
                }`}>{selectedCenter.risk}</span>
              </div>
              <div className="pt-2 border-t border-white/5">
                <p className="text-[9px] text-gray-400 leading-relaxed">
                  يتم تحليل البيانات اللحظية لهذا المركز عبر نظام الاستخبارات الجمركية المتقدم.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-5 ai-grid" />
    </div>
  );
};

const SecurityComplianceSection = () => {
  const measures = [
    { title: 'منع التهرب الجمركي', desc: 'أنظمة ذكية لتحليل البيانات وتتبع الشحنات لمنع التلاعب في القيم الجمركية.', icon: <ShieldAlert className="text-red-400" /> },
    { title: 'مكافحة الممنوعات', desc: 'ربط أجهزة التفتيش بالأشعة السينية مع نظام إدارة المخاطر لضبط المواد المحظورة.', icon: <Lock className="text-dubai-gold" /> },
    { title: 'تتبع المسار اللحظي', desc: 'مراقبة خط سير الشحنات من نقطة الدخول حتى الخروج لضمان عدم الانحراف عن المسار.', icon: <Navigation className="text-blue-400" /> },
    { title: 'الذكاء الاصطناعي الرقابي', desc: 'خوارزميات متقدمة للتنبؤ بمحاولات التلاعب بناءً على الأنماط التاريخية.', icon: <Zap className="text-purple-400" /> },
  ];

  return (
    <div className="glass-card p-6 mt-6">
      <div className="flex items-center gap-3 mb-6">
        <ShieldCheck className="text-dubai-gold" />
        <h3 className="text-lg font-black text-white">منظومة الحماية والامتثال الذكي</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {measures.map((m, i) => (
          <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
            <div className="mb-3 p-2 w-fit rounded-lg bg-black/20 group-hover:scale-110 transition-transform">
              {m.icon}
            </div>
            <h4 className="text-xs font-black text-white mb-1">{m.title}</h4>
            <p className="text-[10px] text-gray-500 leading-relaxed">{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const StrategicScenarioSimulator = ({ 
  activeScenario, 
  setActiveScenario, 
  onScenarioChange 
}: { 
  activeScenario: string | null,
  setActiveScenario: (id: string | null) => void,
  onScenarioChange?: (impacts: Partial<ResilienceMetrics>) => void 
}) => {

  const scenarios = [
    { 
      id: 'hormuz', 
      name: 'إغلاق مضيق هرمز', 
      impact: 'عالي جداً', 
      desc: 'توقف حركة الملاحة البحرية في الخليج العربي.',
      metrics: { overall: -15, operational: -20, logistics: -35, reputation: -5 }
    },
    { 
      id: 'cyber', 
      name: 'هجوم سيبراني شامل', 
      impact: 'عالي', 
      desc: 'توقف الأنظمة الإلكترونية للتخليص الجمركي.',
      metrics: { overall: -10, technical: -40, operational: -25, financial: -15 }
    },
    { 
      id: 'pandemic', 
      name: 'وباء عالمي جديد', 
      impact: 'متوسط', 
      desc: 'قيود على حركة المسافرين وتدقيق صحي مكثف.',
      metrics: { overall: -8, human: -20, operational: -10, logistics: -15 }
    },
    { 
      id: 'weather', 
      name: 'عاصفة مدارية شديدة', 
      impact: 'منخفض', 
      desc: 'تأخير مؤقت في عمليات الموانئ والمطارات.',
      metrics: { overall: -3, operational: -8, logistics: -12 }
    },
    { 
      id: 'policy_change', 
      name: 'تغيير مفاجئ في السياسات الجمركية', 
      impact: 'متوسط', 
      desc: 'تعديلات غير متوقعة في اللوائح التجارية الدولية تؤثر على التدفقات المالية والسمعة المؤسسية.',
      metrics: { overall: -7, financial: -18, reputation: -12 }
    }
  ];

  const handleScenarioSelect = (scenario: typeof scenarios[0]) => {
    if (activeScenario === scenario.id) {
      setActiveScenario(null);
      onScenarioChange?.({
        overall: 0, operational: 0, logistics: 0, human: 0, technical: 0, financial: 0, reputation: 0
      });
    } else {
      setActiveScenario(scenario.id);
      onScenarioChange?.(scenario.metrics);
    }
  };

  return (
    <div className="glass-card p-6 bg-dubai-navy/40 border-white/5">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Activity size={14} className="text-dubai-gold" /> محاكي السيناريوهات الإستراتيجية
        </h3>
        <span className="text-[10px] font-black text-dubai-gold bg-dubai-gold/10 px-3 py-1 rounded-lg animate-pulse">AI Simulation Ready</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {scenarios.map((s) => (
          <button 
            key={s.id}
            onClick={() => handleScenarioSelect(s)}
            className={`p-4 rounded-2xl border transition-all text-right group relative overflow-hidden ${
              activeScenario === s.id 
                ? 'bg-dubai-gold/20 border-dubai-gold shadow-[0_0_20px_rgba(201,163,87,0.2)]' 
                : 'bg-white/5 border-white/5 hover:bg-white/10'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[8px] font-black px-2 py-0.5 rounded-full ${
                s.impact === 'عالي جداً' || s.impact === 'عالي' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
              }`}>
                تأثير {s.impact}
              </span>
              <h4 className="text-[11px] font-black text-white">{s.name}</h4>
            </div>
            <p className="text-[9px] text-gray-500 leading-relaxed">{s.desc}</p>
            {activeScenario === s.id && (
              <motion.div 
                layoutId="scenario-active"
                className="absolute inset-0 border-2 border-dubai-gold rounded-2xl pointer-events-none"
              />
            )}
          </button>
        ))}
      </div>
      {activeScenario && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-red-500/10 rounded-2xl border border-red-500/20"
        >
          <p className="text-[10px] text-red-400 leading-relaxed flex items-center gap-2">
            <AlertTriangle size={12} /> <span className="font-black">تحذير:</span> تم تفعيل المحاكاة. مؤشرات المرونة تتأثر حالياً بالسيناريو المختار.
          </p>
        </motion.div>
      )}
    </div>
  );
};

const SmartResponseEngine = ({ activeScenario, role }: { activeScenario: string | null, role: UserRole }) => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationComplete, setSimulationComplete] = useState(false);

  useEffect(() => {
    setSimulationComplete(false);
    setIsSimulating(false);
  }, [activeScenario]);

  const isDG = role === UserRole.DIRECTOR_GENERAL || role === UserRole.EXECUTIVE_DIRECTOR;
  const isDept = role === UserRole.DEPARTMENT_MANAGER;

  const responses: Record<string, { actions: string[], impact: string, recoveryRate: number }> = {
    'hormuz': {
      actions: isDG ? [
        'تفعيل الممرات الخضراء الاستراتيجية لتأمين السلع الأساسية.',
        'إصدار قرار بتسهيلات جمركية مؤقتة للموانئ البديلة.',
        'رفع مستوى التنسيق مع الهيئة الاتحادية للهوية والجنسية والجمارك.'
      ] : isDept ? [
        'إعادة توجيه فرق التفتيش للمنافذ البديلة.',
        'تفعيل نظام التخليص المسبق للشحنات المحولة.',
        'مراقبة مخزون السلع الأساسية في المستودعات الجمركية.'
      ] : [
        'تطبيق إجراءات الفحص السريع للمواد الغذائية.',
        'زيادة ساعات العمل في مراكز التحويل الطارئ.',
        'التنسيق الميداني مع شركات الشحن لتسهيل التفريغ.'
      ],
      impact: 'تقليل الخسائر اللوجستية بنسبة 15% واستعادة 20% من كفاءة سلاسل الإمداد.',
      recoveryRate: 85
    },
    'cyber': {
      actions: isDG ? [
        'تفعيل بروتوكول استمرارية الأعمال الوطني للأنظمة الجمركية.',
        'إصدار توجيهات بالانتقال للعمليات اليدوية المؤمنة.',
        'التواصل مع الشركاء الدوليين لضمان أمن البيانات المتبادلة.'
      ] : isDept ? [
        'تفعيل قاعدة البيانات الاحتياطية (Offline Mode).',
        'توزيع أجهزة الاتصال المشفرة على المراكز الحيوية.',
        'الإشراف على عمليات التوثيق اليدوي المؤقتة.'
      ] : [
        'استخدام النماذج الورقية المعتمدة للتخليص الطارئ.',
        'التحقق من صحة المستندات عبر الأختام الأمنية التقليدية.',
        'إبلاغ المتعاملين بالإجراءات المؤقتة لتفادي الازدحام.'
      ],
      impact: 'ضمان استمرارية العمليات بنسبة 60% خلال الـ 24 ساعة الأولى من الهجوم.',
      recoveryRate: 65
    },
    'pandemic': {
      actions: isDG ? [
        'تفعيل "الممر الصحي الجمركي" للشحنات الطبية.',
        'إعفاء المستلزمات الطبية من الرسوم الجمركية مؤقتاً.',
        'تطبيق نظام العمل عن بعد للوظائف غير الميدانية.'
      ] : isDept ? [
        'تكثيف الفحص الصحي للكوادر الميدانية.',
        'توفير معدات الوقاية الشخصية في جميع المنافذ.',
        'أتمتة إجراءات التفتيش لتقليل التلامس البشري.'
      ] : [
        'تطبيق التباعد الاجتماعي في مناطق التفتيش.',
        'تعقيم الشحنات والحاويات القادمة من المناطق الموبوءة.',
        'استخدام الطائرات بدون طيار للمراقبة الميدانية.'
      ],
      impact: 'حماية الكوادر البشرية بنسبة 98% مع الحفاظ على 85% من تدفق الشحنات الطبية.',
      recoveryRate: 92
    },
    'weather': {
      actions: isDG ? [
        'إعلان حالة الطوارئ المناخية للمراكز المتأثرة.',
        'تفعيل خطة الإخلاء والإنقاذ للمنشآت الجمركية.',
        'التنسيق مع المركز الوطني للأرصاد لتحديث التوقعات.'
      ] : isDept ? [
        'نقل المعدات الحساسة لمناطق آمنة.',
        'تأمين المستودعات ضد الفيضانات والرياح الشديدة.',
        'توفير طاقة احتياطية للمراكز المتوقع انقطاع الكهرباء عنها.'
      ] : [
        'إيقاف العمليات الخارجية مؤقتاً لضمان سلامة الموظفين.',
        'تغطية الشحنات المكشوفة بمواد واقية.',
        'تفعيل خطة الطوارئ الميدانية للتعامل مع الأضرار.'
      ],
      impact: 'تقليل الأضرار المادية بنسبة 40% وضمان سلامة 100% من الكوادر.',
      recoveryRate: 78
    },
    'policy_change': {
      actions: isDG ? [
        'تشكيل لجنة طوارئ لمراجعة السياسات الجديدة وتأثيراتها المالية.',
        'التواصل مع المنظمة العالمية للجمارك (WCO) لضمان التوافق الدولي.',
        'إصدار تعاميم فورية للمتعاملين لتقليل الأثر على السمعة المؤسسية.'
      ] : isDept ? [
        'تحديث محرك المخاطر ليتوافق مع المعايير والسياسات الجديدة.',
        'تنفيذ جلسات تدريبية سريعة للكوادر التشغيلية على اللوائح المعدلة.',
        'مراقبة التحولات في أحجام التجارة الناتجة عن التغيير المفاجئ.'
      ] : [
        'تطبيق التعريفات الجمركية الجديدة وإجراءات الامتثال فوراً.',
        'توجيه المتعاملين حول كيفية استيفاء المتطلبات الجديدة لتفادي الغرامات.',
        'رفع تقارير دورية عن التحديات الميدانية للجنة السياسات المركزية.'
      ],
      impact: 'تحقيق الامتثال الكامل للسياسات الجديدة وحماية السمعة المؤسسية خلال 48 ساعة.',
      recoveryRate: 95
    }
  };

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setSimulationComplete(true);
    }, 2000);
  };

  if (!activeScenario) {
    return (
      <div className="mt-6 p-8 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
          <Zap className="text-gray-600" size={32} />
        </div>
        <div>
          <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest">محرك الاستجابة الذكية (Smart Response Engine)</h4>
          <p className="text-[10px] text-gray-600 mt-2">في انتظار تفعيل سيناريو أزمة لبدء تحليل الاستجابة...</p>
        </div>
      </div>
    );
  }

  const currentResponse = responses[activeScenario] || {
    actions: ['تفعيل خطة استمرارية الأعمال العامة.', 'رفع مستوى التنسيق مع الشركاء الاستراتيجيين.'],
    impact: 'الحفاظ على استقرار العمليات الأساسية.',
    recoveryRate: 50
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-6 p-6 rounded-2xl bg-dubai-gold/10 border border-dubai-gold/30 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-dubai-gold/5 blur-3xl rounded-full" />
      <div className="flex justify-between items-center mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-dubai-gold/20">
            <Zap className="text-dubai-gold" size={18} />
          </div>
          <h4 className="text-sm font-black text-white uppercase tracking-widest">محرك الاستجابة الذكية</h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-black text-dubai-gold bg-dubai-gold/10 px-2 py-0.5 rounded border border-dubai-gold/20">AI ENGINE ACTIVE</span>
        </div>
      </div>
      
      <div className="space-y-6 relative z-10 text-right" dir="rtl">
        <div className="space-y-3">
          <p className="text-[10px] font-black text-dubai-gold uppercase flex items-center gap-2">
            <Activity size={12} /> الإجراءات الجمركية والتنظيمية المقترحة:
          </p>
          <ul className="space-y-3">
            {currentResponse.actions.map((action, i) => (
              <motion.li 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3 text-[11px] text-gray-300 group"
              >
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-dubai-gold shrink-0 group-hover:scale-150 transition-transform" />
                <span className="leading-relaxed">{action}</span>
              </motion.li>
            ))}
          </ul>
        </div>
        
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-[10px] font-black text-green-400 uppercase">محاكاة أثر الاستجابة (Impact Simulation):</p>
            <span className="text-[9px] font-black text-gray-500">ثقة التنبؤ: 96%</span>
          </div>
          
          <div className="space-y-3">
            <p className="text-[11px] text-gray-400 italic leading-relaxed">{currentResponse.impact}</p>
            
            <div className="space-y-2">
              <div className="flex justify-between text-[9px] font-bold">
                <span className="text-gray-500 uppercase">معدل التعافي المتوقع (Recovery Rate)</span>
                <span className="text-green-400">{simulationComplete ? currentResponse.recoveryRate : 0}%</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: simulationComplete ? `${currentResponse.recoveryRate}%` : 0 }}
                  className="h-full bg-gradient-to-r from-emerald-500 to-green-400"
                />
              </div>
            </div>
          </div>

          <button 
            onClick={handleSimulate}
            disabled={isSimulating || simulationComplete}
            className={`w-full py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
              simulationComplete 
                ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                : 'bg-dubai-gold text-dubai-navy hover:bg-white hover:text-dubai-navy'
            }`}
          >
            {isSimulating ? (
              <>
                <RefreshCcw size={14} className="animate-spin" />
                جاري معالجة البيانات...
              </>
            ) : simulationComplete ? (
              <>
                <CheckCircle2 size={14} />
                تمت المحاكاة بنجاح
              </>
            ) : (
              <>
                <Zap size={14} />
                بدء محاكاة الأثر الاستراتيجي
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const SectionHome = ({ 
  user, 
  metrics, 
  deltas, 
  isUpdating = false, 
  setIsChatOpen, 
  activeScenario,
  setActiveScenario,
  onScenarioChange 
}: { 
  user: UserInfo | null, 
  metrics: ResilienceMetrics, 
  deltas: MetricDelta, 
  isUpdating?: boolean, 
  setIsChatOpen: (open: boolean) => void, 
  activeScenario: string | null,
  setActiveScenario: (id: string | null) => void,
  onScenarioChange?: (impacts: Partial<ResilienceMetrics>) => void 
}) => {
  const isDG = user?.role === UserRole.DIRECTOR_GENERAL || user?.role === UserRole.EXECUTIVE_DIRECTOR;
  const isDept = user?.role === UserRole.DEPARTMENT_MANAGER;
  const isCenter = user?.role === UserRole.CENTER_MANAGER;

  // Metrics based on role
  const getMetrics = () => {
    const formatValue = (base: number, delta: number) => {
      const final = Math.max(0, Math.min(100, base + delta));
      return {
        value: final.toFixed(1),
        delta: delta !== 0 ? `${delta > 0 ? '+' : ''}${delta}%` : 'مستقر'
      };
    };

    if (isDG) {
      const m1 = formatValue(metrics.overall, deltas.overall);
      const m2 = formatValue(metrics.operational, deltas.operational);
      const m3 = formatValue(metrics.logistics, deltas.logistics);
      const m4 = formatValue(metrics.technical, deltas.technical);

      return [
        { title: 'المرونة الشاملة', value: `${m1.value}%`, delta: m1.delta, icon: <Activity />, color: 'text-dubai-gold' },
        { title: 'الكفاءة التشغيلية', value: `${m2.value}%`, delta: m2.delta, icon: <Zap />, color: 'text-yellow-400' },
        { title: 'سلاسل الإمداد', value: `${m3.value}%`, delta: m3.delta, icon: <Box />, color: 'text-blue-400' },
        { title: 'الاستعداد التقني', value: `${m4.value}%`, delta: m4.delta, icon: <Cpu />, color: 'text-purple-400' },
      ];
    }
    
    if (isDept) {
      const m1 = formatValue(metrics.operational, deltas.operational);
      const m2 = formatValue(metrics.logistics, deltas.logistics);
      const m3 = formatValue(metrics.human, deltas.human);
      const m4 = formatValue(metrics.financial, deltas.financial);

      return [
        { title: 'أداء الإدارة', value: `${m1.value}%`, delta: m1.delta, icon: <Building2 />, color: 'text-blue-400' },
        { title: 'اللوجستيات', value: `${m2.value}%`, delta: m2.delta, icon: <Anchor />, color: 'text-emerald-400' },
        { title: 'الموارد البشرية', value: `${m3.value}%`, delta: m3.delta, icon: <Users />, color: 'text-yellow-400' },
        { title: 'الاستدامة المالية', value: `${m4.value}%`, delta: m4.delta, icon: <TrendingUp />, color: 'text-green-400' },
      ];
    }

    const m1 = formatValue(metrics.operational, deltas.operational);
    const m2 = formatValue(metrics.technical, deltas.technical);
    const m3 = formatValue(metrics.reputation, deltas.reputation);
    
    return [
      { title: 'أداء المركز', value: `${m1.value}%`, delta: m1.delta, icon: <Box />, color: 'text-blue-400' },
      { title: 'الجاهزية التقنية', value: `${m2.value}%`, delta: m2.delta, icon: <Zap />, color: 'text-yellow-400' },
      { title: 'مؤشر السمعة', value: `${m3.value}%`, delta: m3.delta, icon: <Shield />, color: 'text-orange-400' },
      { title: 'حالة المركز', value: 'مستقر', delta: 'OK', icon: <Activity />, color: 'text-green-400' },
    ];
  };

  const currentMetrics = getMetrics();

  const departments = [
    { name: 'الإدارة البحرية', status: 'نشط', performance: 94, icon: <Anchor />, color: 'text-blue-400' },
    { name: 'إدارة الشحن الجوي', status: 'نشط', performance: 91, icon: <Plane />, color: 'text-purple-400' },
    { name: 'إدارة عمليات المسافرين', status: 'مزدحم', performance: 88, icon: <Users />, color: 'text-yellow-400' },
    { name: 'إدارة المراكز البرية', status: 'نشط', performance: 96, icon: <Truck />, color: 'text-green-400' },
    { name: 'مركز حتا الجمركي', status: 'نشط', performance: 98, icon: <Mountain />, color: 'text-emerald-400' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Role Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-black text-white font-display">
            {isDG ? 'لوحة القيادة العامة' : isDept ? `إدارة: ${user?.department}` : `مركز: ${user?.center}`}
          </h2>
          <p className="text-dubai-gold/60 text-[10px] uppercase tracking-[4px] font-bold">
            {isDG ? 'Strategic Command Center' : isDept ? 'Departmental Oversight' : 'Operational Center View'}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-gray-500 font-mono uppercase">آخر تحديث: {new Date().toLocaleTimeString()}</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {currentMetrics.map((m, i) => (
          <div key={i} className="glass-card p-5 flex items-center justify-between group hover:border-dubai-gold/30 transition-all">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${m.color}`}>
                {React.cloneElement(m.icon as React.ReactElement<any>, { size: 24 })}
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{m.title}</p>
                <h3 className="text-2xl font-black text-white">{m.value}</h3>
              </div>
            </div>
            <div className={`text-[10px] font-black px-2 py-1 rounded-lg ${m.delta.startsWith('+') || m.delta === 'OK' || m.delta === 'نشط' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
              {m.delta}
            </div>
          </div>
        ))}
      </div>

        {/* Strategic Insights Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RiskHeatmap />
          <CustomsNoticesSection />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StrategicScenarioSimulator 
            activeScenario={activeScenario}
            setActiveScenario={setActiveScenario}
            onScenarioChange={onScenarioChange} 
          />
          <div className="space-y-6">
            <div className="glass-card p-6 bg-dubai-gold/5 border-dubai-gold/10 h-full flex flex-col">
              <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest mb-6 flex items-center gap-2">
                <Activity size={14} /> مؤشر الجاهزية الجمركية (CRI)
              </h3>
              <div className="flex-1 flex flex-col justify-center space-y-6">
                <div className="text-center">
                  <span className="text-5xl font-black text-white font-display">{metrics.customsResilience}%</span>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-2">Customs Resilience Index</p>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'سرعة تفعيل التسهيلات', value: 98 },
                    { label: 'كفاءة التخليص في الأزمات', value: 92 },
                    { label: 'القدرة على التكيف التنظيمي', value: 95 },
                  ].map((item, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-[9px] font-bold">
                        <span className="text-gray-400">{item.label}</span>
                        <span className="text-dubai-gold">{item.value}%</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-dubai-gold" style={{ width: `${item.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <SmartResponseEngine activeScenario={activeScenario} role={user?.role || UserRole.CENTER_MANAGER} />
          </div>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main View */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6 min-h-[400px] relative overflow-hidden group">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-white flex items-center gap-3">
                <Globe className="text-dubai-gold" /> خريطة الأزمات (المراكز الجمركية)
              </h2>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-[10px] font-black border border-green-500/20">آمن</span>
                {isDG && <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-[10px] font-black border border-red-500/20 animate-pulse">تنبيه: هرمز</span>}
              </div>
            </div>
            
            <DubaiCustomsCrisisMap activeScenario={activeScenario} />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md">
                  <h4 className="text-xs font-black text-dubai-gold mb-2 uppercase tracking-tighter">تحليل الحالة</h4>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    {isDG ? 'إغلاق مضيق هرمز: تأثير محتمل على 35% من الشحنات البحرية. تم تفعيل خطة الطوارئ (ب).' : 
                     isDept ? 'تأخير بنسبة 12% في مناولة الحاويات بميناء جبل علي بسبب عطل في رافعة جسرية.' :
                     'تدفق الشحنات مستقر حالياً. تم الانتهاء من فحص 85% من الشحنات المجدولة لليوم.'}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md">
                  <h4 className="text-xs font-black text-green-400 mb-2 uppercase tracking-tighter">الإجراءات المقترحة</h4>
                  <ul className="text-[10px] text-gray-400 space-y-2">
                    <li className="flex items-center gap-2"><ArrowRight size={10} /> {isDG ? 'تحويل 15% للشحن الجوي' : isDept ? 'تحويل جزئي لمركز الحمرية' : 'توزيع الكوادر على بوابات الخروج'}</li>
                    <li className="flex items-center gap-2"><ArrowRight size={10} /> {isDG ? 'تفعيل المسار البري عبر ميناء صحار' : isDept ? 'استدعاء فريق الصيانة الطارئ' : 'تفعيل المسار السريع للشحنات الغذائية'}</li>
                  </ul>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative">
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`w-32 h-32 ${isDG ? 'bg-red-500/20' : 'bg-dubai-gold/20'} rounded-full blur-2xl absolute -inset-4`}
                  />
                  <div className={`w-24 h-24 rounded-full border-2 ${isDG ? 'border-red-500/50' : 'border-dubai-gold/50'} flex items-center justify-center relative bg-black/60`}>
                    {isDG ? <AlertTriangle className="text-red-500 w-10 h-10" /> : <Activity className="text-dubai-gold w-10 h-10" />}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(isDG ? departments.slice(0, 4) : isDept ? departments.slice(0, 2) : departments.slice(4, 5)).map((dept, i) => (
              <div key={i} className="glass-card p-5 group hover:bg-white/5 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${dept.color}`}>
                    {dept.icon}
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-black text-green-400 uppercase">{dept.status}</span>
                    <h4 className="text-sm font-black text-white mt-1">{dept.name}</h4>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span className="text-gray-500">مؤشر الأداء</span>
                    <span className="text-dubai-gold">{dept.performance}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${dept.performance}%` }}
                      className={`h-full bg-gradient-to-r from-transparent to-current ${dept.color}`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <SecurityComplianceSection />
        </div>

        {/* Sidebar: AI Copilot & Notifications */}
        <div className="space-y-6">
          {/* AI Copilot Card */}
          <div className="glass-card p-6 border-dubai-gold/20 bg-gradient-to-b from-dubai-navy/40 to-dubai-purple/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-dubai-gold/5 blur-3xl rounded-full" />
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-dubai-purple flex items-center justify-center border border-dubai-gold/30 shadow-lg relative">
                <Bot className="text-white w-8 h-8" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-dubai-navy animate-pulse" />
              </div>
              <div>
                <h4 className="font-black text-white text-lg font-display leading-none">خبير الذكاء (الاستراتيجي)</h4>
                <span className="micro-label text-dubai-gold">AI Copilot Active</span>
              </div>
            </div>
            
            <div className="bg-black/40 p-4 rounded-2xl border border-white/5 mb-6 relative z-10">
              <p className="text-[11px] text-gray-300 leading-relaxed italic">
                {isDG ? '"سعادة المدير، بناءً على تحليل الأزمة الحالية، أقترح عقد اجتماع طارئ مع مدراء المراكز البحرية والبرية خلال 15 دقيقة. هل أقوم بجدولة الاجتماع؟"' :
                 isDept ? '"دكتور خالد، تم رصد ازدحام متزايد في ميناء جبل علي. أقترح تحويل 20% من الشحنات غير العاجلة لمركز الحمرية لتخفيف الضغط."' :
                 '"أستاذ أحمد، أداء المركز اليوم ممتاز. هناك تنبيه بسيط بخصوص صيانة جهاز الفحص رقم 4، هل ترغب في مراجعة جدول الصيانة؟"'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 relative z-10">
              <button 
                onClick={() => setIsChatOpen(true)}
                className="bg-dubai-gold text-dubai-navy font-black py-3 rounded-xl text-[10px] flex items-center justify-center gap-2 hover:bg-white transition-all"
              >
                <CheckCircle2 size={14} /> {isDG ? 'نعم، جدولة' : 'اعتماد الاقتراح'}
              </button>
              <button 
                onClick={() => setIsChatOpen(true)}
                className="bg-white/5 text-white font-bold py-3 rounded-xl text-[10px] flex items-center justify-center gap-2 hover:bg-white/10 transition-all border border-white/10"
              >
                <XCircle size={14} /> لا، لاحقاً
              </button>
            </div>
          </div>

          <ShipmentTrackingSystem />

          {/* Recent Alerts */}
          <div className="glass-card p-6">
            <h3 className="text-xs font-black text-white mb-4 flex items-center gap-2 uppercase tracking-widest">
              <Bell size={14} className="text-dubai-gold" /> التنبيهات الذكية
            </h3>
            <div className="space-y-4">
              {[
                { title: isDG ? 'تأخير في ميناء جبل علي' : isDept ? 'توقف رافعة في رصيف 1' : 'وصول شحنة دبلوماسية', time: 'منذ 5 دقائق', type: 'warning' },
                { title: 'اكتمال صيانة نظام التفتيش', time: 'منذ 12 دقيقة', type: 'success' },
                { title: 'محاولة دخول غير مصرح بها', time: 'منذ 20 دقيقة', type: 'danger' },
              ].map((alert, i) => (
                <div key={i} className="flex gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer">
                  <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${alert.type === 'warning' ? 'bg-yellow-500' : alert.type === 'danger' ? 'bg-red-500' : 'bg-green-500'}`} />
                  <div>
                    <h5 className="text-[11px] font-black text-white">{alert.title}</h5>
                    <p className="text-[9px] text-gray-500 mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-[10px] font-black text-dubai-gold hover:text-white transition-colors uppercase tracking-widest">عرض الكل</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ShipmentTrackingSystem = () => {
  const [searchId, setSearchId] = useState('');
  const [selectedShipment, setSelectedShipment] = useState<any>(null);

  const shipments = [
    {
      id: 'DXB-102938',
      origin: 'ميناء جبل علي',
      destination: 'مطار دبي الدولي',
      status: 'In Transit',
      progress: 65,
      lastUpdate: '10:45 AM',
      timeline: [
        { location: 'ميناء جبل علي', status: 'Completed', time: '08:00 AM', detail: 'تم استلام الشحنة وتدقيق المستندات' },
        { location: 'مركز الفرز الرئيسي', status: 'Completed', time: '09:30 AM', detail: 'اكتمال الفرز الآلي وتوجيه الشحنة' },
        { location: 'نقطة تفتيش جبل علي', status: 'Delayed', time: '10:15 AM', detail: 'تأخير مؤقت بسبب كثافة الحركة المرورية', isDelay: true },
        { location: 'في الطريق', status: 'Current', time: '10:45 AM', detail: 'الشحنة في طريقها إلى المطار' },
        { location: 'مطار دبي الدولي', status: 'Pending', time: 'التوقع: 11:30 AM', detail: 'في انتظار الوصول للمنطقة الجمركية' },
      ]
    },
    {
      id: 'DXB-445566',
      origin: 'قرية الشحن',
      destination: 'منفذ حتا الحدودي',
      status: 'In Transit',
      progress: 30,
      lastUpdate: '11:20 AM',
      timeline: [
        { location: 'قرية الشحن', status: 'Completed', time: '09:00 AM', detail: 'تحميل الشحنة على الشاحنة المخصصة' },
        { location: 'في الطريق', status: 'Current', time: '11:20 AM', detail: 'عبور شارع الإمارات باتجاه حتا' },
        { location: 'منفذ حتا الحدودي', status: 'Pending', time: 'التوقع: 01:30 PM', detail: 'في انتظار الوصول لإجراءات التفتيش النهائي' },
      ]
    },
    {
      id: 'DXB-778899',
      origin: 'ميناء راشد',
      destination: 'المنطقة الحرة (DAFZA)',
      status: 'Completed',
      progress: 100,
      lastUpdate: '09:15 AM',
      timeline: [
        { location: 'ميناء راشد', status: 'Completed', time: '07:30 AM', detail: 'مغادرة الميناء بعد التخليص' },
        { location: 'المنطقة الحرة (DAFZA)', status: 'Completed', time: '09:15 AM', detail: 'تم تسليم الشحنة بنجاح' },
      ]
    }
  ];

  const handleSearch = () => {
    const found = shipments.find(s => s.id.toLowerCase() === searchId.toLowerCase());
    setSelectedShipment(found || null);
    if (!found && searchId) {
      // Show some feedback if not found
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 border-dubai-gold/20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-dubai-gold/10 flex items-center justify-center">
              <Package className="text-dubai-gold w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white font-display">نظام تتبع الشحنات بين المراكز</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Inter-Center Shipment Tracking System</p>
            </div>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-2.5 text-gray-500 w-4 h-4" />
              <input 
                type="text" 
                placeholder="رقم الشحنة (مثال: DXB-102938)" 
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-dubai-gold/50 transition-all"
              />
            </div>
            <button 
              onClick={handleSearch}
              className="bg-dubai-gold text-dubai-navy px-4 py-2 rounded-xl text-xs font-black uppercase tracking-tighter hover:bg-white transition-all"
            >
              تتبع
            </button>
          </div>
        </div>

        {selectedShipment ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 rounded-2xl border border-dubai-gold/30 p-6"
          >
            <div className="flex justify-between items-start mb-8">
              <div>
                <span className="text-[10px] font-black text-dubai-gold uppercase tracking-widest">تفاصيل الشحنة</span>
                <h4 className="text-2xl font-black text-white font-display mt-1">{selectedShipment.id}</h4>
              </div>
              <button 
                onClick={() => setSelectedShipment(null)}
                className="text-gray-500 hover:text-white text-[10px] font-bold uppercase tracking-widest"
              >
                إغلاق التفاصيل ×
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    <span>المصدر: {selectedShipment.origin}</span>
                    <span>الوجهة: {selectedShipment.destination}</span>
                  </div>
                  <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedShipment.progress}%` }}
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-dubai-gold to-yellow-400"
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full ${
                      selectedShipment.status === 'Completed' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {selectedShipment.status === 'Completed' ? 'تم التوصيل' : 'قيد الانتقال'}
                    </span>
                    <span className="text-[10px] font-mono text-dubai-gold">{selectedShipment.progress}% مكتمل</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-white">
                    <Clock size={14} className="text-dubai-gold" />
                    <span className="text-xs font-bold">آخر تحديث: {selectedShipment.lastUpdate}</span>
                  </div>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    يتم تتبع هذه الشحنة عبر نظام الاستشعار الذكي الموزع في المراكز الجمركية. جميع البيانات مشفرة ومؤمنة عبر البلوكشين.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-2">
                <h5 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Activity size={14} className="text-dubai-gold" /> المخطط الزمني للتحرك
                </h5>
                <div className="relative space-y-0">
                  {selectedShipment.timeline.map((step: any, idx: number) => (
                    <div key={idx} className="relative flex gap-6 pb-8 last:pb-0">
                      {idx !== selectedShipment.timeline.length - 1 && (
                        <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-white/10" />
                      )}
                      <div className="relative z-10">
                        {step.status === 'Completed' ? (
                          <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shadow-[0_0_10px_rgba(34,197,94,0.5)]">
                            <CheckCircle2 size={14} className="text-white" />
                          </div>
                        ) : step.status === 'Current' ? (
                          <div className="w-6 h-6 rounded-full bg-dubai-gold flex items-center justify-center animate-pulse shadow-[0_0_15px_rgba(201,163,87,0.5)]">
                            <Activity size={14} className="text-dubai-navy" />
                          </div>
                        ) : step.isDelay ? (
                          <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                            <AlertCircle size={14} className="text-white" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                            <div className="w-2 h-2 rounded-full bg-white/20" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 pt-0.5">
                        <div className="flex justify-between items-start mb-1">
                          <h6 className={`text-xs font-black ${
                            step.status === 'Completed' ? 'text-white' : 
                            step.status === 'Current' ? 'text-dubai-gold' : 
                            step.isDelay ? 'text-red-400' : 'text-gray-500'
                          }`}>
                            {step.location}
                          </h6>
                          <span className="text-[9px] font-mono text-gray-500">{step.time}</span>
                        </div>
                        <p className="text-[10px] text-gray-400 leading-relaxed">{step.detail}</p>
                        {step.isDelay && (
                          <div className="mt-2 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 inline-flex items-center gap-2">
                            <span className="text-[9px] font-black text-red-400 uppercase tracking-tighter">تم رصد تأخير</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {shipments.map((s) => (
              <div 
                key={s.id} 
                onClick={() => setSelectedShipment(s)}
                className="glass-panel p-5 border-white/5 hover:border-dubai-gold/30 transition-all cursor-pointer group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-dubai-gold/5 blur-3xl rounded-full -mr-12 -mt-12 group-hover:bg-dubai-gold/10 transition-all" />
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Package className="text-dubai-gold w-5 h-5" />
                  </div>
                  <span className={`text-[8px] font-black px-2 py-0.5 rounded-full ${
                    s.status === 'Completed' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {s.status === 'Completed' ? 'مكتمل' : 'قيد النقل'}
                  </span>
                </div>
                <h4 className="text-sm font-black text-white mb-1 font-display">{s.id}</h4>
                <div className="flex items-center gap-2 text-[9px] text-gray-500 font-bold mb-4">
                  <span>{s.origin}</span>
                  <ArrowLeftRight size={10} className="text-dubai-gold/40" />
                  <span>{s.destination}</span>
                </div>
                <div className="space-y-2 relative z-10">
                  <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-gray-600">
                    <span>التقدم</span>
                    <span>{s.progress}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-dubai-gold" style={{ width: `${s.progress}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const SectionCenters = () => {
  const [centers, setCenters] = useState([
    { 
      name: 'ميناء جبل علي', 
      status: 'نشط', 
      statusColor: 'text-green-400', 
      dot: 'dot-green',
      icon: <Ship className="w-6 h-6" />, 
      kpi: '2.1 ساعة', 
      volume: '15.4k شحنة/يوم',
      performance: 98,
      trend: '+2.4%',
      capacity: 85
    },
    { 
      name: 'مطار دبي الدولي', 
      status: 'مزدحم', 
      statusColor: 'text-orange-400', 
      dot: 'dot-yellow',
      icon: <Plane className="w-6 h-6" />, 
      kpi: '1.8 ساعة', 
      volume: '8.2k شحنة/يوم',
      performance: 85,
      trend: '+5.1%',
      capacity: 92
    },
    { 
      name: 'منفذ حتا الحدودي', 
      status: 'تحت الصيانة', 
      statusColor: 'text-blue-400', 
      dot: 'dot-blue',
      icon: <Truck className="w-6 h-6" />, 
      kpi: '3.5 ساعة', 
      volume: '2.1k شحنة/يوم',
      performance: 72,
      trend: '-1.2%',
      capacity: 45
    },
    { 
      name: 'قرية الشحن', 
      status: 'نشط', 
      statusColor: 'text-green-400', 
      dot: 'dot-green',
      icon: <Box className="w-6 h-6" />, 
      kpi: '1.2 ساعة', 
      volume: '12.5k شحنة/يوم',
      performance: 95,
      trend: '+0.8%',
      capacity: 78
    },
    { 
      name: 'ميناء راشد', 
      status: 'نشط', 
      statusColor: 'text-green-400', 
      dot: 'dot-green',
      icon: <Anchor className="w-6 h-6" />, 
      kpi: '2.4 ساعة', 
      volume: '4.8k شحنة/يوم',
      performance: 92,
      trend: '+1.5%',
      capacity: 65
    },
    { 
      name: 'المنطقة الحرة (DAFZA)', 
      status: 'نشط', 
      statusColor: 'text-green-400', 
      dot: 'dot-green',
      icon: <Building2 className="w-6 h-6" />, 
      kpi: '1.5 ساعة', 
      volume: '6.3k شحنة/يوم',
      performance: 94,
      trend: '+3.2%',
      capacity: 82
    },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCenters(prev => prev.map(c => ({
        ...c,
        performance: Math.min(100, Math.max(70, c.performance + (Math.random() * 2 - 1))),
        capacity: Math.min(100, Math.max(40, c.capacity + (Math.random() * 4 - 2)))
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 glass-card p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <Building2 className="text-dubai-gold w-6 h-6" />
            <h2 className="text-xl font-black text-white font-display">نظرة عامة على المراكز</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <span className="text-3xl font-black text-white font-display">94%</span>
              <p className="micro-label mt-1">متوسط أداء الشبكة</p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <span className="text-3xl font-black text-green-400 font-display">24</span>
              <p className="micro-label mt-1">مركز جمركي متصل</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-1 glass-card p-6 flex flex-col justify-center text-center">
          <span className="text-3xl font-black text-yellow-400 font-display">2</span>
          <p className="micro-label mt-1">تنبيهات نشطة</p>
          <div className="mt-4 w-full bg-white/5 h-1 rounded-full overflow-hidden">
            <div className="bg-yellow-400 h-full w-1/4" />
          </div>
        </div>

        <div className="md:col-span-1 glass-card p-6 flex flex-col justify-center text-center">
          <span className="text-3xl font-black text-blue-400 font-display">▲12%</span>
          <p className="micro-label mt-1">نمو العمليات</p>
          <div className="mt-4 w-full bg-white/5 h-1 rounded-full overflow-hidden">
            <div className="bg-blue-400 h-full w-3/4" />
          </div>
        </div>
      </div>

      {/* Shipment Tracking System */}
      <ShipmentTrackingSystem />

      {/* Centers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {centers.map((center, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ 
              y: -8, 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(201,163,87,0.15)"
            }}
            className="glass-card p-6 group relative overflow-hidden border-white/5 hover:border-dubai-gold/30 transition-all duration-300"
          >
            {/* Animated Glow Background */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-dubai-gold/10 blur-[60px] rounded-full group-hover:bg-dubai-gold/20 transition-all duration-500" />
            
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-dubai-gold group-hover:bg-dubai-gold group-hover:text-dubai-navy transition-all duration-500 shadow-lg group-hover:rotate-3">
                  {center.icon}
                </div>
                <div>
                  <h3 className="text-lg font-black text-white group-hover:text-dubai-gold transition-colors">{center.name}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <div className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 border ${
                      center.status === 'نشط' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                      center.status === 'مزدحم' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' : 
                      'bg-blue-500/10 text-blue-400 border-blue-500/20'
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        center.status === 'نشط' ? 'bg-green-400' : 
                        center.status === 'مزدحم' ? 'bg-orange-400' : 'bg-blue-400'
                      } animate-pulse`} />
                      {center.status}
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 justify-end mb-1">
                  <TrendingUp size={12} className="text-green-400" />
                  <span className="text-[10px] font-black text-green-400">{center.trend}</span>
                </div>
                <div className="relative inline-block">
                  <span className="text-3xl font-black text-white font-display tracking-tight">{Math.round(center.performance)}%</span>
                  <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-dubai-gold/30 scale-x-0 group-hover:scale-x-100 transition-transform origin-right" />
                </div>
                <p className="text-[8px] text-gray-500 uppercase font-black tracking-widest mt-1">مؤشر الأداء الإجمالي</p>
              </div>
            </div>

            <div className="space-y-4 relative z-10">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all group/kpi">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-[8px] text-gray-500 uppercase font-black tracking-widest">سرعة التخليص</p>
                    <TrendingUp size={10} className="text-green-400 opacity-0 group-hover/kpi:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-sm font-black text-white group-hover/kpi:text-dubai-gold transition-colors">{center.kpi}</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all group/kpi">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-[8px] text-gray-500 uppercase font-black tracking-widest">السعة التشغيلية</p>
                    <TrendingDown size={10} className="text-orange-400 opacity-0 group-hover/kpi:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-sm font-black text-white group-hover/kpi:text-dubai-gold transition-colors">{Math.round(center.capacity)}%</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-dubai-navy/40 border border-white/5 group-hover:border-dubai-gold/20 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <Box size={12} className="text-dubai-gold" />
                    <span className="text-[9px] font-black text-dubai-gold uppercase tracking-wider">حجم الشحنات اليومي</span>
                  </div>
                  <span className="text-[10px] font-mono font-black text-white">{center.volume}</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${center.capacity}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-dubai-gold via-white to-dubai-gold bg-[length:200%_100%] animate-shimmer"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center relative z-10">
              <button className="text-[10px] font-black text-dubai-gold hover:text-white transition-all flex items-center gap-2 group/btn">
                <span className="group-hover/btn:ml-1 transition-all">عرض التفاصيل الكاملة</span>
                <ChevronLeft size={12} className="group-hover/btn:-translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center gap-3">
                <Activity size={14} className="text-white/10 group-hover:text-dubai-gold/60 transition-colors" />
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Operational Map Visual */}
      <div className="glass-card p-6 min-h-[300px] relative overflow-hidden">
        <div className="absolute inset-0 ai-grid opacity-10" />
        <div className="flex justify-between items-center mb-6 relative z-10">
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
              <Zap className="text-dubai-gold w-4 h-4" /> خريطة العمليات الميدانية المباشرة
            </h3>
            <p className="text-[10px] text-gray-500 mt-1">مراقبة حية لـ 24 مركزاً جمركياً عبر إمارة دبي</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[9px] font-black text-gray-400 uppercase">مستقر</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-[9px] font-black text-gray-400 uppercase">ضغط مرتفع</span>
            </div>
          </div>
        </div>

        <div className="relative h-48 bg-dubai-navy/40 rounded-3xl border border-white/5 overflow-hidden flex items-center justify-center">
          {/* Simulated Map Points */}
          <div className="absolute inset-0 flex items-center justify-center">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: [0.2, 0.8, 0.2],
                  scale: [1, 1.2, 1],
                }}
                transition={{ 
                  duration: 2 + Math.random() * 3, 
                  repeat: Infinity,
                  delay: Math.random() * 2
                }}
                className="absolute w-2 h-2 rounded-full bg-dubai-gold/40"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                }}
              >
                <div className="absolute inset-0 rounded-full bg-dubai-gold animate-ping opacity-20" />
              </motion.div>
            ))}
            
            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
              <motion.path
                d="M 100 100 L 200 150 L 300 100"
                stroke="currentColor"
                strokeWidth="0.5"
                fill="none"
                className="text-dubai-gold"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            </svg>
          </div>

          <div className="relative z-10 text-center">
            <div className="w-16 h-16 bg-dubai-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-dubai-gold/20">
              <Activity className="text-dubai-gold w-8 h-8 animate-pulse" />
            </div>
            <p className="text-[10px] text-dubai-gold font-black uppercase tracking-[4px]">Data Stream Active</p>
          </div>
        </div>
        
        <div className="mt-4 flex justify-between items-center relative z-10">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-6 h-6 rounded-full border-2 border-dubai-navy bg-white/10 flex items-center justify-center">
                <User size={10} className="text-gray-400" />
              </div>
            ))}
            <div className="w-6 h-6 rounded-full border-2 border-dubai-navy bg-dubai-gold flex items-center justify-center text-[8px] font-black text-dubai-navy">+12</div>
          </div>
          <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">المراقبون الميدانيون حالياً</span>
        </div>
      </div>
    </motion.div>
  );
};

interface MapHotspot {
  name: string;
  coords: [number, number];
  color: string;
  description?: string;
  impact?: string;
  impactAnalysis?: string;
  strategicRecommendation?: string;
  riskLevel?: string;
}

interface TradeRoute {
  name: string;
  path: [number, number][];
  impactLevel: 'Normal' | 'Moderate' | 'High' | 'Critical';
}

const WorldMap = ({ hotspots = [], onHotspotClick }: { hotspots?: MapHotspot[], onHotspotClick?: (hotspot: MapHotspot) => void }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [data, setData] = useState<any>(null);
  const [tooltip, setTooltip] = useState<{ x: number, y: number, content: string, visible: boolean }>({ x: 0, y: 0, content: '', visible: false });

  // Define major trade routes
  const tradeRoutes: TradeRoute[] = [
    {
      name: "طريق الحرير البحري (شرق آسيا - دبي)",
      path: [[121.5, 31.2], [114.1, 22.3], [103.8, 1.3], [80.2, 6.9], [55.3, 25.2]],
      impactLevel: 'Normal'
    },
    {
      name: "طريق قناة السويس (أوروبا - دبي)",
      path: [[-0.1, 51.5], [2.3, 48.8], [12.5, 41.9], [32.3, 31.2], [32.5, 29.9], [42.5, 19.0], [55.3, 25.2]],
      impactLevel: 'High'
    },
    {
      name: "طريق مضيق هرمز (الخليج العربي)",
      path: [[48.5, 29.3], [50.1, 26.3], [55.3, 25.2], [56.4, 26.6], [58.5, 23.6]],
      impactLevel: 'Critical'
    },
    {
      name: "طريق رأس الرجاء الصالح (أفريقيا - دبي)",
      path: [[-0.1, 51.5], [-15.0, 15.0], [18.4, -33.9], [55.3, 25.2]],
      impactLevel: 'Moderate'
    }
  ];

  useEffect(() => {
    d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then((worldData: any) => {
      setData(worldData);
    });
  }, []);

  useEffect(() => {
    if (!data || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    svg.selectAll("*").remove();

    // Create a group for the map and routes
    const g = svg.append("g");

    const projection = d3.geoMercator()
      .scale(width / 6.3)
      .translate([width / 2, height / 1.5]);

    const path = d3.geoPath().projection(projection);

    const countries = topojson.feature(data, data.objects.countries) as any;

    // Draw countries
    g.append("g")
      .selectAll("path")
      .data(countries.features)
      .enter()
      .append("path")
      .attr("d", path)
      .attr("fill", "#0f172a")
      .attr("stroke", "rgba(212, 175, 55, 0.1)")
      .attr("stroke-width", 0.5)
      .on("mouseover", function() {
        d3.select(this).attr("fill", "rgba(212, 175, 55, 0.05)");
      })
      .on("mouseout", function() {
        d3.select(this).attr("fill", "#0f172a");
      });

    // Draw trade routes
    const routeGroup = g.append("g").attr("class", "trade-routes");
    
    tradeRoutes.forEach(route => {
      const lineData = route.path.map(p => projection(p) as [number, number]);
      const lineGenerator = d3.line().curve(d3.curveBasis);
      
      const routeColor = 
        route.impactLevel === 'Critical' ? '#ef4444' :
        route.impactLevel === 'High' ? '#f97316' :
        route.impactLevel === 'Moderate' ? '#eab308' : '#3b82f6';

      // Route shadow/glow
      routeGroup.append("path")
        .attr("d", lineGenerator(lineData))
        .attr("fill", "none")
        .attr("stroke", routeColor)
        .attr("stroke-width", 3)
        .attr("opacity", 0.1)
        .attr("filter", "blur(4px)");

      // Main route line
      const routePath = routeGroup.append("path")
        .attr("d", lineGenerator(lineData))
        .attr("fill", "none")
        .attr("stroke", routeColor)
        .attr("stroke-width", 1.5)
        .attr("stroke-dasharray", "5,5")
        .attr("opacity", 0.6)
        .style("cursor", "pointer")
        .on("mouseover", (event) => {
          routePath.attr("stroke-width", 3).attr("opacity", 1).attr("stroke-dasharray", "none");
          setTooltip({
            x: event.pageX,
            y: event.pageY,
            content: `
              <div class="space-y-2 p-1">
                <div class="flex items-center gap-2 border-b border-white/10 pb-1.5">
                  <div class="w-2 h-2 rounded-full animate-pulse" style="background-color: ${routeColor}"></div>
                  <p class="text-dubai-gold font-black uppercase text-[10px] tracking-widest">${route.name}</p>
                </div>
                <div class="flex items-center justify-between gap-4">
                  <span class="text-[8px] text-gray-400 uppercase font-bold tracking-tighter">Strategic Impact Level</span>
                  <span class="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-white/5 border border-white/10" style="color: ${routeColor}">
                    ${route.impactLevel}
                  </span>
                </div>
                <div class="pt-1">
                  <p class="text-[8px] text-gray-500 italic leading-tight">Monitoring real-time maritime and logistics data flow...</p>
                </div>
              </div>
            `,
            visible: true
          });
        })
        .on("mouseout", () => {
          routePath.attr("stroke-width", 1.5).attr("opacity", 0.6).attr("stroke-dasharray", "5,5");
          setTooltip(prev => ({ ...prev, visible: false }));
        });

      // Animate dash offset for flow effect
      const animateRoute = () => {
        routePath
          .transition()
          .duration(20000)
          .ease(d3.easeLinear)
          .attrTween("stroke-dashoffset", () => d3.interpolateString("100", "0"))
          .on("end", animateRoute);
      };
      animateRoute();
    });

    // Draw hotspots
    const hotspotGroup = g.append("g");

    hotspots.forEach(d => {
      const [x, y] = projection(d.coords as [number, number]) || [0, 0];
      
      const hotspotColor = d.color || '#ef4444';

      // Pulse effect
      const pulse = hotspotGroup.append("circle")
        .attr("cx", x)
        .attr("cy", y)
        .attr("r", 2)
        .attr("fill", hotspotColor)
        .attr("opacity", 0.8);

      const animatePulse = () => {
        pulse.transition()
          .duration(2000)
          .attr("r", 12)
          .attr("opacity", 0)
          .on("end", () => {
            pulse.attr("r", 2).attr("opacity", 0.8);
            animatePulse();
          });
      };
      animatePulse();

      hotspotGroup.append("circle")
        .attr("cx", x)
        .attr("cy", y)
        .attr("r", 4)
        .attr("fill", hotspotColor)
        .attr("stroke", "white")
        .attr("stroke-width", 1)
        .style("cursor", "pointer")
        .on("click", () => {
          if (onHotspotClick) onHotspotClick(d);
        })
        .on("mouseover", (event) => {
          setTooltip({
            x: event.pageX,
            y: event.pageY,
            content: `
              <div class="space-y-3 p-1">
                <div class="flex justify-between items-center border-b border-white/10 pb-2">
                  <div class="flex flex-col">
                    <span class="text-dubai-gold font-black uppercase text-[11px] tracking-widest">${d.name}</span>
                    <span class="text-[8px] text-gray-500 font-bold">GEOPOLITICAL EVENT</span>
                  </div>
                  <span class="px-2 py-1 rounded bg-white/5 text-[9px] font-black uppercase border border-white/10" style="color: ${hotspotColor}; box-shadow: 0 0 10px ${hotspotColor}40">
                    ${d.riskLevel || 'High'} RISK
                  </span>
                </div>
                
                <div class="space-y-2">
                  <p class="text-[10px] text-gray-300 leading-relaxed font-medium">${d.description}</p>
                  
                  <div class="bg-dubai-gold/10 p-2.5 rounded-lg border border-dubai-gold/20 relative overflow-hidden group">
                    <div class="absolute top-0 right-0 w-16 h-16 bg-dubai-gold/5 rounded-full -mr-8 -mt-8 blur-xl" />
                    <p class="text-[9px] font-black text-dubai-gold uppercase mb-1.5 flex items-center gap-1.5">
                      <span class="w-1 h-1 rounded-full bg-dubai-gold animate-pulse" />
                      AI Impact Analysis
                    </p>
                    <p class="text-[10px] text-gray-200 italic leading-snug">${d.impactAnalysis || d.impact}</p>
                  </div>

                  ${d.strategicRecommendation ? `
                  <div class="bg-emerald-500/10 p-2.5 rounded-lg border border-emerald-500/20">
                    <p class="text-[9px] font-black text-emerald-400 uppercase mb-1.5 flex items-center gap-1.5">
                      <span class="w-1 h-1 rounded-full bg-emerald-400" />
                      Strategic Recommendation
                    </p>
                    <p class="text-[10px] text-emerald-100/80 leading-snug">${d.strategicRecommendation}</p>
                  </div>
                  ` : ''}
                </div>

                <div class="pt-1 flex items-center justify-between text-[8px] text-gray-500 font-bold uppercase tracking-tighter">
                  <span>Coordinates: ${d.coords[1].toFixed(2)}°N, ${d.coords[0].toFixed(2)}°E</span>
                  <span class="text-dubai-gold/60 animate-pulse">Live Strategic Feed</span>
                </div>
              </div>
            `,
            visible: true
          });
        })
        .on("mouseout", () => {
          setTooltip(prev => ({ ...prev, visible: false }));
        });

      // Label
      hotspotGroup.append("text")
        .attr("x", x + 8)
        .attr("y", y + 4)
        .text(d.name)
        .attr("fill", "white")
        .attr("font-size", "8px")
        .attr("font-weight", "bold")
        .attr("pointer-events", "none")
        .style("text-shadow", "0 1px 2px rgba(0,0,0,0.8)");
    });

    // Add Dubai as center
    const [dx, dy] = projection([55.3, 25.2]) || [0, 0];
    hotspotGroup.append("circle")
      .attr("cx", dx)
      .attr("cy", dy)
      .attr("r", 6)
      .attr("fill", "#d4af37")
      .attr("stroke", "white")
      .attr("stroke-width", 2)
      .attr("filter", "drop-shadow(0 0 8px rgba(212, 175, 55, 0.8))");

    hotspotGroup.append("text")
      .attr("x", dx + 10)
      .attr("y", dy + 5)
      .text("DUBAI")
      .attr("fill", "#d4af37")
      .attr("font-size", "10px")
      .attr("font-weight", "900")
      .attr("letter-spacing", "1px");

    // Zoom behavior
    const zoom = d3.zoom()
      .scaleExtent([1, 8])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });

    svg.call(zoom as any);

  }, [data, hotspots]);

  return (
    <div className="w-full h-full relative">
      <svg ref={svgRef} className="w-full h-full" style={{ background: 'transparent' }} />
      
      {/* Tooltip */}
      <AnimatePresence>
        {tooltip.visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={{ 
              position: 'fixed', 
              left: tooltip.x + 15, 
              top: tooltip.y + 15,
              zIndex: 1000
            }}
            className="bg-dubai-navy/95 border border-dubai-gold/30 p-3 rounded-xl shadow-2xl backdrop-blur-md pointer-events-none max-w-xs"
          >
            <div className="text-[10px] text-white leading-relaxed" dangerouslySetInnerHTML={{ __html: tooltip.content }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Map Controls Overlay */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <div className="glass-panel p-3 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[8px] font-black text-white uppercase tracking-widest">تهديد حرج</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="text-[8px] font-black text-white uppercase tracking-widest">خطر مرتفع</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-[8px] font-black text-white uppercase tracking-widest">مسار تجاري</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const SectionCrisisMap = ({ isActive, onToggle }: { isActive: boolean, onToggle: () => void }) => {
  const defaultHotspots: MapHotspot[] = [
    { name: "دبي", coords: [55.2708, 25.2048], color: "#d4af37" },
    { name: "مضيق هرمز", coords: [56.45, 26.58], color: isActive ? "#ff0000" : "#ef4444" },
    { name: "الخليج العربي", coords: [51.0, 26.0], color: "#3b82f6" },
    { name: "بحر العرب", coords: [63.0, 15.0], color: "#10b981" },
    { name: "باب المندب", coords: [43.3, 12.6], color: "#f59e0b" },
    { name: "البحر الأحمر", coords: [38.0, 20.0], color: "#8b5cf6" },
    { name: "سنغافورة", coords: [103.8198, 1.3521], color: "#6366f1" },
    { name: "روتردام", coords: [4.4777, 51.9225], color: "#14b8a6" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`glass-card p-8 min-h-[600px] relative overflow-hidden transition-all duration-1000 ${isActive ? 'border-red-500/50 shadow-[0_0_50px_rgba(239,68,68,0.2)]' : ''}`}
    >
      <div className={`absolute inset-0 transition-colors duration-1000 ${isActive ? 'bg-red-900/20' : 'bg-dubai-navy/50'}`} />
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-white font-display">خارطة العمليات العالمية المباشرة</h2>
            <p className="text-dubai-gold/60 text-xs mt-2 uppercase tracking-[4px] font-bold">Global Strategic Operations Map</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={onToggle}
              className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                isActive 
                ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.5)] animate-pulse' 
                : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
              }`}
            >
              {isActive ? 'إيقاف خطة الاستجابة' : 'تفعيل خطة الاستجابة (أ)'}
            </button>
            <div className="glass-panel px-6 py-3 flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full animate-ping ${isActive ? 'bg-red-500' : 'bg-dubai-gold'}`} />
              <span className="text-xs font-black">{isActive ? 'حالة الطوارئ: مفعلة' : 'تنبيه استراتيجي: مضيق هرمز'}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 glass-panel h-[500px] border-white/10 relative overflow-hidden bg-black/20">
             <WorldMap hotspots={defaultHotspots} />
          </div>

          <div className="space-y-4">
            {/* Resource Deployment Section */}
            <ResourceDeployment isActive={isActive} />

            <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest mb-4">تحليل الأثر اللحظي</h3>
            {[
              { label: 'سلاسل التوريد', value: 72, status: 'critical' },
              { label: 'تكلفة الشحن', value: 15, status: 'warning' },
              { label: 'زمن الوصول', value: 24, status: 'warning' },
            ].map((item, i) => (
              <div key={i} className="glass-panel p-4 border-white/5">
                <div className="flex justify-between mb-2">
                  <span className="text-[10px] font-black text-gray-400">{item.label}</span>
                  <span className={`text-[10px] font-black ${item.status === 'critical' ? 'text-red-500' : 'text-yellow-500'}`}>+{item.value}%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full ${item.status === 'critical' ? 'bg-red-500' : 'bg-yellow-500'}`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
            
            <div className="pt-6">
              <button className="w-full bg-red-600 text-white font-black py-4 rounded-xl text-xs shadow-xl hover:bg-red-500 transition-all">تفعيل خطة الاستجابة (أ)</button>
              <p className="text-[9px] text-gray-500 mt-3 text-center leading-relaxed">8 مراكز جمركية متأثرة حالياً.<br/>3 مسارات بديلة متاحة للتفعيل.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const SectionRecommendations = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-6"
  >
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-black text-white flex items-center gap-3">
        <CheckCircle2 className="text-green-400" /> التوصيات الذكية
      </h2>
      <button className="bg-dubai-gold text-dubai-navy px-4 py-2 rounded-xl text-[10px] font-black">إضافة توصية يدوية</button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[
        { title: 'جبل علي: تفعيل المسار السريع', status: 'pending', priority: 'high', desc: 'بسبب الازدحام الحالي، يوصى بفتح المسار 4 للشحنات الغذائية.' },
        { title: 'المطار: تدعيم الكادر التفتيشي', status: 'completed', priority: 'medium', desc: 'تمت الموافقة على زيادة 15 مفتشاً لمواجهة موسم السفر.' },
        { title: 'ميناء راشد: صيانة أنظمة السونار', status: 'failed', priority: 'critical', desc: 'تأجيل الصيانة الدورية قد يؤدي لتوقف العمليات بنسبة 30%.' },
        { title: 'الحمرية: تحويل مسار الشحنات', status: 'pending', priority: 'high', desc: 'اقتراح استراتيجي بتحويل 15% من الشحنات البحرية المتعثرة إلى ميناء الحمرية لتخفيف الضغط اللوجستي.' },
      ].map((rec, i) => (
        <div key={i} className="glass-card p-6 group hover:border-dubai-gold/20 transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${rec.status === 'completed' ? 'bg-green-500/10 text-green-400' : rec.status === 'failed' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                {rec.status === 'completed' ? <CheckCircle2 size={20} /> : rec.status === 'failed' ? <XCircle size={20} /> : <Clock size={20} />}
              </div>
              <div>
                <h4 className="text-sm font-black text-white">{rec.title}</h4>
                <p className="text-[9px] text-gray-500 mt-1 uppercase tracking-widest">الأولوية: {rec.priority}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all"><MoreHorizontal size={14} /></button>
            </div>
          </div>
          <p className="text-[11px] text-gray-400 leading-relaxed mb-6">{rec.desc}</p>
          <div className="flex justify-between items-center pt-4 border-t border-white/5">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(j => (
                <div key={j} className="w-6 h-6 rounded-full border-2 border-dubai-navy bg-gray-800 flex items-center justify-center text-[8px] font-bold">U{j}</div>
              ))}
            </div>
            <div className="flex gap-2">
              {rec.status === 'pending' && (
                <>
                  <button className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-[9px] font-black hover:bg-green-500 transition-all">اعتماد</button>
                  <button className="bg-white/5 text-white px-3 py-1.5 rounded-lg text-[9px] font-black hover:bg-white/10 transition-all">رفض</button>
                </>
              )}
              {rec.status === 'completed' && <span className="text-[9px] font-black text-green-400 uppercase">تم التنفيذ</span>}
              {rec.status === 'failed' && <span className="text-[9px] font-black text-red-400 uppercase">ملغى</span>}
            </div>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

const SectionDecisionLibrary = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-6"
  >
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-black text-white flex items-center gap-3">
        <Library className="text-dubai-gold" /> مكتبة القرارات والتقارير
      </h2>
      <div className="flex gap-2">
        <button className="bg-white/5 text-white px-4 py-2 rounded-xl text-[10px] font-black border border-white/10">تقارير الأداء</button>
        <button className="bg-dubai-gold text-dubai-navy px-4 py-2 rounded-xl text-[10px] font-black">أرشفة قرار جديد</button>
      </div>
    </div>

    <div className="glass-card p-6">
      <div className="relative mb-6">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input 
          type="text" 
          placeholder="ابحث في القرارات، البروتوكولات، أو التقارير الاستراتيجية..." 
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-white text-sm focus:outline-none focus:border-dubai-gold/50 transition-all text-right"
          dir="rtl"
        />
      </div>

      <div className="space-y-4">
        {[
          { title: 'بروتوكول الاستجابة لأزمات المضائق البحرية', date: '2024-03-10', category: 'أزمات', author: 'إدارة المخاطر' },
          { title: 'تقرير أداء الربع الرابع - 2023', date: '2024-01-15', category: 'تقارير', author: 'التميز المؤسسي' },
          { title: 'قرار تنظيم مسارات الشحن الجوي السريع', date: '2023-11-20', category: 'تشغيل', author: 'الشحن الجوي' },
          { title: 'خطة استمرارية الأعمال - النسخة 5.2', date: '2023-09-05', category: 'استراتيجية', author: 'مكتب المدير العام' },
        ].map((doc, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-dubai-gold/10 text-dubai-gold">
                <FileText size={20} />
              </div>
              <div className="text-right">
                <h4 className="text-sm font-black text-white group-hover:text-dubai-gold transition-colors">{doc.title}</h4>
                <div className="flex gap-3 mt-1 justify-end">
                  <span className="text-[9px] text-gray-500 uppercase font-bold">{doc.date}</span>
                  <span className="text-[9px] text-dubai-gold/60 uppercase font-bold">|</span>
                  <span className="text-[9px] text-gray-500 uppercase font-bold">{doc.author}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 rounded-lg bg-white/5 text-gray-400 text-[9px] font-black uppercase border border-white/10">{doc.category}</span>
              <Download size={16} className="text-gray-600 group-hover:text-white transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

const SectionFuturePredictions = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-8"
  >
    <div className="glass-card p-8 bg-gradient-to-r from-dubai-navy to-dubai-purple/30 border-dubai-gold/20 overflow-hidden relative">
      <div className="absolute inset-0 ai-grid opacity-20" />
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
        <div className="w-32 h-32 rounded-3xl bg-dubai-gold/10 border border-dubai-gold/30 flex items-center justify-center shrink-0">
          <Telescope className="text-dubai-gold w-16 h-16" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-white mb-4 font-display">محرك الاستشراف المستقبلي</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            باستخدام خوارزميات التعلم العميق، نقوم بتحليل أكثر من 500 متغير عالمي للتنبؤ بحجم التجارة، المخاطر المحتملة، وفرص النمو خلال الـ 24 شهراً القادمة.
          </p>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="glass-card p-6">
        <h3 className="text-sm font-black text-white mb-6 flex items-center gap-2 uppercase tracking-widest">
          <TrendingUp size={16} className="text-green-400" /> توقعات حجم التجارة (2025-2026)
        </h3>
        <div className="h-64 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 flex items-end px-4 pb-4 gap-2">
            {[40, 60, 45, 80, 55, 90, 70, 85, 65, 95, 75, 100].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.1 }}
                className="flex-1 bg-gradient-to-t from-dubai-gold/20 to-dubai-gold rounded-t-lg"
              />
            ))}
          </div>
          <p className="text-[10px] font-black text-dubai-gold/40 uppercase tracking-[4px] rotate-90">Forecast Model Alpha</p>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-sm font-black text-white mb-6 flex items-center gap-2 uppercase tracking-widest">
          <AlertTriangle size={16} className="text-yellow-400" /> مصفوفة المخاطر المتوقعة
        </h3>
        <div className="space-y-4">
          {[
            { risk: 'تقلبات أسعار الوقود العالمي', prob: '85%', impact: 'عالي', color: 'text-red-400' },
            { risk: 'اضطرابات سلاسل التوريد (آسيا)', prob: '60%', impact: 'متوسط', color: 'text-yellow-400' },
            { risk: 'تغيرات في قوانين التجارة الدولية', prob: '45%', impact: 'منخفض', color: 'text-blue-400' },
            { risk: 'هجمات سيبرانية على الموانئ', prob: '30%', impact: 'حرج', color: 'text-red-600' },
          ].map((r, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-black text-white">{r.risk}</h4>
                <p className="text-[9px] text-gray-500 mt-1">احتمالية: {r.prob}</p>
              </div>
              <div className={`text-[10px] font-black uppercase tracking-tighter ${r.color}`}>
                تأثير {r.impact}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

const SmartAdvisorChat = ({ 
  isOpen, 
  onClose, 
  isResponsePlanActive, 
  metrics, 
  activeScenario 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  isResponsePlanActive: boolean,
  metrics: ResilienceMetrics,
  activeScenario: string | null
}) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string, timestamp: string }[]>([
    { 
      role: 'bot', 
      text: 'مرحباً بك في مركز القيادة والسيطرة. أنا **المستشار الاستراتيجي الذكي**، المعزز بالذكاء الاصطناعي لجمارك دبي.\n\nأنا هنا لمساعدتك في تحليل البيانات المعقدة، التنبؤ بالمخاطر، وتقديم توصيات فورية لتعزيز المرونة المؤسسية. كيف يمكنني دعم اتخاذ القرار اليوم؟',
      timestamp: new Date().toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [thinkingTime, setThinkingTime] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState<number | null>(null);
  const [isAutoReadEnabled, setIsAutoReadEnabled] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTyping) {
      const start = Date.now();
      interval = setInterval(() => {
        setThinkingTime(Math.floor((Date.now() - start) / 1000));
      }, 1000);
    } else {
      setThinkingTime(0);
    }
    return () => clearInterval(interval);
  }, [isTyping]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const speak = async (text: string, index: number) => {
    if (isSpeaking !== null) return;
    // Strip markdown for better TTS
    const cleanText = text.replace(/[*_#`\[\]()]/g, '');
    setIsSpeaking(index);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `تحدث بصوت وقور، واثق، ومهني جداً: ${cleanText}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audio = new Audio(`data:audio/wav;base64,${base64Audio}`);
        audio.onended = () => setIsSpeaking(null);
        await audio.play();
      } else {
        setIsSpeaking(null);
      }
    } catch (error) {
      console.error("TTS Error:", error);
      setIsSpeaking(null);
    }
  };

  const scenarios = [
    { id: 'hormuz', name: 'إغلاق مضيق هرمز', desc: 'توقف حركة الملاحة البحرية في الخليج العربي.' },
    { id: 'cyber', name: 'هجوم سيبراني شامل', desc: 'توقف الأنظمة الإلكترونية للتخليص الجمركي.' },
    { id: 'pandemic', name: 'وباء عالمي جديد', desc: 'قيود على حركة المسافرين وتدقيق صحي مكثف.' },
    { id: 'weather', name: 'عاصفة مدارية شديدة', desc: 'تأخير مؤقت في عمليات الموانئ والمطارات.' }
  ];

  const currentScenario = scenarios.find(s => s.id === activeScenario);

  const handleSend = async (customMsg?: string) => {
    const userMsg = customMsg || input;
    if (!userMsg.trim()) return;
    
    if (!customMsg) setInput('');
    const timestamp = new Date().toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { role: 'user', text: userMsg, timestamp }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      const contextPrompt = `
        أنت المستشار الاستراتيجي الذكي، المستشار الإستراتيجي الأول لجمارك دبي. أنت خبير عالمي في سلاسل التوريد، المرونة المؤسسية، وإدارة الأزمات الكبرى.
        
        البيانات التشغيلية اللحظية (Real-time Metrics):
        - مؤشر المرونة الكلي: ${metrics.overall}%
        - الكفاءة العملياتية: ${metrics.operational}%
        - سلاسل الإمداد واللوجستيات: ${metrics.logistics}%
        - الجاهزية السيبرانية والتقنية: ${metrics.technical}%
        - رأس المال البشري: ${metrics.human}%
        - الملاءة المالية: ${metrics.financial}%
        - السمعة الدولية: ${metrics.reputation}%
        
        الوضع الإستراتيجي الحالي:
        - خطة الاستجابة للطوارئ (Crisis Response): ${isResponsePlanActive ? 'نشطة ومفعلة (حالة تأهب قصوى)' : 'في وضع الاستعداد (عمليات اعتيادية)'}
        - المحاكاة الجارية: ${currentScenario ? `سيناريو "${currentScenario.name}" - ${currentScenario.desc}` : 'لا توجد أزمات نشطة حالياً'}
        
        المطلوب منك:
        1. تقديم تحليل استراتيجي عميق يربط بين الأرقام والواقع الجيوسياسي.
        2. استخدام لغة عربية فصحى، مهنية، قوية، وملهمة للقيادة.
        3. تنسيق الرد باستخدام Markdown (عناوين، قوائم، جداول إذا لزم الأمر).
        4. إذا كان هناك سيناريو نشط، قدم 3 توصيات فورية (Actionable Insights) لتقليل المخاطر.
        5. كن حازماً في نصائحك الأمنية والتقنية.
        6. لا تذكر أبداً أنك نموذج لغوي أو ذكاء اصطناعي. أنت المستشار الاستراتيجي الذكي، صوت الحكمة والخبرة في جمارك دبي.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            role: 'user',
            parts: [{ text: `${contextPrompt}\n\nطلب القيادة: ${userMsg}` }]
          }
        ],
        config: {
          systemInstruction: "أنت المستشار الاستراتيجي الذكي، المستشار الإستراتيجي لجمارك دبي. صوتك هو صوت الخبرة والتحليل الاستباقي."
        }
      });
      
      const botResponse = response.text || "عذراً، واجهت مشكلة في معالجة طلبك. يرجى المحاولة مرة أخرى.";
      const newBotMsg = { role: 'bot' as const, text: botResponse, timestamp: new Date().toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' }) };
      setMessages(prev => [...prev, newBotMsg]);
      
      if (isAutoReadEnabled) {
        // Use a small delay to ensure state updates if needed, though not strictly necessary for the function call
        setTimeout(() => speak(botResponse, messages.length + 1), 500);
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "عذراً، حدث خطأ في الاتصال بالمستشار الإستراتيجي. يرجى التحقق من الأنظمة.", timestamp: new Date().toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' }) }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '-100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '-100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed left-0 top-0 bottom-0 z-[100] w-full max-w-lg bg-dubai-navy/98 backdrop-blur-3xl border-r border-dubai-gold/30 shadow-[40px_0_100px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden"
        >
          {/* AI Grid Background */}
          <div className="absolute inset-0 ai-grid opacity-5 pointer-events-none" />
          
          {/* Header */}
          <div className="p-8 border-b border-white/10 flex justify-between items-center bg-gradient-to-b from-dubai-gold/10 to-transparent relative z-10">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-dubai-gold via-dubai-purple to-dubai-navy rounded-[24px] flex items-center justify-center shadow-2xl border border-white/20 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-dubai-gold opacity-0 group-hover:opacity-20 transition-opacity" />
                  <Brain className="text-white w-9 h-9 relative z-10" />
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-2 border-dashed border-dubai-gold/30 rounded-full scale-110"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-4 border-dubai-navy animate-pulse shadow-lg" />
              </div>
              <div>
                <h3 className="font-black text-white text-xl font-display tracking-tight flex items-center gap-2">
                  المستشار الاستراتيجي الذكي <Sparkles size={16} className="text-dubai-gold" />
                </h3>
                <div className="flex items-center gap-3 mt-1">
                  <p className="text-[10px] text-dubai-gold font-black uppercase tracking-[3px]">Strategic Advisor AI</p>
                  <div className="w-1 h-1 rounded-full bg-white/20" />
                  <p className="text-[10px] text-white/40 font-mono">v2.5.0-SECURE</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsAutoReadEnabled(!isAutoReadEnabled)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all ${isAutoReadEnabled ? 'bg-dubai-gold/20 border-dubai-gold/40 text-dubai-gold' : 'bg-white/5 border-white/10 text-gray-500'}`}
                title={isAutoReadEnabled ? 'إيقاف القراءة التلقائية' : 'تفعيل القراءة التلقائية'}
              >
                {isAutoReadEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span className="text-[9px] font-black uppercase tracking-widest">{isAutoReadEnabled ? 'Auto-Read On' : 'Auto-Read Off'}</span>
              </button>
              <button 
                onClick={onClose} 
                className="w-12 h-12 flex items-center justify-center hover:bg-white/5 rounded-2xl transition-all text-gray-500 hover:text-white border border-transparent hover:border-white/10"
              >
                <XCircle className="w-8 h-8" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth relative z-10"
          >
            {messages.length === 1 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3 mb-8"
              >
                <p className="text-[10px] text-dubai-gold/50 font-black uppercase tracking-widest mb-4">استفسارات مقترحة</p>
                {[
                  "تحليل فوري لمؤشر المرونة المؤسسية",
                  "توصيات استراتيجية للسيناريو النشط",
                  "تأثير الأزمة على سلاسل التوريد البحرية",
                  "خطة استمرارية الأعمال التقنية"
                ].map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(q)}
                    className="w-full text-right p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-gray-400 hover:bg-dubai-gold/10 hover:text-dubai-gold hover:border-dubai-gold/30 transition-all flex items-center justify-between group"
                  >
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    <span>{q}</span>
                  </button>
                ))}
              </motion.div>
            )}

            {messages.map((msg, i) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                key={i} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`relative max-w-[90%] group`}>
                  <div className={`p-6 rounded-[32px] text-sm leading-relaxed shadow-2xl ${
                    msg.role === 'user' 
                      ? 'bg-dubai-gold text-dubai-navy font-black rounded-tr-none' 
                      : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none backdrop-blur-xl'
                  }`}>
                    <div className="markdown-body prose prose-invert prose-sm max-w-none">
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                    
                    <div className={`mt-4 flex items-center gap-4 ${msg.role === 'user' ? 'justify-start' : 'justify-end'} opacity-40 group-hover:opacity-100 transition-opacity`}>
                      <span className="text-[9px] font-mono font-bold">{msg.timestamp}</span>
                      {msg.role === 'bot' && (
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => speak(msg.text, i)}
                            className={`p-2 rounded-xl hover:bg-white/10 transition-all ${isSpeaking === i ? 'text-dubai-gold scale-110' : 'text-gray-500'}`}
                            title="قراءة الرد"
                          >
                            <Volume2 size={14} />
                          </button>
                          <button 
                            onClick={() => {
                              navigator.clipboard.writeText(msg.text);
                              // Optional: Add a toast or temporary icon change
                            }}
                            className="p-2 rounded-xl hover:bg-white/10 transition-all text-gray-500 hover:text-white"
                            title="نسخ النص"
                          >
                            <Copy size={14} />
                          </button>
                          {i === messages.length - 1 && (
                            <button 
                              onClick={() => {
                                const lastUserMsg = [...messages].reverse().find(m => m.role === 'user');
                                if (lastUserMsg) handleSend(lastUserMsg.text);
                              }}
                              className="p-2 rounded-xl hover:bg-white/10 transition-all text-gray-500 hover:text-white"
                              title="إعادة التوليد"
                            >
                              <RefreshCcw size={14} />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-white/5 border border-white/10 p-5 rounded-[32px] rounded-tl-none flex flex-col gap-3 min-w-[200px]">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      <motion.span animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-dubai-gold rounded-full" />
                      <motion.span animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-dubai-gold rounded-full" />
                      <motion.span animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-dubai-gold rounded-full" />
                    </div>
                    <span className="text-[10px] text-dubai-gold font-black uppercase tracking-widest">جاري التحليل الاستراتيجي...</span>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-white/5 pt-2">
                    <div className="flex items-center gap-2">
                      <Clock size={10} className="text-gray-500" />
                      <span className="text-[9px] font-mono text-gray-500">{thinkingTime}s</span>
                    </div>
                    <motion.span 
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-[8px] text-gray-600 font-bold uppercase tracking-tighter italic"
                    >
                      {thinkingTime < 3 ? 'معالجة البيانات...' : thinkingTime < 6 ? 'تحليل المخاطر الجيوسياسية...' : 'صياغة التوصيات النهائية...'}
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-8 bg-gradient-to-t from-dubai-navy to-transparent relative z-10">
            <div className="relative group">
              <div className="absolute inset-0 bg-dubai-gold/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="اسأل المستشار الاستراتيجي الذكي عن أي تحليل أو توصية..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-16 pr-6 py-5 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-dubai-gold/50 transition-all relative z-10"
              />
              <button
                onClick={() => handleSend()}
                className="absolute left-3 top-3 w-10 h-10 bg-dubai-gold text-dubai-navy rounded-xl flex items-center justify-center hover:bg-white transition-all shadow-lg z-20"
              >
                <Send size={18} />
              </button>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none opacity-20">
                <Command size={12} />
                <span className="text-[10px] font-mono">ENTER</span>
              </div>
            </div>
            <div className="flex justify-center mt-4 gap-6">
              <div className="flex items-center gap-2">
                <ShieldCheck size={12} className="text-green-500" />
                <span className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">Secure Channel</span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal size={12} className="text-dubai-gold" />
                <span className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">AI Strategic Engine</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const AlertCenter = () => {
  const [alerts, setAlerts] = useState<StrategicAlert[]>([
    { id: '1', type: 'critical', target: 'all', message: 'تنبيه: اضطراب في سلاسل التوريد العالمية نتيجة التوترات الجيوسياسية في مضيق هرمز.', timestamp: '14:00' },
    { id: '2', type: 'warning', target: 'top_management', message: 'تقرير: توقعات بانخفاض النمو التجاري العالمي بنسبة 0.5% في الربع القادم.', timestamp: '12:30' },
    { id: '3', type: 'info', target: 'centers', message: 'تحديث: تفعيل أنظمة الفحص الذكي الجديدة في مركز جبل علي.', timestamp: '10:15' },
  ]);

  return (
    <div className="glass-card p-6 bg-dubai-navy/50 border-dubai-gold/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Bell size={16} className="text-dubai-gold" /> مركز التنبيهات الاستراتيجية
        </h3>
        <span className="micro-label text-dubai-gold">3 تنبيهات نشطة</span>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            key={alert.id} 
            className={`p-4 rounded-2xl border flex gap-4 items-start ${
              alert.type === 'critical' ? 'bg-red-500/10 border-red-500/20' : 
              alert.type === 'warning' ? 'bg-orange-500/10 border-orange-500/20' : 
              'bg-blue-500/10 border-blue-500/20'
            }`}
          >
            <div className={`p-2 rounded-xl ${
              alert.type === 'critical' ? 'bg-red-500/20 text-red-500' : 
              alert.type === 'warning' ? 'bg-orange-500/20 text-orange-500' : 
              'bg-blue-500/20 text-blue-500'
            }`}>
              {alert.type === 'critical' ? <AlertTriangle size={16} /> : <Info size={16} />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">
                  Target: {alert.target.replace('_', ' ')}
                </span>
                <span className="text-[9px] font-mono text-gray-600">{alert.timestamp}</span>
              </div>
              <p className="text-xs text-gray-200 leading-relaxed">{alert.message}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const GlobalNewsFeed = () => {
  const [news, setNews] = useState<GlobalNews[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Fetch 3 major global news items (March 2026) and analyze their impact on: 1. Global Economy, 2. Dubai Customs, 3. Customs Departments, 4. Customs Centers. Return as a JSON array of objects matching the GlobalNews interface.",
        config: {
          responseMimeType: "application/json",
          tools: [{ googleSearch: {} }],
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                summary: { type: Type.STRING },
                impactEconomy: { type: Type.STRING },
                impactDubaiCustoms: { type: Type.STRING },
                impactDepartments: { type: Type.STRING },
                impactCenters: { type: Type.STRING },
                timestamp: { type: Type.STRING },
                source: { type: Type.STRING },
                category: { type: Type.STRING, enum: ['geopolitics', 'economy', 'trade', 'technology'] }
              },
              required: ["id", "title", "summary", "impactEconomy", "impactDubaiCustoms", "impactDepartments", "impactCenters", "timestamp", "source", "category"]
            }
          }
        }
      });

      const data = JSON.parse(response.text);
      setNews(data);
    } catch (error) {
      console.error("News Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Globe size={16} className="text-dubai-gold" /> موجز الأخبار العالمية والتحليل الاستراتيجي
        </h3>
        <button 
          onClick={fetchNews}
          disabled={loading}
          className="glass-panel px-4 py-2 flex items-center gap-2 hover:bg-white/5 transition-all"
        >
          <RefreshCcw size={14} className={loading ? 'animate-spin' : ''} />
          <span className="text-[10px] font-black uppercase">تحديث الأخبار</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {loading ? (
          <div className="py-20 text-center">
            <RefreshCcw className="w-8 h-8 text-dubai-gold animate-spin mx-auto mb-4" />
            <p className="text-xs font-black text-gray-500 uppercase tracking-widest">جاري تحليل الأخبار العالمية...</p>
          </div>
        ) : (
          news.map((item) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={item.id} 
              className="glass-card p-6 border-white/5 hover:border-dubai-gold/20 transition-all"
            >
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-1/3">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded bg-dubai-gold/10 text-dubai-gold text-[9px] font-black uppercase border border-dubai-gold/20">
                      {item.category}
                    </span>
                    <span className="text-[9px] text-gray-600 font-mono">{item.timestamp}</span>
                  </div>
                  <h4 className="text-lg font-black text-white mb-3 leading-tight">{item.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4">{item.summary}</p>
                  <div className="text-[10px] text-gray-600 font-black uppercase tracking-widest flex justify-between items-center">
                    <span>المصدر: {item.source}</span>
                    <button 
                      onClick={() => navigator.clipboard.writeText(`${item.title}\n\n${item.summary}\n\nتحليل الأثر:\n- الاقتصاد: ${item.impactEconomy}\n- جمارك دبي: ${item.impactDubaiCustoms}`)}
                      className="p-2 rounded-xl hover:bg-white/10 transition-all text-gray-500 hover:text-dubai-gold flex items-center gap-2"
                      title="نسخ التحليل"
                    >
                      <Copy size={12} />
                      <span className="text-[8px] font-black uppercase tracking-widest">نسخ التحليل</span>
                    </button>
                  </div>
                </div>

                <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <h5 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                      <TrendingUp size={12} /> التأثير على الاقتصاد العالمي
                    </h5>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{item.impactEconomy}</p>
                  </div>
                  <div className="p-4 bg-dubai-gold/5 rounded-2xl border border-dubai-gold/10">
                    <h5 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Building2 size={12} /> التأثير على جمارك دبي
                    </h5>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{item.impactDubaiCustoms}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <h5 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                      <LayoutDashboard size={12} /> التأثير على الإدارات الجمركية
                    </h5>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{item.impactDepartments}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <h5 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Ship size={12} /> التأثير على المراكز الجمركية
                    </h5>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{item.impactCenters}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

const GoogleCustomsMap = () => {
  return (
    <div className="glass-card p-4 bg-dubai-navy/40 border-dubai-gold/20 overflow-hidden">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-dubai-gold/10 border border-dubai-gold/30 flex items-center justify-center">
          <Map className="text-dubai-gold w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-black text-white font-display">خارطة المراكز الجمركية (Google Maps)</h3>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Official Customs Centers Interactive Map</p>
        </div>
      </div>
      <div className="relative w-full h-[600px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
        <iframe 
          src="https://www.google.com/maps/d/embed?mid=1f5MwS8sUkwLQ_wJEbzIfCx3VW50&hl=en&femb=1&ll=25.100578651972118%2C55.15979900220964&z=14" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Dubai Customs Centers Map"
          className="grayscale-[20%] contrast-[110%] brightness-[90%] invert-[5%] hue-rotate-[10deg]"
        />
      </div>
      <div className="mt-4 flex items-center justify-between text-[10px] text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-dubai-gold animate-pulse" />
          <span>بيانات جغرافية رسمية محدثة</span>
        </div>
        <a 
          href="https://www.google.com/maps/d/viewer?mid=1f5MwS8sUkwLQ_wJEbzIfCx3VW50&hl=en&femb=1&ll=25.100578651972118%2C55.15979900220964&z=14" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-dubai-gold hover:underline flex items-center gap-1"
        >
          فتح في نافذة جديدة <ExternalLink size={10} />
        </a>
      </div>
    </div>
  );
};

const SectionIntelligence = ({ 
  activeScenario, 
  setActiveScenario, 
  onScenarioChange,
  user
}: { 
  activeScenario: string | null,
  setActiveScenario: (id: string | null) => void,
  onScenarioChange?: (impacts: Partial<ResilienceMetrics>) => void,
  user: UserInfo | null
}) => {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isSyncing, setIsSyncing] = useState(false);
  const [geoEvents, setGeoEvents] = useState<MapHotspot[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<MapHotspot | null>(null);
  const [notifications, setNotifications] = useState<{ id: string, title: string, message: string, type: 'Critical' | 'High' | 'Medium' | 'Low', visible: boolean }[]>([]);
  
  const addNotification = (event: any) => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [
      { 
        id, 
        title: event.name, 
        message: event.impact, 
        type: event.riskLevel, 
        visible: true 
      }, 
      ...prev
    ].slice(0, 3)); // Keep last 3

    // Auto-dismiss after 8 seconds
    setTimeout(() => {
      dismissNotification(id);
    }, 8000);
  };

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, visible: false } : n));
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 500);
  };
  
  const [riskMetrics, setRiskMetrics] = useState([
    { title: 'مضيق هرمز', status: 'مغلق', risk: 98, color: 'border-red-500', bg: 'bg-red-500/5', text: 'text-red-400', desc: 'توقف كامل لحركة الناقلات' },
    { title: 'باب المندب', status: 'نشط', risk: 95, color: 'border-red-500', bg: 'bg-red-500/5', text: 'text-red-400', desc: 'تهديدات أمنية مستمرة' },
    { title: 'البحر الأحمر', status: 'نشط', risk: 92, color: 'border-orange-500', bg: 'bg-orange-500/5', text: 'text-orange-400', desc: 'تحويل المسارات للشحن' },
  ]);

  const [challenges, setChallenges] = useState([
    { title: 'الاضطرابات اللوجستية العالمية', level: 'مرتفع', desc: 'تأخر في سلاسل التوريد البحرية بنسبة 15% نتيجة التوترات الإقليمية.', trend: '▲ 2.4%' },
    { title: 'الأمن السيبراني المتقدم', level: 'متوسط', desc: 'زيادة في محاولات الاختراق المعتمدة على الذكاء الاصطناعي التوليدي.', trend: '▲ 0.8%' },
    { title: 'نقص الكوادر التخصصية', level: 'متوسط', desc: 'حاجة ملحة لمفتشين جمركيين متخصصين في تحليل البيانات الضخمة.', trend: '▼ 1.2%' },
  ]);

  const fetchGeoEvents = async () => {
    setIsSyncing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `List 6-8 major current geopolitical events (as of March 2026) that could impact global trade and Dubai Customs. 
        For each event, provide:
        - name: Short title of the event
        - coords: [longitude, latitude]
        - riskLevel: One of 'Critical', 'High', 'Medium', 'Low'
        - description: A brief summary of the event
        - impact: Specific impact on Dubai Customs or global trade
        - impactAnalysis: A brief AI-driven analysis (2-3 sentences) of its potential impact on specific Dubai Customs centers (e.g., Jebel Ali, DXB Cargo) or major trade routes.
        - strategicRecommendation: A brief strategic recommendation for Dubai Customs to mitigate the risk or capitalize on the opportunity.
        
        Return as a JSON array of objects.`,
        config: {
          responseMimeType: "application/json",
          tools: [{ googleSearch: {} }],
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                coords: { type: Type.ARRAY, items: { type: Type.NUMBER } },
                riskLevel: { type: Type.STRING, enum: ['Critical', 'High', 'Medium', 'Low'] },
                description: { type: Type.STRING },
                impact: { type: Type.STRING },
                impactAnalysis: { type: Type.STRING },
                strategicRecommendation: { type: Type.STRING }
              },
              required: ["name", "coords", "riskLevel", "description", "impact", "impactAnalysis", "strategicRecommendation"]
            }
          }
        }
      });

      const events = JSON.parse(response.text);
      
      const riskColors: Record<string, string> = {
        'Critical': '#ef4444',
        'High': '#f97316',
        'Medium': '#eab308',
        'Low': '#22c55e'
      };

      const mappedEvents = events.map((e: any) => ({
        ...e,
        color: riskColors[e.riskLevel] || '#94a3b8'
      }));

      // Trigger notifications for new critical/high events
      mappedEvents.forEach((e: any) => {
        if (e.riskLevel === 'Critical' || e.riskLevel === 'High') {
          // Check if we already have this event to avoid duplicates on refresh
          const exists = geoEvents.some(prev => prev.name === e.name);
          if (!exists) {
            addNotification(e);
          }
        }
      });

      setGeoEvents(mappedEvents);
    } catch (error) {
      console.error("Failed to fetch geo events:", error);
      // Fallback
      setGeoEvents([
        { name: "Dubai", coords: [55.27, 25.20], color: "#d4af37", impact: "مركز العمليات الرئيسي", description: "استقرار العمليات الجمركية" },
        { name: "Hormuz", coords: [56.45, 26.58], color: "#ef4444", impact: "تأثير حرج", description: "إغلاق جزئي للممرات الملاحية" }
      ]);
    } finally {
      setLastUpdate(new Date());
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    fetchGeoEvents();
    const interval = setInterval(() => {
      setRiskMetrics(prev => prev.map(m => ({
        ...m,
        risk: Math.min(100, Math.max(80, m.risk + (Math.random() > 0.5 ? 0.5 : -0.5)))
      })));
      setChallenges(prev => prev.map(c => ({
        ...c,
        trend: `${Math.random() > 0.5 ? '▲' : '▼'} ${(Math.random() * 3).toFixed(1)}%`
      })));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 relative"
    >
      {/* Real-time Notifications Overlay */}
      <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-3 w-full max-w-md px-4 pointer-events-none">
        <AnimatePresence>
          {notifications.map((n) => n.visible && (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: -50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className={`pointer-events-auto glass-card p-4 border-l-4 flex items-start gap-4 shadow-2xl backdrop-blur-xl ${
                n.type === 'Critical' ? 'border-l-red-500 bg-red-500/10' : 
                n.type === 'High' ? 'border-l-orange-500 bg-orange-500/10' : 'border-l-dubai-gold bg-dubai-gold/10'
              }`}
            >
              <div className={`p-2 rounded-lg ${
                n.type === 'Critical' ? 'bg-red-500/20 text-red-400' : 
                n.type === 'High' ? 'bg-orange-500/20 text-orange-400' : 'bg-dubai-gold/20 text-dubai-gold'
              }`}>
                <AlertTriangle size={20} className={n.type === 'Critical' ? 'animate-pulse' : ''} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-xs font-black text-white uppercase tracking-widest">{n.title}</h4>
                  <button onClick={() => dismissNotification(n.id)} className="text-gray-500 hover:text-white transition-colors">
                    <X size={14} />
                  </button>
                </div>
                <p className="text-[10px] text-gray-400 leading-relaxed mb-3 line-clamp-2">{n.message}</p>
                <div className="flex gap-3">
                  <button className="text-[9px] font-black text-dubai-gold uppercase tracking-widest hover:underline">عرض التفاصيل</button>
                  <button onClick={() => dismissNotification(n.id)} className="text-[9px] font-black text-gray-500 uppercase tracking-widest hover:text-white">تجاهل</button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Alerts Section */}
      <AlertCenter />

      {/* Strategic Simulator */}
      <StrategicScenarioSimulator 
        activeScenario={activeScenario}
        setActiveScenario={setActiveScenario}
        onScenarioChange={onScenarioChange}
      />

      {/* Smart Response Engine */}
      <SmartResponseEngine activeScenario={activeScenario} role={user?.role || UserRole.DIRECTOR_GENERAL} />

      {/* Live Map Header */}
      <div className="glass-card p-8 bg-gradient-to-br from-dubai-navy to-dubai-purple/20 border-dubai-gold/20 relative overflow-hidden">
        <div className="absolute inset-0 ai-grid opacity-10" />
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-dubai-gold/10 border border-dubai-gold/30 flex items-center justify-center">
                <Globe className="text-dubai-gold w-6 h-6 animate-spin-slow" />
              </div>
              <h2 className="text-3xl font-black text-white font-display">مركز الاستخبارات الجيوسياسية المباشر</h2>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
              تحليل مباشر للأحداث العالمية وتأثيرها على سلاسل التوريد والعمليات الجمركية في دبي. يتم تحديث البيانات عبر محرك الذكاء الاصطناعي الاستراتيجي باستخدام البحث المباشر.
            </p>
          </div>
          <div className="flex flex-col items-end gap-3">
            <button 
              onClick={fetchGeoEvents}
              disabled={isSyncing}
              className="glass-panel px-6 py-3 flex items-center gap-3 hover:bg-white/5 transition-all group"
            >
              <RefreshCcw size={16} className={`${isSyncing ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
              <span className="text-xs font-black uppercase tracking-widest">تحديث البيانات المباشرة</span>
            </button>
            <div className="text-[10px] font-black text-dubai-gold/40 uppercase tracking-[4px]">
              آخر مزامنة: {lastUpdate.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Interactive Map */}
        <div className="lg:col-span-2 glass-card p-6 min-h-[500px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
              <Map size={16} className="text-dubai-gold" /> خارطة التهديدات والفرص العالمية
            </h3>
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded bg-red-500/10 text-red-500 text-[9px] font-black border border-red-500/20">تهديد حرج</span>
              <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-500 text-[9px] font-black border border-blue-500/20">فرصة نمو</span>
            </div>
          </div>
          <div className="flex-1 bg-black/20 rounded-2xl border border-white/5 relative overflow-hidden">
            <WorldMap hotspots={geoEvents} onHotspotClick={(event) => setSelectedEvent(event)} />
          </div>
        </div>

        {/* Event Analysis Sidebar */}
        <div className="space-y-6">
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
            <Activity size={16} className="text-dubai-gold" /> تحليل الأحداث الجارية
          </h3>
          <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2 scrollbar-hide">
            {geoEvents.map((event, i) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="glass-panel p-4 border-white/5 hover:border-dubai-gold/30 transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xs font-black text-white group-hover:text-dubai-gold transition-colors">{event.name}</h4>
                  <span className="text-[9px] font-black px-2 py-0.5 rounded bg-white/5 text-gray-400 border border-white/10">{event.impact}</span>
                </div>
                <p className="text-[10px] text-gray-500 leading-relaxed mb-3">{event.description}</p>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: event.color }} />
                  <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Geopolitical Risk Level: High</span>
                </div>
              </motion.div>
            ))}
            {geoEvents.length === 0 && (
              <div className="text-center py-12">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                  <RefreshCcw className="text-gray-600 animate-spin" />
                </div>
                <p className="text-xs text-gray-600 font-black uppercase tracking-widest">جاري تحليل الأحداث العالمية...</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Risk Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {riskMetrics.map((metric, i) => (
          <div key={i} className={`glass-card p-6 border-l-4 ${metric.color} ${metric.bg}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-xs font-black text-white mb-1">{metric.title}</h4>
                <p className="text-[10px] text-gray-500">{metric.desc}</p>
              </div>
              <span className={`text-[10px] font-black px-2 py-1 rounded bg-white/5 ${metric.text}`}>{metric.status}</span>
            </div>
            <div className="flex items-end justify-between">
              <div className="text-2xl font-black text-white font-display">{metric.risk}%</div>
              <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest">مؤشر الخطر</div>
            </div>
            <div className="mt-4 h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${metric.risk}%` }}
                className={`h-full ${metric.text === 'text-red-400' ? 'bg-red-500' : 'bg-orange-500'}`} 
              />
            </div>
          </div>
        ))}
      </div>

      {/* Global News Section */}
      <GlobalNewsFeed />

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEvent(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl glass-card p-8 border-dubai-gold/30 shadow-[0_0_50px_rgba(212,175,55,0.1)] overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-dubai-gold/5 blur-3xl rounded-full -mr-32 -mt-32" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 rounded-full bg-dubai-gold/10 text-dubai-gold text-[10px] font-black border border-dubai-gold/20 uppercase tracking-widest">
                        Geopolitical Intelligence
                      </span>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black border uppercase tracking-widest`} style={{ 
                        backgroundColor: `${selectedEvent.color}10`, 
                        color: selectedEvent.color,
                        borderColor: `${selectedEvent.color}30`
                      }}>
                        {selectedEvent.riskLevel} Risk
                      </span>
                    </div>
                    <h2 className="text-3xl font-black text-white font-display leading-tight">{selectedEvent.name}</h2>
                  </div>
                  <button 
                    onClick={() => setSelectedEvent(null)}
                    className="p-2 hover:bg-white/10 rounded-xl transition-colors text-gray-400 hover:text-white"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Info size={14} /> Event Overview
                      </h4>
                      <p className="text-sm text-gray-300 leading-relaxed">{selectedEvent.description}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Activity size={14} /> Immediate Impact
                      </h4>
                      <p className="text-sm text-gray-300 leading-relaxed">{selectedEvent.impact}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/10 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-dubai-gold/5 blur-2xl rounded-full -mr-12 -mt-12" />
                      <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Bot size={14} /> AI Strategic Analysis
                      </h4>
                      <p className="text-sm text-white italic leading-relaxed relative z-10">
                        "{selectedEvent.impactAnalysis}"
                      </p>
                    </div>

                    <div className="bg-emerald-500/10 p-5 rounded-2xl border border-emerald-500/20">
                      <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <ShieldCheck size={14} /> Strategic Recommendation
                      </h4>
                      <p className="text-sm text-emerald-100/90 leading-relaxed">
                        {selectedEvent.strategicRecommendation}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-6 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                      <span className="text-[8px] text-gray-500 uppercase font-bold">Coordinates</span>
                      <span className="text-[10px] text-white font-mono">{selectedEvent.coords[1].toFixed(4)}°N, {selectedEvent.coords[0].toFixed(4)}°E</span>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div className="flex flex-col">
                      <span className="text-[8px] text-gray-500 uppercase font-bold">Last Updated</span>
                      <span className="text-[10px] text-white font-mono">{new Date().toLocaleTimeString()}</span>
                    </div>
                  </div>
                  <button className="bg-dubai-gold text-dubai-navy px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-lg shadow-dubai-gold/20">
                    Generate Full Briefing
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const SectionMeetings = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="grid grid-cols-1 lg:grid-cols-4 gap-6"
  >
    {/* Video Conference Area */}
    <div className="lg:col-span-3 glass-card p-6 flex flex-col min-h-[600px]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-xl font-black flex items-center gap-3 text-white font-display uppercase tracking-tight">
            <Video className="text-red-500 w-6 h-6" /> اجتماع القيادة الاستراتيجي
          </h2>
          <p className="micro-label mt-1">Live Encrypted Stream - SCCMS Secure</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="bg-red-600 text-white px-3 py-1 rounded-full text-[9px] font-black animate-pulse uppercase tracking-widest flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-white rounded-full" /> مباشر
          </div>
          <div className="bg-white/10 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-white/10">
            9 مشاركين + الاستراتيجي (AI)
          </div>
        </div>
      </div>
      
      <div className="bg-dubai-navy rounded-[32px] flex-1 flex items-center justify-center relative overflow-hidden border border-white/10 shadow-inner group">
        <img 
          src="https://picsum.photos/seed/meeting/1200/800?blur=2" 
          className="absolute inset-0 w-full h-full object-cover opacity-30 transition-opacity group-hover:opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 ai-grid opacity-10" />
        
        <div className="text-center z-10">
          <div className="w-32 h-32 bg-gradient-to-br from-dubai-purple to-dubai-gold rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-white/10 shadow-2xl relative">
            <UserCircle className="w-20 h-20 text-white" />
            <div className="absolute bottom-1 right-1 w-8 h-8 bg-green-500 border-4 border-dubai-navy rounded-full" />
          </div>
          <h3 className="text-2xl font-black text-white font-display">سعادة المدير العام</h3>
          <p className="text-dubai-gold font-bold micro-label mt-2">⚡ يتحدث الآن</p>
        </div>
        
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4">
          <button className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-2xl transition-all hover:scale-110 shadow-lg"><MicOff className="w-5 h-5" /></button>
          <button className="bg-white/10 hover:bg-white/20 text-white p-4 rounded-2xl transition-all hover:scale-110 border border-white/10 backdrop-blur-md"><Video className="w-5 h-5" /></button>
          <button className="bg-white/10 hover:bg-white/20 text-white p-4 rounded-2xl transition-all hover:scale-110 border border-white/10 backdrop-blur-md"><Activity className="w-5 h-5" /></button>
          <button className="bg-dubai-gold text-dubai-navy p-4 rounded-2xl transition-all hover:scale-110 shadow-lg"><LogOut className="w-5 h-5 rotate-180" /></button>
        </div>
      </div>
    </div>

    {/* Sidebar: Agenda & AI Analysis */}
    <div className="lg:col-span-1 space-y-4">
      <div className="glass-card p-6 border-dubai-gold/20 bg-dubai-gold/5">
        <h3 className="micro-label text-dubai-gold mb-6 flex items-center gap-2">
          <List className="w-4 h-4" /> جدول الأعمال
        </h3>
        <div className="space-y-4">
          {[
            { id: 1, title: 'أزمة الميناء الحالية', status: 'active' },
            { id: 2, title: 'توقعات الطقس والأثر اللوجستي', status: 'pending' },
            { id: 3, title: 'مراجعة أداء الربع الأول', status: 'pending' },
          ].map((item) => (
            <div key={item.id} className={`flex gap-3 p-3 rounded-xl border transition-all ${item.status === 'active' ? 'bg-dubai-gold/10 border-dubai-gold/30' : 'bg-white/5 border-white/5'}`}>
              <span className={`text-[10px] font-black ${item.status === 'active' ? 'text-dubai-gold' : 'text-gray-500'}`}>{item.id}.</span>
              <p className={`text-[11px] font-bold ${item.status === 'active' ? 'text-white' : 'text-gray-400'}`}>{item.title}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6 border-dubai-purple/20 bg-dubai-purple/5">
        <h3 className="micro-label text-dubai-purple mb-6 flex items-center gap-2">
          <Bot className="w-4 h-4" /> تحليل الاستراتيجي (AI)
        </h3>
        <div className="space-y-4">
          <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
            <p className="text-[10px] text-gray-300 leading-relaxed">
              "بناءً على النقاش الحالي، تم رصد توافق بنسبة 85% على مقترح تحويل المسار. أقوم الآن بتجهيز مسودة القرار النهائي."
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 bg-white/5 rounded-xl text-center">
              <p className="text-[18px] font-black text-white">92%</p>
              <p className="text-[8px] text-gray-500 uppercase">دقة التحليل</p>
            </div>
            <div className="p-3 bg-white/5 rounded-xl text-center">
              <p className="text-[18px] font-black text-white">12</p>
              <p className="text-[8px] text-gray-500 uppercase">نقطة قرار</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="micro-label text-gray-400 mb-6 flex items-center gap-2">
          <Users className="w-4 h-4" /> الحضور (9)
        </h3>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => (
            <div key={i} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center relative group cursor-pointer hover:border-dubai-gold/50 transition-all">
              <UserCircle className="text-gray-500 group-hover:text-white" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-dubai-navy rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

const SectionProfile = ({ user, handleLogout }: { user: UserInfo | null, handleLogout: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-4xl mx-auto space-y-6"
  >
    <div className="glass-card p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-dubai-gold/5 blur-3xl rounded-full" />
      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-dubai-gold to-dubai-purple p-1 relative z-10">
        <div className="w-full h-full rounded-full bg-dubai-navy flex items-center justify-center border-4 border-dubai-navy">
          <UserCircle className="w-20 h-20 text-white" />
        </div>
      </div>
      <div className="text-center md:text-right relative z-10">
        <h2 className="text-3xl font-black text-white font-display mb-2">{user?.name}</h2>
        <div className="flex flex-wrap justify-center md:justify-start gap-3">
          <span className="px-4 py-1.5 rounded-full bg-dubai-gold/10 text-dubai-gold text-[10px] font-black border border-dubai-gold/20 uppercase tracking-widest">
            {user?.role === UserRole.DIRECTOR_GENERAL ? 'المدير العام' : user?.role === UserRole.DEPARTMENT_MANAGER ? 'مدير إدارة' : 'مدير مركز'}
          </span>
          {user?.department && (
            <span className="px-4 py-1.5 rounded-full bg-white/5 text-gray-400 text-[10px] font-black border border-white/10 uppercase tracking-widest">
              {user.department}
            </span>
          )}
          {user?.center && (
            <span className="px-4 py-1.5 rounded-full bg-white/5 text-gray-400 text-[10px] font-black border border-white/10 uppercase tracking-widest">
              {user.center}
            </span>
          )}
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="glass-card p-6 space-y-6">
        <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest flex items-center gap-2">
          <Settings size={14} /> الإعدادات العامة
        </h3>
        <div className="space-y-4">
          {[
            { icon: <Bell size={16} />, label: 'الإشعارات الذكية', status: 'مفعل' },
            { icon: <Globe size={16} />, label: 'اللغة المفضلة', status: 'العربية' },
            { icon: <Moon size={16} />, label: 'الوضع الليلي', status: 'تلقائي' },
            { icon: <ShieldCheck size={16} />, label: 'المصادقة الثنائية', status: 'مفعل' },
          ].map((item, i) => (
            <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="text-gray-500 group-hover:text-dubai-gold transition-colors">{item.icon}</div>
                <span className="text-sm font-bold text-gray-200">{item.label}</span>
              </div>
              <span className="text-[10px] font-black text-dubai-gold bg-dubai-gold/10 px-3 py-1 rounded-lg">{item.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6 space-y-6">
        <h3 className="text-xs font-black text-dubai-gold uppercase tracking-widest flex items-center gap-2">
          <Zap size={14} /> إجراءات الحساب
        </h3>
        <div className="space-y-4">
          <button className="w-full flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group">
            <div className="flex items-center gap-4">
              <div className="text-gray-500 group-hover:text-white transition-colors"><RefreshCcw size={16} /></div>
              <span className="text-sm font-bold text-gray-200">تحديث البيانات</span>
            </div>
            <ArrowRight size={14} className="text-gray-600 group-hover:text-white" />
          </button>
          <button 
            onClick={handleLogout}
            className="w-full flex justify-between items-center p-4 bg-red-500/10 rounded-2xl border border-red-500/20 hover:bg-red-500/20 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="text-red-500"><LogOut size={16} /></div>
              <span className="text-sm font-bold text-red-500">تسجيل الخروج</span>
            </div>
            <ArrowRight size={14} className="text-red-500" />
          </button>
        </div>
      </div>
    </div>
  </motion.div>
);

// --- Main App Component ---

export default function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isResponsePlanActive, setIsResponsePlanActive] = useState(false);
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [mapType, setMapType] = useState<'strategic' | 'official'>('official');
  const [user, setUser] = useState<UserInfo | null>(null);
  const [customLogo, setCustomLogo] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const [metrics, setMetrics] = useState<ResilienceMetrics>({
    overall: 94,
    operational: 96,
    logistics: 88,
    human: 92,
    technical: 99,
    financial: 91,
    reputation: 97,
    customsResilience: 95
  });
  const [deltas, setDeltas] = useState<MetricDelta>({
    overall: 0,
    operational: 0,
    logistics: 0,
    human: 0,
    technical: 0,
    financial: 0,
    reputation: 0,
    customsResilience: 0
  });

  const toggleResponsePlan = () => {
    setIsResponsePlanActive(prev => !prev);
    if (!isResponsePlanActive) {
      // Logic when activating: simulate a slight drop in operational efficiency due to crisis
      setMetrics(prev => ({
        ...prev,
        overall: Math.max(0, prev.overall - 2),
        operational: Math.max(0, prev.operational - 5)
      }));
    } else {
      // Logic when deactivating: recovery
      setMetrics(prev => ({
        ...prev,
        overall: Math.min(100, prev.overall + 2),
        operational: Math.min(100, prev.operational + 5)
      }));
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 300);
    return () => clearInterval(interval);
  }, []);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetLogo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCustomLogo(null);
  };

  // Simulate real-time data updates
  useEffect(() => {
    if (loading) return;

    const interval = setInterval(() => {
      setIsUpdating(true);
      
      // Simulate network delay for update
      setTimeout(() => {
        setMetrics(prev => {
          const fluctuate = (val: number, min: number, max: number) => {
            const change = (Math.random() - 0.5) * 2; // -1 to 1
            const newVal = Math.round((val + change) * 10) / 10;
            return Math.max(min, Math.min(max, newVal));
          };

          const next = {
            operational: fluctuate(prev.operational, 94, 98),
            logistics: fluctuate(prev.logistics, 85, 92),
            human: fluctuate(prev.human, 90, 95),
            technical: fluctuate(prev.technical, 98, 100),
            financial: fluctuate(prev.financial, 88, 94),
            reputation: fluctuate(prev.reputation, 95, 99),
            customsResilience: fluctuate(prev.customsResilience, 90, 98),
            overall: prev.overall
          };

          // Calculate deltas
          setDeltas({
            overall: Math.round((next.overall - prev.overall) * 10) / 10,
            operational: Math.round((next.operational - prev.operational) * 10) / 10,
            logistics: Math.round((next.logistics - prev.logistics) * 10) / 10,
            human: Math.round((next.human - prev.human) * 10) / 10,
            technical: Math.round((next.technical - prev.technical) * 10) / 10,
            financial: Math.round((next.financial - prev.financial) * 10) / 10,
            reputation: Math.round((next.reputation - prev.reputation) * 10) / 10,
            customsResilience: Math.round((next.customsResilience - prev.customsResilience) * 10) / 10,
          });

          return next;
        });
        setIsUpdating(false);
      }, 1000);
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [loading]);

  // Update overall score based on components
  useEffect(() => {
    setMetrics(prev => {
      const avg = Math.round((
        prev.operational + 
        prev.logistics + 
        prev.human + 
        prev.technical + 
        prev.financial + 
        prev.reputation +
        prev.customsResilience
      ) / 7 * 10) / 10;
      
      if (avg === prev.overall) return prev;
      return { ...prev, overall: avg };
    });
  }, [
    metrics.operational, 
    metrics.logistics, 
    metrics.human, 
    metrics.technical, 
    metrics.financial, 
    metrics.reputation,
    metrics.customsResilience
  ]);

  return (
    <div className="min-h-screen bg-dubai-deep text-white font-sans selection:bg-dubai-gold selection:text-dubai-deep">
      <AnimatePresence>
        {loading && (
          <motion.div 
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050B1A] overflow-hidden"
          >
            <img 
              src="https://ais-pre-yyggvhtkpdhjnjvx3c3zvz-466668735395.europe-west2.run.app/attachment/00000000-0000-0000-0000-000000000001"
              alt="Splash Screen"
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            
            {/* Functional Progress Bar Overlay */}
            <div className="absolute bottom-[24.5%] w-[32.5%] max-w-[300px] h-[6px] bg-white/5 rounded-full overflow-hidden">
               <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-[#4facfe] to-[#00f2fe] shadow-[0_0_15px_rgba(79,172,254,0.5)]"
               />
            </div>
            
            <div className="absolute bottom-[27%] text-white/60 text-[10px] font-medium tracking-widest uppercase">
               {Math.round(progress)}%
            </div>
          </motion.div>
        )}

        {!loading && !isLoggedIn && (
          <motion.div 
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9998] flex items-center justify-center p-4 ai-mesh"
          >
            <div className="absolute inset-0 ai-grid opacity-10" />
            
            <motion.div 
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="glass-panel p-8 w-full max-w-lg relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] border-white/10"
            >
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-dubai-gold/10 blur-[100px] rounded-full" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-dubai-purple/10 blur-[100px] rounded-full" />
              
              <div className="text-center mb-8 relative z-10">
                <div 
                  className="w-32 h-32 mx-auto mb-6 flex items-center justify-center relative cursor-pointer group/logo"
                  onClick={() => logoInputRef.current?.click()}
                >
                  <div className="absolute inset-0 bg-dubai-gold/20 blur-2xl rounded-full animate-pulse" />
                  {customLogo ? (
                    <img 
                      src={customLogo} 
                      alt="Custom Logo" 
                      className="w-full h-full object-contain relative z-10 transition-transform group-hover/logo:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full rounded-3xl bg-gradient-to-br from-dubai-navy to-dubai-purple flex items-center justify-center border border-white/10 relative z-10">
                      <ShieldCheck className="text-dubai-gold w-16 h-16" />
                    </div>
                  )}
                  <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover/logo:opacity-100 transition-opacity">
                    <div className="flex flex-col items-center gap-1">
                      <Upload className="text-white w-6 h-6" />
                      <span className="text-[8px] text-white font-black uppercase">إضافة شعار</span>
                    </div>
                  </div>
                  <input 
                    type="file" 
                    ref={logoInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleLogoUpload} 
                  />
                </div>
                <h1 className="text-3xl font-black text-white tracking-tight font-display">المرونة المؤسسية</h1>
                <p className="text-dubai-gold/60 text-[10px] mt-1 font-bold uppercase tracking-[4px]">Smart Customs Platform</p>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-8 relative z-10">
                {[
                  { icon: <ScanFace />, label: 'بصمة الوجه' },
                  { icon: <FingerprintIcon />, label: 'بصمة الإصبع' },
                  { icon: <CreditCard />, label: 'البطاقة الذكية' },
                ].map((opt, i) => (
                  <button key={i} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-dubai-gold/10 hover:border-dubai-gold/30 transition-all group">
                    <div className="text-dubai-gold group-hover:scale-110 transition-transform">{opt.icon}</div>
                    <span className="text-[9px] font-bold text-gray-400 group-hover:text-white">{opt.label}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-4 relative z-10">
                <div className="space-y-1.5">
                  <div className="relative group">
                    <Mail className="absolute left-4 top-3.5 w-4 h-4 text-gray-500 group-focus-within:text-dubai-gold transition-colors" />
                    <input type="text" placeholder="البريد الإلكتروني" className="cyber-input w-full pl-12 pr-6 py-3.5 text-sm font-medium" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="relative group">
                    <Key className="absolute left-4 top-3.5 w-4 h-4 text-gray-500 group-focus-within:text-dubai-gold transition-colors" />
                    <input type="password" placeholder="كلمة المرور" className="cyber-input w-full pl-12 pr-6 py-3.5 text-sm font-medium" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] px-1">
                  <a href="#" className="text-gray-500 hover:text-white transition-colors">هل نسيت كلمة المرور؟</a>
                  <a href="#" className="text-dubai-gold hover:text-white transition-colors">تسجيل حساب جديد</a>
                </div>

                <div className="grid grid-cols-1 gap-3 pt-2">
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => {
                        setUser({ name: 'سعادة عامر', role: UserRole.DIRECTOR_GENERAL });
                        setIsLoggedIn(true);
                      }}
                      className="bg-dubai-gold text-dubai-navy font-black py-3.5 rounded-xl hover:bg-white transition-all flex items-center justify-center gap-2 shadow-lg group"
                    >
                      <CheckCircle2 className="w-4 h-4" /> المدير العام
                    </button>
                    <button 
                      onClick={() => {
                        setUser({ name: 'سعادة ناصر', role: UserRole.EXECUTIVE_DIRECTOR });
                        setIsLoggedIn(true);
                      }}
                      className="bg-dubai-gold/20 border border-dubai-gold/40 text-dubai-gold font-black py-3.5 rounded-xl hover:bg-dubai-gold hover:text-dubai-navy transition-all flex items-center justify-center gap-2 group"
                    >
                      <ShieldCheck className="w-4 h-4" /> مدير تنفيذي
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => {
                        setUser({ name: 'د. خالد', role: UserRole.DEPARTMENT_MANAGER, department: 'الإدارة البحرية' });
                        setIsLoggedIn(true);
                      }}
                      className="bg-white/5 border border-white/10 text-white font-black py-3.5 rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 group"
                    >
                      <Users className="w-4 h-4" /> مدير إدارة
                    </button>
                    <button 
                      onClick={() => {
                        setUser({ name: 'أحمد السويدي', role: UserRole.CENTER_MANAGER, center: 'مركز جبل علي' });
                        setIsLoggedIn(true);
                      }}
                      className="bg-white/5 border border-white/10 text-white font-black py-3.5 rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 group"
                    >
                      <Anchor className="w-4 h-4" /> مدير مركز
                    </button>
                  </div>
                </div>

                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                  <div className="relative flex justify-center text-[9px] uppercase tracking-[3px] font-black"><span className="bg-[#0A1A3A] px-4 text-gray-600">تسجيل اجتماعي</span></div>
                </div>

                <div className="flex justify-center gap-6">
                  {[<Facebook />, <Linkedin />, <Twitter />, <Github />].map((icon, i) => (
                    <button key={i} className="text-gray-500 hover:text-dubai-gold transition-all hover:scale-125">
                      {React.cloneElement(icon as React.ReactElement<any>, { size: 18 })}
                    </button>
                  ))}
                </div>

                <div className="flex justify-center items-center gap-2 pt-6 text-[10px] text-gray-600 font-black uppercase tracking-widest">
                  <Languages className="w-3 h-3" />
                  <button className="text-dubai-gold">العربية</button>
                  <span>-</span>
                  <button className="hover:text-white">English</button>
                </div>
              </div>

              <div className="mt-8 text-center relative z-10">
                <p className="text-[8px] text-gray-700 uppercase tracking-[4px] font-black">
                  Secured by Dubai Customs Cyber Defense
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && isLoggedIn && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="min-h-screen bg-[#050505]"
        >
          <CustomsNoticesTicker />
          <div className="p-4 max-w-7xl mx-auto space-y-4">
            {/* Header */}
          <header className="glass-panel p-4 flex flex-col md:flex-row justify-between items-center gap-4 border-dubai-gold/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] relative z-50">
            <div className="flex items-center gap-5">
              <div 
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-dubai-navy to-dubai-purple flex items-center justify-center shadow-2xl border border-white/10 relative group overflow-hidden cursor-pointer"
                onClick={() => logoInputRef.current?.click()}
              >
                {customLogo ? (
                  <img src={customLogo} alt="Custom Logo" className="w-full h-full object-contain relative z-10 p-2" />
                ) : (
                  <ShieldCheck className="text-dubai-gold w-8 h-8 group-hover:scale-110 transition-transform relative z-10" />
                )}
                <div className="absolute inset-0 bg-dubai-gold/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ImagePlus className="text-white w-4 h-4" />
                </div>
                <input 
                  type="file" 
                  ref={logoInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleLogoUpload} 
                />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight bg-gradient-to-l from-white via-white to-dubai-gold bg-clip-text text-transparent font-display">المرونة المؤسسية</h1>
                <div className="flex items-center gap-2 -mt-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  <p className="micro-label text-dubai-gold">Institutional Resilience · Proactive Vision</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="relative group">
                <Search className="absolute right-4 top-3 text-gray-500 w-4 h-4 group-focus-within:text-dubai-gold transition-colors" />
                <input 
                  type="text" 
                  placeholder="بحث ذكي..." 
                  className="bg-black/40 text-white px-5 py-2.5 pr-10 rounded-full focus:outline-none focus:ring-1 focus:ring-dubai-gold/50 w-48 md:w-64 border border-white/10 text-xs font-medium transition-all placeholder:text-gray-600"
                />
              </div>
              <div className="flex items-center gap-2">
                <button className="relative p-3 hover:bg-white/10 rounded-xl transition-all bg-white/5 border border-white/10 group">
                  <Bell className="text-gray-400 w-5 h-5 group-hover:text-dubai-gold transition-colors" />
                  <span className="absolute -top-1 -left-1 bg-red-600 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-black border-2 border-dubai-navy">5</span>
                </button>
                <button className="p-3 hover:bg-white/10 rounded-xl transition-all bg-white/5 border border-white/10 group">
                  <Settings className="text-gray-400 w-5 h-5 group-hover:text-dubai-gold transition-colors" />
                </button>
              </div>
              <div className="flex items-center gap-3 bg-dubai-gold/10 pl-4 pr-1.5 py-1.5 rounded-2xl border border-dubai-gold/20 hover:bg-dubai-gold/20 transition-all cursor-pointer group">
                <div className="text-right hidden lg:block">
                  <p className="text-[10px] font-black text-white leading-none">{user?.name || 'مستخدم'}</p>
                  <p className="micro-label mt-1">{user?.role === UserRole.DIRECTOR_GENERAL ? 'Director General' : 'Department Manager'}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-dubai-gold to-dubai-navy flex items-center justify-center shadow-lg border border-white/10 group-hover:rotate-3 transition-transform">
                  <User className="text-white w-5 h-5" />
                </div>
              </div>
            </div>
          </header>

          {/* Navigation */}
          <div className="flex justify-center py-2 sticky top-4 z-40">
            <nav className="nav-pill flex flex-wrap justify-center gap-1 shadow-2xl bg-dubai-navy/80 backdrop-blur-xl">
              {[
                { id: 'home', icon: <Home />, label: 'الرئيسية' },
                { id: 'intelligence', icon: <Globe />, label: 'الاستخبارات' },
                { id: 'centers-map', icon: <MapPin />, label: 'خريطة المراكز' },
                { id: 'map', icon: <Map />, label: 'خريطة الأزمات' },
                { id: 'meetings', icon: <Video />, label: 'الاجتماعات الذكية' },
                { id: 'recommendations', icon: <CheckCircle2 />, label: 'التوصيات' },
                { id: 'library', icon: <Library />, label: 'مكتبة القرارات' },
                { id: 'future', icon: <Telescope />, label: 'التنبؤات' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center px-6 py-2.5 rounded-full transition-all text-xs font-black tracking-wide relative overflow-hidden group ${
                    activeSection === item.id 
                      ? 'text-dubai-navy' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {activeSection === item.id && (
                    <motion.div 
                      layoutId="nav-active"
                      className="absolute inset-0 bg-dubai-gold shadow-[0_5px_15px_rgba(201,163,87,0.4)]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className={`relative z-10 ${activeSection === item.id ? 'text-dubai-navy' : 'text-dubai-gold'} ml-2`}>
                    {React.cloneElement(item.icon as React.ReactElement<any>, { className: 'w-4 h-4' })}
                  </span>
                  <span className="relative z-10">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <main>
            <AnimatePresence mode="wait">
              {activeSection === 'home' && (
                <SectionHome 
                  key="home" 
                  user={user} 
                  metrics={metrics} 
                  deltas={deltas} 
                  isUpdating={isUpdating} 
                  setIsChatOpen={setIsChatOpen}
                  activeScenario={activeScenario}
                  setActiveScenario={setActiveScenario}
                  onScenarioChange={(impacts) => {
                    setDeltas(prev => ({
                      ...prev,
                      ...impacts
                    }));
                  }}
                />
              )}
              {activeSection === 'intelligence' && (
                <SectionIntelligence 
                  key="intelligence" 
                  activeScenario={activeScenario}
                  setActiveScenario={setActiveScenario}
                  onScenarioChange={(impacts) => {
                    setDeltas(prev => ({
                      ...prev,
                      ...impacts
                    }));
                  }}
                  user={user}
                />
              )}
              {activeSection === 'centers-map' && (
                <motion.div
                  key="centers-map"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <div className="glass-card p-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                      <div>
                        <h2 className="text-2xl font-black text-white flex items-center gap-3">
                          <MapPin className="text-dubai-gold" /> التوزيع الجغرافي للمراكز الجمركية
                        </h2>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-gray-500 text-sm">عرض المواقع الإستراتيجية لـ 14 مركزاً جمركياً في إمارة دبي</p>
                          <div className="w-1 h-1 rounded-full bg-gray-700" />
                          <div className="flex items-center gap-1.5">
                            <Clock size={10} className="text-dubai-gold" />
                            <span className="text-[10px] font-mono text-dubai-gold/60 uppercase tracking-widest">Last Sync: 15:03:18 UTC</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                        <button 
                          onClick={() => setMapType('strategic')}
                          className={`px-4 py-2 rounded-lg text-[10px] font-black transition-all ${mapType === 'strategic' ? 'bg-dubai-gold text-dubai-navy shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                          الخارطة الاستراتيجية
                        </button>
                        <button 
                          onClick={() => setMapType('official')}
                          className={`px-4 py-2 rounded-lg text-[10px] font-black transition-all ${mapType === 'official' ? 'bg-dubai-gold text-dubai-navy shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                          الخارطة الرسمية (Google)
                        </button>
                      </div>
                    </div>

                    {mapType === 'strategic' ? (
                      <>
                        <DubaiCustomsCrisisMap activeScenario={activeScenario} />
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-8">
                          {[
                            { id: 'ja', name: 'مركز جمرك جبل علي', status: 'نشط', risk: 'منخفض', kpi: 98.4, type: 'sea', volume: '12,450', unit: 'حاوية', speed: '4.2m' },
                            { id: 'pr', name: 'مركز جمارك ميناء راشد', status: 'نشط', risk: 'منخفض', kpi: 95.2, type: 'sea', volume: '4,200', unit: 'شحنة', speed: '3.8m' },
                            { id: 'hm', name: 'مركز جمارك الحمرية', status: 'مزدحم', risk: 'متوسط', kpi: 82.1, type: 'sea', volume: '1,800', unit: 'شحنة', speed: '12.5m' },
                            { id: 'kh', name: 'مركز جمارك الخور', status: 'نشط', risk: 'منخفض', kpi: 94.8, type: 'sea', volume: '950', unit: 'شحنة', speed: '5.1m' },
                            { id: 'da', name: 'مركز جمارك المنطقة الحرة بمطار دبي', status: 'نشط', risk: 'منخفض', kpi: 99.1, type: 'air', volume: '8,600', unit: 'طرد', speed: '1.2m' },
                            { id: 'cv', name: 'مركز جمارك قرية الشحن', status: 'نشط', risk: 'منخفض', kpi: 97.5, type: 'air', volume: '15,200', unit: 'طرد', speed: '2.4m' },
                            { id: 'am', name: 'مركز جمارك مطار آل مكتوم الدولي', status: 'نشط', risk: 'منخفض', kpi: 96.3, type: 'air', volume: '5,400', unit: 'طرد', speed: '3.1m' },
                            { id: 'ht', name: 'مركز جمارك منفذ حتا الحدودي', status: 'تنبيه', risk: 'عالي', kpi: 75.6, type: 'land', volume: '2,100', unit: 'شاحنة', speed: '18.4m' },
                            { id: 'dp', name: 'مركز جمارك الميناء الجاف', status: 'نشط', risk: 'منخفض', kpi: 93.2, type: 'land', volume: '3,800', unit: 'شحنة', speed: '6.2m' },
                            { id: 'ep', name: 'مركز جمارك بريد الإمارات', status: 'نشط', risk: 'منخفض', kpi: 98.7, type: 'logistics', volume: '45,000', unit: 'رسالة', speed: '0.8m' },
                            { id: 'dt', name: 'مركز جمارك سوق التنين', status: 'تحت الصيانة', risk: 'منخفض', kpi: 0, type: 'logistics', volume: '0', unit: 'شحنة', speed: '--' },
                            { id: 'gv', name: 'مركز جمارك القرية العالمية', status: 'نشط', risk: 'منخفض', kpi: 95.4, type: 'logistics', volume: '1,200', unit: 'شحنة', speed: '4.5m' },
                            { id: 'sc', name: 'مركز جمارك الأرصفة الساحلية', status: 'نشط', risk: 'منخفض', kpi: 92.8, type: 'sea', volume: '600', unit: 'شحنة', speed: '7.2m' },
                            { id: 'dc', name: 'مركز جمارك دوكامز', status: 'نشط', risk: 'منخفض', kpi: 96.1, type: 'logistics', volume: '2,400', unit: 'مركبة', speed: '3.5m' },
                          ].map((center, i) => (
                            <motion.div 
                              key={i} 
                              whileHover={{ y: -5 }}
                              className={`glass-card p-5 border-white/5 hover:border-dubai-gold/30 transition-all group relative overflow-hidden ${
                                center.status === 'تحت الصيانة' ? 'opacity-60 grayscale-[0.5]' : ''
                              }`}
                            >
                              <div className="absolute top-0 right-0 w-24 h-24 bg-dubai-gold/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-dubai-gold/10 transition-all" />
                              
                              <div className="flex justify-between items-start mb-4 relative z-10">
                                <div className={`p-2.5 rounded-xl bg-black/20 text-dubai-gold group-hover:scale-110 transition-transform`}>
                                  {center.type === 'sea' ? <Ship size={18} /> : 
                                   center.type === 'air' ? <Plane size={18} /> : 
                                   center.type === 'land' ? <Truck size={18} /> : <Box size={18} />}
                                </div>
                                <div className="flex flex-col items-end gap-1.5">
                                  <div className={`text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest flex items-center gap-1.5 ${
                                    center.status === 'نشط' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                                    center.status === 'مزدحم' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 
                                    center.status === 'تنبيه' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                                    'bg-gray-500/10 text-gray-400 border border-gray-500/20'
                                  }`}>
                                    {center.status === 'نشط' && <div className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />}
                                    {center.status}
                                  </div>
                                  <span className="text-[8px] font-mono text-gray-600 uppercase tracking-tighter">ID: DC-{center.id.toUpperCase()}</span>
                                </div>
                              </div>

                              <h4 className="text-xs font-black text-white mb-1 group-hover:text-dubai-gold transition-colors">{center.name}</h4>
                              <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold mb-4">
                                {center.type === 'sea' ? 'منفذ بحري' : 
                                 center.type === 'air' ? 'منفذ جوي' : 
                                 center.type === 'land' ? 'منفذ بري' : 'مركز لوجستي'}
                              </p>

                              <div className="grid grid-cols-2 gap-4 mb-4 relative z-10">
                                <div>
                                  <p className="text-[8px] text-gray-500 uppercase font-bold mb-1">حجم العمليات</p>
                                  <div className="flex items-baseline gap-1">
                                    <span className="text-sm font-mono font-black text-white">{center.volume}</span>
                                    <span className="text-[8px] text-gray-600 font-bold">{center.unit}</span>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="text-[8px] text-gray-500 uppercase font-bold mb-1">سرعة الإنجاز</p>
                                  <div className="flex items-baseline justify-end gap-1">
                                    <span className="text-sm font-mono font-black text-dubai-gold">{center.speed}</span>
                                    <span className="text-[8px] text-gray-600 font-bold">/وحدة</span>
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-2 relative z-10">
                                <div className="flex justify-between items-center">
                                  <p className="text-[8px] text-gray-500 uppercase font-bold">مؤشر الكفاءة</p>
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[10px] font-mono font-black text-white">{center.kpi}%</span>
                                    <TrendingUp size={10} className={center.kpi > 90 ? 'text-green-400' : 'text-gray-600'} />
                                  </div>
                                </div>
                                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                  <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${center.kpi}%` }}
                                    className={`h-full ${
                                      center.kpi > 90 ? 'bg-green-500' : 
                                      center.kpi > 80 ? 'bg-orange-500' : 
                                      center.kpi > 0 ? 'bg-red-500' : 'bg-gray-700'
                                    }`}
                                  />
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                        <ShipmentTrackingSystem />
                      </>
                    ) : (
                      <GoogleCustomsMap />
                    )}
                  </div>
                </motion.div>
              )}
              {activeSection === 'map' && <SectionCrisisMap key="map" isActive={isResponsePlanActive} onToggle={toggleResponsePlan} />}
              {activeSection === 'meetings' && <SectionMeetings key="meetings" />}
              {activeSection === 'recommendations' && <SectionRecommendations key="recommendations" />}
              {activeSection === 'library' && <SectionDecisionLibrary key="library" />}
              {activeSection === 'future' && <SectionFuturePredictions key="future" />}
              {activeSection === 'profile' && <SectionProfile key="profile" user={user} handleLogout={() => { setIsLoggedIn(false); setUser(null); }} />}
            </AnimatePresence>
          </main>

          <SmartAdvisorChat 
            isOpen={isChatOpen} 
            onClose={() => setIsChatOpen(false)} 
            isResponsePlanActive={isResponsePlanActive} 
            metrics={metrics}
            activeScenario={activeScenario}
          />

          {/* Floating Chat Button */}
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsChatOpen(true)}
            className="fixed bottom-8 left-8 z-40 bg-dubai-navy text-white p-1 pr-6 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-dubai-gold/30 flex items-center gap-3 group overflow-hidden"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-dubai-gold to-dubai-purple rounded-full flex items-center justify-center shadow-lg">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs font-black uppercase tracking-[2px] text-dubai-gold group-hover:text-white transition-colors">
              المستشار الذكي
            </span>
            <div className="absolute inset-0 bg-dubai-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>

          {/* Footer */}
          <footer className="glass-card p-6 text-center text-gray-400 text-sm">
            <p>© 2026 منصة العقل الاستراتيجي لجمارك دبي. جميع الحقوق محفوظة.</p>
            <p className="mt-1 opacity-50">الإصدار 1.0.0 - نظام سري للغاية</p>
          </footer>
        </div>
      </motion.div>
    )}
    </div>
  );
}
