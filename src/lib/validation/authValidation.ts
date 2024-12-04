import * as yup from "yup";

export const signupSchema = yup.object().shape({
  fullName: yup.string().required("Full Name is required"),
  birthday: yup
    .date()
    .transform((value, originalValue) => {
      return originalValue ? new Date(originalValue) : null;
    })
    .required("Birthday is required"),
  phoneNumber: yup.string().required("Phone number is required"),
  address: yup.string().required("Address is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
});

export const signinSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});
