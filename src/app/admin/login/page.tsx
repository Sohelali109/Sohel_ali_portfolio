'use client';

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("ali@5154");
    const [password, setPassword] = useState("!@#$uiop");

    useEffect(() => {
        if (window.localStorage.getItem("portfolio-admin-auth") === "true") {
            router.replace("/admin/dashboard");
        }
    }, [router]);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        window.localStorage.setItem("portfolio-admin-auth", "true");
        router.push("/admin/dashboard");
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),_transparent_28%)] px-6 py-10 text-slate-100">
            <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-500/10">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Admin Access</p>
                <h1 className="mt-3 text-3xl font-semibold">Welcome back</h1>
                <p className="mt-3 text-slate-400">Use the admin portal to manage portfolio content.</p>
                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                    <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" type="email" className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" />
                    <input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" type="password" className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" />
                    <button type="submit" className="w-full rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950">Login</button>
                </form>
            </div>
        </div>
    );
}
