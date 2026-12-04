import {Button, CssBaseline, Typography} from '@mui/material';
import {ThemeProvider} from '@mui/material/styles';

import {getTheme} from  './theme/theme';
import {useThemeStore} from './store/themeStore';
import DashboardLayout  from './components/layout/DashboardLayout';
import Users from './pages/Users/Users';

function App() {
    const mode = useThemeStore((state) => state.mode);

    const theme = getTheme(mode);
    return(
        <ThemeProvider theme={theme}>
            <CssBaseline/>
            <DashboardLayout>
            <div style={{padding: "2rem"}}>
                <Users/>
                <Typography sx={{mt: 2}}>
                    React Admin Dashboard
                </Typography>
            </div>
            </DashboardLayout>
        </ThemeProvider>
    )
}

export default App;