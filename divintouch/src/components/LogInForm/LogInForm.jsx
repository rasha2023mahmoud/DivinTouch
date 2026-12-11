import styles from "./logInForm.module.css";
import apiLogIn from "@/Service/logInApi";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema } from "@/validation/ZodLogInValidation";

export default function LogInForm() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error } = useSelector((state) => state.authData);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            password: ""
        },
    });

    const onSubmit = async (accountLogin) => {
        const result = await dispatch(apiLogIn(accountLogin));
        if (apiLogIn.fulfilled.match(result)) {
            navigate("/");
        }
    };

    return (
        <section className={styles.loginPage} aria-labelledby="login-title">
            <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
                <h1 className={styles.title} id="login-title">Log in</h1>

                <div className={styles.fields}>
                    <input
                        className={`${styles.input} ${styles.fullWidth}`}
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        aria-label="First Name"
                        autoComplete="firstName"
                        {...register("firstName")}
                    />
                    {errors.firstName && (
                        <p role="alert" className="mt-2 text-danger">{errors.firstName.message}</p>
                    )}
                    <input
                        className={`${styles.input} ${styles.fullWidth}`}
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        aria-label="Last Name"
                        autoComplete="lastName"
                        {...register("lastName")}
                    />
                    {errors.lastName && (
                        <p role="alert" className="mt-2 text-danger">{errors.lastName.message}</p>
                    )}
                    <input
                        className={`${styles.input} ${styles.fullWidth}`}
                        type="email"
                        name="email"
                        placeholder="Email"
                        aria-label="Email"
                        autoComplete="email"
                        {...register("email")}
                    />
                    {errors.email && (
                        <p role="alert" className="mt-2 text-danger">{errors.email.message}</p>
                    )}
                    <input
                        className={`${styles.input} ${styles.fullWidth}`}
                        type="password"
                        name="password"
                        placeholder="Password"
                        aria-label="Password"
                        autoComplete="current-password"
                        {...register("password")}
                    />
                </div>
                {errors.password && (
                    <p role="alert" className="mt-2 text-danger">{errors.password.message}</p>
                )}

                {error && (
                    <p role="alert" className="mt-2 text-danger">{error}</p>
                )}
                <button
                    className={styles.button}
                    type="submit"
                    disabled={loading === "pending"}
                >
                    {loading === "pending" ? "Logging in..." : "Log in"}
                </button>
            </form>
        </section>
    );
}
