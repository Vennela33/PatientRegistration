import * as Yup from "yup";

// helper: BP validation (120/80)
const bpRegex = /^(?:\d{2,3})\/(?:\d{2,3})$/;

// helper: only digits, safe range check done in test
const isNumber = (val) => /^\d+(\.\d+)?$/.test(val);

export const additionalInfoSchema = Yup.object({
  // HEIGHT
  height: Yup.number()
    .typeError("Height must be a number")
    .required("Height is required")
    .test("height-range", "Height must be valid", function (value) {
      const { heightUnit } = this.parent;

      if (!value) return false;

      if (heightUnit === "cm") {
        return value >= 50 && value <= 250;
      }

      if (heightUnit === "ft") {
        return value >= 1 && value <= 8;
      }

      return false;
    }),

  heightUnit: Yup.string().required(),

  // WEIGHT
  weight: Yup.number()
    .typeError("Weight must be a number")
    .required("Weight is required")
    .test("weight-range", "Invalid weight", function (value) {
      const { weightUnit } = this.parent;

      if (!value) return false;

      if (weightUnit === "kg") {
        return value >= 2 && value <= 500;
      }

      if (weightUnit === "lb") {
        return value >= 5 && value <= 1100;
      }

      return false;
    }),

  weightUnit: Yup.string().required(),

  // BLOOD PRESSURE
  bloodPressure: Yup.string()
    .required("Blood pressure is required")
    .matches(bpRegex, "Format must be 120/80")
    .test("bp-range", "Enter realistic BP (90-200 / 60-130)", (value) => {
      if (!value) return false;

      const [sys, dia] = value.split("/").map(Number);

      return (
        sys >= 90 &&
        sys <= 200 &&
        dia >= 60 &&
        dia <= 130 &&
        sys > dia
      );
    }),

  // BLOOD SUGAR
  bloodSugar: Yup.number()
    .typeError("Blood sugar must be a number")
    .required("Blood sugar is required")
    .min(0, "Cannot be negative")
    .max(500, "Blood sugar too high"),

  // ENUMS
  physicalActivityLevel: Yup.string().required("Required"),
  dietaryPreference: Yup.string().required("Required"),
  smokingStatus: Yup.string().required("Required"),
  alcoholConsumption: Yup.string().required("Required"),

  // EMERGENCY
  emergencyContactRelation: Yup.string().required("Relation is required"),

  emergencyContactPhone: Yup.string()
    .required("Emergency contact is required")
    .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit number"),

}).test(
  "different-from-personal",
  "Emergency contact must be different from personal number",
  function (values) {
    const personal = values?.personalPhone; // if you pass it from previous step
    if (!personal) return true;

    return values.emergencyContactPhone !== personal;
  }
);