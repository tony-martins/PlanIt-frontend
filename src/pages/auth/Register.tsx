import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Camera, UserRound, X, ArrowRight } from "lucide-react";
import { authService } from "../../services/authService";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phoneNo: "",
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Create and clean up the image preview URL.
  useEffect(() => {
    if (!avatarFile) {
      setAvatarPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(avatarFile);
    setAvatarPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [avatarFile]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Avatar selection and validation.
  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a PNG, JPG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must not exceed 5MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setAvatarFile(file);
  };

  const removeAvatar = () => {
    setAvatarFile(null);
  };

  // Shared modern input styling.
  const inputClasses = `
    peer w-full rounded-xl border border-white/10
    bg-[#151515] px-4 py-3.5 text-sm text-white
    outline-none transition-all duration-300 ease-out
    placeholder-transparent
    hover:border-white/20
    focus:border-[#c9a96e]
    focus:bg-[#191919]
    focus:ring-4 focus:ring-[#c9a96e]/10
    focus:shadow-[0_0_20px_rgba(201,169,110,0.06)]
  `;

  const labelClasses = `
    pointer-events-none absolute left-3.5 top-[-0.5rem]
    bg-[#151515] px-1 text-xs font-medium
    text-neutral-500 transition-all duration-300
    peer-placeholder-shown:top-3.5
    peer-placeholder-shown:bg-transparent
    peer-placeholder-shown:text-sm
    peer-focus:top-[-0.5rem]
    peer-focus:bg-[#151515]
    peer-focus:text-xs
    peer-focus:text-[#c9a96e]
  `;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.name.trim().length < 2) {
      setError("Your name must contain at least 2 characters.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        phoneNo: formData.phoneNo.trim(),
        avatar: avatarFile,
      };

      await authService.register(payload);

      setSuccess("Account created successfully! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-4 py-10">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#c9a96e]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-[#c9a96e]/10 blur-[140px]" />

      {/* Registration card */}
      <div className="relative w-full max-w-[460px] rounded-2xl border border-white/[0.08] bg-[#101010] p-6 shadow-2xl shadow-black/40 sm:p-9">
        {/* Brand */}
        <Link to="/" className="mb-7 inline-flex">
          <span className="text-2xl font-extrabold tracking-tight text-white">
            PlanIt<span className="text-[#c9a96e]">.</span>
          </span>
        </Link>

        {/* Heading */}
        <div className="mb-7">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c9a96e]">
            Get started with PlanIt
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white">
            Create your account
          </h1>

          <p className="mt-3 text-sm leading-6 text-neutral-400">
            Join PlanIt and start discovering and creating programmes.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Avatar upload */}
          <div className="flex flex-col items-center pb-2">
            <div className="group relative">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-[#c9a96e]/30 bg-[#1a1a1a] ring-4 ring-[#c9a96e]/5 transition-all duration-300 group-hover:ring-[#c9a96e]/20">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Profile preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={38} className="text-neutral-600" />
                )}
              </div>

              <label
                htmlFor="avatar"
                className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#101010] bg-[#c9a96e] text-[#101010] transition-all duration-300 hover:scale-110 hover:bg-[#dfbd87]"
                title="Upload profile picture"
              >
                <Camera size={16} />
              </label>

              {avatarFile && (
                <button
                  type="button"
                  onClick={removeAvatar}
                  className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#252525] text-neutral-300 transition hover:bg-red-500 hover:text-white"
                  aria-label="Remove profile picture"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <input
              id="avatar"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleAvatarChange}
              className="hidden"
            />

            <p className="mt-3 text-sm font-medium text-neutral-300">
              Profile picture{" "}
              <span className="text-neutral-600">(Optional)</span>
            </p>

            <p className="mt-1 text-xs text-neutral-600">
              PNG, JPG or WEBP · Maximum 5MB
            </p>
          </div>

          {/* Full name */}
          <div className="relative">
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Full name"
              value={formData.name}
              onChange={handleChange}
              required
              className={inputClasses}
            />
            <label htmlFor="name" className={labelClasses}>
              Full name
            </label>
          </div>

          {/* Email */}
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              required
              className={inputClasses}
            />
            <label htmlFor="email" className={labelClasses}>
              Email address
            </label>
          </div>

          {/* Phone */}
          <div className="relative">
            <input
              id="phoneNo"
              name="phoneNo"
              type="tel"
              autoComplete="tel"
              placeholder="Phone number (optional)"
              value={formData.phoneNo}
              onChange={handleChange}
              className={inputClasses}
            />
            <label htmlFor="phoneNo" className={labelClasses}>
              Phone number (optional)
            </label>
          </div>

          {/* Password */}
          <div>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
                className={`${inputClasses} pr-12`}
              />

              <label htmlFor="password" className={labelClasses}>
                Password
              </label>

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 transition-colors duration-200 hover:text-[#c9a96e]"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <p className="mt-2 text-xs text-neutral-500">
              Must contain at least 8 characters.
            </p>
          </div>

          {/* Confirm password */}
          <div className="relative">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className={`${inputClasses} pr-12`}
            />

            <label htmlFor="confirmPassword" className={labelClasses}>
              Confirm password
            </label>

            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 transition-colors duration-200 hover:text-[#c9a96e]"
              aria-label="Toggle confirm password visibility"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="animate-in fade-in slide-in-from-top-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400 duration-300"
            >
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div
              role="status"
              className="rounded-xl border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-400"
            >
              {success}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b08a4e] to-[#d2b078] px-4 py-3.5 font-semibold text-[#0b0b0b] shadow-lg shadow-[#c9a96e]/10 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-xl hover:shadow-[#c9a96e]/20 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#0b0b0b]/30 border-t-[#0b0b0b]" />
                Creating account...
              </>
            ) : (
              <>
                Create Account
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </form>

        {/* Login link */}
        <p className="mt-7 text-center text-sm text-neutral-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#c9a96e] transition-colors hover:text-[#dfbd87]"
          >
            Sign in
          </Link>
        </p>

        {/* Footer */}
        <p className="mt-6 text-center text-xs leading-5 text-neutral-600">
          By creating an account, you agree to use PlanIt responsibly and
          respect event organizers and attendees.
        </p>
      </div>
    </main>
  );
}
