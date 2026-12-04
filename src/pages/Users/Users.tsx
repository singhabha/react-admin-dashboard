import {Typography} from "@mui/material"
import {useQuery} from "@tanstack/react-query";
import {getUsers} from "../../api/usersApi";

export default function Users(){
    const {data, isPending, isError, error} = useQuery({
        queryKey : ['users'],
        queryFn :  getUsers,
    })
    if(isPending){
        return <Typography>Loading...</Typography>
    }
    if(isError){
        return <Typography>Error loading users</Typography>
    }
    return(
        <>
            <Typography>Users</Typography>
            {data?.map((user) =>(
                <Typography key={user.id}>
                    {user.firstName}
                </Typography>
            ))}
        </>
    )
}