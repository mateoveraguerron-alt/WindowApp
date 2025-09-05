import React from "react";
import styles from "./App.module.css";
// Componentes de MUI
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import CardMedia from '@mui/material/CardMedia';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Select from '@mui/material/Select';
import Spline from '@splinetool/react-spline';
import InputLabel from '@mui/material/InputLabel';
import Switch from '@mui/material/Switch';
import Slider from '@mui/material/Slider';
import Tooltip from '@mui/material/Tooltip';
import Icon from '@mui/material/Icon';
import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import Chip from '@mui/material/Chip';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Pagination from '@mui/material/Pagination';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import CircularProgressIndicator from '@mui/material/CircularProgress';
import Logo from './assets/arbol.png';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ParkIcon from '@mui/icons-material/Park';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";
import FacebookIcon from '@mui/icons-material/Facebook';
import GoogleIcon from '@mui/icons-material/Google';
import TwitterIcon from '@mui/icons-material/Twitter';
import Swal from "sweetalert2";
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import PersonIcon from '@mui/icons-material/Person';
import { loginWithEmail, signInWithGoogle } from './firebase.js';
import { useNavigate } from "react-router-dom";
import Inicio from './inicio.jsx'
import { registerWithEmail } from './firebase.js';

function AppPc () {
  return (

     <Container  disableGutters className={styles.contenedor} sx={{display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh",width:"100vw"}}>
       <AppBar sx={{gap:"15px",background:"none",boxShadow:"2px 4px 10px rgba(0,0,0,0.3)",position:"static"}}>
        <Toolbar sx={{gap:"10px"}}>
          <img src={Logo} style={{width:"50px", padding:"2px"}} />
          <Typography sx={{color:"black",fontFamily:"monospace",fontSize:"20px"}}>Ali Bloom</Typography>
           <Box sx={{ position: "absolute",
            left: "43%",
            transform: "translateX(-50%)",}}>
              <Button sx={{backgroundColor:"#eab4ffff", fontSize: "0.7rem", padding: "3px 10px", color:"#4c005cff"}} startIcon={<ParkIcon></ParkIcon>}>Sustainability
</Button>
            
         
           </Box>
                <Box sx={{ position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",}}>
              <Button sx={{backgroundColor:"#c1ffb9ff", fontSize: "0.7rem", padding: "3px 10px", color:"#005319ff"}} startIcon={<QueryStatsIcon></QueryStatsIcon>}>Analysis</Button>
        
            
         
           </Box>
    
                <Box sx={{ position: "absolute",
            left: "57%",
            transform: "translateX(-50%)",}}>
              <Button sx={{backgroundColor:"#9fb9ffff", fontSize: "0.6rem", padding: "3px 10px", color:"#02005aff"}} startIcon={<SmartToyIcon></SmartToyIcon>}>Automation
</Button>
        
            
         
           </Box>
          
          </Toolbar></AppBar>
                  
               <Texto/>
     
               <Footer1/>
               <Texto2/>
            <Box sx={{ width:"100%", display:"flex", justifyContent:"flex-end", pr:3 }}>
             
        <Login2/>
      </Box>
      

         
          </Container>
           
  );

}
//la imagen aunque no funciona bien en pc
function  Wordl () {
  return (
        <Box
      sx={{
        position: "fixed", // siempre pegado a la pantalla
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1, // detrás de todo
        pointerEvents: "none", // para que no interfiera con clics
      }}
    >
      <Spline scene="https://prod.spline.design/uCAgH9jK4UNJXf-R/scene.splinecode" />
    </Box>
  );
}
// este es el texto del centro
function Texto () {
  return (
    <Container sx={{height:"100vh", ml: 8, textAlign: "center",width:"100vw",padding:"20px"}}>
      <Typography sx={{color:"#007beeff",fontFamily:"monospace",fontSize:"22px"}}>The future of agriculture
</Typography>
       <Typography sx={{color:"#000000ff",gap:"10px",padding:"20px",fontSize:"15px"}}> security in your annual crops
</Typography>
       <Grid  container spacing={2} direction="row" justifyContent={"center"}>
        <Grid item>
          <Paper sx={{padding:3, border:"1px solid #0d6d00ff",backgroundColor:"#e3ffdfff" ,width: 120, height: 90,borderRadius:"20px",  transition: "all 0.3s ease", // hace la animación suave
      "&:hover": {
        boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" // sombra al pasar el mouse
      }}}>
            <Box sx={{display:"flex",justifyContent:"center",flexDirection:"column",gap:3,alignItems:"center"}}>
              <Typography variant="h5" sx={{color:"#0d6d00ff"}}>80%</Typography>
              <Typography sx={{fontSize:"17px",color:"#0d6d00ff"}}>menos de agua</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid item>
          <Paper sx={{padding:3, border:"1px solid #969300ff",backgroundColor:"#f1ffb3ff" ,width: 120, height: 90,borderRadius:"20px" ,  transition: "all 0.3s ease", // hace la animación suave
      "&:hover": {
        boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" // sombra al pasar el mouse
      }}}>
            <Box sx={{display:"flex",justifyContent:"center",flexDirection:"column",gap:3,alignItems:"center"}}>
              <Typography variant="h5" sx={{color:"#e0a500ff"}}>40%</Typography>
              <Typography sx={{fontSize:"17px",color:"#e7aa00ff"}}>more production
</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid item>
          <Paper sx={{padding:3, border:"1px solid #420079ff",backgroundColor:"#e6c6ffff" ,width: 100, height: 90,borderRadius:"20px",  transition: "all 0.3s ease", // hace la animación suave
      "&:hover": {
        boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" // sombra al pasar el mouse
      } }}>
            <Box sx={{display:"flex",justifyContent:"center",flexDirection:"column",gap:3,alignItems:"center"}}>
            <Typography variant="h5" sx={{color:"#ca7bffff",fontSize:"16px"}}>all the time
</Typography>
              <Typography sx={{fontSize:"17px",color:"#dc83ffff"}}>monitoring</Typography>
            </Box>
          </Paper>
        </Grid>
       </Grid>
       <Grid container spacing={2} direction="row" justifyContent={"center"} sx={{mt:2}}>
        <Grid item>
          <Paper sx={{padding:5, gap:8, border:"1px solid #bdbdbdff",backgroundColor:"#ffffffff" ,width: 100, height: 50,borderRadius:"20px",  transition: "all 0.3s ease", // hace la animación suave
      "&:hover": {
        boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" // sombra al pasar el mouse
      }}} >
            <Box sx={{gap:1,display:"flex",justifyContent:"center",flexDirection:"column",alignItems:"center"}}>
              
              <Typography sx={{gap:2,fontSize:"15px"}}> 
                     Level Control
</Typography>
                      <Typography sx={{fontFamily:"monospace",fontSize:"12px"}}>Real-time pH and nutrient monitoring
</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid item>
          <Paper sx={{padding:5, gap:10, border:"1px solid #bdbdbdff",backgroundColor:"#ffffffff" ,width: 100, height: 50,borderRadius:"20px",transition: "all 0.3s ease", // hace la animación suave
      "&:hover": {
        boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" // sombra al pasar el mouse
      }}}> <Box sx={{gap:1,display:"flex",justifyContent:"center",flexDirection:"column",alignItems:"center"}}>
        <Typography sx={{fontSize:"15px"}}>Automation
</Typography>
        <Typography sx={{fontFamily:"monospace",fontSize:"12px"}}>Automated irrigation and lighting
</Typography></Box></Paper>
        </Grid>
       </Grid>
       <Grid container spacing={2} direction="row" justifyContent={"center"} sx={{mt:2}}>
        <Grid item>
          <Box sx={{gap:1,display:"flex",justifyContent:"center",flexDirection:"column",alignItems:"center"}}>
            <Paper sx={{padding:5, gap:10, border:"1px solid #bdbdbdff",backgroundColor:"#ffffffff" ,width: 100, height: 50,borderRadius:"20px",transition: "all 0.3s ease", // hace la animación suave
      "&:hover": {
        boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" // sombra al pasar el mouse
      }}}>      
              <Typography sx={{fontSize:"15px"}}>   climate control
</Typography>
              <Typography sx={{fontFamily:"monospace",fontSize:"12px"}}>Recorded Temperature and Humidity
</Typography>
            </Paper>
          </Box>
        </Grid>
        <Grid item>
          <Box sx={{gap:1,display:"flex",justifyContent:"center",flexDirection:"column",alignItems:"center"}}>
            <Paper sx={{padding:5, gap:10, border:"1px solid #bdbdbdff",backgroundColor:"#ffffffff" ,width: 100, height: 50,borderRadius:"20px",transition: "all 0.3s ease", // hace la animación suave
      "&:hover": {
        boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" // sombra al pasar el mouse
      }}}>
              <Typography sx={{fontSize:"15px"}}>Lot connected
</Typography>
              <Typography sx={{fontFamily:"monospace",fontSize:"12px"}}>Full Remote Control
</Typography>
            </Paper>
          </Box>
        </Grid>
       </Grid>
       <Grid container spacing={2} direction="row" justifyContent={"center"}  sx={{mt:2}} >
        <Grid item>
          <Box sx={{gap:12,display:"flex",justifyContent:"center",flexDirection:"column",alignItems:"center"}} >
            <Paper sx={{padding:7, gap:10, background:"linear-gradient(90deg,#0d6d00ff,#007beeff,#dc83ffff)" ,width: 300, height: 30,borderRadius:"20px",transition: "all 0.3s ease", // hace la animación suave
      "&:hover": {
        boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" // sombra al pasar el mouse
      }}}>
              <Button sx={{fontSize:"12px",backgroundColor:"none",color:"white"}}>Automatizacion</Button>
              <Typography sx={{color:"white",fontSize:"10px"}}>Algoritmos inteligentes que optimizan automáticamente el crecimiento de tus plantas</Typography>
            </Paper>
          </Box>
        </Grid>
       </Grid>

    </Container>
  );
}
function Footer1 () {
  return (
       <Container disableGutters sx={{position:"fixed",bottom:0, width:"100%",height:100,background:"linear-gradient(90deg,#0d6d00ff,#007beeff,#dc83ffff)", padding: "10px",left:"0",display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}}>
        <Box sx={{display:"flex",justifyContent:"center",flexDirection:"column"}}>
          <Typography sx={{fontWeight:"bolder",fontFamily:"monospace",fontSize:"15px",textAlign:"center"}}>¿Aun no estas listo para empezar?</Typography>
          <Typography sx={{textAlign:"center"}}>unete a este gran proyecto , apoya a este prototipo</Typography>
        </Box>
        <Box sx={{display:"flex",flexDirection:"row", gap:4}}>
          <Button sx={{backgroundColor:"white",color:"green",fontSize:"10px",gap:3}}>Mas informacion</Button>
          <Button sx={{backgroundColor:"white",color:"blue",fontSize:"10px"}}>Donativos</Button>
        </Box>
       </Container>
  );
}
function Footer2 () {
  return (
   <Footer sx={{position:"fixed",bottom:0,width:"100%",height:30, background:"#ffff",border:"1px solid #0000" }}>
    <Typography>hola</Typography>

   </Footer>
  );
}

function Login2 (){
  
  const navigate = useNavigate();
  const handleGoogleLogin = async () => {
  try {
    await signInWithGoogle(); // solo hace login
    navigate("/Inicio");      // redirige después
  } catch (error) {
    console.error(error);
  }
};
  const [email, setEmail] = React.useState("");
const [password, setPassword] = React.useState("");
const [name, setName] = React.useState(""); // para registro
const [confirmPassword, setConfirmPassword] = React.useState("");
  const [aligment, setAligment] = React.useState("login");
  const handleChange = (event, newAligment) => {
    if (newAligment !== null) {
      setAligment(newAligment);
    }
  };


  return (
    
  <Box sx={{ position:"absolute",top:"50%",right:100,transform:"translateY(-50%)",width:390, minHeight:600,bgcolor:"white",border:"2px solid #0000",borderRadius:5,p:5,display:"flex",flexDirection:"column",gap:1 ,alignItems:"center",transition: "all 0.3s ease", // hace la animación suave
      "&:hover": {
        boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" // sombra al pasar el mouse
      }}}>  
    <Box sx={{display:"flex",justifyContent:"center",flexDirection:"column"}}> </Box>
    <Typography sx={{color:"black",fontSize:"18px",fontFamily:"monospace",fontWeight:"bold"}}>Bienvenido a Ali Bloom</Typography>
    <Typography sx={{color:"#929292ff",fontSize:"15px",fontFamily:"monospace",fontWeight:"bold"}}>Gestiona tus huerto automatizado </Typography>

<ToggleButtonGroup value={aligment} exclusive onChange={handleChange} sx={{borderRadius:"20px",border:"1px solid #0000",display:"flex",flexDirection:"row",width:"80%",mb:2}}>
  <ToggleButton value="login" sx={{flex:1,borderRadius:"20px 0 0 20px",fontSize:"10px"}} >Login </ToggleButton>
   <ToggleButton value="register" sx={{ flex: 1, borderRadius: "0 20px 20px 0",fontSize:"10px" }}>
        Register
      </ToggleButton>

</ToggleButtonGroup>
{aligment === "login" ? (
        <>
    <TextField variant="outlined" size="medium" type="email" label="email" sx={{width:"80%"}} value={email} onChange={(e) => setEmail(e.target.value)}></TextField>
    <TextField variant="outlined" size="medium" type="password" label="password" sx={{width:"80%"}}  value={password}
  onChange={(e) => setPassword(e.target.value)} ></TextField>
    <Button variant="outlined"  sx={{backgroundColor:"#c9ffbbff",color:"#047200ff" ,width:"80%"}}  onClick={() => {
    if (!email || !password) {
      
      Swal.fire({
        icon: 'error',
        title: 'Algo salió mal',
        text: 'Debes llenar todos los campos'
      });
      return;
    }
    loginWithEmail(email, password);
  }}>Iniciar Sesion </Button>
    <Typography sx={{fontSize:"12px",color:"#424242ff",cursor:"pointer",}}>¿Olvidaste tu contraseña?</Typography>
      <Typography sx={{fontSize:"12px",color:"#929292ff"}}>o continua con ...</Typography>
      <Box sx={{display:"flex",flexDirection:"row",gap:2}}>
 
        <IconButton sx={{backgroundColor:"#3b3b3bff",color:"white"}} onClick={handleGoogleLogin}><GoogleIcon/></IconButton>

      </Box>
      </>
       ) : (
          <>
             <Typography sx={{ fontWeight: "bold", mb: 2, fontSize: "16px" }}>
            Registrate
          </Typography>
          <TextField
           onChange={(e) => setName(e.target.value)}
            label="Nombre completo"
              value={name}
            sx={{ width: "80%" }}
   
          />
          <TextField
           onChange={(e) => setEmail(e.target.value)}
            label="Email"
             value={email}
            sx={{ width: "80%" }}
          />
          <TextField
           onChange={(e) => setPassword(e.target.value)}
            label="Contraseña"
            value={password}
            type="password"
            sx={{ width: "80%" }}
          />
          <TextField
            label="Confirmar contraseña"
            type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            sx={{ width: "80%" }}
          />
          <Button
            sx={{
              width: "80%",
              mt: 2,
              backgroundColor: "#ffeb3b",
              color: "#000",
              "&:hover": { backgroundColor: "#fdd835" }
            }}
            onClick={async () => {
              if (!name || !email || !password || !confirmPassword) {
                
                 Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Las contraseñas no coinciden!',
        confirmButtonColor: '#ffeb3b'
      });
                  return;

    } else {
      // Registro exitoso
      Swal.fire({
        icon: 'success',
        title: '¡Registrado!',
        text: 'Tu cuenta se creó correctamente.',
        confirmButtonColor: '#ffeb3b'
         }).then(() => {
      // redirige a la otra página
      navigate("/Inicio");
      });
   
        
              } 
              if (password !== confirmPassword) {
                await registerWithEmail(email, password);
  
  return;
}
              
            }}
            
          > 
            Registrarse
          </Button>
          <Typography sx={{ mt: 2, fontSize: "12px", color: "#555" }}>
            Al registrarte aceptas los términos y condiciones.
          </Typography>
          <Typography sx={{fontSize:"12px",color:"#9e9e9eff"}}>continua</Typography>
          <Box sx={{ mt: 2, display: "flex", gap: 1 ,}}>
            
          
        
     
            <IconButton sx={{ backgroundColor: "#db4437", color: "#fff" }}onClick={handleGoogleLogin}>
              <GoogleIcon />
            </IconButton>
          </Box>
        </>
      )}
  </Box>
  );
}

function Texto2 (props) {
   return (
        <Box >
          <Button variant="outlined" sx={{backgroundColor:"#fff8b7ff",color:"#fa8e00ff",fontSize:"10px",position: "absolute", top: -70, left: "50%", transform: "translateX(-50%)", ...props.sx , border:"none"}} endIcon={<AutoAwesomeIcon></AutoAwesomeIcon>}>New Version!</Button>

        </Box>
   )
}


export  default AppPc;