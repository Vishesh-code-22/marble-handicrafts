"use client";

import {
    ArrowRight,
    CircleAlert,
    CircleCheck,
    Eye,
    EyeOff,
    LoaderCircle,
    Lock,
    Mail,
    X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { SubmitEvent, useRef, useState } from "react";

const LOGIN_ENDPOINT = "/api/admin/auth/login";
const AFTER_LOGIN_PATH = "/admin"; // change to wherever your admin dashboard lives
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
    "w-full rounded-lg bg-surface-container-low py-3.5 pl-11 text-body-md text-on-surface transition-colors placeholder:text-on-surface-variant/60 focus:bg-surface-container focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary";

// Pulls a readable message out of the route's error response
async function readErrorMessage(res: Response) {
    const data = await res.json().catch(() => null);
    return typeof data?.error === "string"
        ? data.error
        : "Something went wrong. Please try again.";
}
export default function AdminLoginForm() {
    const router = useRouter();
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [status, setStatus] = useState<"idle" | "submitting" | "success">(
        "idle",
    );
    const [error, setError] = useState<string | null>(null);

    const isBusy = status !== "idle";

    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (isBusy) return;
        setError(null);

        // trim here because the server validates the email format before trimming
        const trimmedEmail = email.trim();

        if (!EMAIL_PATTERN.test(trimmedEmail)) {
            setError("Please enter a valid email address.");
            emailRef.current?.focus();
            return;
        }
        if (!password) {
            setError("Please enter your password.");
            passwordRef.current?.focus();
            return;
        }

        setStatus("submitting");

        try {
            const res = await fetch(LOGIN_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: trimmedEmail, password }),
            });
            if (!res.ok) {
                setError(await readErrorMessage(res));
                setStatus("idle");
                return;
            }

            // The route sets the httpOnly session cookie itself, so there's nothing to store here
            setPassword("");
            setStatus("success");
            router.replace(AFTER_LOGIN_PATH);
            router.refresh();
        } catch {
            setError(
                "Could not reach the server. Check your connection and try again.",
            );
            setStatus("idle");
        }
    }

    const buttonLabel =
        status === "submitting"
            ? "Signing In..."
            : status === "success"
              ? "Redirecting..."
              : "Sign In";

    return (
        <div className="flex flex-col gap-space-md">
            {error && (
                <div
                    role="alert"
                    className="flex items-start gap-space-xs rounded-lg bg-error-container p-space-sm text-on-error-container"
                >
                    <CircleAlert
                        className="mt-0.5 size-5 shrink-0"
                        aria-hidden="true"
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-label-lg">
                            Couldn&apos;t sign in
                        </span>
                        <span className="text-body-md">{error}</span>
                    </div>
                    <button
                        type="button"
                        onClick={() => setError(null)}
                        aria-label="Dismiss error"
                        className="shrink-0 transition-opacity hover:opacity-75 cursor-pointer"
                    >
                        <X className="size-[18px]" aria-hidden="true" />
                    </button>
                </div>
            )}

            {status === "success" && (
                <div
                    role="status"
                    className="flex items-start gap-space-xs rounded-lg bg-secondary-container p-space-sm text-on-secondary-container"
                >
                    <CircleCheck
                        className="mt-0.5 size-5 shrink-0"
                        aria-hidden="true"
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-label-lg">
                            Credentials Verified
                        </span>
                        <span className="text-body-md">
                            Redirecting to the console...
                        </span>
                    </div>
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-space-md"
            >
                <div className="flex flex-col gap-space-xs">
                    <label
                        htmlFor="admin-email"
                        className="text-label-lg text-on-surface"
                    >
                        Email Address
                    </label>
                    <div className="relative flex items-center">
                        <Mail
                            className="pointer-events-none absolute left-3.5 size-5 text-on-surface-variant"
                            aria-hidden="true"
                        />
                        <input
                            ref={emailRef}
                            id="admin-email"
                            type="email"
                            name="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={`${inputClass} pr-4`}
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-space-xs">
                    <label
                        htmlFor="admin-password"
                        className="text-label-lg text-on-surface"
                    >
                        Password
                    </label>
                    <div className="relative flex items-center">
                        <Lock
                            className="pointer-events-none absolute left-3.5 size-5 text-on-surface-variant"
                            aria-hidden="true"
                        />
                        <input
                            ref={passwordRef}
                            id="admin-password"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            autoComplete="current-password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={`${inputClass} pr-12`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((s) => !s)}
                            aria-label={
                                showPassword ? "Hide password" : "Show password"
                            }
                            aria-pressed={showPassword}
                            className="absolute cursor-pointer right-3.5 flex items-center justify-center text-on-surface-variant transition-colors hover:text-on-surface"
                        >
                            {showPassword ? (
                                <EyeOff className="size-5" aria-hidden="true" />
                            ) : (
                                <Eye className="size-5" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isBusy}
                    className="flex cursor-pointer w-full items-center justify-center gap-space-xs rounded-lg bg-primary px-6 py-3.5 text-label-lg uppercase tracking-wider text-on-primary shadow-sm transition-all hover:bg-primary-container hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isBusy && (
                        <LoaderCircle
                            className="size-[18px] animate-spin"
                            aria-hidden="true"
                        />
                    )}
                    <span>{buttonLabel}</span>
                    {!isBusy && (
                        <ArrowRight
                            className="size-[18px]"
                            aria-hidden="true"
                        />
                    )}
                </button>
            </form>
        </div>
    );
}
