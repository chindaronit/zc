import {
    Alert,
    AlertTitle,
    Snackbar,
} from "@mui/material";

export function AppSnackbar({
    open,
    severity = "success",
    title,
    description,
    autoHideDuration = 4000,
    anchorOrigin = {
        vertical: "bottom",
        horizontal: "right",
    },
    onClose,
}) {

    const handleClose = (_, reason) => {
        if (reason === "clickaway") {
            return;
        }

        onClose?.();
    };

    return (
        <Snackbar
            open={open}
            autoHideDuration={autoHideDuration}
            onClose={handleClose}
            anchorOrigin={anchorOrigin}
        >
            <Alert
                onClose={handleClose}
                severity={severity}
                variant="filled"
                elevation={6}
                sx={{
                    minWidth: 360,
                    borderRadius: 2,
                    alignItems: "flex-start",

                    "& .MuiAlert-message": {
                        width: "100%",
                    },

                    "& .MuiAlertTitle-root": {
                        fontWeight: 600,
                        fontSize: 15,
                        mb: 0.5,
                    },
                }}
            >
                {title && (
                    <AlertTitle>
                        {title}
                    </AlertTitle>
                )}

                {description}
            </Alert>
        </Snackbar>
    );
}
