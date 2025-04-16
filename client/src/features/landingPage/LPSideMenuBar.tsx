import { useEffect, useState } from "react";
import { useLPSideMenuBar } from "./hooks/useLPSideMenuBar";
import styles from "./styles/LPSideMenuBar.module.css";
import DashboardIcon from "@mui/icons-material/Dashboard";
import FolderIcon from "@mui/icons-material/Folder";
import PeopleIcon from "@mui/icons-material/People";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { NavLink } from "react-router-dom";
import { Tooltip, useMediaQuery } from "@mui/material";

const iconMap = {
  Dashboard: DashboardIcon,
  Projects: FolderIcon,
  Clients: PeopleIcon,
  DefaultIcon: PeopleIcon,
};

const LPSideMenuBar = () => {
  const { isCollapsed, menuItems, handleToggleSidebar } = useLPSideMenuBar();

  const isMobile = useMediaQuery("(max-width:768px)");
  const [mobileView, setMobileView] = useState(false);

  useEffect(() => {
    setMobileView(isMobile);
  }, [isMobile]);

  return (
    <div
      className={`${styles.sidebar} ${
        isMobile ? styles.mobile : isCollapsed ? styles.collapsed : ""
      }`}
    >
      <div className={styles.menuList}>
        {menuItems?.map((item) => {
          const Icon =
            iconMap[item.icon as keyof typeof iconMap] || iconMap.DefaultIcon;
          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `${styles.menuItem} ${isActive ? styles.activeMenuItem : ""} ${
                  mobileView ? styles.mobileMenuItem : ""
                }`
              }
            >
              {isCollapsed && !mobileView ? (
                <Tooltip
                  key={item.label}
                  title={item.tooltip || item.label}
                  placement="right"
                >
                  <Icon className={styles.icon} />
                </Tooltip>
              ) : (
                <Icon className={styles.icon} />
              )}

              {(mobileView || !isCollapsed) && (
                <span className={styles.label}>{item.label} </span>
              )}
{( !isCollapsed && !mobileView) &&
(<ChevronLeftIcon 
                style={{ transform: "rotate(180deg)", width:'12px' }}
              />)}
            </NavLink>
          );
        })}
      </div>
      {!mobileView && (
        <div className={styles.toolbar} onClick={handleToggleSidebar}>
          <div className={styles.toggleButton}>
            <ChevronLeftIcon
              style={{ transform: isCollapsed ? "rotate(180deg)" : "none", width:'12px'  }}
            />
          </div>
          {!isCollapsed && <span className={styles.label}>Collapse</span>}
        </div>
      )}
    </div>
  );
};

export default LPSideMenuBar;
