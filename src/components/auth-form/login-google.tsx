"use client";

import { CredentialResponse, GoogleLogin, GoogleLoginProps } from "@react-oauth/google";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface LoginGoogleProps {
    text: GoogleLoginProps["text"];
    isDarkMode: boolean;
}

export default function LoginGoogle({
    text,
    isDarkMode
}: LoginGoogleProps) {
    const router = useRouter();
    
    const handleLoginSuccess = async (credentialResponse: CredentialResponse) => {
        const id_token = credentialResponse?.credential; 
        if (!id_token) return;

        const res = fetch("/api/v1/auth/login/google", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id_token }),
        }).then(async (res) => {
            const data = await res.json();

            const accessToken = res.headers.get('x-access-token');

            return { data, accessToken };
        });


        toast.promise(res, {
            loading: 'Logging in...',
            success: ({ accessToken }) => {
                if (accessToken) {
                    localStorage.setItem('access_token', accessToken.replace('Bearer ', ''));
                }
                return <b>Login successful!</b>;
            },
            error: (err) => <b>{err?.message || 'Login failed'}</b>,
        }, {
            style: {
                background: isDarkMode ? '#333' : '#fff',
                color: isDarkMode ? '#fff' : '#000',
            }
        });

        try {
            const response = await res;

            if (response) {
                router.push('/dashboard');
            }
        } catch {
            toast.error('Something went wrong');
        }
    };

    const handleLoginError = () => {
        console.error("Login Failed");
    };

    return (
        <GoogleLogin
            onSuccess={handleLoginSuccess}
            onError={handleLoginError}
            type="standard"
            theme={isDarkMode ? "filled_black" : "outline"}
            size="large"
            shape="pill"
            logo_alignment="center"
            text={text}
        />
    );
}
