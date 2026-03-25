import { createBrowserRouter } from "react-router";
import HomePage from "./components/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/analyse",
    Component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#241C1A] mb-4">Analyse stratégique</h1>
          <p className="text-gray-600">Page en construction</p>
        </div>
      </div>
    ),
  },
  {
    path: "/vendre",
    Component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#241C1A] mb-4">Vendre</h1>
          <p className="text-gray-600">Page en construction</p>
        </div>
      </div>
    ),
  },
  {
    path: "/acheter",
    Component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#241C1A] mb-4">Acheter</h1>
          <p className="text-gray-600">Page en construction</p>
        </div>
      </div>
    ),
  },
  {
    path: "/apporteurs",
    Component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#241C1A] mb-4">Apporteurs d'affaires</h1>
          <p className="text-gray-600">Page en construction</p>
        </div>
      </div>
    ),
  },
  {
    path: "/comprendre",
    Component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#241C1A] mb-4">Comprendre le marché</h1>
          <p className="text-gray-600">Page en construction</p>
        </div>
      </div>
    ),
  },
  {
    path: "/a-propos",
    Component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#241C1A] mb-4">À propos</h1>
          <p className="text-gray-600">Page en construction</p>
        </div>
      </div>
    ),
  },
  {
    path: "/contact",
    Component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#241C1A] mb-4">Contact</h1>
          <p className="text-gray-600">Page en construction</p>
        </div>
      </div>
    ),
  },
  {
    path: "/admin",
    Component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#241C1A] mb-4">Administration</h1>
          <p className="text-gray-600">Page en construction</p>
        </div>
      </div>
    ),
  },
  {
    path: "/mentions-legales",
    Component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#241C1A] mb-4">Mentions légales</h1>
          <p className="text-gray-600">Page en construction</p>
        </div>
      </div>
    ),
  },
  {
    path: "/confidentialite",
    Component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#241C1A] mb-4">Confidentialité</h1>
          <p className="text-gray-600">Page en construction</p>
        </div>
      </div>
    ),
  },
  {
    path: "/cookies",
    Component: () => (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#241C1A] mb-4">Cookies</h1>
          <p className="text-gray-600">Page en construction</p>
        </div>
      </div>
    ),
  },
]);
