// Employee Login Component
// ELVIRA MANAGEMENT SYSTEM login screen with Supabase authentication

import { Building2 } from "lucide-react";
import { validateRequired, validateEmail } from "../../utils";
import { useForm } from "../../hooks/useForm";
import { Button, AuthLayout, FormField, PasswordField, Alert } from "../common";
import { EmployeeLoginForm } from "../../types/auth";
import { useAuth } from "../../hooks/useAuth";

interface EmployeeLoginProps {
  onLoginSuccess: () => void;
  onSwitchToGuest: () => void;
}

export const EmployeeLogin = ({
  onLoginSuccess,
  onSwitchToGuest,
}: EmployeeLoginProps) => {
  const { login, loading, error } = useAuth();

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldError,
  } = useForm<EmployeeLoginForm>({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: async (formData: EmployeeLoginForm) => {
      // Custom validation
      const validation = validateRequired(formData, ["email", "password"]);
      if (!validation.isValid) {
        Object.entries(validation.errors).forEach(([field, error]) => {
          if (error) {
            setFieldError(field as keyof EmployeeLoginForm, error);
          }
        });
        return;
      }

      // Email validation
      if (!validateEmail(formData.email)) {
        setFieldError("email", "Please enter a valid email address");
        return;
      }

      // Attempt login using auth context
      const success = await login(formData.email, formData.password);

      if (success) {
        onLoginSuccess();
      }
      // Errors are handled by auth context
    },
    validate: (formValues: EmployeeLoginForm) => {
      const validationErrors: Partial<Record<keyof EmployeeLoginForm, string>> =
        {};

      if (touched.email && !formValues.email) {
        validationErrors.email = "Email is required";
      } else if (touched.email && !validateEmail(formValues.email)) {
        validationErrors.email = "Please enter a valid email address";
      }

      if (touched.password && !formValues.password) {
        validationErrors.password = "Password is required";
      }

      return validationErrors;
    },
  });

  return (
    <AuthLayout
      icon={Building2}
      title="ELVIRA MANAGEMENT SYSTEM"
      subtitle="Sign in to access your dashboard"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && <Alert type="error" message={error} />}

        <FormField
          label="Email Address"
          name="email"
          type="email"
          required
          placeholder="Your email"
          value={values.email}
          error={errors.email && touched.email ? errors.email : undefined}
          onChange={handleChange}
          onBlur={handleBlur}
          autoComplete="email"
        />

        <PasswordField
          label="Password"
          name="password"
          value={values.password}
          error={
            errors.password && touched.password ? errors.password : undefined
          }
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="••••••••••"
          required
        />

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-black hover:bg-gray-800 text-white py-3 text-sm font-medium"
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Signing In...</span>
            </div>
          ) : (
            <>→ Sign In</>
          )}
        </Button>

        <div className="text-center">
          <button
            type="button"
            onClick={onSwitchToGuest}
            className="text-sm text-gray-600 hover:text-gray-900 underline"
          >
            Are you a guest? Access Guest Dashboard
          </button>
        </div>
      </form>
    </AuthLayout>
  );
};
