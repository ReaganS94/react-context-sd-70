import { Outlet, useNavigation } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AuthProvider from "../../context/AuthContext";
import ThemeProvider from "../../context/ThemeContext";

export default function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <ThemeProvider>
      <AuthProvider>
        <Navbar />
        {isLoading && <div>Loading...</div>}
        <Outlet />
        <Footer />
      </AuthProvider>
    </ThemeProvider>
  );
}
