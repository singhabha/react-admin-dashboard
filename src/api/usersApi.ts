import {apiClient} from "./client";
import type { User } from "../types/user";

export type UserResponse = {
    users : User[];
    total: number;
    skip: number;
    limit: number;
}

export const getUsers = async(): Promise< User[]> => {
 const response = await apiClient.get<UserResponse>("/users");
 return response.data.users;
}