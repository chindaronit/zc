import { createBrowserRouter } from "react-router-dom";

import MainLayout from "@/components/layout/MainLayout/MainLayout";

import ChatPage from "@/pages/chat/ChatPage";
import CronPage from "@/pages/cron/CronPage";
import SkillHubPage from "@/pages/skillhub/SkillHubPage";
import ConfigPage from "@/pages/config/ConfigPage";
import SettingsPage from "@/pages/settings/SettingsPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,

        children: [
            {
                index: true,
                element: <ChatPage />,
            },

            {
                path: "jobs",
                element: <CronPage />,
            },

            {
                path: "skills",
                element: <SkillHubPage />,
            },

            {
                path: "config",
                element: <ConfigPage />,
            },

            {
                path: "settings",
                element: <SettingsPage />,
            },
        ],
    },
]);

export default router;