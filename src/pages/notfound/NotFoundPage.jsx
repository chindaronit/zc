import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import { Bot, Home, ArrowLeft } from "lucide-react";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <div className={styles.wrapper}>
            <div className={styles.iconGlow}>
                <div className={styles.iconWrapper}>
                    <Bot size={40} className={styles.icon} />
                </div>
            </div>

            <h1 className={styles.code}>404</h1>
            <h2 className={styles.title}>Page not found</h2>
            <p className={styles.subtitle}>
                The page you're looking for doesn't exist or may have been moved.
            </p>

            <div className={styles.actions}>
                <Button
                    variant="outlined"
                    startIcon={<ArrowLeft size={16} />}
                    onClick={() => navigate(-1)}
                    className={styles.secondaryButton}
                >
                    Go back
                </Button>

                <Button
                    variant="contained"
                    disableElevation
                    startIcon={<Home size={16} />}
                    onClick={() => navigate("/", { replace: true })}
                    className={styles.primaryButton}
                >
                    Back to home
                </Button>
            </div>
        </div>
    );
}