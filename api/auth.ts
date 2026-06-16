import api from '@/lib/axios';

const version = 'v1';

export const loginByEmail = async (email: string, password: string) => {
    const response = await api.post(`/api/${version}/auth/login`, {
        email,
        password,
    });
    return response.data.data;
};

export const logout = async () => {
    const response = await api.post(`/api/${version}/auth/logout`);
    return response.data;
};

export const getProfile = async () => {
    const response = await api.get(`/api/${version}/users/me`);
    return response.data.data;
};

export const forgotPassword = async (email: string) => {
    const response = await api.post(`/api/${version}/auth/forgot-password`, {
        email,
    });
    return response.data;
};

export const verifyOtp = async (email: string, otp: string) => {
    const response = await api.post(`/api/${version}/auth/verify-otp`, {
        email,
        otp,
    });
    return response.data;
};

export const verifyOtpForgotPassword = async (email: string, otp: string) => {
    const response = await api.post(`/api/${version}/auth/verify-otp-forgot-password`, {
        email,
        otp,
    });
    return response.data;
};

export const resetPassword = async (new_password: string, token: string) => {
    const response = await api.post(
        `/api/${version}/auth/reset-password`,
        {
            new_password,
        },
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        },
    );
    return response.data;
};
