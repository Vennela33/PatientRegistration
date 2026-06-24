import React,{useState} from "react";
import {Box,Paper,Typography,TextField,Button} from "@mui/material";
import {Formik,Form} from "formik";
import {useNavigate} from "react-router-dom";
import {useLocation} from "react-router-dom";
import { useFormContext } from "../../Context/FormContext";
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import "./AccountCreated.scss";

function AccountCreated(){
    const navigate=useNavigate();
    const [step,setStep]=useState(7); 
    const location = useLocation();

  const { formData,resetForm } = useFormContext();

  const patientId =
    location.state?.patientId ||
    "ABC123"; 

    return(
        <Box
className="success-page"
>
    <Box className="header">
      <Box
      component="img"
      
      src="https://img.freepik.com/premium-vector/medical-logo-template_1283348-16945.jpg"
      
      alt="logo"
      className="logo-icon"
      
      sx={{
      
      width:60,
      
      height:60,
      
      borderRadius:2,
      objectFit:"contain"
      
      }}
      />
      <Box sx={{display:"flex",flexDirection:"column"}}>
        <Typography className="logo-text">Mediconnect</Typography>
        <Typography className="subtext">Healthcare Ecosystem</Typography>
      </Box>
    </Box>

<Paper
className="success-card"
>
    <CheckCircleOutlinedIcon sx={{ fontSize: 60, color: "#007f6e" }} />
<Typography
variant="h4"
>

Account Created Successfully

</Typography>

<Typography>

Your patient account has been created successfully.You can now access your healthcare dashboard and manage your records securely.

</Typography>

<Box
className="id-box"
>

PAT-
{patientId}

</Box>

<Box>
    <Typography>Your unique ID has also been sent to</Typography>
    <Typography>{formData.email}</Typography>
</Box>

<Box>
    <Typography>Note</Typography>
    <Typography>Use this ID or your registered phone number to securely access your healthcare workspace.</Typography>
</Box>
<Box spacing={2} className="action-buttons">

    <Button
    variant="contained">View Profile</Button>
<Button
variant="contained"
onClick={()=>{
resetForm();

navigate("/");
}}
>

Go to Dashboard

</Button>
</Box>
</Paper>

</Box>


    );
}

export default AccountCreated;