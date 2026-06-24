import React from "react";
import "./Sidebar.scss";
import {
    Box,
    Typography,
    Stack,
    Avatar,
    LinearProgress
}
    from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";

import {
    Check,
    AccessTime
}
    from "@mui/icons-material";

import {
    useNavigate,
    useLocation
}
    from "react-router-dom";
import { useFormContext } from "../../Context/FormContext";

const progressMap = {
    "/": 10,
    "/additionalinfo": 30,
    "/medicalhistory": 40,
    "/insurance": 60,
    "/healthrecords": 75,
    "/review": 90
};

const progressLabels = {
    "/": "10% Complete",
    "/additionalinfo": "30% Complete",
    "/medicalhistory": "40% Complete",
    "/insurance": "60% Complete",
    "/healthrecords": "75% Complete",
    "/review": "90% Complete"
};

const menuItems = [

    {
        label: "Personal Details",
        path: "/",
        icon: <PersonIcon />
    },

    {
        label: "Additional Information",
        path: "/additionalinfo",
        icon: <FavoriteBorderIcon />
    },

    {
        label: "Medical History",
        path: "/medicalhistory",
        icon: <MedicalInformationIcon />
    },

    {
        label: "Insurance Information",
        path: "/insurance",
        icon: <ShieldOutlinedIcon />
    },

    {
        label: "Health Records",
        path: "/healthrecords",
        icon: <FolderOpenIcon />
    },

    {
        label: "Review & Complete",
        path: "/review",
        icon: <FactCheckOutlinedIcon />
    }

];

function Sidebar() {

    const navigate =
        useNavigate();

    const location =
        useLocation();

    const form =
        useFormContext();

    const completedSteps =
        form?.completedSteps || {};
console.log(
"sidebar completed:",
completedSteps
);    const progress =
        progressMap[
        location.pathname
        ] || 10;
const {
goToStep
} = useFormContext();
    const progressLabel =
        progressLabels[
        location.pathname
        ];

    return (

        <Box

            sx={{

                width: {
                    xs: "100%",
                    md: 320
                },

                minHeight: "100vh",

                background: "#fff",

                borderRight:
                    "1px solid #E4E7EC",

                display: "flex",

                flexDirection:
                    "column",

                justifyContent:
                    "space-between",

                p: 4

            }}

        >

            <Box>

                <Box
                    sx={{

                        display: "flex",

                        alignItems: "center"
                    }}

                    gap={2}

                    mb={5}


                >

                    <Box
                        gap={2}
                        mb={5}
                        className="logo-area"
                        sx={{



                            borderRadius: 3,


                            display: "flex",

                            justifyContent: "center",

                            alignItems: "center",


                        }}

                    >

                        <Box
                            component="img"

                            src="https://img.freepik.com/premium-vector/medical-logo-template_1283348-16945.jpg"

                            alt="logo"
                            className="logo-icon"

                            sx={{

                                width: 60,

                                height: 60,

                                borderRadius: 2,
                                objectFit: "contain"

                            }}
                        />

                        <Box>

                            <Typography
                                fontWeight={700}
                                variant="h6"
                                className="logo-text"
                            >

                                MediConnect

                            </Typography>

                            <Typography
                                color="#667085"
                                fontSize={13}
                            >

                                Healthcare Ecosystem

                            </Typography>

                        </Box>

                    </Box>
                </Box>

                <Box className="menu-container">

                    <Stack spacing={2}>

                        {

                            menuItems.map(

                                (item, index) => {

                                    const active =
                                        location.pathname
                                        === item.path;

                                    const completed =
                                        completedSteps[
                                        item.path
                                        ];

                                    return (

                                        <Box

                                            key={
                                                item.path
                                            }

                                            onClick={() => {
goToStep(index);
navigate(item.path);
}}
                                            width="262px"
                                            height="48px"
                                            padding-left="26px"
                                            sx={{

                                                display: "flex",

                                                alignItems:
                                                    "center",


                                                gap: 2,



                                                borderRadius: 3,

                                                cursor:
                                                    "pointer",

                                                background:

                                                    active

                                                        ?

                                                        "#E8FCF7"

                                                        :

                                                        "transparent",

                                                "&:hover": {

                                                    background:
                                                        "#F8FAFC"

                                                }

                                            }}

                                        >

                                            <Box

                                                sx={{

                                                    position:
                                                        "relative"

                                                }}

                                            >

                                                <Avatar

                                                    sx={{

                                                        width: 42,

                                                        height: 42,

                                                        borderRadius: 2,

                                                        background:

                                                            completed

                                                                ?

                                                                "#D6F6EE"

                                                                :

                                                                active

                                                                    ?

                                                                    "#14B89A"

                                                                    :

                                                                    "#F2F4F7",

                                                        color:

                                                            completed

                                                                ?

                                                                "#14B89A"

                                                                :

                                                                active

                                                                    ?

                                                                    "#fff"

                                                                    :

                                                                    "#667085"

                                                    }}

                                                >

                                                    {

                                                        completed

                                                            ?

                                                            <Check />

                                                            :

                                                            item.icon

                                                    }

                                                </Avatar>

                                                {

                                                    index

                                                    !==

                                                    menuItems.length - 1

                                                    &&

                                                    <Box

                                                        sx={{

                                                            position:
                                                                "absolute",

                                                            left: "50%",

                                                            top: 46,

                                                            width: 2,

                                                            height: 30,

                                                            background:
                                                                "#EAECF0"

                                                        }}

                                                    />

                                                }

                                            </Box>

                                            <Typography

                                                fontWeight={

                                                    active

                                                        ?

                                                        700

                                                        :

                                                        500

                                                }

                                            >

                                                {item.label}

                                            </Typography>

                                        </Box>

                                    );

                                }

                            )

                        }

                    </Stack>

                </Box>

            </Box>

            <Box

                sx={{

                    background:
                        "#F9FAFB",

                    padding: 2,

                    borderRadius: 4

                }}

            >

                <Typography
                    fontWeight={700}
                    mb={1}
                >

                    Profile Progress

                </Typography>

                <Typography
                    fontSize={14}
                    mb={2}
                >

                    {progressLabel}

                </Typography>

                <LinearProgress

                    variant="determinate"

                    value={progress}

                    sx={{

                        height: 10,

                        borderRadius: 10

                    }}

                />

                <Box

                    display="flex"

                    alignItems="center"

                    gap={1}

                    mt={2}

                >



                    <Typography
                        fontSize={13}
                        className="progress-time"
                    >
                        <AccessTime
                            fontSize="small"
                        />
                        Estimated Time:
                        2–3 Minutes

                    </Typography>

                </Box>

            </Box>

        </Box>

    );

}

export default Sidebar;