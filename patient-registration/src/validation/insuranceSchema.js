import * as Yup from "yup";

export const insuranceSchema = Yup.object({
  provider: Yup.string(),
  policyNumber: Yup.string(),
  documents: Yup.array(),
});