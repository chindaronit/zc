import { Bot, ArrowRight, MessageSquare, Sparkles } from "lucide-react";
import { Button } from "@mui/material";
import styles from "./ChatPage.module.css";

export default function ChatPage() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.iconGlow}>
                <div className={styles.iconWrapper}>
                    <Bot size={44} className={styles.icon} />
                </div>
            </div>

            <div className={styles.badge}>
                <Sparkles size={14} />
                <span>Personal Assistant</span>
            </div>

            <h1 className={styles.title}>D-Claw Agent</h1>

            <p className={styles.subtitle}>
                Welcome, how can I help you today?
            </p>

            <Button
                variant="contained"
                disableElevation
                startIcon={<MessageSquare size={18} />}
                endIcon={<ArrowRight size={18} />}
                className={styles.startButton}
            >
                Start the chat
            </Button>
        </div>
    );
}