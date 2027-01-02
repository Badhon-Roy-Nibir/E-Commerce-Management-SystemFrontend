import  api  from "@/lib/axios"
export interface LoginData{
    email: string,
    password: string,
}

export interface RegisterData{
    name: string,
    email: string,
    password: string,
}

export const loginUser = async(data: LoginData): Promise<string> =>{
    const response = await api.post('/auth/Login-user', data);
    return response.data;
};

export const registerUser = async (data: RegisterData) =>{
    const response = await api.post('/auth/Register-user', data);
    return response.data;
}