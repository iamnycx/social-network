import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./components/theme-provider";
import Auth from "./components/auth/page";
import Home from "./components/home/page";
import Feed from "./components/feed/page";
import Profile from "./components/profile/page";
import NotFound from "./components/common/non-found";
import Container from "./components/common/container";
import Create from "./components/create/page";
import NavBar from "./components/nav";
import { ModeToggle } from "./components/mode-toggle";
import Overlay from "./components/common/overlay";

export default function App() {
  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <BrowserRouter>
          <Container>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/feed" element={<Feed />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/create" element={<Create />} />
              <Route path="/*" element={<NotFound />} />
            </Routes>
            <NavBar />
            <ModeToggle />
          </Container>
          <Overlay />
        </BrowserRouter>
      </ThemeProvider>
    </>
  );
}
