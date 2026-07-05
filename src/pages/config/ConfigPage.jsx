import { useState } from "react";
import { Tab, Tabs } from "@mui/material";
import { FileCode2, Server } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { AppSnackbar } from "@/components/common/AppSnackbar";
import ProvidersPanel from "./components/ProvidersPanel";
import TomlEditor from "./components/TomlEditor";
import { readTomlSection, upsertTomlSection } from "./components/tomlUtils";
import styles from "./ConfigPage.module.css";
import { DEFAULT_TOML } from "./components/data";
import { PROVIDERS } from "./components/data";

function emptyProviderValues() {
  return {
    apiKey: "",
    apiUrl: "",
    defaultProvider: "",
    defaultModel: "",
  };
}

export default function ConfigPage() {
  const [tab, setTab] = useState(0);
  const [toml, setToml] = useState(DEFAULT_TOML);
  const [savedToml, setSavedToml] = useState(DEFAULT_TOML);
  const [selectedProvider, setSelectedProvider] = useState(PROVIDERS[0]);

  const [providerValues, setProviderValues] = useState(() => {
    const initial = {};

    PROVIDERS.forEach((provider) => {
      const section = readTomlSection(DEFAULT_TOML, provider.section);

      initial[provider.id] = {
        apiKey: section.api_key ?? "",
        apiUrl: section.api_url ?? "",
        defaultProvider: section.default_provider ?? "",
        defaultModel: section.default_model ?? "",
      };
    });

    return initial;
  });

  const [savedProviderValues, setSavedProviderValues] = useState(providerValues);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    title: "",
    description: "",
  });

  const showSnackbar = (severity, title, description) => {
    setSnackbar({ open: true, severity, title, description });
  };

  const currentValues =
    providerValues[selectedProvider?.id] ?? emptyProviderValues();

  const handleFieldChange = (key, value) => {
    setProviderValues((previous) => ({
      ...previous,
      [selectedProvider.id]: {
        ...(previous[selectedProvider.id] ?? emptyProviderValues()),
        [key]: value,
      },
    }));
  };

  const handleEditorSave = () => {
    setSavedToml(toml);

    // Re-sync provider panels with whatever now lives in the file,
    // in case the person hand-edited a provider's section directly.
    const resynced = {};
    PROVIDERS.forEach((provider) => {
      const section = readTomlSection(toml, provider.section);
      resynced[provider.id] = {
        apiKey: section.api_key ?? "",
        apiUrl: section.api_url ?? "",
        defaultProvider: section.default_provider ?? "",
        defaultModel: section.default_model ?? "",
      };
    });

    setProviderValues(resynced);
    setSavedProviderValues(resynced);

    showSnackbar(
      "success",
      "Configuration Saved",
      "Please restart the D-Claw from system tray for changes to take effect.",
    );
  };

  const handleEditorReset = () => {
    setToml(savedToml);

    showSnackbar(
      "info",
      "Changes Reverted",
      "config.toml has been restored to the last saved version.",
    );
  };

  const handleProviderSave = () => {
    const values = providerValues[selectedProvider.id] ?? emptyProviderValues();

    const nextToml = upsertTomlSection(toml, selectedProvider.section, {
      api_key: values.apiKey,
      api_url: values.apiUrl,
      default_provider: values.defaultProvider,
      default_model: values.defaultModel,
    });

    setToml(nextToml);
    setSavedToml(nextToml);

    setSavedProviderValues((previous) => ({
      ...previous,
      [selectedProvider.id]: values,
    }));

    showSnackbar(
      "success",
      "Provider Saved",
      `${selectedProvider.title} has been applied to config.toml.`,
    );
  };

  const handleProviderReset = () => {
    setProviderValues((previous) => ({
      ...previous,
      [selectedProvider.id]:
        savedProviderValues[selectedProvider.id] ?? emptyProviderValues(),
    }));

    showSnackbar(
      "info",
      "Provider Reset",
      `${selectedProvider.title} values have been restored.`,
    );
  };

  return (
    <div className={styles.page}>
      <SectionHeader
        title="Configuration"
        description="Edit your ZeroClaw configuration or manage providers."
      />

      <Tabs
        value={tab}
        onChange={(_, value) => setTab(value)}
        className={styles.tabs}
      >
        <Tab
          icon={<FileCode2 size={17} />}
          iconPosition="start"
          label="Config Editor"
        />
        <Tab
          icon={<Server size={17} />}
          iconPosition="start"
          label="Providers"
        />
      </Tabs>

      {tab === 0 && (
        <TomlEditor
          value={toml}
          onChange={setToml}
          fileName="config.toml"
          onSave={handleEditorSave}
          onReset={handleEditorReset}
        />
      )}

      {tab === 1 && (
        <ProvidersPanel
          providers={PROVIDERS}
          selectedProvider={selectedProvider}
          onProviderSelect={setSelectedProvider}
          values={currentValues}
          onFieldChange={handleFieldChange}
          onSave={handleProviderSave}
          onReset={handleProviderReset}
        />
      )}

      <AppSnackbar
        open={snackbar.open}
        severity={snackbar.severity}
        title={snackbar.title}
        description={snackbar.description}
        onClose={() =>
          setSnackbar((previous) => ({ ...previous, open: false }))
        }
      />
    </div>
  );
}
