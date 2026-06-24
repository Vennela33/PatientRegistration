import React, { useState } from "react";
import {
Box,
Paper,
Typography,
Button,
IconButton
} from "@mui/material";
import { Formik, Form } from "formik";
import {
FiHeadphones,
FiUploadCloud,
FiX,
FiFileText,
FiClipboard,
FiActivity
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useFormContext } from "../../Context/FormContext";
import { healthRecordsSchema } from "../../validation/healthRecordSchema";
import "./HealthRecords.scss";

function HealthRecords() {
  const navigate = useNavigate();
  const {formData,updateFormData,nextStep,prevStep}=useFormContext();
  const [files,setFiles]=useState(
    formData?.healthRecords?.documents||[]
  );
  const initialValues={documents:[]};
  const upload=(e,setFieldValue)=>{
    const selected=Array.from(e.target.files);
    const updated=[...files,...selected.map((file)=>({
      id:Date.now()+file.name,
      file,
      preview:file.type.includes("image")
      ?URL.createObjectURL(file)
      :null
    }))
    ];
    setFiles(updated);
    setFieldValue("documents",updated);
  };
  
  const remove=(id,setFieldValue)=>{
    const updated=files.filter((f)=>f.id!==id);
    setFiles(updated);
    setFieldValue("documents",updated);
  };
  
  const submit=(values)=>{
    updateFormData("healthRecords",{...values,documents:files});
    nextStep();
    navigate("/review");
  };
  
  return(
  <Box className="health-page">
    <Paper elevation={0}className="health-content">
      <Box className="top">
        <Box>
          <Typography className="title">Upload Health Records</Typography>
          <Typography className="subtitle">Keep all your medical documents in one secure and convenient place.</Typography>
        </Box>
        <Box className="healthsupport">
          <FiHeadphones size={22}/>
          <Box>
            <Typography className="help">Need Help?</Typography>
            <Typography className="healthcontact">Contact Support</Typography>
          </Box>
        </Box>
      </Box>
      <Formik
      initialValues={initialValues}
      validationSchema={healthRecordsSchema}
      onSubmit={submit}
      >
        {({setFieldValue})=>(
          <Form>
            <Box className="form">
              <Typography className="healtlabel">Upload your health records</Typography>
              <label className="upload">
                <input 
                hidden
                multiple
                type="file"
                accept=".png,.jpg,.jpeg,.pdf"
                onChange={(e)=>upload(e,setFieldValue)}
                />
                <FiUploadCloud size={60}/>
                <Typography>drag and drop your health records here, or</Typography>
                <Typography className="browse">browse</Typography>
                <Typography className="small">JPG PNG PDF (Max 20MB)</Typography>
              </label>
              <Box className="supported">
                <Typography>Supported Documents</Typography>
                <Box className="icons">
                  <Box><FiClipboard/> Prescription</Box>
                  <Box><FiActivity/> Lab reports</Box>
                  <Box><FiFileText/> Scan</Box>
                  <Box><FiFileText/> Discharge summary</Box>
                  </Box>
              </Box>
              {
              files.length>0&&(
              <Box className="preview">
                {
                files.map((item)=>(
                <Box key={item.id}className="card">
                  <Box className="left">
                    {
                    item.preview
                    ?<img src={item.preview}alt=""/>
                    :
                    <Box className="pdf">PDF</Box>
                    }
                    <Box>
                      <Typography>{item.file.name}</Typography>
                    </Box>
                  </Box>
                  <IconButton
                  onClick={()=>remove(item.id,setFieldValue)}>
                    <FiX/>
                  </IconButton>
                </Box>
                ))
                }
              </Box>
              )
              }
              <Box className="buttons">
                <Button className="skip" onClick={()=>{nextStep(),navigate("/review")}}>Skip for now</Button>
                <Box>
                  <Button onClick={()=>navigate("/insurance")}>Go Back</Button>
                  <Button variant="contained"type="submit"className="next">Create Unique ID</Button>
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

export default HealthRecords;