import { Box, AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import MenuIcon from "@mui/icons-material/Menu";
import { useSidebarStore } from "../../store/sidebarStore";

import { useThemeStore } from "../../store/themeStore";

export default function Header() {
    const toggleTheme = useThemeStore((state) => state.toggleTheme);
    const toggleSidebar = useSidebarStore(
        (state) => state.toggleSidebar
    );
    return (
        <AppBar sx ={{position:"fixed", width: `calc(100% - 240px)`,ml: "240px"}}>
            <Toolbar sx={{
                display: "flex",
                justifyContent: "space-between",
            }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <IconButton color="inherit" onClick={toggleSidebar}>
                        <MenuIcon />
                    </IconButton>
                    <Typography>
                        React Admin Dashboard</Typography>
                    <IconButton onClick={toggleTheme}><DarkModeIcon/></IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    )
}
