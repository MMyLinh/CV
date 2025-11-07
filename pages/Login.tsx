import React, { useState } from "react";
import "../src/index.css";
import { useNavigate } from "react-router-dom";
interface FormData {
    email: string;
    password: string;
};
const LoginForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        email: "",
        password: "",
    });
    const [error, setError] = useState<String>("");
    const navigate = useNavigate();
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.password || !formData.email) {
            setError("Vui lòng điền đầy đủ thông tin");
            return;
            if (formData.email === "" && formData.password === "") {
                setError("");
                alert("Đăng nhập thành công");
                navigate("");
            } else {
                setError("Đăng nhập không thành công")
            }
        }
    }
    return (
        <>
            <body className="bg-(--background-color)">
                <div className="flex min-h-screen items-center justify-center">
                    <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-lg md:p-12">
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-(--primary-color) text-white">
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" stroke-linecap="round" stroke-linejoin="round"></path>
                                </svg>
                            </div>
                            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Chào mừng</h1>
                            <p className="mt-2 text-sm text-(--secondary-text)">Đăng nhập để tiếp tục với CVByMe</p>
                        </div>
                        <form action="#" className="space-y-6" method="POST">
                            <div>
                                <label className="block text-sm font-medium text-zinc-700" htmlFor="username">Tên đăng nhập</label>
                                <div className="mt-1">
                                    <input autoComplete="username" className="form-input" id="username" name="username" placeholder="Nhập tên đăng nhập của bạn" type="text" />
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center justify-between">
                                    <label className="block text-sm font-medium text-zinc-700" htmlFor="password">Mật khẩu</label>
                                    <div className="text-sm">
                                        <a className="font-medium text-(--primary-color) hover:text-opacity-80" href="#">Quên mật khẩu?</a>
                                    </div>
                                </div>
                                <div className="mt-1">
                                    <input autoComplete="current-password" className="form-input" id="password" name="password" placeholder="Nhập mật khẩu của bạn" type="password" />
                                </div>
                            </div>
                            <div>
                                <button className="btn-primary" type="submit">Đăng nhập</button>
                            </div>
                        </form>
                        <p className="text-center text-sm text-(--secondary-text)">
                            Chưa có tài khoản?
                            <a className="font-medium text-(--primary-color) hover:text-opacity-80" href="#">Đăng ký</a>
                        </p>
                    </div>
                </div>
            </body>
        </>
    )
}
export default LoginForm
