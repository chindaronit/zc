import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, TextField } from "@mui/material";
import { Bot, IdCard, Fingerprint, ArrowRight } from "lucide-react";
import styles from "./AuthPage.module.css";

export default function AuthPage() {
    const [employeeId, setEmployeeId] = useState("");
    const [singleId, setSingleId] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const trimmedEmployee = employeeId.trim();
        const trimmedSingle = singleId.trim();

        if (!trimmedEmployee || !trimmedSingle) {
            setError("Please enter both Employee ID and Single ID");
            return;
        }

        localStorage.setItem(
            "dclaw_auth",
            JSON.stringify({
                employeeId: trimmedEmployee,
                singleId: trimmedSingle,
                authenticatedAt: Date.now(),
            })
        );

        navigate("/", { replace: true });
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.backdrop} />

            <div className={styles.card}>
                <div className={styles.iconGlow}>
                    <div className={styles.iconWrapper}>
                        <Bot size={40} className={styles.icon} />
                    </div>
                </div>

                <h1 className={styles.title}>D-Claw Agent</h1>
                <p className={styles.subtitle}>
                    Sign in to continue to your workspace
                </p>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <TextField
                        fullWidth
                        variant="outlined"
                        label="Employee ID"
                        placeholder="Enter your Employee ID"
                        value={employeeId}
                        onChange={(e) => {
                            setEmployeeId(e.target.value);
                            setError("");
                        }}
                        InputProps={{
                            startAdornment: (
                                <IdCard size={16} className={styles.inputIcon} />
                            ),
                        }}
                        className={styles.textField}
                    />

                    <TextField
                        fullWidth
                        variant="outlined"
                        label="Single ID"
                        placeholder="Enter your Single ID"
                        value={singleId}
                        onChange={(e) => {
                            setSingleId(e.target.value);
                            setError("");
                        }}
                        InputProps={{
                            startAdornment: (
                                <Fingerprint size={16} className={styles.inputIcon} />
                            ),
                        }}
                        className={styles.textField}
                    />

                    {error && <p className={styles.error}>{error}</p>}

                    <Button
                        type="submit"
                        variant="contained"
                        disableElevation
                        fullWidth
                        endIcon={<ArrowRight size={18} />}
                        className={styles.submitButton}
                    >
                        Continue
                    </Button>
                </form>

                <p className={styles.footnote}>
                    Your ID is stored locally on this device only
                </p>
            </div>
        </div>
    );
}