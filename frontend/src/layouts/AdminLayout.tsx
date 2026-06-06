import {
  useState,
} from "react";

import {
  Outlet,
} from "react-router-dom";

import AppHeader from "@/shared/components/layout/AppHeader";
import AppSidebar from "@/shared/components/layout/AppSidebar";

import { adminRoutes } from "@/routes/adminRoutes";

const AdminLayout = () => {

  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);

  return (
    <div className="h-screen flex bg-[#f6faf9] overflow-hidden">

      <AppSidebar
        title="Clinica Nova"
        subtitle="Gestion asistencial"
        routes={adminRoutes}
        open={sidebarOpen}
        onClose={() =>
          setSidebarOpen(false)
        }
      />

      <div className="flex-1 flex flex-col overflow-hidden">

        <AppHeader
          title="Panel Administrativo"
          subtitle="Gestión hospitalaria y monitoreo general"
          onMenuClick={() =>
            setSidebarOpen(true)
          }
        />

        <main
          className="
            flex-1
            overflow-auto
            p-4
            md:p-6
            bg-[radial-gradient(circle_at_top_right,#d1fae5_0,transparent_32%),linear-gradient(180deg,#f8fafc_0%,#eef7f4_100%)]
          "
        >
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default AdminLayout;
