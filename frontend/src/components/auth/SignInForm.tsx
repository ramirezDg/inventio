import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Button from "../ui/button/Button";
import LanguageSelector from "../common/LanguageSelector";
import { useTranslation } from "react-i18next";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { login } from "../../service/auth.service";

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email(() => t("validation.invalidEmail") || "Invalid email")
      .required(() => t("validation.required") || "Required"),
    password: Yup.string().required(
      () => t("validation.required") || "Required",
    ),
  });

  /* const handleSubmit = async (values: typeof initialValues, { setSubmitting, setFieldError }) => {
    // Aquí va la lógica de envío
      try {
        const response = await login(values);

        // guardar token
        localStorage.setItem("token", response.access_token);

        // redirigir
        navigate("/dashboard");

      } catch (error: any) {

        // si backend devuelve error 401
        if (error.response?.status === 401) {
          setFieldError("password", "Invalid credentials");
        } else {
          console.error(error);
        }

      } finally {
        setSubmitting(false);
      }
    }} */

  return (
    <div className="flex flex-col flex-1">
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="flex justify-end mb-5 sm:mb-8">
            <LanguageSelector />
          </div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              {t("auth.welcome")}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and password to sign in!
            </p>
          </div>
          <div>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={async (values, { setSubmitting, setFieldError }) => {
                try {
                  /*  const response = await login(values);

                  // guardar token
                  localStorage.setItem("token", response.access_token); */

                  // redirigir
                  navigate("/form-elements");
                } catch (error: any) {
                  // si backend devuelve error 401
                  /* if (error.response?.status === 401) {
                    setFieldError("password", "Invalid credentials");
                  } else {
                    console.error(error);
                  } */
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {({ isSubmitting }) => (
                <Form>
                  <div className="space-y-6">
                    <div>
                      <Label>
                        {t("auth.email")}{" "}
                        <span className="text-error-500">*</span>
                      </Label>
                      <Field
                        as={Input}
                        name="email"
                        placeholder="info@gmail.com"
                      />
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-error-500 text-xs mt-1"
                      />
                    </div>
                    <div>
                      <Label>
                        {t("auth.password")}{" "}
                        <span className="text-error-500">*</span>
                      </Label>
                      <div className="relative">
                        <Field
                          as={Input}
                          name="password"
                          type={showPassword ? "text" : "password"}
                          placeholder={t("auth.EnterPassword")}
                        />
                        <span
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                        >
                          {showPassword ? (
                            <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                          ) : (
                            <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                          )}
                        </span>
                      </div>
                      <ErrorMessage
                        name="password"
                        component="div"
                        className="text-error-500 text-xs mt-1"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Link
                        to="/reset-password"
                        className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
                      >
                        {t("auth.forgotPassword")}
                      </Link>
                    </div>
                    <div>
                      <Button
                        className="w-full"
                        size="sm"
                        type="submit"
                        disabled={isSubmitting}
                      >
                        {t("auth.signIn")}
                      </Button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
