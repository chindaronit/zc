import { useMemo, useState } from "react";

import styles from "./SkillHubPage.module.css";

import { getHubSkills, getLocalSkills } from "./data";

import SkillTabs from "./SkillTabs";
import SkillCard from "./SkillCard";
import EmptyState from "./EmptyState";

export default function SkillHubPage() {

    const [activeTab, setActiveTab] = useState("hub");

    // TODO: Replace with API call later
    const hubSkills = useMemo(() => getHubSkills(), []);
    const localSkills = useMemo(() => getLocalSkills(), []);

    const skills =
        activeTab === "hub"
            ? hubSkills
            : localSkills;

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

                <div>

                    <h1 className={styles.heading}>
                        Skill Hub
                    </h1>

                    <p className={styles.subtitle}>
                        Install skills from the Hub or configure skills already
                        available on your local system.
                    </p>

                </div>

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