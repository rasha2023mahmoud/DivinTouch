// From Uiverse.io by HoseinParvaresh - https://uiverse.io/HoseinParvaresh/selfish-newt-61
// MIT License, Copyright (c) HoseinParvaresh (Hosein Parvaresh)
import styles from "./registerForm.module.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import registerApi from "@/Service/registerApi";
import { registerSchema } from "@/validation/ZodRegisterValidation";

export default function RegisterForm() {
    const navigation = useNavigate();
    const dispatch = useDispatch();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            phone: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });
    const { loading, error } = useSelector((state) => state.authData);

    const handleNavigation = () => {
        navigation("/logIn");
    };

    const onSubmit = async (values) => {
        const { confirmPassword, ...accountData } = values;
        const result = await dispatch(registerApi(accountData));

        if (registerApi.fulfilled.match(result)) {
            navigation("/logIn");
        }
    };

    return (
        <section className={styles.registerPage} aria-labelledby="register-title">
            <form className={styles.registerForm} onSubmit={handleSubmit(onSubmit)}>
                <h1 className={styles.title} id="register-title">Create Account</h1>

                <div className={styles.fields}>
                    <input
                        className={styles.input}
                        type="text"
                        name="firstName"
                        placeholder="First name"
                        aria-label="First name"
                        autoComplete="given-name"
                        {...register("firstName")}
                    />
                    {errors?.firstName && <p role="alert"
                        className="mt-3"
                        style={{ color: "var(--bs-danger-text-emphasis)", fontWeight: "600" }}>{errors?.firstName.message}</p>}
                    <input
                        className={styles.input}
                        type="text"
                        name="lastName"
                        placeholder="Last name"
                        aria-label="Last name"
                        autoComplete="family-name"
                        {...register("lastName")}
                    />
                    {errors?.lastName && <p role="alert"
                        className="mt-3"
                        style={{ color: "var(--bs-danger-text-emphasis)", fontWeight: "600" }}>{errors?.lastName.message}</p>}
                    <input
                        className={styles.input}
                        type="tel"
                        name="phone"
                        placeholder="Phone number"
                        aria-label="Phone number"
                        autoComplete="tel"
                        {...register("phone")}
                    />
                    {errors?.phone && <p role="alert"
                        className="mt-3"
                        style={{ color: "var(--bs-danger-text-emphasis)", fontWeight: "600" }}>{errors?.phone.message}</p>}
                    <input
                        className={styles.input}
                        type="email"
                        name="email"
                        placeholder="Email"
                        aria-label="Email"
                        autoComplete="email"
                        {...register("email")}
                    />
                    {errors?.email && <p role="alert"
                        className="mt-3"
                        style={{ color: "var(--bs-danger-text-emphasis)", fontWeight: "600" }}>{errors?.email.message}</p>}
                    <input
                        className={`${styles.input} ${styles.fullWidth}`}
                        type="password"
                        name="password"
                        placeholder="Password"
                        aria-label="Password"
                        autoComplete="new-password"
                        {...register("password")}
                    />
                    {errors?.password && <p role="alert"
                        className="mt-3"
                        style={{ color: "var(--bs-danger-text-emphasis)", fontWeight: "600" }}>{errors?.password.message}</p>}
                    <input
                        className={`${styles.input} ${styles.fullWidth}`}
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm password"
                        aria-label="Confirm password"
                        autoComplete="new-password"
                        {...register("confirmPassword")}
                    />
                    {errors?.confirmPassword && <p role="alert"
                        className="mt-3"
                        style={{ color: "var(--bs-danger-text-emphasis)", fontWeight: "600" }}>{errors?.confirmPassword.message}</p>}
                </div>

                {error && (
                    <p className={styles.formMessage} role="alert">
                        {error}
                    </p>
                )}

                <button className={styles.button} type="submit">
                    {loading === "pending" ? "Creating Account..." : "Create Account"}
                </button>

                <p className={styles.loginPrompt}>
                    If you already have an account:
                    <button
                        onClick={handleNavigation}
                        className={styles.loginButton} type="button">
                        Log in
                    </button>
                </p>
            </form>
        </section>
    );
}
