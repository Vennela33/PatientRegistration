import React from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton
} from "@mui/material";
import {CheckCircle,ContentCopyOutlined} from "@mui/icons-material";
import {useNavigate,useLocation} from "react-router-dom";
import {useFormContext} from "../../Context/FormContext";
import "./AccountCreated.scss";

function AccountCreated() {
    const navigate = useNavigate();
    const location = useLocation();
    const {formData,resetForm} = useFormContext();
    const patientId =location.state?.patientId ||"-";
    
    return (
    <Box className="success-page">
        <Box className="top-logo">
            <Box component="img" 
            src="https://img.freepik.com/premium-vector/medical-logo-template_1283348-16945.jpg"
            className="logo"
            />
            <Box>
                <Typography className="logo-title">MediConnect</Typography>
                <Typography className="logo-sub">Healthcare Ecosystem</Typography>
            </Box>
        </Box>
        
        <Paper className="success-card">
            <CheckCircle className="success-icon"/>
            <Typography className="heading">Account Created<br/>Successfully!</Typography>
            <Typography className="desc">
                Your patient account has been created successfully. You can now access your
                healthcare dashboard and manage your records securely.
            </Typography>
            <Box className="id-section">
                <Typography className="id-label">Unique ID</Typography>
                <Box className="id-box">
                    <Typography className="pat">PAT</Typography>
                    <Typography className="id">{patientId}</Typography>
                    <IconButton size="small">
                        <ContentCopyOutlined sx={{fontSize:18}}/>
                        </IconButton>
                </Box>
            </Box>
            <Box className="mail">
                <Typography className="mail-label">Your unique ID has also been sent to</Typography>
                <Typography className="mail-text">{formData?.email ||"abcd123@gmail.com"}</Typography>
            </Box>
            <Box className="note">
                <Typography className="note-title">Note</Typography>
                <Typography className="note-text">
                    Use this ID or your registered phone
                    number to securely access your
                    healthcare workspace.
                </Typography>
            </Box>
            <Box className="actions">
                <Button className="profile">View Profile</Button>
                <Button className="dashboard"
                onClick={() => {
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