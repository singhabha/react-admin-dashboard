import {create} from 'zustand'; 

type SidebarStore = {
    open: boolean,
    toggleSidebar: () => void,
}

export const useSidebarStore = create<SidebarStore>((set) =>({
    open : true,

    toggleSidebar: () =>
        set((state)=>({
            open : !state.open
        }))
        
}))