
import samvixLogo from "./assets/samvix_logo.jpeg";
import "./App.css";
import { useState, useEffect } from "react";
import {
  LayoutDashboard, Users, MessageSquare, BriefcaseBusiness,
  CalendarDays, Building2, MapPin, Handshake, HardHat,
  Megaphone, Bot, Phone, Mail, UserRound, Network,
  ClipboardCheck, CreditCard, Settings, Download,
  ChevronRight, ChevronDown, Bell, Search,
  Plus, TrendingUp, Wallet, Package, LogOut, Sparkles,
  X, Check, Clock, UserCog, RefreshCw, Timer,
  Target, Activity, Headphones, BarChart3, PhoneCall,
  CheckCircle2, CircleDot
} from "lucide-react";

const navigation = [
  { title: "COMMAND", items: [{ name: "Dashboard", icon: LayoutDashboard }] },
  {
    title: "LEADS & SALES",
    items: [
      { name: "My Leads & Pre Sales", icon: Users },
      { name: "WhatsApp Inbox", icon: MessageSquare },
      { name: "Lead Workspace", icon: BriefcaseBusiness },
      { name: "Meetings", icon: CalendarDays },
    ],
  },
  {
    title: "REAL ESTATE",
    items: [
      { name: "Inventory", icon: Building2 },
      { name: "Site Visits", icon: MapPin },
      { name: "Channel Partners", icon: Handshake },
      { name: "Construction", icon: HardHat },
    ],
  },
  {
    title: "AUTOMATE & AI",
    items: [
      { name: "Campaigns", icon: Megaphone },
      { name: "WA Automation", icon: MessageSquare },
      { name: "Eva", icon: Bot },
      { name: "Dialer", icon: Phone },
      { name: "Scrape Emails", icon: Mail },
    ],
  },
  {
    title: "ORGANIZATION",
    items: [
      { name: "Team", icon: Users },
      { name: "Hierarchy", icon: Network },
      { name: "Attendance", icon: ClipboardCheck },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      { name: "My Plan", icon: CreditCard },
      { name: "Profile", icon: UserRound },
      { name: "Settings", icon: Settings },
    ],
  },
  { title: "APP", items: [{ name: "Install App", icon: Download }] },
];

const stats = [
  {
    title: "Total Leads",
    value: 248,
    change: "+18.6% This month",
    icon: Users,
    color: "purple",
    caption: "Total leads in workspace",
    trend: [35, 48, 42, 62, 55, 72, 65, 90],
  },
  {
    title: "Qualified Leads",
    value: 86,
    change: "34.7% rate",
    icon: Target,
    color: "blue",
    caption: "Lead qualification",
    trend: [25, 40, 35, 55, 48, 68, 72, 85],
  },
  {
    title: "Site Visits",
    value: 34,
    change: "+12 new",
    icon: MapPin,
    color: "green",
    caption: "Scheduled site visits",
    trend: [30, 42, 38, 60, 52, 70, 65, 88],
  },
  {
    title: "Units Available",
    value: 72,
    change: "18 booked",
    icon: Building2,
    color: "orange",
    caption: "Current inventory",
    trend: [85, 80, 76, 72, 68, 65, 62, 58],
  },
];

const constructionData = [
  { name: "Skyline Residency", location: "Pune, Maharashtra", progress: 78, status: "On Track" },
  { name: "Green Valley Homes", location: "Kolhapur, Maharashtra", progress: 56, status: "On Track" },
  { name: "Urban Heights", location: "Mumbai, Maharashtra", progress: 34, status: "In Progress" },
];

const inventoryData = [
  { type: "2 BHK Apartments", total: 40, available: 24, color: "purple" },
  { type: "3 BHK Apartments", total: 30, available: 18, color: "blue" },
  { type: "Premium Villas", total: 20, available: 12, color: "green" },
  { type: "Commercial Units", total: 18, available: 18, color: "orange" },
];

