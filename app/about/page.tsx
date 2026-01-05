import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";

export default function AboutPage() {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        About Us
      </Typography>
      <Typography>This page is public and needs no authentication.</Typography>
    </Container>
  );
}
