import { useMemo, useState } from "react";
import styles from "./SkillHubPage.module.css";
import { getHubSkills, getLocalSkills } from "./components/data";
import SkillTabs from "./components/SkillTabs";
import SkillCard from "./components/SkillCard";
import EmptyState from "./components/EmptyState";
import { SectionHeader } from "@/components/common/SectionHeader";

export default function SkillHubPage() {
    const [activeTab, setActiveTab] = useState("hub");
    const hubSkills = useMemo(() => getHubSkills(), []);
    const localSkills = useMemo(() => getLocalSkills(), []);
    const skills = activeTab === "hub" ? hubSkills : localSkills;

    const handleInstall = (skill) => {
        console.log("Install:", skill.title);
    };

    const handleConfigure = (skill) => {
        console.log("Configure:", skill.title);
    };

    return (
        <div className={styles.page}>

            {/* ---------------- Header ---------------- */}
            <div className={styles.header}>
                <SectionHeader
                    title="Skill Hub"
                    description="Install skills from the Hub or configure skills already
                        available on your local system."
                />

                <SkillTabs
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                />
            </div>

            {/* ---------------- Content ---------------- */}
            {skills.length === 0 ? (
                <EmptyState
                    title={
                        activeTab === "hub"
                            ? "No Skills Available"
                            : "No Local Skills"
                    }
                    description={
                        activeTab === "hub"
                            ? "No skills are currently available."
                            : "Install a skill from the Hub to use it locally."
                    }
                    buttonText={
                        activeTab === "local"
                            ? "Browse Hub"
                            : null
                    }
                    onClick={() => setActiveTab("hub")}
                />
            ) : (
                <div className={styles.skillGrid}>
                    {skills.map((skill) => (
                        <SkillCard
                            key={skill.id}
                            title={skill.title}
                            description={skill.description}
                            version={skill.version}
                            author={skill.author}
                            updated={skill.updated}
                            installed={skill.installed}
                            local={activeTab === "local"}
                            onInstall={() => handleInstall(skill)}
                            onConfigure={() => handleConfigure(skill)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}