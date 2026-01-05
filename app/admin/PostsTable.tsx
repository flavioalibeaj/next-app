"use client";

import * as React from "react";
import Paper from "@mui/material/Paper";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

type Post = { userId: number; id: number; title: string; body: string };

export default function PostsTable({ posts }: { posts: Post[] }) {
  const columns = React.useMemo<GridColDef<Post>[]>(
    () => [
      { field: "id", headerName: "ID", width: 90 },
      { field: "userId", headerName: "User", width: 100 },
      { field: "title", headerName: "Title", flex: 1, minWidth: 250 },
    ],
    []
  );

  return (
    <Paper sx={{ height: 520, width: "100%" }}>
      <DataGrid
        rows={posts}
        columns={columns}
        pageSizeOptions={[10, 25, 50]}
        initialState={{
          pagination: { paginationModel: { page: 0, pageSize: 10 } },
        }}
        disableRowSelectionOnClick
      />
    </Paper>
  );
}
