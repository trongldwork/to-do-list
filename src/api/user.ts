import type { User } from "../types/User";
import { apiClient } from "./apiConfig";

export const fetchUsers = async (): Promise<User[]> => {
  try {
    const response = await apiClient.get<User[]>('/users');
    //remove unused properties
    return response.data.map(({ id, name, username, email }) => ({ id, name, username, email }));
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

export const fetchUserById = async (id: number): Promise<User> => {
    try {
        const response = await apiClient.get<User>(`/users/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching user with id ${id}:`, error);
        throw error;
    }
};