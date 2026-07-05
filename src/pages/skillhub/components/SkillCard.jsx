import { useEffect, useRef, useState } from "react";
import {
    Card,
    CardContent,
    CardActions,
    Typography,
    Button,
} from "@mui/material";

import styles from "../SkillHubPage.module.css";

export default function SkillCard({
    title,
    description,
    local,
    onInstall,
    onConfigure,
}) {
    const descriptionRef = useRef(null);

    const [expanded, setExpanded] = useState(false);
    const [overflow, setOverflow] = useState(false);

    useEffect(() => {
        const element = descriptionRef.current;
        if (!element) return;

        setOverflow(element.scrollHeight > element.clientHeight);
    }, [description]);

    const handleAction = () => {
        local ? onConfigure?.() : onInstall?.();
    };

    return (
        <Card className={styles.card}>
            <CardContent className={styles.content}>
                <Typography component="h3" className={styles.title}>
                    {title}
                </Typography>

                <Typography ref={descriptionRef} className={`${styles.description} ${ expanded ? styles.expanded : "" }`}>
                    {description}
                </Typography>

                {overflow && (
                    <button
                        className={styles.moreButton}
                        onClick={() => setExpanded((v) => !v)}
                    >
                        {expanded ? "Show less" : "... More"}
                    </button>
                )}
            </CardContent>

            <CardActions className={styles.actions}>
                <Button
                    variant="contained"
                    onClick={handleAction}
                    disableElevation
                >
                    {local ? "Configure" : "Install"}
                </Button>
            </CardActions>
        </Card>
    );
}