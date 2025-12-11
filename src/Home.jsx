import { Container, Grid } from "@mui/material";
import LeftCard from "./components/LeftCard";
import ProfileRight from "./components/ProfileRight";

export default function Home() {
  return (
    <Container maxWidth="xl" sx={{ mt: 5 }}>
      <Grid container spacing={4}>

        {/* LEFT SIDE */}
        <Grid item xs={12} md={4}>
          <LeftCard />
        </Grid>

        {/* RIGHT SIDE */}
        <Grid item xs={12} md={8}>
          <ProfileRight />
        </Grid>

      </Grid>
    </Container>
  );
}
