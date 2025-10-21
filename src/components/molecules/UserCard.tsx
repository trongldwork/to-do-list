import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import type { User } from "../../types/User";

const UserCard = ({ user }: { user: User }) => {
  function stringToColor(string: string) {
    let hash = 0;
    let i;

    /* eslint-disable no-bitwise */
    for (i = 0; i < string.length; i += 1) {
      hash = string.charCodeAt(i) + ((hash << 5) - hash);
    }

    let color = "#";

    for (i = 0; i < 3; i += 1) {
      const value = (hash >> (i * 8)) & 0xff;
      color += `00${value.toString(16)}`.slice(-2);
    }
    /* eslint-enable no-bitwise */

    return color;
  }

  function stringAvatar(name: string) {
    return {
      sx: {
        bgcolor: stringToColor(name),
        width: 72,
        height: 72,
        fontSize: 28,
      },
      children: `${name.split(" ")[0][0]}${name.split(" ")[1][0]}`,
    };
  }
  return (
    <Card className="w-xs max-w-3xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden transition duration-300 hover:shadow-2xl transform hover:scale-[1.01] border border-gray-100">
      <CardContent className="p-6 sm:p-8">
        <Avatar
          className="justify-self-center mb-6"
          {...stringAvatar(user.name)}
        />
        <Box className="text-center mb-6">
          <Typography variant="h5" fontWeight={600} color="text.primary">
            {user.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            @{user.username}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" my={2}>
            <EmailOutlinedIcon color="primary" sx={{ fontSize: 20, mt: 0.3 }} />
            <Box textAlign={"left"} sx={{ "& .MuiTypography-root": { fontWeight: 600 } }}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ textTransform: "uppercase", fontWeight: 500 }}
              >
                Email
              </Typography>
              <Typography variant="body1" color="text.primary" fontWeight={500}>
                nguyena@example.com
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center" my={2}>
            <CodeOutlinedIcon color="primary" sx={{ fontSize: 20, mt: 0.3 }} />
            <Box textAlign={"left"} sx={{ "& .MuiTypography-root": { fontWeight: 600 } }}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ textTransform: "uppercase", fontWeight: 500 }}
              >
                ID người dùng
              </Typography>
              <Typography variant="body1" color="text.primary" fontWeight={500}>
                1
              </Typography>
            </Box>
          </Stack>

          <Button variant="contained" sx={{ mt: 2 }}>
                View details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default UserCard;
