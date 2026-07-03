import styles from "./SkillHubPage.module.css";

export default function SkillTabs({
    activeTab,
    onTabChange,
}) {
    return (
        <div className={styles.tabsContainer}>
            <button
                type="button"
                className={`${styles.tab} ${
                    activeTab === "hub" ? styles.activeTab : ""
                }`}
                onClick={() => onTabChange("hub")}
            >
                Hub
            </button>

            <button
                type="button"
                className={`${styles.tab} ${
                    activeTab === "local" ? styles.activeTab : ""
                }`}
                onClick={() => onTabChange("local")}
            >
                Local
            </button>
        </div>
    );
}