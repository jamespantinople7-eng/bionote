import myPic from "../assets/favorite21.jpg";
import { Box, Typography, Avatar, Divider, List, ListItem } from "@mui/material";

export default function LeftCard() {
  return (
    <Box
      sx={{
        background: "#13243A",
        color: "white",
        borderRadius: 3,
        p: 4,
        textAlign: "center",
        height: "100%"
      }}
    >
      <Avatar
        src={myPic}
        sx={{ width: 120, height: 120, margin: "auto", mb: 2 }}
      />

      <Typography 
        variant="h5" 
        sx={{ fontFamily: "Poppins", fontWeight: "bold" }}
      >
        Joshua Camarillo
      </Typography>

      <Typography variant="subtitle2" sx={{ opacity: 0.8 }}>
        SI++ President
      </Typography>

      <Divider sx={{ my: 3, background: "rgba(255,255,255,0.2)" }} />

      <Typography 
        variant="h6" 
        sx={{ fontFamily: "Poppins", fontWeight: "bold" }}
      >
        About
      </Typography>

      <Typography sx={{ mt: 1, mb: 3 }}>
        I am a hardworking and dedicated student who values learning and growth.<br />
        I can manage my academic responsibilities while serving as a student leader.<br />
        I am committed to guiding fellow students with professionalism and integrity.
      </Typography>

      <Typography 
        variant="h6" 
        sx={{ fontFamily: "Poppins", fontWeight: "bold", textAlign: "center" }}
      >
        Skills
      </Typography>

      <List sx={{ textAlign: "center" }}>
        <ListItem sx={{ py: 0, justifyContent: "center" }}>* Leadership</ListItem>
        <ListItem sx={{ py: 0, justifyContent: "center" }}>* Talented</ListItem>
        <ListItem sx={{ py: 0, justifyContent: "center" }}>* Communication</ListItem>
        <ListItem sx={{ py: 0, justifyContent: "center" }}>* Public Speaking</ListItem>
      </List>

      <Typography 
        variant="h6"  
        sx={{ fontFamily: "Poppins", fontWeight: "bold" }}
      >
        Interests
      </Typography>

      <Typography>Social Media • Education • Public Service</Typography>
    </Box>
  );
}
