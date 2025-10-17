// src/api/apiClient.ts
import { API_URL_Dev, API_URL_Prod, token } from '../enviroment';
const BASE_URL = API_URL_Dev; // Cambia esto según el entorno

// Interfaz para una respuesta de error estandarizada
interface ApiError {
  message: string;
}

// Nuestro cliente de API
const apiClient = {
  get: async <T>(endpoint: string): Promise<T> => {
    
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    const response = await fetch(`${BASE_URL}${endpoint}`, { headers });
    console.log(`GET ${BASE_URL}${endpoint}`);
    
    if (!response.ok) {
      const errorData: ApiError = { message: `Error ${response.status}: ${response.statusText}` };
      throw errorData;
    }

    return response.json() as Promise<T>;
  },
  post: async <T>(endpoint: string, body: any): Promise<T> => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorData: ApiError = { message: `Error ${response.status}: ${response.statusText}` };
      throw errorData;
    }

    return response.json() as Promise<T>;
  },
  delete: async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    });

    if (!response.ok) {
      const errorData: ApiError = { message: `Error ${response.status}: ${response.statusText}` };
      throw errorData;
    }
    return response.json() as Promise<T>;
  },
  put: async <T>(endpoint: string, body: any): Promise<T> => {

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            // 'Authorization': `Bearer ${token}`   
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        const errorData: ApiError = { message: `Error ${response.status}: ${response.statusText}` };
        throw errorData;
    }
    return response.json() as Promise<T>;
},
};

export default apiClient;