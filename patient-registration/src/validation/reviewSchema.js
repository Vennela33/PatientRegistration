import * as Yup from "yup";

export const reviewSchema = Yup.object({

password: Yup.string()
.required("Password required")
.min(8)
.matches(/[a-z]/)
.matches(/[A-Z]/)
.matches(/[\d!@#$%^&*]/),

confirmPassword: Yup.string()
.oneOf(
[Yup.ref("password")],
"Passwords must match"
)
.required(),

});