import axios from 'axios';
import type { LoginResponse, LoginPayload } from '../types/auth.types';

const API_URL = import.meta.env.REACT_APP_GRAPHQL_URL || 'http://172.21.2.20/posgrado';

const axiosInstance = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const loginUser = async (payload: LoginPayload): Promise<LoginResponse> => {
    const query = `
        mutation {
            login( username: "${payload.username}", password: "${payload.password}", ip: "${payload.ip}") { 
                success              
                message
                usuario {
                  username
                }
                accessToken
            }
        }
    `;
    try {
        const response = await axiosInstance.post('', { query });
        return response.data.data.login;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error(error.response?.data?.message || 'Error en la solicitud GraphQL');
        }
        throw error;
    }
};