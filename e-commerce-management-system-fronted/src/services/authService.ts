
import api from "@/lib/axios";

// Login interface
export interface LoginData {
  email: string;
  password: string;
}

// Registration interface
export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

// Address interface
export interface Address {
  addressId: number;
  line1: string;
  city: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

// User interface
export interface User {
  userId: number;
  name: string;
  email: string;
  isActive: boolean;
  createdAt?: string;

  role: {
    roleId?: number;
    name: string;
  } | string;

  address?: Address[];
}

// Login API
export const loginUser = async (
  data: LoginData
): Promise<string> => {
  const response = await api.post(
    "/auth/Login-user",
    data
  );

  return response.data;
};

// Registration API
export const registerUser = async (
  data: RegisterData
) => {
  const response = await api.post(
    "/auth/Register-user",
    data
  );

  return response.data;
};

// Get logged-in user's information
export const getMyProfile = async (): Promise<User> => {
  const response = await api.get("/auth/me");

  // Supports either {data: user} or direct user response
  return response.data?.data ?? response.data?.user ?? response.data;
};

// Update logged-in user's information
export const updateMyProfile = async (
  data: { name: string }
) => {
  const response = await api.patch(
    "/users/me",
    data
  );

  return response.data;
};

// Get logged-in user's addresses
export const getMyAddresses = async (): Promise<Address[]> => {
  const response = await api.get(
    "/address/my-addresses"
  );

  return response.data?.data ?? response.data;
};

// Add new address
export const createMyAddress = async (
  data: Omit<Address, "addressId">
) => {
  const response = await api.post(
    "/address/my-addresses",
    data
  );

  return response.data;
};

// Update address
export const updateMyAddress = async (
  id: number,
  data: Partial<Address>
) => {
  const response = await api.patch(
    `/address/my-addresses/${id}`,
    data
  );

  return response.data;
};

// Delete address
export const deleteMyAddress = async (
  id: number
) => {
  const response = await api.delete(
    `/address/my-addresses/${id}`
  );

  return response.data;
};
