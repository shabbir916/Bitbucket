import { useForm } from "react-hook-form";
import { loginAdmin } from "../api/authApi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    setServerError("");
    try {
      await loginAdmin(data);
      navigate("/feedback-list");
    } catch (err) {
      setServerError(
        err?.response?.data?.message || "Login failed. Try again.",
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4f6f8] p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-[420px] bg-white p-8 rounded-xl shadow"
      >
        <h2 className="text-center mb-6 text-xl font-semibold text-slate-800">
          Admin Login
        </h2>

        {serverError && (
          <p className="text-red-600 text-sm mb-3 text-center">{serverError}</p>
        )}

        <div className="space-y-1 mb-6">
          <label className="block text-sm mb-1 text-gray-700">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address",
              },
            })}
            className="w-full rounded-lg border px-3 py-2 focus:border-blue-500 focus:outline-none"
            placeholder="Enter email"
          />
          {errors?.email && (
            <p className="text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1 mb-6">
          <label className="block text-sm mb-1 text-gray-700">
            Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Minimum 6 characters",
              },
            })}
            className="w-full rounded-lg border px-3 py-2 focus:border-blue-500 focus:outline-none"
            placeholder="Enter password"
          />
          {errors?.password && (
            <p className="text-xs text-red-500">{errors.password.message}</p>
          )}
        </div>

        <button
          disabled={isSubmitting}
          className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold disabled:bg-blue-300"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
