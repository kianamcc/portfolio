import { Box, Stack, Typography, useTheme } from "@mui/material";
import avatar from "../assets/avatar.png";

const About = () => {
  const theme = useTheme();

  return (
    <section id="about">
      <Typography variant="h3" sx={{ textAlign: "center" }}>
        About Me
      </Typography>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 5,
          padding: "40px",
        }}
      >
        <Stack
          sx={{
            gap: 2,
            maxWidth: 500,
            padding: "20px",
            border: `2px dashed ${theme.palette.primary.main}`,
            backgroundColor: theme.palette.background.default,
          }}
        >
          <Stack>
            <Typography variant="h5" sx={{ color: theme.palette.primary.main }}>
              Full Name
            </Typography>
            <Typography variant="body1">Kiana McCullough</Typography>
          </Stack>
          <Stack>
            <Typography variant="h5" sx={{ color: theme.palette.primary.main }}>
              Bio
            </Typography>
            <Typography variant="body1">
              Hi there! I'm a software engineer who loves turning ideas into
              clean, thoughtful code. I specialize in front-end development
              using React and TypeScript. I'm passionate about building
              reusable, user-friendly interfaces and writing code that's as
              readable as it is reliable. 💻✨
            </Typography>
          </Stack>
          <Stack>
            <Typography variant="h5" sx={{ color: theme.palette.primary.main }}>
              Interests
            </Typography>
            <Typography variant="body1">
              UI/UX design, web accessibility, learning new technologies, and
              collaborating on open-source projects. I also love digital art and
              exploring new coffee shops!
            </Typography>
          </Stack>
        </Stack>
        <img
          src={avatar}
          alt="Avatar"
          style={{ width: 150, height: 150, borderRadius: "50%" }}
        />
      </Box>
    </section>
  );
};

export default About;
