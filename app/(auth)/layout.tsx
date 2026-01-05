import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={2} sx={{ p: 4 }}>
        <Box sx={{ mb: 2 }}>
          <Typography variant="h5">Welcome</Typography>
          <Typography variant="body2" color="text.secondary">
            Login or create an account
          </Typography>
        </Box>
        {children}
      </Paper>
    </Container>
  );
}
