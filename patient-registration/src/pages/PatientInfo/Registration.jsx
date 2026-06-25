import React from "react";
import {Box,Typography,Paper,TextField,Button,MenuItem,InputLabel,InputAdornment}from "@mui/material";
import {Formik,Form}from "formik";
import { stateCities } from "../../data/statesCities";
import {useNavigate}from "react-router-dom";
import {FiUser,FiPhone,FiMail,FiCalendar,FiDroplet,FiMapPin,FiHeadphones}from "react-icons/fi";
import { useFormContext } from "../../Context/FormContext";
import { personalInfoSchema }from "../../validation/patientValidation";
import "./Registration.scss";

const genders = [
  "select your gender",
  "Male",
  "Female",
  "Non-binary",
  "Prefer not to say"
];

const blood = [
  "select your blood group","O+", "A+", "B+", "AB+",
  "O-", "A-", "B-", "AB-"
];

function PersonalInfo() {
  const navigate =useNavigate();
  const {formData,updateFormData,nextStep,}=useFormContext();

  const submit = (values) => {
    updateFormData("personalInfo",values);
    nextStep();
    navigate("/additionalinfo");
  };

  return (
    <div className="personal-page">
      <Box className="personal-header">
        <Box>
          <Typography className="title">Personal Information</Typography>
          <Typography className="subtitle">
            Add your basic information to complete your profile and personalize your healthcare journey.
          </Typography>
        </Box>
        <Box className="support">
          <FiHeadphones size={22} />
          <Box>
            <Typography className="help">Need Help?</Typography>
            <Typography className="contact">Contact Support</Typography>
          </Box>
        </Box>
      </Box>
      <Formik
        initialValues={{
          fullName:formData?.personalInfo?.fullName || "",
          dateOfBirth:formData?.personalInfo?.dateOfBirth || "",
          phone:formData?.personalInfo?.phone || "",
          email:formData?.personalInfo?.email || "",
          gender: formData?.personalInfo?.gender || "",
          bloodGroup:formData?.personalInfo?.bloodGroup || "",
          state:formData?.personalInfo?.state || "",
          city:formData?.personalInfo?.city || "",
        }}
        validationSchema={personalInfoSchema}
        onSubmit={submit}
      >
        {({
          values,
          setFieldValue,
          handleChange,
          errors,
          touched,
          isValid
        }) => (
          <Form>
            <Box className="grid">
              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <InputLabel required>Full Name</InputLabel>
                <TextField
                placeholder="Enter your full name"
                  fullWidth
                  name="fullName"
                  value={values.fullName}
                  onChange={handleChange}
                  error={
                    touched.fullName &&
                    Boolean(errors.fullName)
                  }
                  helperText={
                    touched.fullName &&
                    errors.fullName
                  }
                  slotProps={{
                    input:{
                    startAdornment:(
                      <InputAdornment position="start">
                        <FiUser size={18}/>
                      </InputAdornment>
                    ),
                  },
                  }}
                />
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <InputLabel required>Date of Birth</InputLabel>
                <TextField
                  fullWidth
                  type="date"
                  name="dateOfBirth"
                  InputLabelProps={{shrink: true}}
                  value={values.dateOfBirth}
                  onChange={handleChange}
                  error={
                            touched.dateOfBirth &&
                            Boolean(errors.dateOfBirth)
                        }
                        helperText={
                        touched.dateOfBirth &&errors.dateOfBirth
                        }
                  slotProps={{
                    input:{
                    startAdornment:(
                      <InputAdornment position="start">
                        <FiCalendar />
                      </InputAdornment>
                    ),
                  },
                  }}
                />
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <InputLabel >Phone Number</InputLabel>
                <TextField
                  fullWidth
                  name="phone"
                  value={values.phone}
                  onChange={handleChange}
                  error={
                            touched.phone &&
                            Boolean(errors.phone)
                        }
                        helperText={
                        touched.phone &&
                        errors.phone
                        }
                  slotProps={{
                    input:{
                    startAdornment:(
                      <InputAdornment position="start">
                        <FiPhone />
                      </InputAdornment>
                    ),
                  },
                  }}
                />
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <InputLabel >Email</InputLabel>
                <TextField
                placeholder="Enter your email(optional)"
                  fullWidth
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  error={
                          touched.email &&
                          Boolean(errors.email)
                        }
                        helperText={
                        touched.email &&
                        errors.email
                        }
                  slotProps={{
                    input:{
                    startAdornment:(
                      <InputAdornment position="start">
                        <FiMail />
                      </InputAdornment>
                    ),
                  },
                  }}
                />
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <InputLabel required>Gender</InputLabel>
                <TextField
                  select
                  fullWidth
                  name="gender"
                  value={values.gender}
                  onChange={handleChange}
                  error={
                            touched.gender &&
                            Boolean(errors.gender)
                        }
                        helperText={
                        touched.gender &&
                        errors.gender
                        }
                  slotProps={{
                    input:{
                    startAdornment:(
                      <InputAdornment position="start">
                        <FiUser />
                      </InputAdornment>
                    ),
                  },
                  }}
                >
                  {
                    genders.map((item) => (
                        <MenuItem key={item}value={item}> {item}</MenuItem>
                      ))
                  }

                </TextField>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <InputLabel required>Blood Group</InputLabel>
                <TextField
                placeholder="select your blood group"
                  select
                  fullWidth
                  name="bloodGroup"
                  value={values.bloodGroup}
                  onChange={handleChange}
                  error={
                            touched.bloodGroup &&
                            Boolean(errors.bloodGroup)
                        }
                        helperText={
                        touched.bloodGroup &&
                        errors.bloodGroup
                        }
                  slotProps={{
                    input:{
                    startAdornment:(
                      <InputAdornment position="start">
                        <FiDroplet />
                      </InputAdornment>
                    ),
                  },
                  }}
                >
                  {
                    blood.map((item) => (
                        <MenuItem key={item}value={item}>{item}</MenuItem>
                      ))
                  }
                </TextField>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <InputLabel required>State</InputLabel>
                <TextField
                        className="input-field"
                        select
                        fullWidth
                        name="state"
                        value={values.state}
                        onChange={(e)=>{
                            handleChange(e);
                            setFieldValue("city","");
                        }}
                        error={
                            touched.state &&
                            Boolean(errors.state)
                        }
                        helperText={
                        touched.state &&
                        errors.state
                        }>
                            <MenuItem value="select your state">select your state</MenuItem>
                            {
                            Object.keys(stateCities).map((state)=>(
                            <MenuItem key={state} value={state}>{state}</MenuItem>
                            ))
                            }
                        </TextField>
                    </Box>
              <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <InputLabel required className="input-title">Current City</InputLabel>
                        <TextField
                        className="input-field"
                        select
                        fullWidth
                        name="city"
                        disabled={!values.state}
                        value={values.city}
                        onChange={handleChange}
                        error={
                            touched.city &&
                            Boolean(errors.city)
                        }
                        helperText={
                            touched.city &&
                            errors.city
                        }>
                            <MenuItem value="select your current city">select your current city</MenuItem>
                            {
                            (stateCities[values.state] || []).map((city)=>(
                            <MenuItem key={city} value={city}>{city}</MenuItem>
                            ))
                            }
                            
                        </TextField>
                    </Box>              
            </Box>
            <Box className="required">* These fields are required</Box>
            <Box className="actions">
              <Button
                type="submit"
                variant="contained"
                disabled={!isValid}
              >
                Add Additional Information
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default PersonalInfo;