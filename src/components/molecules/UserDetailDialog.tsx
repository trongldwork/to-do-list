import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Stack,
  Divider,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";

export default function UserDetailDialog() {
  const [open, setOpen] = useState(true);


  //todo: replace with real user data from fecth api
  const user = {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    address: {
      street: "Kulas Light",
      suite: "Apt. 556",
      city: "Gwenborough",
      zipcode: "92998-3874",
      geo: { lat: "-37.3159", lng: "81.1496" },
    },
    phone: "1-770-736-8031 x56442",
    website: "hildegard.org",
    company: {
      name: "Romaguera-Crona",
      catchPhrase: "Multi-layered client-server neural-net",
      bs: "harness real-time e-markets",
    },
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
      <DialogTitle fontWeight={600}>User Information</DialogTitle>
      <DialogContent dividers>
        <Box mb={2}>
          <Typography variant="h6" fontWeight={600}>
            {user.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            @{user.username}
          </Typography>
        </Box>

        <Divider sx={{ my: 1 }} />

        <Stack direction="row" spacing={1} alignItems="center" my={1}>
          <CodeOutlinedIcon color="primary" />
          <Typography>ID: {user.id}</Typography>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center" my={1}>
          <EmailOutlinedIcon color="primary" />
          <Typography>Email: {user.email}</Typography>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center" my={1}>
          <PhoneOutlinedIcon color="primary" />
          <Typography>Phone: {user.phone}</Typography>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center" my={1}>
          <LanguageOutlinedIcon color="primary" />
          <Typography>Website: {user.website}</Typography>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="flex-start" my={1}>
          <HomeOutlinedIcon color="primary" />
          <Box>
            <Typography fontWeight={600}>Address</Typography>
            <Typography variant="body2" color="text.secondary">
              {user.address.suite}, {user.address.street}, {user.address.city} ({user.address.zipcode})
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Coordinates: {user.address.geo.lat}, {user.address.geo.lng}
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="flex-start" my={1}>
          <BusinessOutlinedIcon color="primary" />
          <Box>
            <Typography fontWeight={600}>Company</Typography>
            <Typography variant="body2" color="text.secondary">
              {user.company.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              “{user.company.catchPhrase}”
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block">
              {user.company.bs}
            </Typography>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setOpen(false)}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
