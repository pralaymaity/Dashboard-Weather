import { Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { lazy } from "react";
import NavLayout from "../layout/NavLayout";


const AppRoutes = () => {
  const CityForm = lazy(() => import("../components/CityForm"));
  const CityList = lazy(() => import("../components/CityList"));
  const WeatherCard = lazy(() => import("../components/WeatherCard"));

  const appRoute = createBrowserRouter([
    {
      path: "/",
      element: <NavLayout />,
      children: [
        {
          path: "city-form",
          element: <CityForm />,
        },
        {
          path: "city-list",
          element: <CityList />,
        },
        {
          path: "weather",
          element: <WeatherCard />,
        },
        
      ],
    },
  ]);

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <RouterProvider router={appRoute} />
      </Suspense>
    </div>
  );
};

export default AppRoutes;
