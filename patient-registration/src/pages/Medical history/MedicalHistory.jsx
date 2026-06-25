import React, { useState } from "react";
import {Grid,
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    InputLabel
} from "@mui/material";
import {Formik, Form}from "formik";
import {useNavigate}from "react-router-dom";
import {FiHeadphones}from "react-icons/fi";
import Sidebar from "../../components/Sidebar/Sidebar";
import {useFormContext}from "../../Context/FormContext";
import {medicalHistorySchema}from "../../validation/medicalHistorySchema";
import "./MedicalHistory.scss";

const initialValues = {
    allergies: "",
    currentMedications: "",
    existingConditions: "",
    pastSurgeries: ""
};

function MedicalHistory() {
    const navigate =useNavigate();
    const [step,setStep] =useState(3);
    const {updateFormData,prevStep,nextStep,} =useFormContext();
    const submit = (values) => {
        updateFormData("medicalHistory",values);
        nextStep();
        navigate("/insurance" );
    };

    return (
        <Box className="medical-layout">
            <Paper className="medical-content"elevation={0}>
                <Box className="medical-header">
                    <Box>
                        <Typography className="title">Medical History</Typography>
                        <Typography className="subtitle">
                            Add information about your past treatments, medications and health conditions
                        </Typography>
                    </Box>
                    <Box className="medicalsupport">
                        <FiHeadphones />
                        <Box>
                            <Typography className="label">Need Help?</Typography>
                            <Typography className="link">Contact Support</Typography>
                        </Box>
                    </Box>
                </Box>
                <Formik
                    initialValues={initialValues}
                    validationSchema={medicalHistorySchema}
                    onSubmit={submit}
                >
                    {({
                        values,
                        handleChange,
                        errors,
                        touched
                    }) => (
                        <Form>
                            <Grid container spacing={4}>
                            <Grid size={{xs:12}} >
                                <InputLabel>Allergies</InputLabel>
                                <TextField
        
                                    multiline
                                    rows={2}
                                    fullWidth
                                    name="allergies"
                                    placeholder="List allergies"
                                    value={values.allergies}
                                    onChange={handleChange}
                                    error={
                                        touched.allergies &&
                                        Boolean(errors.allergies )
                                    }
                                    helperText={
                                        touched.allergies &&
                                        errors.allergies
                                    }
                                />
                                </Grid>
                                <Grid size={{xs:12}}>
                                <InputLabel>Current Medications</InputLabel>
                                <TextField
                                    multiline
                                    rows={2}
                                    fullWidth
                                   
                                    name="currentMedications"
                                    value={values.currentMedications}
                                    onChange={handleChange}
                                    helperText={
                                        `${values.currentMedications.length}/500`
                                    }
                                />
                                </Grid>
                <Grid size={{ xs: 12 }}>
                                <InputLabel>Existing Conditions</InputLabel>
                                <TextField
                                    multiline
                                    rows={2}
                                    fullWidth
                                    name="existingConditions"
                                    value={values.existingConditions}
                                    onChange={handleChange}
                                />
                                </Grid>
                                                <Grid size={{ xs: 12 }}>

                                <InputLabel>Previous Surgeries</InputLabel>
                                <TextField
                                    multiline
                                    rows={2}
                                    fullWidth
                                    name="pastSurgeries"
                                    value={values.pastSurgeries}
                                    onChange={handleChange}
                                    helperText={
                                        `${values.pastSurgeries.length}/500`
                                    }
                                />
                                </Grid>
                                <Box className="buttons">
                                    <Button
                                        onClick={() => {
                                            nextStep();
                                            navigate("/review");
                                        }}
                                    >
                                        Skip for now
                                    </Button>
                                    <Box>
                                        <Button
                                            onClick={() => {
                                                prevStep();
                                                navigate("/additionalinfo");
                                            }}
                                        >
                                            Go Back
                                        </Button>
                                        <Button type="submit" variant="contained" className="next">
                                            Add Insurance Information
                                        </Button>
                                    </Box>
                                </Box>
                            </Grid>
                        </Form>
                    )}
                </Formik>
            </Paper>
        </Box>
    );
}

export default MedicalHistory;