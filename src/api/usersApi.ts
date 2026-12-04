import {apiClient} from "./client";
import type { User } from "../types/user";

type UserResponse = {
    users : User[];
}

export const getUsers = async(): Promise< User[]> => {
 const response = await apiClient.get<UserResponse>("/users");
 return response.data.users;
}