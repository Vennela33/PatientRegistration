import * as Yup from "yup";

export const medicalHistorySchema = Yup.object({

allergies:
Yup.string()
.max(
500,
"Limit is 500 characters"
),

currentMedications:
Yup.string()
.max(
500,
"Limit is 500 characters"
),

existingConditions:
Yup.string()
.max(
500,
"Limit is 500 characters"
),

pastSurgeries:
Yup.string()
.max(
500,
"Limit is 500 characters"
)

});