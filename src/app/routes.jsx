import { createBrowserRouter, Navigate } from "react-router-dom";

import MainLayout from "@/components/layout/MainLayout/MainLayout";
import PublicRoute from "@/app/PublicRoute";
import ProtectedRoute from "@/app/ProtectedRoute";
import AuthPage from "@/pages/auth/AuthPage";
import ChatPage from "@/pages/chat/ChatPage";
import CronPage from "@/pages/cron/CronPage";
import SkillHubPage from "@/pages/skillhub/SkillHubPage";
import ConfigPage from "@/pages/config/ConfigPage";
import NotFoundPage from "@/pages/notfound/NotFoundPage";

const router = createBrowserRouter([
    {
        path: "/auth",
        element: <PublicRoute />,
        children: [{ index: true, element: <AuthPage /> }],
    },
    {
        path: "/",
        element: <ProtectedRoute />,
        children: [
            {
                path: "/",
                element: <MainLayout />,
                children: [
                    { index: true, element: <ChatPage /> },
                    { path: "chat/:chatId", element: <ChatPage /> },
                    { path: "cron", element: <CronPage /> },
                    { path: "hub", element: <SkillHubPage /> },
                    { path: "config", element: <ConfigPage /> },
                    { path: "*", element: <NotFoundPage /> },
                ],
            },
        ],
    },
    {
        path: "*",
        element: <NotFoundPage />,
    },
]);

export default router;