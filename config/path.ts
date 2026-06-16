type path = {
    SIGN_IN: string;
    SIGN_UP: string;
    FORGOT_PASSWORD: string;
    RESET_PASSWORD: string;

    VERIFY_EMAIL: string;

    HOME: string;
    DASHBOARD: string;
    PROFILE: string;
    SETTINGS: string;
    LOGOUT: string;
};

export const PATH: path = {
    SIGN_IN: '/sign-in',
    SIGN_UP: '/sign-up',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',

    VERIFY_EMAIL: '/verify-email',

    HOME: '/',
    DASHBOARD: '/dashboard',
    PROFILE: '/profile',
    SETTINGS: '/settings',
    LOGOUT: '/logout',
};
