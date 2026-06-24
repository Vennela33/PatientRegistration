import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FiUser, FiPhone, FiMail, FiCalendar, FiDroplet, FiMapPin, FiHeadphones } from "react-icons/fi";
import { useFormContext } from "../../Context/FormContext";
import Input from "../../components/FormInput/FormInput";
import Select from "../../components/Select/Select";
import Button from "../../components/Button/Button";
import { personalInfoSchema } from "../../validation/patientValidation";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./Registration.scss";
import MainLayout from "../../Layout/MainLayout";


const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "non-binary", label: "Non-binary" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

const bloodGroupOptions = [
  { value: "O+", label: "O+" },
  { value: "A+", label: "A+" },
  { value: "B+", label: "B+" },
  { value: "AB+", label: "AB+" },
  { value: "O-", label: "O-" },
  { value: "A-", label: "A-" },
  { value: "B-", label: "B-" },
  { value: "AB-", label: "AB-" },
  { value: "dont-know", label: "Don't Know" },
];

const stateOptions = [
  { value: "andhra-pradesh", label: "Andhra Pradesh" },
  { value: "arunachal-pradesh", label: "Arunachal Pradesh" },
  { value: "assam", label: "Assam" },
  { value: "bihar", label: "Bihar" },
  { value: "chhattisgarh", label: "Chhattisgarh" },
  { value: "delhi", label: "Delhi" },
  { value: "goa", label: "Goa" },
  { value: "gujarat", label: "Gujarat" },
  { value: "haryana", label: "Haryana" },
  { value: "himachal-pradesh", label: "Himachal Pradesh" },
  { value: "jharkhand", label: "Jharkhand" },
  { value: "karnataka", label: "Karnataka" },
  { value: "kerala", label: "Kerala" },
  { value: "madhya-pradesh", label: "Madhya Pradesh" },
  { value: "maharashtra", label: "Maharashtra" },
  { value: "odisha", label: "Odisha" },
  { value: "punjab", label: "Punjab" },
  { value: "rajasthan", label: "Rajasthan" },
  { value: "tamil-nadu", label: "Tamil Nadu" },
  { value: "telangana", label: "Telangana" },
  { value: "uttar-pradesh", label: "Uttar Pradesh" },
  { value: "uttarakhand", label: "Uttarakhand" },
  { value: "west-bengal", label: "West Bengal" },
  { value: "other", label: "Other" },
];

function PersonalInfo() {
  const navigate = useNavigate();
  const { formData, updateFormData, nextStep } = useFormContext();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(personalInfoSchema),
    defaultValues: formData.personalInfo,
    mode: "onChange",
  });

  const onSubmit = (data) => {
    updateFormData("personalInfo", data);
    nextStep();
    navigate("/additional-info");
  };

  return (
    
    <div className="page-personal fade-in">
    <div className="page-container">
      <div className="personal-header">
        <div className="header-left">
          <h2>Personal Information</h2>
          <p>Add your basic information to complete your profile and personalize your healthcare journey.</p>
        </div>
        <div className="support-badge">
          <FiHeadphones className="support-icon" />
          <div className="support-text">
            <span className="support-label">Need Help?</span>
            <a href="#" className="support-link">Contact Support</a>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="personal-form">
        <div className="form-grid">
          <Input
            label="Full Name"
            name="fullName"
            placeholder="Enter your full name"
            required
            icon={FiUser}
            error={errors.fullName?.message}
            {...register("fullName")}
          />

          <Input
            label="Date of Birth"
            name="dateOfBirth"
            type="date"
            required
            icon={FiCalendar}
            rightIcon={FiCalendar}
            error={errors.dateOfBirth?.message}
            {...register("dateOfBirth")}
          />

          <Input
            label="Phone Number"
            name="phone"
            type="tel"
            placeholder="+91 9876 543 210"
            icon={FiPhone}
            error={errors.phone?.message}
            {...register("phone")}
          />

          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter your email (optional)"
            icon={FiMail}
            error={errors.email?.message}
            {...register("email")}
          />

          <Select
            label="Gender"
            name="gender"
            required
            options={genderOptions}
            placeholder="Select your gender"
            icon={FiUser}
            error={errors.gender?.message}
            {...register("gender")}
          />

          <Select
            label="Blood Group"
            name="bloodGroup"
            required
            options={bloodGroupOptions}
            placeholder="Select your blood group"
            icon={FiDroplet}
            error={errors.bloodGroup?.message}
            {...register("bloodGroup")}
          />

          <Select
            label="State"
            name="state"
            required
            options={stateOptions}
            placeholder="Select state"
            icon={FiMapPin}
            error={errors.state?.message}
            {...register("state")}
          />

          <Input
            label="City"
            name="city"
            placeholder="Enter your city"
            required
            icon={FiMapPin}
            error={errors.city?.message}
            {...register("city")}
          />
        </div>

        <div className="required-fields-banner">
          <span className="banner-asterisk">*</span> These fields are required!
        </div>

        <div className="personal-actions">
          <Button type="submit" size="lg" disabled={!isValid} className="action-next-btn">
            Add Additional Information
          </Button>
        </div>
      </form>
      </div>
    </div>
  );
}

export default PersonalInfo;