const partnerData = [
  { name: "Aarav Properties", initials: "AP", leads: 42, converted: 16, rate: 38 },
  { name: "Dream Homes Realty", initials: "DH", leads: 35, converted: 12, rate: 34 },
  { name: "Urban Estate Group", initials: "UE", leads: 28, converted: 9, rate: 32 },
  { name: "Prime Property Hub", initials: "PP", leads: 21, converted: 7, rate: 33 },
];

const funnelData = [
  { label: "Total Leads", value: 248, width: 100, className: "funnel-one" },
  { label: "Contacted", value: 190, width: 77, className: "funnel-two" },
  { label: "Interested", value: 124, width: 50, className: "funnel-three" },
  { label: "Qualified", value: 86, width: 35, className: "funnel-four" },
];

const callData = [
  { label: "Answered", value: 126, color: "#7862e8" },
  { label: "Missed", value: 28, color: "#f59e0b" },
  { label: "Interested", value: 54, color: "#16b89a" },
  { label: "Follow-up", value: 38, color: "#5295ed" },
];

const sourceData = [
  { name: "Website", value: 82, color: "#7862e8" },
  { name: "WhatsApp", value: 74, color: "#16b89a" },
  { name: "Instagram", value: 48, color: "#ed83a5" },
  { name: "Referral", value: 44, color: "#5295ed" },
];

const qualificationData = [
  { month: "Jul", value: 22 },
  { month: "Aug", value: 26 },
  { month: "Sep", value: 24 },
  { month: "Oct", value: 29 },
  { month: "Nov", value: 32 },
  { month: "Dec", value: 35 },
];

const meetingsData = [
  { name: "Property Discussion", person: "Rahul Sharma", time: "10:30 AM", date: "Today", type: "Client Meeting" },
  { name: "Site Visit – Skyline", person: "Priya Patil", time: "02:00 PM", date: "Today", type: "Site Visit" },
  { name: "Follow-up Call", person: "Amit Joshi", time: "11:00 AM", date: "Tomorrow", type: "Follow-up" },
];

const callLogs = [
  { name: "Rahul Sharma", agent: "Eva AI", duration: "04:32", result: "Interested", status: "success" },
  { name: "Priya Patil", agent: "Aarav", duration: "02:18", result: "Follow-up", status: "warning" },
  { name: "Amit Joshi", agent: "Eva AI", duration: "06:45", result: "Qualified", status: "success" },
  { name: "Sneha Desai", agent: "Riya", duration: "01:12", result: "No Answer", status: "muted" },
];

const teamData = [
  { name: "Aarav Mehta", role: "Sales Executive", initials: "AM", leads: 58, qualified: 24, conversion: "41%" },
  { name: "Riya Shah", role: "Sales Executive", initials: "RS", leads: 46, qualified: 18, conversion: "39%" },
  { name: "Eva AI Agent", role: "AI Assistant", initials: "EA", leads: 92, qualified: 32, conversion: "35%" },
  { name: "Kabir Patil", role: "Sales Manager", initials: "KP", leads: 52, qualified: 12, conversion: "23%" },
];

const activityData = [
  { icon: Users, title: "New lead added", detail: "Rahul Sharma was added to the workspace", time: "10 minutes ago", color: "purple" },
  { icon: CheckCircle2, title: "Lead qualified", detail: "Priya Patil moved to Qualified stage", time: "35 minutes ago", color: "green" },
  { icon: CalendarDays, title: "Site visit scheduled", detail: "A visit was scheduled for Skyline Residency", time: "1 hour ago", color: "blue" },
  { icon: PhoneCall, title: "Call completed", detail: "Eva AI completed a lead follow-up call", time: "2 hours ago", color: "orange" },
];

function CountUp({ value }) {
  const [count, setCount] = useState(value);

  useEffect(() => {
    setCount(value);
  }, [value]);

  return <>{count.toLocaleString("en-IN")}</>;
}

function PanelHeader({ title, subtitle, action, onAction, icon: Icon }) {
  return (
    <div className="panel-header">
      <div>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
      <div className="panel-header-actions">
        {action && (
          <button className="text-button" onClick={onAction}>
            {action} <ChevronRight size={15} />
          </button>
        )}
        {Icon && <Icon size={21} />}
      </div>
    </div>
  );
}

