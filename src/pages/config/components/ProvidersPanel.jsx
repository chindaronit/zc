import { useState } from "react";

import {
    Box,
    Card,
    CardActionArea,
    CardContent,
    Button,
    Grid,
    IconButton,
    InputAdornment,
    MenuItem,
    Radio,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import {
    Key,
    Link as LinkIcon,
    Eye,
    EyeOff,
    Save,
    RotateCcw,
} from "lucide-react";

import styles from "../ConfigPage.module.css";

const DEFAULT_PROVIDER_OPTIONS = [
    { value: "", label: "Not set" },
    { value: "openai", label: "OpenAI" },
    { value: "anthropic", label: "Anthropic" },
    { value: "azure", label: "Azure OpenAI" },
    { value: "custom", label: "Custom" },
];

function ProviderCard({
    title,
    description,
    selected,
    onClick,
}) {
    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 3,
                border: selected
                    ? "2px solid #22c55e"
                    : "1px solid #e5e7eb",

                backgroundColor: selected
                    ? "#f0fdf4"
                    : "#ffffff",

                transition:
                    "border-color .2s ease, box-shadow .2s ease, transform .2s ease",

                "&:hover": {
                    borderColor: "#22c55e",
                    boxShadow: "0 8px 20px rgba(15,23,42,.06)",
                    transform: "translateY(-2px)",
                },
            }}
        >
            <CardActionArea
                onClick={onClick}
                sx={{
                    borderRadius: 3,
                }}
            >
                <CardContent
                    sx={{
                        p: 2.25,
                    }}
                >
                    <Stack
                        direction="row"
                        spacing={1.5}
                        alignItems="flex-start"
                    >
                        <Radio
                            checked={selected}
                            disableRipple
                            sx={{
                                mt: -0.4,
                                p: 0,
                                color: "#d0d5dd",
                                "&.Mui-checked": {
                                    color: "#22c55e",
                                },
                            }}
                        />

                        <Stack spacing={0.5}>
                            <Typography
                                sx={{
                                    fontSize: 16,
                                    fontWeight: 600,
                                    color: "#111827",
                                    fontFamily: "inherit",
                                }}
                            >
                                {title}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 13.5,
                                    lineHeight: 1.5,
                                    color: "#667085",
                                    fontFamily: "inherit",
                                }}
                            >
                                {description}
                            </Typography>
                        </Stack>
                    </Stack>
                </CardContent>
            </CardActionArea>
        </Card>
    );
}

function ProviderForm({
    provider,
    values,
    onChange,
    onSave,
    onReset,
}) {

    const [showApiKey, setShowApiKey] = useState(false);

    if (!provider) {
        return null;
    }

    return (
        <Card
            elevation={0}
            className={styles.providerForm}
        >
            <CardContent>

                <Typography
                    className={styles.editingLabel}
                >
                    Editing{" "}
                    <span className={styles.editingLabelName}>
                        {provider.title}
                    </span>
                </Typography>

                <Stack spacing={2.5} sx={{ mt: 2.5 }}>

                    <Box>
                        <Typography className={styles.fieldLabelWithIcon}>
                            <Key size={15} strokeWidth={2} />
                            API Key
                        </Typography>

                        <TextField
                            fullWidth
                            type={showApiKey ? "text" : "password"}
                            placeholder="sk-..."
                            value={values.apiKey ?? ""}
                            onChange={(event) =>
                                onChange("apiKey", event.target.value)
                            }
                            className={styles.monoField}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            edge="end"
                                            size="small"
                                            onClick={() =>
                                                setShowApiKey((prev) => !prev)
                                            }
                                            aria-label={
                                                showApiKey
                                                    ? "Hide API key"
                                                    : "Show API key"
                                            }
                                        >
                                            {showApiKey
                                                ? <EyeOff size={18} />
                                                : <Eye size={18} />
                                            }
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Box>

                    <Box>
                        <Typography className={styles.fieldLabelWithIcon}>
                            <LinkIcon size={15} strokeWidth={2} />
                            API URL
                        </Typography>

                        <TextField
                            fullWidth
                            placeholder="https://api.example.com/v1"
                            value={values.apiUrl ?? ""}
                            onChange={(event) =>
                                onChange("apiUrl", event.target.value)
                            }
                        />
                    </Box>

                    <Box>
                        <Typography className={styles.fieldLabel}>
                            Default Provider (optional)
                        </Typography>

                        <TextField
                            fullWidth
                            select
                            value={values.defaultProvider ?? ""}
                            onChange={(event) =>
                                onChange("defaultProvider", event.target.value)
                            }
                            SelectProps={{ displayEmpty: true }}
                        >
                            {DEFAULT_PROVIDER_OPTIONS.map((option) => (
                                <MenuItem
                                    key={option.value || "not-set"}
                                    value={option.value}
                                >
                                    {option.label}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Box>

                    <Box>
                        <Typography className={styles.fieldLabel}>
                            Default Model (optional)
                        </Typography>

                        <TextField
                            fullWidth
                            placeholder="e.g. gpt-4o-mini"
                            value={values.defaultModel ?? ""}
                            onChange={(event) =>
                                onChange("defaultModel", event.target.value)
                            }
                        />

                        <Typography className={styles.fieldHelperText}>
                            Model to use by default for this provider
                        </Typography>
                    </Box>

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >

                        <Button
                            variant="contained"
                            color="success"
                            startIcon={<Save size={18} />}
                            onClick={onSave}
                            className={styles.applyButton}
                        >
                            Save &amp; apply to config.toml
                        </Button>

                        <Button
                            variant="text"
                            color="inherit"
                            startIcon={<RotateCcw size={16} />}
                            onClick={onReset}
                            className={styles.plainButton}
                        >
                            Reset
                        </Button>

                    </Stack>

                </Stack>

            </CardContent>

        </Card>
    );
}

export default function ProvidersPanel({
    providers,
    selectedProvider,
    onProviderSelect,
    values,
    onFieldChange,
    onSave,
    onReset,
}) {

    return (
        <div className={styles.providersPanel}>
            <Grid
                container
                spacing={2}
                sx={{ mt: 1 }}
            >
                {providers.map((provider) => (

                    <Grid
                        item
                        xs={12}
                        sm={6}
                        md={4}
                        key={provider.id}
                    >
                        <ProviderCard
                            title={provider.title}
                            description={provider.description}
                            selected={selectedProvider?.id === provider.id}
                            onClick={() => onProviderSelect(provider)}
                        />
                    </Grid>

                ))}
            </Grid>

            <ProviderForm
                provider={selectedProvider}
                values={values}
                onChange={onFieldChange}
                onSave={onSave}
                onReset={onReset}
            />

        </div>

    );

}
