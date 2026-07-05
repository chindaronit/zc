import { useState } from "react";
import { Dialog, Select, MenuItem, Button } from "@mui/material";
import {
    X,
    Settings as SettingsIcon,
    Info,
    Headset,
    BookText,
    Bug,
    Lightbulb,
    ExternalLink,
} from "lucide-react";
import styles from "./Settings.module.css";

const DOCS_URL = "https://your-dclaw-docs-url.com";
const SETTINGS_KEY = "dclaw_settings";

const NAV_ITEMS = [
    { id: "general", label: "General", icon: SettingsIcon },
    { id: "about", label: "About", icon: Info },
    { id: "contact", label: "Contact", icon: Headset },
];

function loadSettings() {
    try {
        const raw = localStorage.getItem(SETTINGS_KEY);
        return raw
            ? JSON.parse(raw)
            : { appearance: "System", gatewayPort: "8080" };
    } catch {
        return { appearance: "System", gatewayPort: "8080" };
    }
}

export default function Settings({ open, onClose }) {
    const [activeTab, setActiveTab] = useState("general");

    const [savedSettings, setSavedSettings] = useState(loadSettings);
    const [appearance, setAppearance] = useState(savedSettings.appearance);
    const [gatewayPort, setGatewayPort] = useState(savedSettings.gatewayPort);

    const isPortValid =
        gatewayPort !== "" &&
        Number(gatewayPort) >= 1 &&
        Number(gatewayPort) <= 65535;

    const isDirty =
        (appearance !== savedSettings.appearance ||
            gatewayPort !== savedSettings.gatewayPort) &&
        isPortValid;

    const handleApply = () => {
        const updated = { ...savedSettings, appearance, gatewayPort };
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
        setSavedSettings(updated);
    };

    const handleCancel = () => {
        setAppearance(savedSettings.appearance);
        setGatewayPort(savedSettings.gatewayPort);
    };

    const handleClose = () => {
        setAppearance(savedSettings.appearance);
        setGatewayPort(savedSettings.gatewayPort);
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="md"
            fullWidth
            slotProps={{
                paper: {
                    sx: {
                        background: "#212121",
                        borderRadius: "16px",
                        maxHeight: "520px",
                        display: "flex",
                        flexDirection: "column",
                    },
                },
            }}
        >
            <div className={styles.container}>
                {/* Sidebar */}
                <div className={styles.sidebar}>
                    <button className={styles.closeButton} onClick={handleClose}>
                        <X size={18} />
                    </button>

                    <nav className={styles.nav}>
                        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
                            <button
                                key={id}
                                className={`${styles.navItem} ${
                                    activeTab === id ? styles.navItemActive : ""
                                }`}
                                onClick={() => setActiveTab(id)}
                            >
                                <Icon size={17} />
                                <span>{label}</span>
                            </button>
                        ))}

                        <button
                            className={styles.navItem}
                            onClick={() =>
                                window.open(DOCS_URL, "_blank", "noopener,noreferrer")
                            }
                        >
                            <BookText size={17} />
                            <span>Documentation</span>
                            <ExternalLink size={13} className={styles.navExternalIcon} />
                        </button>
                    </nav>
                </div>

                {/* Content + footer */}
                <div className={styles.contentWrapper}>
                    <div className={styles.content}>
                        {activeTab === "general" && (
                        <GeneralTab
                            appearance={appearance}
                            setAppearance={setAppearance}
                            gatewayPort={gatewayPort}
                            setGatewayPort={setGatewayPort}
                        />
                    )}
                    {activeTab === "about" && <AboutTab />}
                    {activeTab === "contact" && <ContactTab />}
                    </div>

                    {isDirty && (
                        <div className={styles.applyBar}>
                            <span className={styles.applyText}>
                                You have unsaved changes
                            </span>

                            <div className={styles.applyActions}>
                                <Button
                                    onClick={handleCancel}
                                    className={styles.cancelButton}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleApply}
                                    variant="contained"
                                    disableElevation
                                    className={styles.applyButton}
                                >
                                    Apply
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Dialog>
    );
}

import { TextField } from "@mui/material";

