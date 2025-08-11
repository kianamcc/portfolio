import "./App.css";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Header from "./pages/Header";
import Projects from "./pages/Projects";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme/theme";
import Contact from "./pages/Contact";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Header />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </ThemeProvider>
  );
}

export default App;
