"use client";

import React, { useState, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { OnboardingTour } from "@/components/OnboardingTour";

export const dynamic = "force-dynamic";

function DashboardContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkOnboarding = async () => {
      try {
        const res = await fetch("/api/usuario");
        if (res.ok) {
          const user = await res.json();
          if (!user.onboardingCompletado) {
            setShowOnboarding(true);
          }
        }
      } catch (error) {
        console.error("Error checking onboarding:", error);
      }
    };

    checkOnboarding();
  }, []);

  if (!mounted) {
    return (
      <div className="h-screen flex flex-col overflow-hidden bg-white dark:bg-slate-950">
        <div className="flex-1" />
      </div>
    );
  }

  return (
    <>
      <div className="h-screen flex flex-col overflow-hidden">
        {/* TopBar */}
        <TopBar
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          userName="Thalía Salgado"
          userInitials="TS"
        />

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          {/* Main content */}
          <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-slate-900">
            <div className="max-w-7xl mx-auto p-6" data-tour="dashboard">
              {children}
            </div>
          </main>
        </div>
      </div>

      {/* Onboarding Tour */}
      {showOnboarding && (
        <OnboardingTour onComplete={() => setShowOnboarding(false)} />
      )}
    </>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <DashboardContent>{children}</DashboardContent>
    </ThemeProvider>
  );
}
