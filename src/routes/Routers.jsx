// This file contains all the routes for the application.
import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Home from '../components/home';
import Login from '../components/login';
export const Routers = createBrowserRouter([
    {
        element: <Home />,
        path: "/"
    },
    {
        element: <Login />,
        path: "/login"
    }
])
