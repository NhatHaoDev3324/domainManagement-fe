'use client';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import Link from 'next/link';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { PATH } from '@/config/path';
import { loginByEmail } from '@/api/auth';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import LogoTheme from '../customs/LogoTheme';

interface SignInError {
    email?: string;
    password?: string;
}

export default function FormSignIn() {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [showPass, setShowPass] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<SignInError>({});
    const router = useRouter();

    async function handleSignIn() {
        if (loading) return;

        const newErrors: SignInError = {};
        if (!email) newErrors.email = 'Email không được để trống';
        if (!password) newErrors.password = 'Mật khẩu không được để trống';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        setLoading(true);

        try {
            const res = await loginByEmail(email, password);
            if (res && res.accessToken) {
                const token = res.accessToken;
                localStorage.setItem('accessToken', token);

                toast.success('Đăng nhập thành công!');
                router.replace(PATH.HOME);
            }
        } catch (error) {
            let message = 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.';
            if (axios.isAxiosError(error)) {
                message = error.response?.data?.message || message;
            }
            toast.error(message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={`flex flex-col gap-4 min-w-xs md:min-w-sm`}>
            <div className={`flex flex-col gap-4 items-center text-center`}>
                <LogoTheme />
                <p className="text-foreground text-sm max-w-xs">Truy cập hệ thống NhatHao để quản lý dữ liệu tài chính của bạn</p>
            </div>
            <div className="flex flex-col gap-2">
                <div className="grid">
                    <Label htmlFor="email" className={'mb-2'}>
                        Email <span className="text-red-500">*</span>
                    </Label>
                    <Input
                        id="email"
                        type="text"
                        placeholder="Nhập email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        onFocus={() => {
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        className={`w-full focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none ${errors.email ? 'border-red-500 focus-visible:border-red-500' : 'focus-visible:border-input'}`}
                    />
                    <div className={'h-4'}>{errors.email && <small className="text-red-500">{errors.email}</small>}</div>
                </div>

                <div className="grid">
                    <div className="flex items-center mb-2">
                        <Label htmlFor="password">
                            Mật khẩu <span className="text-red-500">*</span>
                        </Label>
                        <Link href={PATH.FORGOT_PASSWORD} className="ml-auto text-sm underline-offset-2 hover:underline">
                            Quên mật khẩu?
                        </Link>
                    </div>
                    <div className={'relative w-full'}>
                        <Input
                            id="password"
                            type={showPass ? 'text' : 'password'}
                            placeholder="Nhập mật khẩu"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                            }}
                            onFocus={() => {
                                if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                            }}
                            className={`w-full focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none ${errors.password ? 'border-red-500 focus-visible:border-red-500' : 'focus-visible:border-input'}`}
                        />
                        <button onClick={() => setShowPass((prev) => !prev)} className="absolute inset-y-0 right-3 flex items-center text-muted-foreground hover:text-foreground cursor-pointer">
                            {showPass ? <Eye size={20} /> : <EyeOff size={20} />}
                        </button>
                    </div>

                    <div className={'h-4'}>{errors.password && <small className="text-red-500">{errors.password}</small>}</div>
                </div>

                <div className="flex flex-col gap-2 mt-2">
                    <Button size={'lg'} className="w-full cursor-pointer" onClick={handleSignIn} disabled={loading}>
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin w-5 h-5" /> Đang xử lý...
                            </>
                        ) : (
                            'Đăng nhập'
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
}
