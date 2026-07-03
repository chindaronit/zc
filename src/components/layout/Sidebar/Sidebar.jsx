import { NavLink } from "react-router-dom";
import { useState } from "react";

import styles from "./Sidebar.module.css";

import {
    ChevronLeft,
    ChevronRight,
    Plus,
    MessageSquare,
    Clock3,
    CalendarClock,
    Boxes,
    FileCode2,
    Settings,
    ChevronRight as ArrowRight,
} from "lucide-react";

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside
            className={`${styles.sidebar} ${
                collapsed ? styles.collapsed : ""
            }`}
        >
            {/* Header */}

            <div className={styles.header}>
                {!collapsed && (
                    <div className={styles.logo}>
                        Zeroclaw
                    </div>
                )}

                <button
                    className={styles.collapseButton}
                    onClick={() => setCollapsed(!collapsed)}
                >
                    {collapsed ? (
                        <ChevronRight size={18} />
                    ) : (
                        <ChevronLeft size={18} />
                    )}
                </button>
            </div>

            {/* New Chat */}

            <NavLink
                to="/"
                className={({ isActive }) =>
                    `${styles.newChat} ${
                        isActive ? styles.active : ""
                    }`
                }
            >
                <Plus size={18} />

                {!collapsed && (
                    <span>New Chat</span>
                )}
            </NavLink>

            {!collapsed && (
                <>
                    {/* ---------------- Chat History ---------------- */}

                    <div className={styles.section}>

                        <div className={styles.sectionHeader}>
                            <span className={styles.title}>
                                Chat History
                            </span>
                        </div>

                        <NavLink
                            to="/chat/react-ui"
                            className={styles.item}
                        >
                            <MessageSquare size={16} />
                            <span>React UI</span>
                        </NavLink>

                        <NavLink
                            to="/chat/docker"
                            className={styles.item}
                        >
                            <MessageSquare size={16} />
                            <span>Docker Setup</span>
                        </NavLink>

                        <NavLink
                            to="/chat/rag"
                            className={styles.item}
                        >
                            <MessageSquare size={16} />
                            <span>Explain RAG Pipeline</span>
                        </NavLink>

                        <button className={styles.viewAll}>
                            <span>View all chats</span>

                            <ArrowRight size={15} />
                        </button>

                    </div>

                    {/* ---------------- Zeroclaw ---------------- */}

                    <div className={styles.section}>

                        <div className={styles.sectionHeader}>
                            <span className={styles.title}>
                                Zeroclaw Initiated
                            </span>
                        </div>

                        <NavLink
                            to="/chat/daily-summary"
                            className={styles.item}
                        >
                            <Clock3 size={16} />
                            <span>Daily Summary</span>
                        </NavLink>

                        <NavLink
                            to="/chat/reminder"
                            className={styles.item}
                        >
                            <Clock3 size={16} />
                            <span>Reminder: Backup DB</span>
                        </NavLink>

                        <button className={styles.viewAll}>
                            <span>View all</span>

                            <ArrowRight size={15} />
                        </button>

                    </div>

                    <div className={styles.divider} />
                </>
            )}

            {/* Navigation */}

            <nav className={styles.navigation}>

                <NavLink
                    to="/jobs"
                    className={({ isActive }) =>
                        `${styles.navItem} ${
                            isActive ? styles.active : ""
                        }`
                    }
                >
                    <CalendarClock size={18} />

                    {!collapsed && (
                        <span>Scheduled Jobs</span>
                    )}
                </NavLink>

                <NavLink
                    to="/skills"
                    className={({ isActive }) =>
                        `${styles.navItem} ${
                            isActive ? styles.active : ""
                        }`
                    }
                >
                    <Boxes size={18} />

                    {!collapsed && (
                        <span>Skill Hub</span>
                    )}
                </NavLink>

                <NavLink
                    to="/config"
                    className={({ isActive }) =>
                        `${styles.navItem} ${
                            isActive ? styles.active : ""
                        }`
                    }
                >
                    <FileCode2 size={18} />

                    {!collapsed && (
                        <span>Config</span>
                    )}
                </NavLink>

                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `${styles.navItem} ${
                            isActive ? styles.active : ""
                        }`
                    }
                >
                    <Settings size={18} />

                    {!collapsed && (
                        <span>Settings</span>
                    )}
                </NavLink>

            </nav>

            <div className={styles.spacer} />

            <div className={styles.divider} />

            {/* Status */}

            <div className={styles.status}>

                <span className={styles.dot} />

                {!collapsed && (
                    <div className={styles.statusText}>
                        <span className={styles.statusTitle}>
                            Connected
                        </span>

                        <span className={styles.statusSubtitle}>
                            Backend is reachable
                        </span>
                    </div>
                )}

            </div>

        </aside>
    );
}