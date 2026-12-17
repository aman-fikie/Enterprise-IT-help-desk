import { Outlet } from "react-router-dom";
import "./AuthLayout.css";
import ThemeToggle from "../components/common/ThemeToggle";
import {
  CustomerServiceOutlined,
  SafetyOutlined,
  ThunderboltOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";

const FEATURES = [
  {
    icon: <ThunderboltOutlined />,
    title: "Real-time ticket tracking",
    desc: "Live status updates and instant notifications across every channel.",
  },
  {
    icon: <SafetyOutlined />,
    title: "Role-based access control",
    desc: "Granular permissions with enterprise-grade security by default.",
  },
  {
    icon: <ClockCircleOutlined />,
    title: "SLA monitoring & escalation",
    desc: "Automated workflows keep every support commitment on track.",
  },
];

const STATS = [
  { value: "12k+", label: "Tickets resolved" },
  { value: "98%", label: "SLA adherence" },
  { value: "<2h", label: "Avg. response" },
];

export default function AuthLayout() {
  return (
    <div className="auth-bg-pattern">
      {/* Subtle grid texture — visible only in dark mode */}
      <div className="auth-texture-overlay" aria-hidden="true" />

      {/* Theme Toggle — top right */}
      <div className="auth-theme-toggle">
        <ThemeToggle />
      </div>

      {/* Centered Stage — Side presentation + Login card */}
      <div className="auth-stage">
        {/* Left column — Project presentation */}
        <aside className="auth-pitch">
          <div className="auth-brand-mark">
            <div className="auth-brand-icon-box">
              <CustomerServiceOutlined />
            </div>
            <div>
              <div className="auth-brand-name">HelpDesk</div>
              <div className="auth-brand-sub">Enterprise Support</div>
            </div>
          </div>

          <h1 className="auth-headline">
            Streamline your{" "}
            <span className="auth-headline-accent">IT support</span>{" "}
            operations
          </h1>
          <p className="auth-headline-desc">
            Manage incidents, track resolutions, and deliver exceptional
            support experiences from a single powerful platform built for
            modern support teams.
          </p>

          <ul className="auth-feature-list">
            {FEATURES.map((feature, i) => (
              <li key={i} className="auth-feature">
                <span className="auth-feature-icon">{feature.icon}</span>
                <span className="auth-feature-body">
                  <span className="auth-feature-title">{feature.title}</span>
                  <span className="auth-feature-desc">{feature.desc}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="auth-stats">
            {STATS.map((stat, i) => (
              <div key={i} className="auth-stat">
                <div className="auth-stat-value">{stat.value}</div>
                <div className="auth-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </aside>

        {/* Right column — Login card (positioned relative to the pitch) */}
        <div className="auth-card-col">
          <div className="auth-brand-mark auth-brand-mark--mobile">
            <div className="auth-brand-icon-box">
              <CustomerServiceOutlined />
            </div>
            <div>
              <div className="auth-brand-name">HelpDesk</div>
              <div className="auth-brand-sub">Enterprise Support</div>
            </div>
          </div>

          <div className="auth-card">
            <Outlet />
          </div>

          <p className="auth-legal">
            Protected with 256-bit encryption · © 2026 HelpDesk
          </p>
        </div>
      </div>
    </div>
  );
}
