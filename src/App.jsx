import { Container, Grid, Box } from "@mui/material";
import LeftCard from "./components/LeftCard.jsx";
import ProfileRight from "./components/ProfileRight.jsx";

export default function App() {
  return (
    <Container maxWidth="xl" sx={{ mt: 5 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          width: "100%",
        }}
      >
        <Grid
          container
          spacing={4}
          sx={{
            maxWidth: "1400px",
            display: "flex",
          }}
        >
          {/* LEFT SIDE */}
          <Grid
            item
            xs={6}
            md={4}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <LeftCard />
          </Grid>

          {/* RIGHT SIDE */}
          <Grid
            item
            xs={6}
            md={8}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <ProfileRight />
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
