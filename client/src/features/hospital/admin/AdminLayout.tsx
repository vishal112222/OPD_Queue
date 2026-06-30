import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
  Tooltip,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import PeopleIcon from "@mui/icons-material/People";
import AssessmentIcon from "@mui/icons-material/Assessment";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { logoutUser } from "../../../redux/loginSlice";
import useAxios from "../../../api/useAxios";

const DRAWER_WIDTH = 260;
const HOSPITAL_NAME = "Government District Hospital";

const navItems = [
  { label: "Dashboard", path: "/admin", icon: <DashboardIcon /> },
  { label: "Departments", path: "/admin/departments", icon: <LocalHospitalIcon /> },
  { label: "Doctors", path: "/admin/doctors", icon: <PeopleIcon /> },
  { label: "Reports", path: "/admin/reports", icon: <AssessmentIcon /> },
];

export default function AdminLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const user = useSelector((state: RootState) => state.login.user);
  const dispatch = useDispatch<AppDispatch>();
  const axios = useAxios();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(logoutUser(axios));
    navigate("/");
  };

  const currentDrawerWidth = isMobile ? DRAWER_WIDTH : (isCollapsed ? 72 : DRAWER_WIDTH);

  const drawer = (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", bgcolor: "#0B0F19", color: "#94A3B8" }}>
      <Box>
        {/* Logo/Header */}
        <Box sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          px: isCollapsed ? 1.5 : 2.5,
          py: 3,
          borderBottom: "1px solid #1E293B",
          justifyContent: isCollapsed ? "center" : "flex-start",
          transition: "padding 0.2s"
        }}>
          <Box sx={{
            width: 38,
            height: 38,
            borderRadius: "10px",
            bgcolor: "rgba(56, 189, 248, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 15px rgba(56, 189, 248, 0.15)",
            border: "1px solid rgba(56, 189, 248, 0.3)",
            flexShrink: 0
          }}>
            <LocalHospitalIcon sx={{ color: "#38BDF8" }} />
          </Box>
          {!isCollapsed && (
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body1" fontWeight={700} color="#F8FAFC" sx={{ letterSpacing: "0.5px" }} noWrap>
                OPD Queue
              </Typography>
              <Typography variant="caption" color="#64748B" fontWeight={500} noWrap display="block">
                Admin Control Center
              </Typography>
            </Box>
          )}
        </Box>

        {/* Navigation list */}
        <List sx={{ px: 1.5, pt: 2 }}>
          {navItems.map((item) => (
            <Tooltip key={item.path} title={isCollapsed ? item.label : ""} placement="right" arrow>
              <ListItemButton
                component={NavLink}
                to={item.path}
                end={item.path === "/admin"}
                onClick={() => setMobileOpen(false)}
                sx={{
                  borderRadius: "8px",
                  mb: 0.75,
                  px: isCollapsed ? 1.5 : 2,
                  py: 1.25,
                  justifyContent: isCollapsed ? "center" : "flex-start",
                  color: "#94A3B8",
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    bgcolor: "rgba(30, 41, 59, 0.7)",
                    color: "#F8FAFC",
                  },
                  "&.active": {
                    bgcolor: "rgba(56, 189, 248, 0.08)",
                    color: "#38BDF8",
                    borderLeft: "3px solid #38BDF8",
                    borderRadius: isCollapsed ? "8px" : "0px 8px 8px 0px",
                    pl: isCollapsed ? 1.25 : 1.75,
                    "& .MuiListItemIcon-root": {
                      color: "#38BDF8",
                    }
                  },
                }}
              >
                <ListItemIcon sx={{
                  color: "inherit",
                  minWidth: isCollapsed ? 0 : 36,
                  justifyContent: "center",
                  transition: "color 0.2s"
                }}>
                  {item.icon}
                </ListItemIcon>
                {!isCollapsed && (
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      letterSpacing: "0.2px"
                    }}
                  />
                )}
              </ListItemButton>
            </Tooltip>
          ))}
        </List>
      </Box>

      {/* Footer Controls (Collapse Button + Profile) */}
      <Box sx={{ borderTop: "1px solid #1E293B", p: 1.5 }}>
        {/* Toggle Collapse Button on Desktop */}
        {!isMobile && (
          <ListItemButton
            onClick={() => setIsCollapsed(!isCollapsed)}
            sx={{
              borderRadius: "8px",
              mb: 1.5,
              justifyContent: isCollapsed ? "center" : "flex-start",
              color: "#64748B",
              "&:hover": {
                color: "#F8FAFC",
                bgcolor: "rgba(30, 41, 59, 0.4)",
              }
            }}
          >
            <ListItemIcon sx={{ color: "inherit", minWidth: isCollapsed ? 0 : 36, justifyContent: "center" }}>
              {isCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
            </ListItemIcon>
            {!isCollapsed && (
              <ListItemText
                primary="Collapse sidebar"
                primaryTypographyProps={{ fontSize: "0.85rem", fontWeight: 500 }}
              />
            )}
          </ListItemButton>
        )}

        {/* Profile Card */}
        <Box sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          p: isCollapsed ? 0.5 : 1.5,
          justifyContent: isCollapsed ? "center" : "flex-start",
          bgcolor: isCollapsed ? "transparent" : "rgba(30, 41, 59, 0.3)",
          borderRadius: "8px",
          border: isCollapsed ? "none" : "1px solid rgba(255,255,255,0.05)"
        }}>
          <AccountCircleIcon sx={{ color: "#94A3B8", fontSize: isCollapsed ? 32 : 36 }} />
          {!isCollapsed && (
            <Box sx={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>
              <Typography variant="body2" fontWeight={600} color="#F8FAFC" noWrap>
                {user?.name || "Admin User"}
              </Typography>
              <Typography variant="caption" color="#64748B" display="block" noWrap>
                {user?.email || "admin@hospital.gov.in"}
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(8px)",
          color: "#0F172A",
          borderBottom: "1px solid #E2E8F0",
          width: { md: `calc(100% - ${currentDrawerWidth}px)` },
          ml: { md: `${currentDrawerWidth}px` },
          transition: theme.transitions.create(["width", "margin"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            {isMobile && (
              <IconButton edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 1, color: "#475569" }}>
                <MenuIcon />
              </IconButton>
            )}
            <Typography variant="body1" fontWeight={700} color="#0F172A">
              {HOSPITAL_NAME}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ display: { xs: "none", sm: "block" }, fontWeight: 500 }}>
              {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </Typography>
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ color: "#475569" }}>
              <AccountCircleIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
              <MenuItem disabled sx={{ fontWeight: 600, color: "#1e293b" }}>{user?.name}</MenuItem>
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open={isMobile ? mobileOpen : true}
        onClose={() => setMobileOpen(false)}
        sx={{
          width: currentDrawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: currentDrawerWidth,
            boxSizing: "border-box",
            borderRight: "1px solid #1E293B",
            bgcolor: "#0B0F19",
            overflowX: "hidden",
            transition: theme.transitions.create("width", {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          },
        }}
      >
        {drawer}
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          mt: 8,
          ml: { md: 0 }, // drawer variant permanent naturally flows or uses absolute offset depending on markup
          width: { md: `calc(100% - ${currentDrawerWidth}px)` },
          transition: theme.transitions.create(["width", "margin"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
