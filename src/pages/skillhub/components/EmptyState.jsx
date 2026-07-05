import styles from "../SkillHubPage.module.css";

export default function EmptyState({
    title,
    description,
    buttonText,
    onClick,
}) {
    return (
        <div className={styles.emptyState}>

            <div className={styles.emptyIllustration}>
                📦
            </div>

            <h2 className={styles.emptyTitle}>
                {title}
            </h2>

            <p className={styles.emptyDescription}>
                {description}
            </p>

            {buttonText && (
                <button
                    className={styles.primaryButton}
                    onClick={onClick}
                >
                    {buttonText}
                </button>
            )}

        </div>
    );
}