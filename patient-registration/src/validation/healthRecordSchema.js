import * as Yup from "yup";

export const healthRecordsSchema = Yup.object({
  documents: Yup.array()
    .max(10, "Maximum 10 files allowed")
    .nullable(),
});