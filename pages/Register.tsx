import React, { useState } from "react";
import { Navigate, Router } from "react-router-dom";
import "./Login.tsx";

interface FormData {
    usename: string,
    email: string,
    password: string,
    confirmpassword: string,
}

const RegisterForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        usename: "",
        email: "",
        password: "",
        confirmpassword: "",
    })
    const [error, setError] = useState<String>("");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.usename || !formData.email || !formData.password || !formData.confirmpassword) {
            setError("vui lòng điền đầy đủ thông tin");
            return;
        };

        if (formData.password === formData.confirmpassword) {
            setError("Mật khẩu không khớp");
            return;
        };

        setError("");
        alert("Đăng ký thành công");
        console.log("UserData: ", formData);
    };

    return (
        <>
            <body className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200">
                <div className="flex flex-col min-h-screen">
                    <header className="w-full px-4 sm:px-6 lg:px-8">
                        <div className="container mx-auto py-4">
                            <div className="flex items-center">
                                <h1 className="text-xl font-bold text-slate-900 dark:text-white">CVByMe</h1>
                            </div>
                        </div>
                    </header>
                    <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                        <div className="w-full max-w-md space-y-8 bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
                            <div>
                                <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900 dark:text-white">
                                    Tạo tài khoản mới
                                </h2>
                            </div>
                            <form action="#" className="mt-8 space-y-6" method="POST">
                                <div className="rounded-lg shadow-sm -space-y-px">
                                    <div>
                                        <label className="sr-only" htmlFor="username">Tên người dùng</label>
                                        <input className="form-input bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary relative block w-full px-3 py-3 border text-slate-900 dark:text-white rounded-t-lg" id="username" name="username" placeholder="Tên người dùng" type="text" />
                                    </div>
                                    <div>
                                        <label className="sr-only" htmlFor="email-address">Email</label>
                                        <input autoComplete="email" className="form-input bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary relative block w-full px-3 py-3 border text-slate-900 dark:text-white" id="email-address" name="email" placeholder="Email" type="email" />
                                    </div>
                                    <div>
                                        <label className="sr-only" htmlFor="password">Mật khẩu</label>
                                        <input autoComplete="new-password" className="form-input bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary relative block w-full px-3 py-3 border text-slate-900 dark:text-white" id="password" name="password" placeholder="Mật khẩu" type="password" />
                                    </div>
                                    <div>
                                        <label className="sr-only" htmlFor="confirm-password">Xác nhận mật khẩu</label>
                                        <input autoComplete="new-password" className="form-input bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary relative block w-full px-3 py-3 border text-slate-900 dark:text-white rounded-b-lg" id="confirm-password" name="confirm-password" placeholder="Xác nhận mật khẩu" type="password" />
                                    </div>
                                </div>
                                <div>
                                    <button className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-white dark:focus:ring-offset-slate-800" type="submit">
                                        Đăng ký
                                    </button>
                                </div>
                            </form>
                            <p className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">
                                Đã có tài khoản?
                                <a className="font-medium text-primary hover:text-primary/90" href="#">
                                    Đăng nhập
                                </a>
                            </p>
                        </div>
                    </main>
                </div>

            </body>
        </>
    )
}
export default RegisterForm
