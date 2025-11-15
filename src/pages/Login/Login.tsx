import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { BsEyeSlashFill } from "react-icons/bs";
import { AiFillEye } from "react-icons/ai";
import sideImage from "/src/assets/imges/login.png";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  // Formik setup
  const initialValues = {
    userName: "",
    password: "",
  };

  const validationSchema = Yup.object({
    userName: Yup.string()
      .min(3, "Username must be at least 3 characters")
      .required("User Name is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      console.log("Login form data", values);
      alert("Login submitted: " + JSON.stringify(values, null, 2));
      // هنا يمكنك تنفيذ طلب تسجيل الدخول على endpoint الخاص بك
    },
  });

  return (
    <div className="min-h-screen flex bg-white">
      {/* الجانب الأيسر بالصورة */}
      <div className="relative w-1/2 hidden md:block p-8 my-7">
        <img
          src={sideImage}
          alt="Side graphic"
          className="h-150 w-full rounded-[30px] object-cover"
        />
        <div className="absolute top-1/4 left-10 text-white max-w-xs">
          <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">Lorem Ipsum</h1>
          <p className="text-lg drop-shadow-md">
            This is a sample paragraph describing something related to the image.
          </p>
        </div>
      </div>

      {/* الجانب الأيمن - نموذج تسجيل الدخول */}
      <div className="w-full md:w-1/2 p-8 space-y-8 flex items-center justify-center">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Welcome Back to TOTC</h1>

          <div className="bg-[#92D6D6] rounded-[50px] p-1 mb-6">
            <div className="flex rounded-[50px] overflow-hidden">
              <button
                className="flex-1 py-3 bg-[#49BBBD] text-white font-semibold transition-colors duration-300 rounded-[50px]"
              >
                Login
              </button>
              <button className="flex-1 py-3 bg-[#92D6D6] text-gray-800 font-semibold transition-colors duration-300 hover:bg-[#49BBBD] rounded-[50px]">
                Register
              </button>
            </div>
          </div>

          <form className="space-y-4" onSubmit={formik.handleSubmit} noValidate>
            {/* UserName */}
            <div>
              <label htmlFor="userName" className="block text-sm font-medium text-gray-700">
                User Name
              </label>
              <input
                type="text"
                id="userName"
                name="userName"
                className={`mt-1 block w-full px-4 py-2 border rounded-[50px] focus:outline-none focus:ring-2 ${
                  formik.touched.userName && formik.errors.userName
                    ? "border-red-500 focus:ring-red-400"
                    : "border-[#BBE5E6] focus:ring-[#49BBBD]"
                }`}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.userName}
              />
              {formik.touched.userName && formik.errors.userName ? (
                <p className="text-red-500 text-xs mt-1">{formik.errors.userName}</p>
              ) : null}
            </div>

            {/* Password with toggle */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  className={`mt-1 block w-full px-4 py-2 border rounded-[50px] focus:outline-none focus:ring-2 ${
                    formik.touched.password && formik.errors.password
                      ? "border-red-500 focus:ring-red-400"
                      : "border-[#BBE5E6] focus:ring-[#49BBBD]"
                  }`}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#49BBBD]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  tabIndex={-1}
                >
                  {showPassword ? <AiFillEye size={20} /> : <BsEyeSlashFill size={20} />}
                </button>
              </div>
              {formik.touched.password && formik.errors.password ? (
                <p className="text-red-500 text-xs mt-1">{formik.errors.password}</p>
              ) : null}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="rounded-[50px] w-[150px] bg-[#49BBBD] py-3 text-white font-semibold hover:bg-[#3a8e8f] transition-colors duration-300"
                disabled={formik.isSubmitting}
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
