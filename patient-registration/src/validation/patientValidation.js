import * as yup from "yup";

export const personalInfoSchema = yup.object({
  fullName: yup
    .string()
    .required("Please enter full name")
    .min(3, "Minimum 3 characters"),

  dateOfBirth: yup
    .string()
    .required("Please select your Date of birth"),

  gender: yup
    .string()
    .required("Please select your Gender"),

  bloodGroup: yup
    .string()
    .required("Please select your Blood group"),

  phone: yup
    .string()
    .nullable()
    .notRequired()
    .matches(/^[0-9+\-\s]*$/, "Invalid phone number"),

  email: yup
    .string()
    .email("Enter a valid email address")
    .nullable()
    .notRequired(),

  state: yup
    .string()
    .required("Please select your State"),

  city: yup
    .string()
    .required("Please select your current city"),
});