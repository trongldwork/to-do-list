import React, { useState } from "react";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
} from "@mui/material";

// Mock data
const sampleUsers = [
  { id: 1, name: "Nguyễn Văn A", username: "nguyena", email: "nguyena@example.com" },
  { id: 2, name: "Trần Thị B", username: "tranthib", email: "tranthib@example.com" },
  { id: 3, name: "Lê Minh C", username: "leminhc", email: "leminhc@example.com" },
  { id: 4, name: "Phạm Dũng E", username: "phamdunge", email: "phamdunge@example.com" },
  { id: 5, name: "Hoàng Thanh F", username: "hoangthanhf", email: "hoangthanhf@example.com" },
];

const UserListView = () => {
  const [selectedUser, setSelectedUser] = useState<any | null>(null);

  return (
    <Container sx={{ py: 5 }}>
      <Typography
        variant="h4"
        align="center"
        fontWeight="bold"
        gutterBottom
        sx={{ borderBottom: 3, borderColor: "primary.main", display: "inline-block", px: 2, pb: 1 }}
      >
        Danh Sách Người Dùng (List View)
      </Typography>

      <Paper sx={{ mt: 4, overflowX: "auto" }}>
        <Table>
          <TableHead sx={{ bgcolor: "primary.main" }}>
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>ID</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Tên Đầy Đủ</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Username</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Email</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold", textAlign: "center" }}>
                Hành Động
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sampleUsers.map((user, i) => (
              <TableRow
                key={user.id}
                sx={{
                  bgcolor: i % 2 === 0 ? "background.paper" : "grey.50",
                  "&:hover": { bgcolor: "action.hover" },
                }}
              >
                <TableCell>{user.id}</TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>@{user.username}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell align="center">
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => setSelectedUser(user)}
                  >
                    View Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* Dialog hiển thị chi tiết */}
      <Dialog
        open={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle fontWeight="bold">Thông tin Chi tiết</DialogTitle>
        <DialogContent dividers>
          {selectedUser && (
            <Box>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>ID:</strong> {selectedUser.id}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Tên:</strong> {selectedUser.name}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Username:</strong> @{selectedUser.username}
              </Typography>
              <Typography variant="body1">
                <strong>Email:</strong> {selectedUser.email}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button variant="contained" onClick={() => setSelectedUser(null)}>
            Đóng
          </Button>
        </DialogActions>
      </Dialog>

      <Typography variant="body2" align="center" sx={{ mt: 6, color: "text.secondary" }}>
        Thiết kế dạng List View (Bảng dữ liệu) với React + MUI
      </Typography>
    </Container>
  );
};

export default UserListView;
