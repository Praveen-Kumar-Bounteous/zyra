import { Routes, Route, Navigate } from "react-router-dom"

import AppSidebar from "./components/AppSidebar"
import Header from "./components/Header"
import { SidebarProvider, SidebarTrigger } from "./components/ui/sidebar"
import BoardPage from "./pages/BoardPage"
import ProjectSettings from "./pages/ProjectSettings"
import { PersistGate } from 'redux-persist/integration/react';
import { persistor } from '@/store/store';
import { useReminders } from './hooks/useReminders';
import { Toaster } from 'sonner';
import ComingSoon from "./pages/ComingSoon"


function App() {
  useReminders();
  return (
    <PersistGate loading={null} persistor={persistor}>
      <SidebarProvider>
        <div className="flex min-h-screen w-full flex-col fixed">
          <Toaster position="top-right" />
          <Header />

          <div className="flex flex-1">
            <AppSidebar />

            <main className="flex-1 overflow-y-auto bg-white p-6">
              <div className="mb-4">
                <SidebarTrigger className="p-2 hover:bg-slate-100 rounded-md cursor-pointer" />
              </div>

              <div className="max-w-7xl mx-auto">
                <Routes>
                  <Route path="/" element={<Navigate to="/board" />} />
                  <Route path="/board" element={<BoardPage />} />
                  <Route path="/backlog" element={<ComingSoon />} />
                  <Route path="/issues" element={<ComingSoon />} />
                  <Route path="/components" element={<ComingSoon />} />
                  <Route path="/pages" element={<ComingSoon />} />
                  <Route path="/people" element={<ComingSoon />} />
                  <Route path="/project/settings" element={<ProjectSettings />} />
                </Routes>
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    </PersistGate>
  )
}

export default App
