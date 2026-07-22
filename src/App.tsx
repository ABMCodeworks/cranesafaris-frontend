import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { SiteProvider } from "./context/SiteContext";
import { AccommodationPage } from "./pages/AccommodationPage";
import { ClientInformationPage } from "./pages/ClientInformationPage";
import { ContactPage } from "./pages/ContactPage";
import { GalleryPage } from "./pages/GalleryPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ReviewPage } from "./pages/ReviewPage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { TravelInformationPage } from "./pages/TravelInformationPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminLoginPage } from "./pages/admin/AdminLoginPage";

export default function App() {
  return <BrowserRouter><SiteProvider><Routes>
    <Route element={<Layout />}><Route index element={<HomePage />} /><Route path="accommodation" element={<AccommodationPage />} /><Route path="gallery" element={<GalleryPage />} /><Route path="travel-information" element={<TravelInformationPage />} /><Route path="reviews" element={<ReviewsPage />} /><Route path="contact" element={<ContactPage />} /><Route path="client-information" element={<ClientInformationPage />} /><Route path="review" element={<ReviewPage />} /><Route path="profile/:slug" element={<ProfilePage />} /><Route path="*" element={<NotFoundPage />} /></Route>
    <Route path="admin/login" element={<AdminLoginPage />} /><Route path="admin" element={<AdminDashboardPage />} />
  </Routes></SiteProvider></BrowserRouter>;
}
