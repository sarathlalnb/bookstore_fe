import { Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import PNF from "./components/PNF";
import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import Contacts from "./pages/Contacts";
import Careers from "./pages/Careers";
import AllBooks from "./pages/AllBooks";
import AdminHome from "./admin/pages/AdminHome";
import AdminBooks from "./admin/pages/AdminBooks";
import AdminCareers from "./admin/pages/AdminCareers";
import AdminSettings from "./admin/pages/AdminSettings";
import Profile from "./pages/Profile";
import ViewBooks from "./pages/ViewBooks";
import PayementSuccess from "./components/PayementSuccess";
import PaymentFailure from "./components/PaymentFailure";

function App() {
  const [isShowLanding, setisShowLanding] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setisShowLanding(true);
    }, 1000);
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={isShowLanding ? <Landing /> : <Loader />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth insideRegister={true} />} />
        <Route path="/contact" element={<Contacts />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/my-books" element={<AllBooks />} />
        {/* route params */}
        <Route path="/view-books/:id" element={<ViewBooks />} />

        <Route path="/payment-success" element={<PayementSuccess />} />
        <Route path="/payment-failure" element={<PaymentFailure />} />

        <Route path="/profile" element={<Profile />} />
        <Route path="/admin-home" element={<AdminHome />} />
        <Route path="/admin-books" element={<AdminBooks />} />
        <Route path="/admin-careers" element={<AdminCareers />} />
        <Route path="/admin-settings" element={<AdminSettings />} />
        <Route path="*" element={<PNF />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