function Sidebar({ collapsed, setCollapsed, active, setActive }) {
  return (
    <aside
      className={`sidebar ${collapsed ? "collapsed" : ""}`}
      onMouseEnter={() => {
        if (window.innerWidth > 700) setCollapsed(false);
      }}
      onMouseLeave={() => {
        if (window.innerWidth > 700) setCollapsed(true);
      }}
    >
      <div className="brand">
        <div className="brand-icon">
          <img src={samvixLogo} alt="Samvix AI Logo" />
        </div>
        <div className="brand-name">
          <strong>Samvix AI</strong>
          <span>REAL ESTATE OS</span>
        </div>
      </div>

      <nav className="navigation">
        {navigation.map((group) => (
          <div className="nav-group" key={group.title}>
            <p className="nav-heading">{group.title}</p>
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  title={collapsed ? item.name : ""}
                  className={`nav-item ${active === item.name ? "active" : ""}`}
                  onClick={() => setActive(item.name)}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="user-avatar">IP</div>
        <div className="user-info">
          <strong>intern_indira</strong>
          <span>Owner · Developer Plan</span>
        </div>
        <LogOut size={17} className="logout-icon" />
      </div>
    </aside>
  );
}

function Topbar({ active, setActive }) {
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [readNotifications, setReadNotifications] = useState(false);

  const allItems = navigation.flatMap((group) => group.items);
  const searchResults = search.trim()
    ? allItems.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      ).slice(0, 5)
    : [];

  const chooseResult = (name) => {
    setActive(name);
    setSearch("");
    setShowSearch(false);
  };

  const closeMenus = () => {
    setShowNotifications(false);
    setShowProfile(false);
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="online-dot"></span>
        <span>{active === "Dashboard" ? "Workspace Overview" : active}</span>
      </div>

      <div className="topbar-right">
        <div className={`search-box ${showSearch ? "search-active" : ""}`}>
          <Search size={17} />
          <input
            value={search}
            placeholder="Search pages..."
            onFocus={() => {
              setShowSearch(true);
              closeMenus();
            }}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setSearch("");
                setShowSearch(false);
              }
              if (e.key === "Enter" && searchResults.length > 0) {
                chooseResult(searchResults[0].name);
              }
            }}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch("")} aria-label="Clear search">
              <X size={14} />
            </button>
          )}

          {showSearch && search.trim() && (
            <div className="topbar-dropdown search-dropdown">
              <div className="dropdown-heading">SEARCH RESULTS</div>
              {searchResults.length > 0 ? (
                searchResults.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button className="search-result" key={item.name} onClick={() => chooseResult(item.name)}>
                      <span className="result-icon"><Icon size={16} /></span>
                      <span>{item.name}</span>
                      <ChevronRight size={15} />
                    </button>
                  );
                })
              ) : (
                <div className="empty-search">No matching pages found.</div>
              )}
            </div>
          )}
        </div>

        <div className="topbar-menu-wrap">
          <button
            className={`icon-button notification-button ${showNotifications ? "menu-open" : ""}`}
            aria-label="Notifications"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
              setShowSearch(false);
            }}
          >
            <Bell size={19} />
            {!readNotifications && <span className="notification-dot"></span>}
          </button>

          {showNotifications && (
            <div className="topbar-dropdown notification-dropdown">
              <div className="dropdown-title-row">
                <div>
                  <h4>Notifications</h4>
                  <p>Workspace notifications</p>
                </div>
                <button className="mark-read-button" onClick={() => setReadNotifications(true)}>
                  <Check size={13} /> Mark read
                </button>
              </div>

              <div className={`notification-item ${readNotifications ? "read" : ""}`}>
                <span className="notification-icon purple-notification"><Users size={17} /></span>
                <div>
                  <strong>Lead activity</strong>
                  <p>18 new leads added this month.</p>
                  <small><Clock size={11} /> Workspace update</small>
                </div>
              </div>

              <div className={`notification-item ${readNotifications ? "read" : ""}`}>
                <span className="notification-icon blue-notification"><CalendarDays size={17} /></span>
                <div>
                  <strong>Meeting updates</strong>
                  <p>3 upcoming meetings scheduled.</p>
                  <small><Clock size={11} /> Workspace update</small>
                </div>
              </div>

              <div className="dropdown-footer">Workspace notifications</div>
            </div>
          )}
        </div>

        <div className="topbar-menu-wrap">
          <button
            className={`profile-trigger ${showProfile ? "menu-open" : ""}`}
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
              setShowSearch(false);
            }}
          >
            <span className="profile-avatar">IP</span>
            <span className="profile-trigger-info">
              <strong>Indira</strong>
              <small>Owner</small>
            </span>
            <ChevronDown size={15} className="profile-chevron" />
          </button>

          {showProfile && (
            <div className="topbar-dropdown profile-dropdown">
              <div className="profile-dropdown-head">
                <span className="profile-avatar large-avatar">IP</span>
                <div>
                  <strong>Indira Paradkar</strong>
                  <span>intern_indira</span>
                </div>
              </div>
              <div className="profile-plan">
                <Sparkles size={14} />
                <span>Developer · Growth Plan</span>
              </div>
              <button className="profile-menu-item" onClick={() => { setActive("Profile"); setShowProfile(false); }}>
                <UserRound size={16} /> My Profile
              </button>
              <button className="profile-menu-item" onClick={() => { setActive("Settings"); setShowProfile(false); }}>
                <UserCog size={16} /> Account Settings
              </button>
              <div className="profile-dropdown-footer">
                <span>Samvix AI Workspace</span>
                <span className="profile-status-dot"></span>
              </div>
            </div>
          )}
        </div>
      </div>

      {(showSearch || showNotifications || showProfile) && (
        <button
          className="topbar-dismiss"
          aria-label="Close dropdown"
          onClick={() => {
            setShowSearch(false);
            setShowNotifications(false);
            setShowProfile(false);
          }}
        />
      )}
    </header>
  );
}

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("Dashboard");
  const [period, setPeriod] = useState("This Month");
  const [callsPeriod, setCallsPeriod] = useState("This Month");
  const [qualificationPeriod, setQualificationPeriod] = useState("Last 6 Months");
  const [userTab, setUserTab] = useState("All");
  const [checkedIn, setCheckedIn] = useState(true);
  const [elapsed, setElapsed] = useState(7472);
  const [evaMinutes] = useState(600);
  const [refreshed, setRefreshed] = useState(false);
  const [showCreateMenu, setShowCreateMenu] = useState(false);

  useEffect(() => {
    if (!checkedIn) return;
    const timer = setInterval(() => setElapsed((previous) => previous + 1), 1000);
    return () => clearInterval(timer);
  }, [checkedIn]);


