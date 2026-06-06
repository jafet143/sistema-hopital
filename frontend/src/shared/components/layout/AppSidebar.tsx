import {
  faHeartPulse,
  faRightFromBracket,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useAuthStore } from "@/modules/auth/store/authStore";

import type { SidebarRoute } from "@/shared/types/sidebarRoute";

import AppSidebarItem from "./AppSidebarItem";
import AppSidebarDropdown from "./AppSidebarDropdown";

type Props = {
  title: string;
  subtitle: string;
  routes: SidebarRoute[];
  open: boolean;
  onClose: () => void;
};

const AppSidebar = ({
  title,
  subtitle,
  routes,
  open,
  onClose,
}: Props) => {

  const logout =
    useAuthStore(
      (state) => state.logout
    );

  const hasPermission =
    useAuthStore(
      (state) =>
        state.hasPermission
    );

  const canAccessRoute = (
    permissions?: string[]
  ) => {

    if (
      !permissions ||
      permissions.length === 0
    ) {
      return true;
    }

    return permissions.every(
      (permission) =>
        hasPermission(permission)
    );
  };

  return (
    <>
      <div
        onClick={onClose}
        className={`
          fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity

          ${
            open
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      />

      <aside
        className={`
          fixed lg:static top-0 left-0 z-50
          h-screen
          w-72
          bg-white
          text-slate-800
          flex
          flex-col
          border-r
          border-emerald-100
          shadow-xl
          shadow-emerald-950/5
          transition-transform
          duration-300

          ${
            open
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >

        <div
          className="
            h-20
            flex
            items-center
            justify-between
            px-6
            border-b
            border-emerald-100
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
                w-11
                h-11
                rounded-2xl
                bg-emerald-600
                flex
                items-center
                justify-center
                shadow-lg
                shadow-emerald-600/25
              "
            >

              <FontAwesomeIcon
                icon={faHeartPulse}
                className="text-white text-xl"
              />

            </div>

            <div>

              <h1 className="font-bold text-lg leading-none text-slate-950">
                {title}
              </h1>

              <p className="text-emerald-700 text-sm mt-1">
                {subtitle}
              </p>

            </div>

          </div>

          <button
            onClick={onClose}
            className="
              lg:hidden
              w-10
              h-10
              rounded-xl
              hover:bg-emerald-50
              text-slate-500
            "
          >

            <FontAwesomeIcon
              icon={faXmark}
            />

          </button>

        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-auto">

          {
            routes.map((route) => {

              if (!route.showInSidebar) {
                return null;
              }

              if (route.children && canAccessRoute(route.permissions)) {
                return (
                  <AppSidebarDropdown
                    key={route.label}
                    label={route.label}
                    icon={route.icon}
                    routes={
                      route.children
                    }
                  />
                );
              }

              if (!canAccessRoute(route.permissions) || !route.path) {
                return null;
              }

              return (
                <AppSidebarItem
                  key={route.path}
                  to={route.path}
                  label={route.label}
                  icon={route.icon}
                />
              );
            })
          }

        </nav>

        <div className="p-4 border-t border-emerald-100">

          <button
            onClick={logout}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              hover:bg-red-50
              text-red-500
              transition-all
              duration-200
            "
          >

            <FontAwesomeIcon
              icon={
                faRightFromBracket
              }
            />

            <span>
              Cerrar sesión
            </span>

          </button>

        </div>

      </aside>
    </>
  );
};

export default AppSidebar;
