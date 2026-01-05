import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import PostsTable from "./PostsTable";

type Post = { userId: number; id: number; title: string; body: string };

export default async function AdminPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    // Keep it simple; you can tune caching later
    cache: "no-store",
  });
  const posts: Post[] = await res.json();

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Admin Panel
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Data from JSONPlaceholder (rendered in a client-side MUI table).
      </Typography>

      <PostsTable posts={posts} />
    </Container>
  );
}
