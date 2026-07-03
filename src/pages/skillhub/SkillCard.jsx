import styles from "./SkillHubPage.module.css";

export default function SkillCard({
    title,
    description,
    version,
    author,
    updated,
    installed,
    local,
    onInstall,
    onConfigure,
}) {

    const handleAction = () => {
        if (local) {
            onConfigure?.();
        } else {
            onInstall?.();
        }
    };

    return (
        <div className={styles.skillCard}>

            <div className={styles.skillHeader}>

                <div className={styles.skillTitleContainer}>

                    <h3 className={styles.skillTitle}>
                        {title}
                    </h3>

                    <span className={styles.skillVersion}>
                        v{version}
                    </span>

                </div>

                {installed && (
                    <span className={styles.installedBadge}>
                        Installed
                    </span>
                )}

            </div>

            <p className={styles.skillDescription}>
                {description}
            </p>

            <div className={styles.skillMeta}>

                <span>
                    {author}
                </span>

                <span className={styles.separator}>
                    •
                </span>

                <span>
                    {updated}
                </span>

            </div>

            <div className={styles.skillFooter}>

                {!local && installed ? (
                    <button
                        className={styles.secondaryButton}
                        disabled
                    >
                        Installed
                    </button>
                ) : (
                    <button
                        className={styles.primaryButton}
                        onClick={handleAction}
                    >
                        {local ? "Configure" : "Install"}
                    </button>
                )}

            </div>

        </div>
    );
}