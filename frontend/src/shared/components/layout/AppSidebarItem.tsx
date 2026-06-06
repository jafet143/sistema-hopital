import { NavLink } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import type {
  IconDefinition,
} from "@fortawesome/fontawesome-svg-core";

type Props = {
  to: string;
  label: string;
  icon?: IconDefinition;
};

const AppSidebarItem = ({
  to,
  label,
  icon,
}: Props) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
          flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200

          ${
            isActive
              ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
              : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
          }
        `
      }
    >

      {
        icon && (
          <FontAwesomeIcon
            icon={icon}
          />
        )
      }

      <span className="font-medium">
        {label}
      </span>

    </NavLink>
  );
};

export default AppSidebarItem;
