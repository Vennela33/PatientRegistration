import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  IconButton
}
  from "@mui/material";
import { Formik, Form } from "formik";
import { useNavigate } from "react-router-dom";
import { FiHeadphones, FiUploadCloud, FiX } from "react-icons/fi";
import { useFormContext } from "../../Context/FormContext";
import { insuranceSchema } from "../../validation/insuranceSchema";
import "./Insurance.scss";

const providers = [
  "UnitedHealth Group",
  "Anthem Blue Cross",
  "Aetna Health Care",
  "Cigna Health Insurance",
  "Star Health"
];

function Insurance() {
  const navigate = useNavigate();
  const { formData, updateFormData, nextStep, prevStep, } = useFormContext();
  const [files,setFiles] = useState(
    formData?.insurance?.documents || []
  );
  const initialValues = {
    provider:formData?.insurance?.provider || "",
    policyNumber:formData?.insurance?.policyNumber || "",
    documents:[]
  };

  const upload = (e, setFieldValue) => {
    const selected =Array.from(e.target.files);
    const uploaded =selected.map((file) => ({
      file,
      preview:file.type.includes("image")
        ?URL.createObjectURL(file)
        :null,
      id:Date.now() + file.name
    })
    );
    const updated = [...files,...uploaded];
    setFiles(updated);
    setFieldValue("documents",updated);
  };

  const remove = (id,setFieldValue) => {
    const updated =files.filter((f) =>f.id !== id)
    setFiles(updated);
    setFieldValue("documents",updated);
  };
  const submit = (values) => {
    updateFormData("insurance",{...values,documents:files});
    nextStep();
    navigate("/healthrecords");
  };

  return (
    <Box className="insurance-page">
      <Paper className="insurance-content"elevation={0}>
        <Box className="insheader">
          <Box>
            <Typography className="title">Insurance Details</Typography>
            <Typography className="subtitle">Add your insurance information</Typography>
          </Box>
          <Box className="inssupport">
            <FiHeadphones />
            <Box sx={{ display: "flex", flexDirection: "row" }}>
              <Typography className="inselement">Need Help?</Typography>
              <Typography className="inscontact">Contact Support</Typography>
            </Box>
          </Box>
        </Box>
        <Formik
          initialValues={initialValues}
          validationSchema={insuranceSchema}
          onSubmit={submit}
        >
          {({
            values,
            handleChange,
            setFieldValue
          }) => (
            <Form>
              <Box className="form">
                <TextField
                  select
                  fullWidth
                  label="Insurance Provider"
                  name="provider"
                  value={values.provider}
                  onChange={handleChange}
                >
                  <MenuItem value="">Select Provider</MenuItem>
                  {
                    providers.map(
                      (item) => (
                        <MenuItem key={item}value={item}>
                          {item}
                        </MenuItem>
                      )
                    )
                  }
                </TextField>

                <TextField
                  fullWidth
                  label="Customer ID"
                  name="policyNumber"
                  value={
                    values.policyNumber
                  }
                  onChange={
                    handleChange
                  }
                />
                <Box>
                  <Typography>Upload Insurance Card</Typography>
                  <label className="upload">
                    <input
                      hidden
                      multiple
                      type="file"
                      accept=".png,.jpg,.jpeg,.pdf"
                      onChange={
                        (e) =>
                          upload(e,setFieldValue)
                      }
                    />
                    <FiUploadCloud size={50}/>
                    <Typography>Browse Files</Typography>
                  </label>

                  <Box className="preview">
                    {
                      files.map((item) => (
                          <Box key={item.id}className="card">
                            {
                              item.preview
                                ?<img src={item.preview}alt=""/>
                                :<Box>PDF</Box>
                            }
                            <IconButton
                              onClick={() =>
                                remove(item.id,setFieldValue)
                              }
                            >
                              <FiX />
                            </IconButton>
                          </Box>
                        ))
                    }
                  </Box>
                </Box>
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
                  <Button onClick={() =>navigate("/medicalhistory")}>
                    Go Back
                  </Button>
                  <Button type="submit"variant="contained">
                    Upload Health Records
                  </Button>
                </Box>
                </Box>
              </Box>
            </Form>
          )}
        </Formik>
      </Paper>
    </Box>
  );
}

export default Insurance;