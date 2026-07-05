import {
    Stack,
    Typography,
} from "@mui/material";

import "@/styles/index.css";

export function SectionHeader({
    title,
    description,
    action = null,
}) {
    return (
        <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="flex-start"
            className="sectionHeader"
        >
            <div>
                <Typography
                    variant="h6"
                    className="sectionTitle"
                >
                    {title}
                </Typography>

                {description && (
                    <Typography
                        variant="body2"
                        className="sectionDescription"
                    >
                        {description}
                    </Typography>
                )}
            </div>

            {action && (
                <div className="sectionAction">
                    {action}
                </div>
            )}
        </Stack>
    );
}