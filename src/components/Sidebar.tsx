import React, { useState } from "react";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import LoginIcon from "@mui/icons-material/Login";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import Box from "@mui/material/Box";
import { Link, useNavigate } from "react-router-dom";
import ListItemButton from "@mui/material/ListItemButton";
import "./Sidebar.css";

const drawerWidth = 220;

const Sidebar: React.FC = () => {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const handleToggle = () => setOpen((prev) => !prev);

  // Replace with your auth logic
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const handleLoginLogout = () => {
    if (isLoggedIn) {
      localStorage.removeItem("token");
      navigate("/login");
    } else {
      navigate("/login");
    }
  };

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={{
        width: open ? drawerWidth : 64,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: open ? drawerWidth : 64,
          boxSizing: "border-box",
          transition: "width 0.2s",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        },
      }}
    >
      <Box>
        <IconButton onClick={handleToggle} sx={{ m: 1 }}>
          <MenuIcon className="border float-right"/>
        </IconButton>
        <List>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/home">
              <ListItemIcon>
                <HomeIcon />
              </ListItemIcon>
              {open && <ListItemText primary="Home" />}
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/profile">
              <ListItemIcon>
                <PersonIcon />
              </ListItemIcon>
              {open && <ListItemText primary="Profile" />}
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
      <Box sx={{ mb: 2 }}>
        <List>
          <ListItem disablePadding>
            <ListItemButton
              onClick={handleLoginLogout}
              sx={{ justifyContent: open ? "initial" : "center" }}
            >
              <ListItemIcon>
                {isLoggedIn ? <LogoutIcon /> : <LoginIcon />}
              </ListItemIcon>
              {open && <ListItemText primary={isLoggedIn ? "Logout" : "Login"} />}
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
