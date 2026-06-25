import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {Box,Paper,Grid,Typography,Button,TextField,IconButton,InputAdornment,Stack} from "@mui/material";
import {Formik,Form} from "formik";
import {
    FiHeadphones,
    FiEye,
    FiEyeOff,
    FiRefreshCw,
    FiAlertTriangle,
    FiCheckCircle
} from "react-icons/fi";
import { useFormContext } from "../../Context/FormContext";
import { reviewSchema } from "../../validation/reviewSchema";
import "./ReviewComplete.scss";

const generateId = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    return Array.from(
        { length: 6 },
        () => chars[Math.floor(Math.random() * chars.length)]
    ).join("");
};

function Review() {
    const navigate = useNavigate();
    const [show, setShow] = useState(false);
    const [show2, setShow2] = useState(false);
    const {updateFormData,prevStep,nextStep,} =useFormContext();
    const [suggestions, setSuggestions] = useState(
        Array.from({ length: 7 }, generateId)
    );

    const submit = (values) => {
        nextStep();
        navigate(
            "/accountcreated", {
            state: {
                patientId: selected
            }
        }
        );
    };

    const [selected, setSelected] = useState(suggestions[0]);
    const refresh = () => {
        const ids = Array.from({ length: 7 },generateId);
        setSuggestions(ids);
        setSelected(ids[0]);
    };

    const initialValues = {
        password: "",
        confirmPassword: ""
    };

    return (
        <Box className="review-page">
            <Paper className="review-content">
                <Box className="revheader">
                    <Box>
                        <Typography className="title">Review & Complete</Typography>
                        <Typography className="subtitle">
                            Configure your login credentials to securely manage your healthcare information.
                        </Typography>
                    </Box>
                    <Box className="revsupport">
                        <FiHeadphones size={20} />
                        <Box>
                            <Typography>Need Help?</Typography>
                            <Typography className="revcontact">Contact Support</Typography>
                        </Box>
                    </Box>
                </Box>
                <Formik
                    initialValues={initialValues}
                    validationSchema={reviewSchema}
                    onSubmit={submit}
                >
                    {({
                        values,
                        handleChange,
                        errors,
                        touched
                    }) => {
                        const checks = {
                            length: values.password.length >= 8,
                            lower: /[a-z]/.test(values.password),
                            upper: /[A-Z]/.test(values.password),
                            num: /[\d!@#$%^&*]/.test(values.password)
                        };
                        const score =Object.values(checks).filter(Boolean).length;
                        return (
                            <Form>
                                <Box>
                                    <Typography className="section">
                                        Create Your Unique Patient ID
                                    </Typography>
                                    <Typography className="small">
                                        This ID will be used to access your records
                                    </Typography>
                                    <Box className="idbox">
                                        <Box className="pat">PAT</Box>
                                        {
                                            selected.split("").map((c, i) => (
                                                    <Box key={i}className="char">{c}</Box>
                                                ))
                                        }
                                    </Box>
                                    <Box className="warn">
                                        <FiAlertTriangle />
                                        <Typography>This is auto generated ID</Typography>
                                    </Box>
                                </Box>

                                <Box className="suggest">
                                    <Box className="row">
                                        <Typography>Suggestions</Typography>
                                        <Button
                                            startIcon={<FiRefreshCw />}
                                            onClick={refresh}
                                        >
                                            Refresh
                                        </Button>
                                    </Box>
                                    <Stack direction="row"spacing={2}>
                                        {
                                            suggestions.map((item) => (
                                                <Button key={item}
                                                    variant={
                                                        selected === item
                                                            ?"contained"
                                                            :"outlined"
                                                    }
                                                    onClick={() => setSelected(item)}
                                                >
                                                    PAT-{item}
                                                </Button>
                                            ))
                                        }
                                    </Stack>
                                </Box>
                                <Typography className="section">Create a strong password</Typography>

                                <Box className="pass">
                                    <TextField
                                        fullWidth
                                        label="Create New Password"
                                        name="password"
                                        type={show?"text":"password"}
                                        value={values.password}
                                        onChange={handleChange}
                                        error={
                                            touched.password &&
                                            Boolean(errors.password)
                                        }
                                        helperText={
                                            touched.password &&
                                            errors.password
                                        }
                                        InputProps={{
                                            
                                            endAdornment:
                                                <InputAdornment position="end">
                                                    <IconButton onClick={() => setShow(!show)}>
                                                        {
                                                            show
                                                                ?<FiEyeOff />
                                                                :<FiEye />
                                                        }
                                                    </IconButton>
                                                </InputAdornment>
                                        }}
                                    />
                                    <TextField
                                        fullWidth
                                        label="Confirm Password"
                                        name="confirmPassword"
                                        type={
                                            show2
                                                ?"text"
                                                :"password"
                                        }
                                        value={values.confirmPassword}
                                        onChange={handleChange}
                                        error={
                                            touched.confirmPassword &&
                                            Boolean(errors.confirmPassword)
                                        }
                                        helperText={
                                            touched.confirmPassword &&
                                            errors.confirmPassword
                                        }
                                        InputProps={{
                                            endAdornment:
                                                <InputAdornment position="end">
                                                    <IconButton onClick={() => setShow2(!show2)}>
                                                        {
                                                            show2
                                                                ?<FiEyeOff />
                                                                :<FiEye />
                                                        }
                                                    </IconButton>
                                                </InputAdornment>
                                        }}
                                    />
                                </Box>
                                <Box className="bar">
                                    <Box
                                        className="fill"
                                        sx={{width: `${score * 25}%`}}
                                    />
                                </Box>
                                <Grid size={12}>
                      <Typography fontWeight={600} sx={{ mb: 1 }}>
                        Should Contain:
                      </Typography>

                      {[
                        {
                          label: "At least 8 Characters",
                          valid: checks.length,
                        },
                        {
                          label: "At least one small letter",
                          valid: checks.lower,
                        },
                        {
                          label: "At least one capital letter",
                          valid: checks.upper,
                        },
                        {
                          label: "At least one number or symbol",
                          valid: checks.num,
                        },
                      ].map((rule) => (
                        <Box
                          key={rule.label}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mb: 1,
                          }}
                        >
                          <FiCheckCircle
                            size={16}
                            color={rule.valid ? "#0F766E" : "#D1D5DB"}
                          />

                          <Typography
                            variant="body2"
                            sx={{
                              color: rule.valid ? "#0F766E" : "#6B7280",
                              fontWeight: rule.valid ? 500 : 400,
                            }}
                          >
                            {rule.label}
                          </Typography>
                        </Box>
                      ))}
                    </Grid>


                                <Box className="footer">
                                    <Button onClick={()=>{prevStep(),navigate("/healthrecords")}}>Go Back</Button>
                                    <Button variant="contained"type="submit">Create Profile</Button>
                                </Box>
                            </Form>
                        );
                    }}
                </Formik>
            </Paper>
        </Box>
    );
}

export default Review;