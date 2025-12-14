// This file contains all the routes for the application.
import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
export const Routers = createBrowserRouter([
    {
        element: <Home />,
        path: "/"
    },
    {
        element: <Login />,
        path: "/login"
    },{
        element: <Register />,
        path: "/register"
    }
])
