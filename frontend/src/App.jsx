
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import VerifyPin from './components/VerifyPin.jsx';
import Dashboard from './components/Dashboard.jsx';



const PrivateRoute = ({ children }) => {


    const token = localStorage.getItem('token'); 
    

    if (!token) {
        return <Navigate to="/login" replace />;
    }
    

    return children;
};
// ------------------------------

const App = () => {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/verify-pin" element={<VerifyPin />} />
                

                <Route 
                    path="/dashboard" 
                    element={
                        <PrivateRoute>
                            <Dashboard />
                        </PrivateRoute>
                    } 
                />
                

                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<div className="min-h-screen flex items-center justify-center text-3xl font-bold">404 | Page Not Found</div>} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;