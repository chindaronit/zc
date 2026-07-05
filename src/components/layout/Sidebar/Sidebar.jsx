import { NavLink } from "react-router-dom";
import { useState } from "react";
import styles from "./Sidebar.module.css";
import Settings from "@/pages/settings/Settings";

import {
  ChevronLeft,
  ChevronRight,
  Plus,
  MessageSquare,
  CalendarClock,
  Boxes,
  FileCode2,
  Settings as SettingsIcon,
  Astroid,
} from "lucide-react";

const navItems = [
  { to: "/cron", icon: CalendarClock, label: "Scheduled Jobs" },
  { to: "/hub", icon: Boxes, label: "Skill Hub" },
  { to: "/config", icon: FileCode2, label: "Config" },
];

const chatHistory = [
  { id: "react-ui", label: "React UI" },
  { id: "docker", label: "Docker Setup" },
  { id: "rag", label: "Explain RAG Pipeline" },
  { id: "react-ui", label: "React UI" },
  { id: "docker", label: "Docker Setup" },
  { id: "rag", label: "Explain RAG Pipeline" },
  { id: "react-ui", label: "React UI" },
  { id: "docker", label: "Docker Setup" },
  { id: "rag", label: "Explain RAG Pipeline" },
  { id: "react-ui", label: "React UI" },
  { id: "docker", label: "Docker Setup" },
  { id: "rag", label: "Explain RAG Pipeline" },
  { id: "react-ui", label: "React UI" },
  { id: "docker", label: "Docker Setup" },
  { id: "rag", label: "Explain RAG Pipeline" },
  { id: "react-ui", label: "React UI" },
  { id: "docker", label: "Docker Setup" },
  { id: "rag", label: "Explain RAG Pipeline" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}>
      {/* Header */}
      <div className={styles.header}>
        {!collapsed && <div className={styles.logo}>D-CLAW</div>}

        <button
          className={styles.collapseButton}
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* New Chat */}
      <NavLink
        to="/"
        className={({ isActive }) =>
          `${styles.newChat} ${isActive ? styles.active : ""}`
        }
      >
        <Plus size={18} /> {!collapsed && <span>New Chat</span>}
      </NavLink>

      {!collapsed && (
        <>
          {/* ---------------- Chat History ---------------- */}
          {chatHistory.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <span className={styles.title}>Recent Chats</span>
              </div>

              <div className={styles.chatList}>
                {chatHistory.map(({ id, label }, index) => (
                  <NavLink
                    key={`${id}-${index}`}
                    to={`/chat/${id}`}
                    className={styles.item}
                  >
                    <MessageSquare size={16} />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          )}

          {/* ---------------- D-claw ---------------- */}

          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.title}>D-claw Initiated</span>
            </div>

            <NavLink to="/chat/daily-summary" className={styles.item}>
              <Astroid size={16} />
              <span>Notifications</span>
            </NavLink>
          </div>

          <div className={styles.divider} />
        </>
      )}

      {/* Navigation */}
      <nav className={styles.navigation}>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ""}`
            }
          >
            <Icon size={18} />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}

        <button
            type="button"
            className={styles.navItem}
            onClick={() => setSettingsOpen(true)}
        >
            <SettingsIcon size={18} />
            {!collapsed && <span>Settings</span>}
        </button>

      </nav>

      <div className={styles.spacer} />
      <div className={styles.divider} />

      {/* Status */}
      <div className={styles.status}>
        <span className={styles.dot} />

        {!collapsed && (
          <div className={styles.statusText}>
            <span className={styles.statusTitle}>Connected</span>

            <span className={styles.statusSubtitle}>Backend is reachable</span>
          </div>
        )}
      </div>

      <Settings open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </aside>
  );
}
