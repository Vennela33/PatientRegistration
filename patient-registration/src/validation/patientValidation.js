import * as yup from "yup";

export const personalInfoSchema = yup.object({
  fullName: yup
    .string()
    .required("Full name is required")
    .min(3, "Minimum 3 characters"),

  dateOfBirth: yup
    .string()
    .required("Date of birth is required"),

  gender: yup
    .string()
    .required("Gender is required"),

  bloodGroup: yup
    .string()
    .required("Blood group is required"),

  phone: yup
    .string()
    .nullable()
    .notRequired()
    .matches(/^[0-9+\-\s]*$/, "Invalid phone number"),

  email: yup
    .string()
    .email("Invalid email address")
    .nullable()
    .notRequired(),

  state: yup
    .string()
    .required("State is required"),

  city: yup
    .string()
    .required("City is required"),
});