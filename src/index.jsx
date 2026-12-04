import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router";
import App from "./App";
import Home from "./pages/Home";
import CountryDetail from "./pages/CountryDetail";

const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <App />,
            children: [
                {
                    path: '/',
                    element: <Home />
                },
                {
                    path: '/:country',
                    element: <CountryDetail />
                }
            ]
        }
    ]
)
const root = createRoot(document.querySelector('#root'))
root.render(<RouterProvider router={router} />)