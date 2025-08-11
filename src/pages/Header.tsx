import {
  AppBar,
  Toolbar,
  Box,
  Link,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  Stack,
  Button,
} from "@mui/material";
import avatar from "../assets/avatar.png";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import logo from "../assets/logo.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar
          sx={{
            padding: "0 !important",
            ...(!isMobile && { justifyContent: "center" }),
          }}
        >
          {isMobile ? (
            <>
              <IconButton
                edge="end"
                color="inherit"
                onClick={() => setDrawerOpen(true)}
              >
                <MenuIcon />
              </IconButton>
              <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
              >
                <Box sx={{ width: 200, padding: 2 }}>
                  <List>
                    {navLinks.map((item) => (
                      <ListItem
                        key={item.label}
                        onClick={() => setDrawerOpen(false)}
                        component="a"
                        href={item.href}
                      >
                        <ListItemText primary={item.label} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Drawer>
            </>
          ) : (
            <Stack spacing={2} sx={{ alignItems: "center", width: "100%" }}>
              <img src={logo} alt="Logo" style={{ height: 150, width: 150 }} />
              <Box
                component="nav"
                sx={{
                  display: "flex",
                  width: "100%",
                  justifyContent: "center",
                  backgroundColor: theme.palette.primary.main,
                  padding: "12px",
                }}
              >
                {navLinks.map((item, index) => (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <Link
                      key={item.label}
                      href={item.href}
                      color="inherit"
                      underline="none"
                      sx={{ fontSize: "18px" }}
                    >
                      {item.label}
                    </Link>
                    {index < navLinks.length - 1 && (
                      <Box
                        component="span"
                        sx={{
                          width: 6,
                          height: 6,
                          backgroundColor: "#fff",
                          borderRadius: "50%",
                          mx: 1,
                        }}
                      />
                    )}
                  </Box>
                ))}
              </Box>
            </Stack>
          )}
        </Toolbar>
      </AppBar>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "50px",
          flex: 0.6,
          backgroundColor: theme.palette.background.default,
          padding: "20px",
        }}
      >
        <img
          src={avatar}
          alt="Avatar"
          style={{ width: 150, height: 150, borderRadius: "50%" }}
        />
        <Stack sx={{ flex: 0.4 }}>
          <p>
            Welcome to my portfolio website! I'm Kiana McCullough. Here you can
            find my latest projects and get to know more about me.
          </p>
          <Button
            variant="contained"
            sx={{
              backgroundColor: theme.palette.primary.main,
              boxShadow: "none !important",
              borderRadius: "8px",
              maxWidth: "200px",
              color: "#fff",
              ":hover": { backgroundColor: theme.palette.primary.light },
            }}
            href="#projects"
          >
            Download Resume
          </Button>
        </Stack>
      </Box>
    </>
  );
};

export default Header;
