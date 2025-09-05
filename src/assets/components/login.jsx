import React from "react";
import { Container, TextField, Button, Box, Typography } from "@mui/material";
import { useState} from "react";

export default function Login () {
 const [isLogin , setIsLogin ] = useState (true);
 const [showPassword , setShowPassword] = useState (false);

    return (
         <Container sx={{
            display: 'flex',
            height:"100vh",
            gap:5,
            alighnItems: 'center',
            justifyContent: 'space-between',
            padding:5
         }}>
            <Box sx={{p:3,border:"1px solid #0000",borderRadius:2}}>
                <Typography variant="h4" mb={2} >Bienvenido a Ali bloom</Typography>
            </Box>
         </Container>
    )
}