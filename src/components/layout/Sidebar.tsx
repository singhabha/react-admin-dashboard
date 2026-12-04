import {Drawer, List, ListItem, ListItemButton, ListItemText, Toolbar} from "@mui/material";
import { useSidebarStore } from "../../store/sidebarStore";



const drawerWidth = 240;

export default function Sidebar() {
    const open = useSidebarStore((state) => state.open);
    return (
        <Drawer variant="persistent" open={open} sx={{width: drawerWidth, flexShrink: 0, 
            "& .MuiDrawer-paper":{width: drawerWidth, boxSizing: "border-box"}
        }}>
            <Toolbar />
            <List>
                <ListItem>
                    <ListItemButton>
                        <ListItemText primary="Dashboard"/>
                    </ListItemButton>
                </ListItem>
                <ListItem>
                    <ListItemButton>
                        <ListItemText primary="Users"/>
                    </ListItemButton>
                </ListItem>
            </List>
        </Drawer>
    )
}