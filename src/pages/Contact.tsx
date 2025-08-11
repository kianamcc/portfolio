import { Typography } from "@mui/material";

const Contact = () => {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <Typography variant="h3" sx={{ textAlign: "center" }}>
        Contact Me
      </Typography>
      <p>If you'd like to get in touch, please email me at:</p>
      <a href="mailto:your-email@example.com">your-email@example.com</a>
    </div>
  );
};

export default Contact;