const GeneralTab = ({ appearance, setAppearance, gatewayPort, setGatewayPort }) => {
    const [portError, setPortError] = useState("");

    const handlePortChange = (e) => {
        const value = e.target.value;

        // allow only digits, empty string while typing
        if (value !== "" && !/^\d+$/.test(value)) {
            return;
        }

        setGatewayPort(value);

        if (value === "") {
            setPortError("Port is required");
        } else {
            const num = Number(value);
            if (num < 1 || num > 65535) {
                setPortError("Port must be between 1 and 65535");
            } else {
                setPortError("");
            }
        }
    };

    return (
        <>
            <h2 className={styles.heading}>General</h2>
            <div className={styles.divider} />

            <div className={styles.row}>
                <span className={styles.rowLabel}>Appearance</span>
                <Select
                    value={appearance}
                    onChange={(e) => setAppearance(e.target.value)}
                    variant="standard"
                    disableUnderline
                    className={styles.select}
                    MenuProps={{
                        PaperProps: { className: styles.menuPaper },
                    }}
                >
                    <MenuItem value="System">System</MenuItem>
                    <MenuItem value="Light">Light</MenuItem>
                    <MenuItem value="Dark">Dark</MenuItem>
                </Select>
            </div>

            <div className={styles.divider} />

            <div className={styles.row}>
                <span className={styles.rowLabel}>Gateway port</span>
                <TextField
                    value={gatewayPort}
                    onChange={handlePortChange}
                    variant="standard"
                    placeholder="e.g. 8080"
                    error={Boolean(portError)}
                    helperText={portError}
                    className={styles.portInput}
                    InputProps={{ disableUnderline: false }}
                    inputProps={{
                        inputMode: "numeric",
                        maxLength: 5,
                    }}
                />
            </div>

            <div className={styles.divider} />
        </>
    );
};

const AboutTab = () => {
    return (
        <>
            <h2 className={styles.heading}>About</h2>
            <div className={styles.divider} />

            <div className={styles.row}>
                <span className={styles.rowLabel}>Software</span>
                <div className={styles.rowText}>
                    <span>D-Claw</span>
                </div>
            </div>

            <div className={styles.divider} />

            <div className={styles.row}>
                <span className={styles.rowLabel}>Build Type</span>
                <div className={styles.rowText}>
                    <span>Release</span>
                </div>
            </div>

            <div className={styles.divider} />

            <div className={styles.row}>
                <span className={styles.rowLabel}>Release Type</span>
                <div className={styles.rowText}>
                    <span>Beta</span>
                </div>
            </div>

            <div className={styles.divider} />

            <div className={styles.row}>
                <span className={styles.rowLabel}>Version</span>
                <div className={styles.rowText}>
                    <span>v1.0.0</span>
                </div>
            </div>

            <div className={styles.divider} />

            <div className={styles.row}>
                <span className={styles.rowLabel}>Copyright</span>
                <div className={styles.rowText}>
                    <span>Samsung</span>
                </div>
            </div>

            <div className={styles.divider} />
        </>
    );
};

const GITHUB_ISSUES_URL = "https://github.com/your-org/your-repo/issues/new";

const CONTACT_OPTIONS = [
    {
        id: "bug",
        label: "Report a bug",
        description: "Let us know if something isn't working as expected.",
        icon: Bug,
        url: `${GITHUB_ISSUES_URL}?template=bug_report.md`,
    },
    {
        id: "feature",
        label: "Request a feature",
        description: "Suggest an idea or improvement for D-Claw.",
        icon: Lightbulb,
        url: `${GITHUB_ISSUES_URL}?template=feature_request.md`,
    },
];

const ContactTab = () => {
    const handleOpen = (url) => {
        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <>
            <h2 className={styles.heading}>Contact</h2>
            <div className={styles.contactList}>
                {CONTACT_OPTIONS.map(({ id, label, description, icon: Icon, url }) => (
                    <button
                        key={id}
                        type="button"
                        className={styles.contactCard}
                        onClick={() => handleOpen(url)}
                    >
                        <div className={styles.contactIconWrapper}>
                            <Icon size={18} />
                        </div>

                        <div className={styles.contactText}>
                            <span className={styles.contactTitle}>{label}</span>
                            <span className={styles.contactDescription}>
                                {description}
                            </span>
                        </div>

                        <ExternalLink size={15} className={styles.contactArrow} />
                    </button>
                ))}
            </div>
        </>
    );
};