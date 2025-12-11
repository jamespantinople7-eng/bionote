import { Box, Typography, Divider, List, ListItem } from "@mui/material";

export default function ProfileRight() {
  return (
    <Box sx={{ background: "white", p: 4, borderRadius: 3 }}>
      
      <Typography 
        variant="h4" 
        sx={{ fontFamily: "Poppins", fontWeight: "bold" }}
      >
        Professional Profile
      </Typography>

      <Divider sx={{ mb: 3 }} />

      {/* EXPERIENCE */}
      <Typography 
        variant="h6" 
        sx={{ fontFamily: "Poppins", fontWeight: "bold" }}
      >
        Affiliation
      </Typography>

      <Typography sx={{ mb: 3 }}>
        Cabongbongan Youth Organization President<br />
        ASGC Mayor's Council Vice-President<br />
        JCI-CEBU Project Chair<br />
      </Typography>

      {/* EDUCATION */}
      <Typography 
        variant="h6" 
        sx={{ fontFamily: "Poppins", fontWeight: "bold" }}
      >
        Education
      </Typography>

      <Typography sx={{ mb: 3 }}>
        Senior High School: Academia System Global Colleges (ASGC)<br />
        College: Bachelor of Science in Information Technology (BSIT)<br />
        Major in Information Technology
      </Typography>

      {/* SUBJECTS */}
      <Typography 
        variant="h6" 
        sx={{ fontFamily: "Poppins", fontWeight: "bold" }}
      >
        Subjects Enrolled
      </Typography>

      <List>
        <ListItem>* APPLICATION DEVELOPMENT</ListItem>
        <ListItem>* SYSTEM ARCHITECTURE INTEGRATION</ListItem>
        <ListItem>* DATABASE MANAGEMENTS SYSTEM</ListItem>
        <ListItem>* HUMAN COMPUTER INTERACTION</ListItem>
        <ListItem>* NETWORKING 2</ListItem>
      </List>

      <Typography
        sx={{ 
          fontFamily: "Times New Roman",
          fontWeight: "bold",
          mt: 2
        }}
      >
        “My leadership is not about position or reward—it is about 
        responsibility, service, and dedication to others.”
      </Typography>
    </Box>
  );
}
