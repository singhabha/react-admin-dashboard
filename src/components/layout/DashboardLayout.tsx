import {Box, Toolbar} from "@mui/material";
import Header from "./Header";
import Sidebar from "./Sidebar";

type props = {
    children: React.ReactNode;}

export default function DashboardLayout({
    children,
}: props
) {

    return(
        <Box sx={{display: "flex"}}>
            <Header/>
            <Sidebar/>
            <Box component="main" sx={{flexGrow: 1, p: 3}}>
                <Toolbar/>
                {children}
            </Box>
        </Box>
    )
}