import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import CredentialForm from './CredentialForm';

import { Eye, EyeOff, Trash2, Edit, LogOut, PlusCircle } from 'lucide-react'; 

const Dashboard = () => {
    const [credentials, setCredentials] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [showPasswordId, setShowPasswordId] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [credentialToEdit, setCredentialToEdit] = useState(null);
    const navigate = useNavigate();


    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [credentialToDelete, setCredentialToDelete] = useState(null);


    const fetchCredentials = async () => {
        setIsLoading(true);
        setError('');
        try {
            const res = await api.get('/credentials');
            setCredentials(res.data);
        } catch (err) {
            if (err.response?.status === 401) {

                handleLogout();
            }
            setError(err.response?.data?.msg || 'Failed to fetch credentials.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCredentials();
    }, []);

    const confirmDelete = (credId) => {
        setCredentialToDelete(credId);
        setIsConfirmOpen(true);
    };

    const handleDelete = async () => {
        if (!credentialToDelete) return;

        setIsConfirmOpen(false); 
        
        try {
            await api.delete(`/credentials/${credentialToDelete}`);
            setCredentials(credentials.filter(c => c._id !== credentialToDelete));
            setCredentialToDelete(null);
        } catch (err) {
            setError('Failed to delete credential.');
        }
    };

    const handleEdit = (credential) => {
        setCredentialToEdit(credential);
        setIsFormOpen(true);
    };

    const handleFormSuccess = () => {
        setIsFormOpen(false);
        setCredentialToEdit(null);
        fetchCredentials(); 
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('tempToken'); 
        navigate('/login');
    };


    const getButtonStyle = (isLogout = false) => {
        const baseStyle = {
            padding: '8px 16px',
            borderRadius: '4px',
            fontSize: '14px',
            fontWeight: '600',
            transition: 'background-color 0.15s, color 0.15s, box-shadow 0.15s',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
        };

        if (isLogout) {
            return {
                ...baseStyle,
                backgroundColor: '#FF4500', 
                color: '#F5F5F5',
                border: 'none',
                hover: { backgroundColor: '#CC3700' }
            };
        } else {
            return {
                ...baseStyle,
                backgroundColor: '#292929', 
                color: '#F5F5F5', 
                border: '1px solid #444444', 
                iconFill: '#AAAAAA',
                hover: {
                    backgroundColor: '#3A3A3A',
                    color: '#FFB800', 
                    iconFill: '#FFB800',
                    boxShadow: '0 2px 4px rgba(255, 184, 0, 0.1)'
                }
            };
        }
    };
    

    const AddNewStyle = getButtonStyle();
    const LogoutStyle = getButtonStyle(true);


    if (isLoading) {
        return (
            <div 
                className="min-h-screen flex items-center justify-center text-xl font-semibold"
                style={{ 
                    background: 'linear-gradient(135deg, #121212 0%, #0D0D0D 100%)', 
                    color: '#F5F5F5' 
                }}
            >
                Loading Credentials...
            </div>
        );
    }

    return (
        <div 
            className="p-4 sm:p-8" 
            style={{ 
                background: 'linear-gradient(135deg, #121212 0%, #0D0D0D 100%)', 
                minHeight: '100vh'
            }}
        >
            <header className="flex flex-col sm:flex-row justify-between items-center mb-8 space-y-4 sm:space-y-0">
                <h1 
                    className="text-4xl font-extrabold text-center sm:text-left"
                    style={{ 
                        color: '#FFB800', 
                        fontSize: '24px', 
                        fontWeight: '800' 
                    }}
                >
                    My Password Manager
                </h1>
                <div className="flex space-x-4">
                    <button
                        onClick={() => {
                            setCredentialToEdit(null);
                            setIsFormOpen(true);
                        }}
                        style={{ ...AddNewStyle, backgroundColor: AddNewStyle.backgroundColor, color: AddNewStyle.color, border: AddNewStyle.border }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = AddNewStyle.hover.backgroundColor;
                            e.currentTarget.style.color = AddNewStyle.hover.color;
                            e.currentTarget.style.boxShadow = AddNewStyle.hover.boxShadow;
                            e.currentTarget.querySelector('svg').style.stroke = AddNewStyle.hover.iconFill;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = AddNewStyle.backgroundColor;
                            e.currentTarget.style.color = AddNewStyle.color;
                            e.currentTarget.style.boxShadow = 'none';
                            e.currentTarget.querySelector('svg').style.stroke = AddNewStyle.iconFill;
                        }}
                    >
                        <PlusCircle size={20} style={{ stroke: AddNewStyle.iconFill }} />
                        <span>Add New</span>
                    </button>
                    <button
                        onClick={handleLogout}
                        style={{ ...LogoutStyle, backgroundColor: LogoutStyle.backgroundColor, color: LogoutStyle.color }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = LogoutStyle.hover.backgroundColor}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = LogoutStyle.backgroundColor}
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </header>

            {error && (
                <p 
                    className="mb-6 p-3 rounded text-sm sm:text-base"
                    style={{ 
                        color: '#FF4500', 
                        backgroundColor: 'rgba(255, 69, 0, 0.1)',
                        border: '1px solid #FF4500' 
                    }}
                >
                    {error}
                </p>
            )}
            

            {isFormOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}>
                    <div className="w-full max-w-lg" style={{ 
                        backgroundColor: '#1A1A1A', 
                        border: '1px solid #333333', 
                        borderRadius: '8px', 
                        boxShadow: '0 8px 16px rgba(0, 0, 0, 0.6)' 
                    }}>
                        <CredentialForm 
                            credentialToEdit={credentialToEdit}
                            onSuccess={handleFormSuccess}
                            onCancel={() => { setIsFormOpen(false); setCredentialToEdit(null); }}
                        />
                    </div>
                </div>
            )}


            {isConfirmOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}>
                    <div className="w-full max-w-xs p-6 rounded-lg text-center" style={{ 
                        backgroundColor: '#1A1A1A',
                        border: '1px solid #333333',
                        boxShadow: '0 8px 16px rgba(0, 0, 0, 0.6)'
                    }}>
                        <h3 className="text-lg mb-4" style={{ color: '#FFB800', fontWeight: '700' }}>Confirm Deletion</h3>
                        <p className="mb-6 text-sm" style={{ color: '#F5F5F5' }}>Are you sure you want to delete this credential?</p>
                        <div className="flex justify-center space-x-4">
                            <button
                                onClick={() => setIsConfirmOpen(false)}
                                className="py-2 px-4 rounded-md text-sm font-medium transition duration-150"
                                style={{
                                    ...AddNewStyle, 
                                    width: '100%',
                                    backgroundColor: '#292929', 
                                    color: '#F5F5F5',
                                    border: '1px solid #444444',
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#3A3A3A'; e.currentTarget.style.color = '#FFB800'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#292929'; e.currentTarget.style.color = '#F5F5F5'; }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                className="py-2 px-4 rounded-md text-sm font-medium transition duration-150"
                                style={{
                                    ...LogoutStyle, 
                                    width: '100%',
                                    backgroundColor: '#FF4500', 
                                    color: '#F5F5F5'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#CC3700'}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FF4500'}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}


            <div 
                className="overflow-x-auto shadow-lg rounded-lg" 
                style={{
                    backgroundColor: '#1A1A1A',
                    border: '1px solid #333333',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.4)'
                }}
            >
                <table className="min-w-full divide-y" style={{ borderColor: '#333333' }}>
                    <thead style={{ backgroundColor: '#121212' }}>
                        <tr>
                            <th className="px-4 py-3 sm:px-6 text-left text-xs uppercase tracking-wider whitespace-nowrap" style={{ color: '#AAAAAA', fontWeight: '500' }}>Website</th>
                            <th className="px-4 py-3 sm:px-6 text-left text-xs uppercase tracking-wider whitespace-nowrap" style={{ color: '#AAAAAA', fontWeight: '500' }}>Username</th>
                            <th className="px-4 py-3 sm:px-6 text-left text-xs uppercase tracking-wider whitespace-nowrap" style={{ color: '#AAAAAA', fontWeight: '500' }}>Password</th>
                            <th className="px-4 py-3 sm:px-6 text-right text-xs uppercase tracking-wider whitespace-nowrap" style={{ color: '#AAAAAA', fontWeight: '500' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: '#333333' }}>
                        {credentials.length > 0 ? (
                            credentials.map((cred) => (
                                <tr key={cred._id} style={{ transition: 'background-color 0.15s' }} className="hover:bg-opacity-10" onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1F1F1F'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                                    <td className="px-4 py-3 sm:px-6 whitespace-nowrap font-medium text-sm" style={{ color: '#F5F5F5' }}>{cred.website}</td>
                                    <td className="px-4 py-3 sm:px-6 whitespace-nowrap text-sm" style={{ color: '#AAAAAA' }}>{cred.username}</td>
                                    <td className="px-4 py-3 sm:px-6 whitespace-nowrap">
                                        <div className="flex items-center space-x-2">
                                            <span className="text-sm font-mono" style={{ color: '#F5F5F5' }}>
                                                {showPasswordId === cred._id ? cred.password : '••••••••••••'}
                                            </span>
                                            <button 
                                                onClick={() => setShowPasswordId(showPasswordId === cred._id ? null : cred._id)}
                                                className="p-1 rounded-full transition"
                                                style={{ color: '#AAAAAA' }}
                                                onMouseEnter={(e) => { e.currentTarget.style.color = '#FFB800'; e.currentTarget.style.backgroundColor = '#292929'; }}
                                                onMouseLeave={(e) => { e.currentTarget.style.color = '#AAAAAA'; e.currentTarget.style.backgroundColor = 'transparent'; }}
                                                title={showPasswordId === cred._id ? "Hide Password" : "Show Password"}
                                            >
                                                {showPasswordId === cred._id ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 sm:px-6 whitespace-nowrap text-right text-sm font-medium space-x-2 sm:space-x-3">
                                        <button 
                                            onClick={() => handleEdit(cred)}
                                            className="p-1 rounded-md"
                                            style={{ color: '#FFB800' }}
                                            onMouseEnter={(e) => e.currentTarget.style.color = '#F5F5F5'}
                                            onMouseLeave={(e) => e.currentTarget.style.color = '#FFB800'}
                                            title="Edit"
                                        >
                                            <Edit size={18} className="inline-block" />
                                        </button>
                                        <button 
                                            onClick={() => confirmDelete(cred._id)} // Using custom confirmation modal
                                            className="p-1 rounded-md"
                                            style={{ color: '#FF4500' }}
                                            onMouseEnter={(e) => e.currentTarget.style.color = '#F5F5F5'}
                                            onMouseLeave={(e) => e.currentTarget.style.color = '#FF4500'}
                                            title="Delete"
                                        >
                                            <Trash2 size={18} className="inline-block" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="px-6 py-10 text-center text-lg" style={{ color: '#AAAAAA' }}>
                                    No credentials found. Click 'Add New' to get started!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