// Subtle cursor-following background glow
useEffect(() => {
  const handleMouseMove = (e) => {
    document.body.style.setProperty("--mouse-x", `${e.clientX}px`);
    document.body.style.setProperty("--mouse-y", `${e.clientY}px`);
  };

  window.addEventListener("mousemove", handleMouseMove);

  return () => {
    window.removeEventListener("mousemove", handleMouseMove);
  };
}, []);



  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
  };

  const goTo = (page) => {
    setActive(page);
    setShowCreateMenu(false);
  };

  const handleRefresh = () => {
    setRefreshed(true);
    setTimeout(() => setRefreshed(false), 2200);
  };

  const visibleQualification = qualificationPeriod === "Last 3 Months"
    ? qualificationData.slice(-3)
    : qualificationData;

  const visibleTeam = teamData.filter((person) => {
    if (userTab === "EVA AI Agents") return person.role === "AI Assistant";
    if (userTab === "Sales Team") return person.role !== "AI Assistant";
    return true;
  });

  return (
    <div className="app-layout">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        active={active}
        setActive={setActive}
      />

      <main className="main-content">
        <Topbar active={active} setActive={setActive} />

        <section className="dashboard-content">
          {active !== "Dashboard" && (
            <div className="page-context-bar">
              <span><LayoutDashboard size={15} /> Dashboard</span>
              <ChevronRight size={14} />
              <strong>{active}</strong>
              <button onClick={() => setActive("Dashboard")}>Back to Dashboard</button>
            </div>
          )}

          <div className="workspace-status-row">
            <div className="workspace-status-left">
              <div className="working-status">
                <span className={`status-indicator ${checkedIn ? "status-active" : ""}`}></span>
                <span>{checkedIn ? "Working" : "Checked out"}</span>
                <strong>{formatTime(elapsed)}</strong>
              </div>
              <button
                className={`checkin-button ${checkedIn ? "checkout-button" : ""}`}
                onClick={() => setCheckedIn(!checkedIn)}
              >
                {checkedIn ? <LogOut size={15} /> : <CheckCircle2 size={15} />}
                {checkedIn ? "Check out" : "Check in"}
              </button>
            </div>

            <div className="eva-minutes">
              <span className="eva-minutes-icon"><Bot size={17} /></span>
              <span>EVA Minutes</span>
              <strong>{evaMinutes}</strong>
            </div>
          </div>

          <div className="welcome-row">
            <div>
              <div className="eyebrow">
                <Sparkles size={15} />
                REAL ESTATE INTELLIGENCE
              </div>
              <h1>Welcome back, Indira <span></span></h1>
              <p>Here's what's happening with your workspace today.</p>
            </div>

            <div className="welcome-actions">
              <select value={period} onChange={(e) => setPeriod(e.target.value)}>
                <option>This Month</option>
                <option>This Week</option>
                <option>Today</option>
                <option>All Time</option>
              </select>

              <button className="icon-button refresh-button" onClick={handleRefresh} title="Refresh dashboard">
                <RefreshCw size={17} className={refreshed ? "refresh-spin" : ""} />
              </button>

              <div className="create-menu-wrap">
                <button className="primary-button" onClick={() => setShowCreateMenu(!showCreateMenu)}>
                  <Plus size={17} /> Create New
                </button>
                {showCreateMenu && (
                  <div className="create-dropdown">
                    <button onClick={() => goTo("My Leads & Pre Sales")}><Users size={16} /> New Lead</button>
                    <button onClick={() => goTo("Meetings")}><CalendarDays size={16} /> New Meeting</button>
                    <button onClick={() => goTo("Site Visits")}><MapPin size={16} /> New Site Visit</button>
                    <button onClick={() => goTo("Campaigns")}><Megaphone size={16} /> New Campaign</button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="dashboard-date-row">
            <span><CalendarDays size={14} /> {period} · 1 Dec – 30 Dec 2026</span>
            <span className="refresh-feedback">
              {refreshed ? "Dashboard refreshed just now" : "Last updated: Today"}
            </span>
          </div>

          {/* KPI CARDS */}
          <div className="stats-grid">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div className={`stat-card ${stat.color}`} key={stat.title} style={{ animationDelay: `${index * 120}ms` }}>
                  <div className="stat-card-glow"></div>
                  <div className="stat-top">
                    <div className="stat-icon"><Icon size={21} strokeWidth={2} /></div>
                    <span className="stat-change">{stat.change}</span>
                  </div>
                  <div className="stat-details">
                    <p>{stat.title}</p>
                    <h2><CountUp value={stat.value} /></h2>
                    <span className="stat-caption">{stat.caption}</span>
                  </div>
                  <div className="stat-bottom">
                    <div className="stat-sparkline">
                      {stat.trend.map((height, i) => (
                        <span key={i} style={{ height: `${height}%` }}></span>
                      ))}
                    </div>
                    <span className="stat-period">LIVE</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CONSTRUCTION AND INVENTORY */}
          <div className="section-grid">
            <section className="panel construction-panel">
              <PanelHeader
                title="Construction Details & Progress"
                subtitle="Project development overview"
                action="Open Full Module"
                onAction={() => goTo("Construction")}
              />
              <div className="demo-panel-content">
                {constructionData.map((item) => (
                  <div className="construction-item" key={item.name} style={{ marginBottom: 19 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginBottom: 7 }}>
                      <div>
                        <strong>{item.name}</strong>
                        <p style={{ margin: "4px 0", color: "#969bb0", fontSize: 12 }}>{item.location}</p>
                      </div>
                      <strong style={{ color: "#7862e8" }}>{item.progress}%</strong>
                    </div>
                    <div style={{ height: 8, background: "#eeedf5", borderRadius: 20, overflow: "hidden" }}>
                      <div style={{ width: `${item.progress}%`, height: "100%", background: "linear-gradient(90deg,#7862e8,#9b8af2)", borderRadius: 20 }} />
                    </div>
                    <span style={{ display: "inline-block", marginTop: 6, fontSize: 11, color: "#16a085" }}>{item.status}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel inventory-panel">
              <PanelHeader
                title="Inventory Snapshot"
                subtitle="Property availability"
                action="View All"
                onAction={() => goTo("Inventory")}
                icon={Package}
              />
              <div style={{ display: "grid", gap: 15 }}>
                {inventoryData.map((item) => (
                  <div key={item.type}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                      <strong style={{ fontSize: 13 }}>{item.type}</strong>
                      <span style={{ fontSize: 12, color: "#777d95" }}>{item.available}/{item.total} available</span>
                    </div>
                    <div style={{ height: 7, background: "#eeedf5", borderRadius: 20, overflow: "hidden" }}>
                      <div style={{
                        width: `${(item.available / item.total) * 100}%`,
                        height: "100%",
                        background: item.color === "purple" ? "#7862e8" : item.color === "blue" ? "#5295ed" : item.color === "green" ? "#16b89a" : "#f5a64a",
                        borderRadius: 20
                      }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 17, fontSize: 12, color: "#777d95" }}>90 total units · 72 available · 18 booked</div>
            </section>
          </div>

          {/* CHANNEL PARTNERS AND FUNNEL */}
          <div className="section-grid">
            <section className="panel">
              <PanelHeader
                title="Channel Partner Performance"
                subtitle="Partner overview and performance"
                action="View All"
                onAction={() => goTo("Channel Partners")}
                icon={Handshake}
              />
              <div style={{ display: "grid", gap: 15 }}>
                {partnerData.map((partner) => (
                  <div key={partner.name} style={{ display: "flex", alignItems: "center", gap: 11 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 11, flexShrink: 0,
                      display: "grid", placeItems: "center",
                      background: "#eeeaff", color: "#705bd8", fontWeight: 700, fontSize: 12
                    }}>{partner.initials}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong style={{ fontSize: 13 }}>{partner.name}</strong>
                      <p style={{ margin: "4px 0 0", fontSize: 11, color: "#969bb0" }}>
                        {partner.leads} leads · {partner.converted} converted
                      </p>
                    </div>
                    <strong style={{ fontSize: 13, color: "#16a085" }}>{partner.rate}%</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel">
              <PanelHeader
                title="Lead Qualification Funnel"
                subtitle="Lead conversion overview"
                action="View All"
                onAction={() => goTo("Lead Workspace")}
                icon={Target}
              />
              <div className="funnel-list">
                {funnelData.map((item) => (
                  <div className="funnel-row" key={item.label}>
                    <div className="funnel-label">
                      <span>{item.label}</span><strong>{item.value}</strong>
                    </div>
                    <div className="funnel-track">
                      <div className={`funnel-fill ${item.className}`} style={{ width: `${item.width}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="chart-empty-note">34.7% overall lead qualification rate</p>
            </section>
          </div>

          {/* CALL OUTCOMES AND LEAD SOURCES */}
          <div className="section-grid">
            <section className="panel">
              <PanelHeader title="Calls by Outcome" subtitle="Call performance overview" icon={PhoneCall} />
              <div className="panel-filter-row">
                {["This Month", "This Week", "Today", "All Time"].map((item) => (
                  <button key={item} className={`filter-chip ${callsPeriod === item ? "selected" : ""}`} onClick={() => setCallsPeriod(item)}>
                    {item}
                  </button>
                ))}
              </div>
              <div style={{ display: "grid", gap: 16, marginTop: 15 }}>
                {callData.map((item) => (
                  <div key={item.label}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 13 }}>
                      <span>{item.label}</span><strong>{item.value}</strong>
                    </div>
                    <div style={{ height: 9, background: "#f0eff6", borderRadius: 20, overflow: "hidden" }}>
                      <div style={{ width: `${(item.value / 126) * 100}%`, height: "100%", background: item.color, borderRadius: 20 }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16, color: "#777d95", fontSize: 12 }}>246 total calls · {callsPeriod}</div>
            </section>

            <section className="panel">
              <PanelHeader title="Lead Sources" subtitle="Where your leads come from" icon={BarChart3} />
              <div className="lead-source-total">
                <strong>248</strong>
                <span>Total Leads</span>
              </div>
              <div style={{ display: "grid", gap: 13, marginTop: 15 }}>
                {sourceData.map((item) => (
                  <div key={item.name} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ width: 9, height: 9, borderRadius: "50%", background: item.color, flexShrink: 0 }}></span>
                    <span style={{ flex: 1, fontSize: 13 }}>{item.name}</span>
                    <strong style={{ fontSize: 13 }}>{item.value}</strong>
                    <span style={{ width: 80, height: 6, background: "#f0eff6", borderRadius: 10, overflow: "hidden" }}>
                      <span style={{ display: "block", width: `${(item.value / 82) * 100}%`, height: "100%", background: item.color, borderRadius: 10 }}></span>
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* QUALIFICATION RATE AND MEETINGS */}
          <div className="section-grid">
            <section className="panel">
              <PanelHeader title="Qualification Rate" subtitle="Lead qualification trends" icon={TrendingUp} />
              <div className="panel-filter-row">
                {["Last 6 Months", "Last 3 Months"].map((item) => (
                  <button key={item} className={`filter-chip ${qualificationPeriod === item ? "selected" : ""}`} onClick={() => setQualificationPeriod(item)}>
                    {item}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "17px 0 8px" }}>
                <div>
                  <strong style={{ fontSize: 27, color: "#292d48" }}>35%</strong>
                  <span style={{ color: "#16a085", fontSize: 12, marginLeft: 8 }}>+5.2% growth</span>
                </div>
                <span style={{ fontSize: 11, color: "#969bb0" }}>Qualification rate</span>
              </div>
              <div style={{ width: "100%", height: 165 }}>
                <svg viewBox="0 0 500 165" width="100%" height="100%" preserveAspectRatio="none">
                  {[35, 75, 115].map((y) => (
                    <line key={y} x1="10" y1={y} x2="490" y2={y} stroke="#eeedf5" strokeDasharray="4 5" />
                  ))}
                  <defs>
                    <linearGradient id="qualificationGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7862e8" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#7862e8" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points={`10,${145 - (visibleQualification[0].value * 3)} ${visibleQualification.map((d, i) => `${10 + (i * (480 / Math.max(visibleQualification.length - 1, 1)))},${145 - d.value * 3}`).join(" ")} 490,145 10,145`}
                    fill="url(#qualificationGradient)"
                  />
                  <polyline
                    points={visibleQualification.map((d, i) => `${10 + (i * (480 / Math.max(visibleQualification.length - 1, 1)))},${145 - d.value * 3}`).join(" ")}
                    fill="none" stroke="#7862e8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                  />
                  {visibleQualification.map((d, i) => (
                    <circle key={d.month} cx={10 + (i * (480 / Math.max(visibleQualification.length - 1, 1)))} cy={145 - d.value * 3} r="4" fill="#7862e8" stroke="white" strokeWidth="2" />
                  ))}
                </svg>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#969bb0", fontSize: 11, marginTop: 5 }}>
                {visibleQualification.map((item) => <span key={item.month}>{item.month}</span>)}
              </div>
            </section>

            <section className="panel meetings-panel">
              <PanelHeader
                title="Upcoming Meetings"
                subtitle="Meetings scheduled in the next 7 days"
                action="View All"
                onAction={() => goTo("Meetings")}
                icon={CalendarDays}
              />
              <div style={{ display: "grid", gap: 15 }}>
                {meetingsData.map((meeting, index) => (
                  <div key={meeting.name} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{
                      width: 43, height: 43, borderRadius: 12, flexShrink: 0,
                      background: index === 0 ? "#eeeaff" : index === 1 ? "#e6f7f3" : "#edf4ff",
                      display: "grid", placeItems: "center",
                      color: index === 0 ? "#7862e8" : index === 1 ? "#16a085" : "#5295ed"
                    }}>
                      <CalendarDays size={19} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong style={{ fontSize: 13 }}>{meeting.name}</strong>
                      <p style={{ margin: "4px 0", color: "#969bb0", fontSize: 11 }}>{meeting.person} · {meeting.type}</p>
                      <span style={{ color: "#777d95", fontSize: 11 }}>{meeting.date} · {meeting.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* CALL LOG TABLE */}
          <section className="panel call-logs-panel">
            <PanelHeader
              title="Recent Call Logs & Recordings"
              subtitle="Latest calls and conversation recordings"
              action="View All"
              onAction={() => goTo("Dialer")}
              icon={Headphones}
            />
            <div className="dashboard-table-wrap">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Lead & Agent</th>
                    <th>Duration</th>
                    <th>Result</th>
                    <th>Recording</th>
                  </tr>
                </thead>
                <tbody>
                  {callLogs.map((call) => (
                    <tr key={call.name}>
                      <td>
                        <strong>{call.name}</strong>
                        <p style={{ margin: "4px 0 0", fontSize: 11, color: "#969bb0" }}>{call.agent}</p>
                      </td>
                      <td>{call.duration}</td>
                      <td><span className={`call-result ${call.status}`}>{call.result}</span></td>
                      <td><button className="text-button"><Phone size={14} /> Play</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* TEAM PERFORMANCE */}
          <section className="panel users-performance-panel">
            <PanelHeader
              title="Active Users & EVA Performance"
              subtitle="Team and AI agent performance"
              icon={Users}
            />
            <div className="panel-filter-row user-tabs">
              {["All", "EVA AI Agents", "Sales Team"].map((item) => (
                <button key={item} className={`filter-chip ${userTab === item ? "selected" : ""}`} onClick={() => setUserTab(item)}>
                  {item}
                </button>
              ))}
            </div>
            <div className="dashboard-table-wrap">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>{userTab === "Sales Team" ? "Member" : "Agent / Member"}</th>
                    <th>Leads</th>
                    <th>Qualified</th>
                    <th>Conversion</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleTeam.map((person) => (
                    <tr key={person.name}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{
                            width: 34, height: 34, borderRadius: 10, display: "grid", placeItems: "center",
                            background: "#eeeaff", color: "#705bd8", fontWeight: 700, fontSize: 11
                          }}>{person.initials}</span>
                          <span>
                            <strong>{person.name}</strong>
                            <p style={{ margin: "3px 0 0", fontSize: 11, color: "#969bb0" }}>{person.role}</p>
                          </span>
                        </div>
                      </td>
                      <td>{person.leads}</td>
                      <td>{person.qualified}</td>
                      <td><strong style={{ color: "#16a085" }}>{person.conversion}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* RECENT ACTIVITY */}
          <section className="panel activity-panel">
            <PanelHeader
              title="Recent Activity"
              subtitle="Latest workspace updates"
              action="View All"
              onAction={() => goTo("Dashboard")}
              icon={Wallet}
            />
            <div style={{ display: "grid", gap: 18 }}>
              {activityData.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{
                      width: 39, height: 39, borderRadius: 12, display: "grid", placeItems: "center",
                      background: item.color === "purple" ? "#eeeaff" : item.color === "green" ? "#e6f7f3" : item.color === "blue" ? "#edf4ff" : "#fff3e4",
                      color: item.color === "purple" ? "#7862e8" : item.color === "green" ? "#16a085" : item.color === "blue" ? "#5295ed" : "#e99b3d",
                      flexShrink: 0
                    }}>
                      <Icon size={18} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: 13 }}>{item.title}</strong>
                      <p style={{ margin: "4px 0 0", color: "#969bb0", fontSize: 12 }}>{item.detail}</p>
                    </div>
                    <span style={{ color: "#969bb0", fontSize: 11, whiteSpace: "nowrap" }}>{item.time}</span>
                  </div>
                );
              })}
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>Samvix AI · Real Estate OS</span>
            <span>Dashboard Overview · Workspace Data</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
