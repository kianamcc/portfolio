import { Box, Typography, useTheme, styled } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";

const Circle = styled("div")({
  width: 40,
  height: 40,
  borderRadius: "50%",
  backgroundColor: "white",
  zIndex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "2px solid #a2d2ff",
});

const TimelineLine = styled(Box)(({ theme }) => ({
  position: "absolute",
  left: "50%",
  top: 100,
  bottom: 0,
  width: 2,
  backgroundColor: "#d4a373",
  transform: "translateX(-50%)",
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

const Experience = () => {
  const experiences = [
    {
      title: "Associate Software Engineer",
      company: "Sage Bionetworks",
      duration: "May 2024 - Current",
      description:
        "Working on health data platforms and tools to facilitate collaborative research.",
    },
    {
      title: "Software Engineer Intern",
      company: "Sage Bionetworks",
      duration: "May 2024 - March 2025",
      description:
        "Worked on health data platforms and tools to facilitate collaborative research.",
    },
    {
      title: "Software Engineer Intern",
      company: "Jane",
      duration: "May 2023 - Nov 2023",
      description:
        "Developed features for a healthcare platform, improving user experience and performance.",
    },
    {
      title: "Barista",
      company: "Starbucks",
      duration: "June 2021 - August 2022",
      description:
        "Provided excellent customer service and managed daily operations in a fast-paced environment.",
    },
    {
      title: "Program Mentor",
      company: "Appjam+",
      duration: "September 2020 - May 2021",
      description:
        "Led a team to develop a mobile app for student collaboration and event management.",
    },
    {
      title: "University of California, Riverside",
      company: "Appjam+",
      duration: "June 2020",
      description:
        "Led a team to develop a mobile app for student collaboration and event management.",
    },
  ];
  const theme = useTheme();

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.default,
        position: "relative",
        py: 6,
        px: { xs: 2, md: 10 },
      }}
    >
      <Box sx={{ position: "relative", zIndex: 2 }}>
        <Typography variant="h3" align="center" mb={5}>
          Education & Experience
        </Typography>
      </Box>
      <TimelineLine />
      {experiences.map((exp, index) => {
        const isLeft = index % 2 === 0;
        const education = experiences.length - 1;
        return (
          <Box
            key={index}
            sx={{
              position: "relative",
              width: "100%",
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: isLeft ? "flex-start" : "flex-end",
              mb: 5,
              mt: index === 0 ? "40px" : 0,
            }}
          >
            <Box
              sx={{
                width: { xs: "100%", md: "45%" },
                textAlign: { xs: "left", md: isLeft ? "right" : "left" },
                pr: { md: isLeft ? 4 : 0 },
                pl: { md: isLeft ? 0 : 4 },
              }}
            >
              <Typography variant="h6" color={theme.palette.primary.main}>
                {exp.duration}
              </Typography>
              <Typography variant="h5">{exp.title}</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                {exp.company}
              </Typography>
              <Typography variant="body1">{exp.description}</Typography>
            </Box>

            <Box
              sx={{
                position: "absolute",
                left: "50%",
                top: "10px",
                transform: "translateX(-50%)",
                [theme.breakpoints.down("md")]: {
                  display: "none",
                },
              }}
            >
              {index === education ? (
                <Circle>
                  <SchoolIcon fontSize="small" />
                </Circle>
              ) : (
                <Circle>
                  <WorkIcon fontSize="small" />
                </Circle>
              )}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};

export default Experience;
