import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import {
  Box,
  Paper,
  Typography,
  TextField,
  MenuItem,
  Grid,
  Button,
  InputAdornment,
  Link,
  InputLabel,Select
} from "@mui/material";

import {
  Phone,
  KeyboardArrowDown,
  HeadsetMicOutlined,
} from "@mui/icons-material";
import "./AdditionalInfo.scss";
import Sidebar from "../../components/Sidebar/Sidebar";
import { useFormContext } from "../../Context/FormContext";
import { additionalInfoSchema } from "../../validation/additionalInfoSchema";

function AdditionalInfo() {
  const navigate = useNavigate();
  const { formData, updateFormData, prevStep, nextStep } = useFormContext();
  const [step, setStep] = useState(1);

  const initialValues = formData.additionalInfo || {
    height: "",
    heightUnit: "cm",
    weight: "",
    weightUnit: "kg",
    bloodPressure: "",
    bloodSugar: "",
    physicalActivityLevel: "",
    dietaryPreference: "",
    smokingStatus: "",
    alcoholConsumption: "",
    emergencyContactRelation: "",
    emergencyContactPhone: "",
  };

  const heightUnitOptions = [
    { value: "cm", label: "cm" },
    { value: "in", label: "in" },
  ]; 

  const weightUnitOptions = [
    { value: "kg", label: "kg" },
    { value: "lb", label: "lb" },
  ];

  const activityOptions = [
    { value: "sedentary", label: "Sedentary" },
    { value: "lightly-active", label: "Lightly Active" },
    { value: "moderately-active", label: "Moderately Active" },
    { value: "very-active", label: "Very Active" },
  ];

  const dietaryOptions = [
    { value: "no-preference", label: "No Preference" },
    { value: "vegetarian", label: "Vegetarian" },
    { value: "vegan", label: "Vegan" },
    { value: "non-vegetarian", label: "Non-Vegetarian" },
  ];

  const smokingOptions = [
    { value: "never", label: "Never Smoked" },
    { value: "former", label: "Former Smoker" },
    { value: "occasional", label: "Occasional Smoker" },
    { value: "regular", label: "Regular Smoker" },
  ];

  const alcoholOptions = [
    { value: "never", label: "Never" },
    { value: "occasionally", label: "Occasionally" },
    { value: "regular", label: "Regularly" },
  ];

  const relationOptions = [
    { value: "spouse", label: "Spouse" },
    { value: "parent", label: "Parent" },
    { value: "sibling", label: "Sibling" },
    { value: "child", label: "Child" },
    { value: "friend", label: "Friend" },
    { value: "other", label: "Other" },
  ];

  return (
    <Paper className="page-additional">

      <Paper className="additional-form">

        <Box className="additional-header">
          <Box>
            <Typography variant="h5" className="additional-header-title">
              Additional Information
            </Typography>
            <Typography variant="body2" color="text.secondary" className="additional-header-subtitle">
              Enhance your profile with optional details for a more personalized health journey.
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={1} className="additional-support">
            <HeadsetMicOutlined />
                <Box  sx={{display:"flex",flexDirection:"column",gap:"1px",width:"111px",height:"38px",}}>
              <Typography variant="body2" className="additional-element">
                Need Help?
              </Typography>
              <Link href="#" className="additional-contact">
                Contact Support
              </Link>
            </Box>
          </Box>
        </Box>

        <Formik
          initialValues={initialValues}
          validationSchema={additionalInfoSchema}
          enableReinitialize
          onSubmit={(values) => {
            updateFormData("additionalInfo", values);
            nextStep();
            navigate("/medicalhistory");
          }}
        >
          {({ values,errors,touched, handleChange }) => (
            <Form>

              <Grid container spacing={2} rowSpacing={2} columnSpacing="40px"
              sx={{width:'1098px',
                    position:'absolute',
                    top:'104px',
                }}>

                <Grid item xs={12} md={6} className="add-input-group">
                  <Box className="unit-field">
                    <InputLabel className="add-input-label">Height</InputLabel>
                    <Box className="unit-box">
                      <TextField
                      type="number"
                      name="height"
                      value={values.height}
                      onChange={handleChange}
                      placeholder="Enter height"
                      className="number-part"
                      error={touched.height && Boolean(errors.height)}
                      helperText={touched.height && errors.height}
                      />

                      <Select
                      name="heightUnit"
                      value={values.heightUnit}
                      onChange={handleChange}
                      className="unit-part"
                      >
                          <MenuItem value="">Select Unit</MenuItem>
                        <MenuItem value="cm">cm</MenuItem>
                        <MenuItem value="ft">ft</MenuItem>
                      </Select>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6} className="add-input-group">
                  <Box className="unit-field">
                    <InputLabel className="add-input-label">Weight</InputLabel>
                    <Box className="unit-box">
                      <TextField
                      type="number"
                      name="weight"
                      value={values.weight}
                      onChange={handleChange}
                      placeholder="Enter weight"
                      className="number-part"
                      error={touched.weight && Boolean(errors.weight)}
                      helperText={touched.weight && errors.weight}
                      />

                      <Select
                      name="weightUnit"
                      value={values.weightUnit}
                      onChange={handleChange}
                      className="unit-part"
                      >
                          <MenuItem value="">Select Unit</MenuItem>
                        <MenuItem value="kg">kg</MenuItem>
                        <MenuItem value="lb">lb</MenuItem>
                      </Select>
                    </Box>
                  </Box>
                </Grid>     
          
                <Grid item xs={12} md={6} className="add-input-group">
                  <InputLabel className="add-input-label">Blood Pressure</InputLabel>
                  <TextField
                  placeholder="Enter Blood Pressure (If Known), e.g. 120/80"
                    className="add-input-field"
                    fullWidth
                    name="bloodPressure"
                    value={values.bloodPressure}
                    onChange={handleChange}
                    error={touched.bloodPressure && Boolean(errors.bloodPressure)}
                    helperText={touched.bloodPressure && errors.bloodPressure}
                    slotProps={{
                        input: {
                          endAdornment: (
                            <InputAdornment position="end">
                              <Typography variant="body2">mmHg</Typography>
                            </InputAdornment>
                          ),
                        },
                      }}
                  />
                </Grid>

                <Grid item xs={12} md={6} className="add-input-group">
                    <InputLabel className="add-input-label">Blood Sugar</InputLabel>
                  <TextField
                  className="add-input-field"
                    fullWidth
                    name="bloodSugar"
                    value={values.bloodSugar}
                    onChange={handleChange}
                    error={touched.bloodSugar && Boolean(errors.bloodSugar)}
                    helperText={touched.bloodSugar && errors.bloodSugar}
                    slotProps={{
                        input: {
                          endAdornment: (
                            <InputAdornment position="end">
                              <Typography variant="body2">mg/dl</Typography>
                            </InputAdornment>
                          ),
                        },
                      }}
                  />
                </Grid>

                <Grid item xs={12} md={6} className="add-input-group">
                  <InputLabel className="add-input-label">Physical Activity</InputLabel>  
                  <TextField
                    className="add-input-field"
                    select
                    fullWidth
                    name="physicalActivityLevel"
                    value={values.physicalActivityLevel}
                    onChange={handleChange}
                    error={touched.physicalActivityLevel && Boolean(errors.physicalActivityLevel)}
                    helperText={touched.physicalActivityLevel && errors.physicalActivityLevel}
                  >
                    {activityOptions.map((opt) => (
                      <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid item xs={12} md={6} className="add-input-group">
                  <InputLabel className="add-input-label">Dietary Preference</InputLabel>
                  <TextField
                  className="add-input-field"
                    select
                    fullWidth
                    name="dietaryPreference"
                    value={values.dietaryPreference}
                    onChange={handleChange}
                    error={touched.dietaryPreference && Boolean(errors.dietaryPreference)}
                    helperText={touched.dietaryPreference && errors.dietaryPreference}
                  >
                    {dietaryOptions.map((opt) => (
                      <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid item xs={12} md={6} className="add-input-group">
                    <InputLabel className="add-input-label">Smoking Status</InputLabel>
                  <TextField
                  className="add-input-field"
                    select
                    fullWidth
                    name="smokingStatus"
                    value={values.smokingStatus}
                    onChange={handleChange}
                    error={touched.smokingStatus && Boolean(errors.smokingStatus)}
                    helperText={touched.smokingStatus && errors.smokingStatus}
                  >
                    {smokingOptions.map((opt) => (
                      <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid item xs={12} md={6} className="add-input-group">
                  <InputLabel className="add-input-label">Alcohol Consumption</InputLabel>
                  <Box className="select-wrapper">
                  <TextField
                  className="add-input-field"
                    select
                    fullWidth
                    name="alcoholConsumption"
                    value={values.alcoholConsumption}
                    onChange={handleChange}
                    error={touched.alcoholConsumption && Boolean(errors.alcoholConsumption)}
                    helperText={touched.alcoholConsumption && errors.alcoholConsumption}
                  >
                    {alcoholOptions.map((opt) => (
                      <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </MenuItem>
                    ))}
                  </TextField>
                    </Box>
                </Grid>

                <Grid item xs={12} md={6} className="add-input-group">
                  <InputLabel required className="add-input-label">Emergency Relation</InputLabel>
                  <Box className="select-wrapper">
                  <TextField
                  className="add-input-field"
                    select
                    fullWidth
                    name="emergencyContactRelation"
                    value={values.emergencyContactRelation}
                    onChange={handleChange}
                    error={touched.emergencyContactRelation && Boolean(errors.emergencyContactRelation)}
                    helperText={touched.emergencyContactRelation && errors.emergencyContactRelation}
                  >
                    {relationOptions.map((opt) => (
                      <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </MenuItem>
                    ))}
                  </TextField>
                    </Box>
                </Grid>

                <Grid item xs={12} md={6} className="add-input-group">
                    <InputLabel required className="add-input-label">Emergency Contact</InputLabel>
                  <TextField
                  className="add-input-field"
                    fullWidth
                    name="emergencyContactPhone"
                    value={values.emergencyContactPhone}
                    onChange={handleChange}
                    error={touched.emergencyContactPhone && Boolean(errors.emergencyContactPhone)}
                    helperText={touched.emergencyContactPhone && errors.emergencyContactPhone}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Phone />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              </Grid>

              <Box display="flex" justifyContent="space-between" mt={3} className="additional-actions">
                <Button className="add-skip" onClick={() => {
                  nextStep();
                  navigate("/review");
                }}>
                  Skip
                </Button>

                <Box display="flex" gap={2} className="additional-actions-left">
                  <Button className="add-go-back" onClick={() => {
                    prevStep();
                    navigate("/");
                  }}>
                    Back
                  </Button>

                  <Button type="submit" variant="contained" className="add-medical-history-btn">
                    Continue
                  </Button>
                </Box>
              </Box>

            </Form>
          )}
        </Formik>
      </Paper>
    </Paper>
  );
}

export default AdditionalInfo;