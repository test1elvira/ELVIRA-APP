// Guest Access Component
// Guest login screen with room verification (no authentication required)

import { Users, ArrowLeft } from "lucide-react";
import { useAsyncState, validateRequired } from "../../utils";
import { useForm } from "../../hooks/useForm";
import { Button, AuthLayout, FormField, PasswordField, Alert } from "../common";
import { authService } from "../../services/auth.service";
import { GuestAccessForm, GuestVerificationResult } from "../../types/auth";

interface GuestAccessProps {
  onAccessGranted: (guestInfo: GuestVerificationResult["guestInfo"]) => void;
  onBackToEmployee: () => void;
}

export const GuestAccess = ({
  onAccessGranted,
  onBackToEmployee,
}: GuestAccessProps) => {
  const asyncState = useAsyncState();

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldError,
  } = useForm<GuestAccessForm>({
    initialValues: {
      roomNumber: "",
      verificationCode: "",
    },
    onSubmit: async (formData: GuestAccessForm) => {
      // Custom validation
      const validation = validateRequired(formData, [
        "roomNumber",
        "verificationCode",
      ]);
      if (!validation.isValid) {
        Object.entries(validation.errors).forEach(([field, error]) => {
          if (error) {
            setFieldError(field as keyof GuestAccessForm, error);
          }
        });
        return;
      }

      // Attempt guest verification
      asyncState.setLoading(true);
      const result = await authService.verifyGuest(formData);

      if (result.success && result.guestInfo) {
        asyncState.setData(result.guestInfo);
        onAccessGranted(result.guestInfo);
      } else {
        asyncState.setError(result.error || "Verification failed");
      }
    },
    validate: (formValues: GuestAccessForm) => {
      const validationErrors: Partial<Record<keyof GuestAccessForm, string>> =
        {};

      if (touched.roomNumber && !formValues.roomNumber) {
        validationErrors.roomNumber = "Room number is required";
      }

      if (touched.verificationCode && !formValues.verificationCode) {
        validationErrors.verificationCode = "Verification code is required";
      }

      return validationErrors;
    },
  });

  const errorMessage = asyncState.error
    ? typeof asyncState.error === "string"
      ? asyncState.error
      : asyncState.error?.message
    : undefined;

  return (
    <>
      <AuthLayout
        icon={Users}
        title="GUEST ACCESS"
        subtitle="ELVIRA CONCIERGE - Enter your room details to access services"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {errorMessage && <Alert type="error" message={errorMessage} />}

          <FormField
            label="Room Number"
            name="roomNumber"
            type="text"
            required
            placeholder="Enter your room number"
            value={values.roomNumber}
            error={
              errors.roomNumber && touched.roomNumber
                ? errors.roomNumber
                : undefined
            }
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="off"
          />

          <PasswordField
            label="Verification Code"
            name="verificationCode"
            value={values.verificationCode}
            error={
              errors.verificationCode && touched.verificationCode
                ? errors.verificationCode
                : undefined
            }
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="••••••"
            required
            autoComplete="off"
          />

          <Button
            type="submit"
            disabled={asyncState.loading}
            className="w-full bg-black hover:bg-gray-800 text-white py-3 text-sm font-medium"
          >
            {asyncState.loading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Accessing Services...</span>
              </div>
            ) : (
              <>→ Access Services</>
            )}
          </Button>

          <div className="text-center">
            <button
              type="button"
              onClick={onBackToEmployee}
              className="flex items-center justify-center space-x-1 text-sm text-gray-600 hover:text-gray-900 mx-auto"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Back to Employee Login</span>
            </button>
          </div>
        </form>
      </AuthLayout>

      {/* Additional Help Text */}
      <div className="mt-6 text-center">
        <p className="text-xs text-gray-500">
          Need help? Contact reception at ext. 0 or visit the front desk
        </p>
      </div>
    </>
  );
};
