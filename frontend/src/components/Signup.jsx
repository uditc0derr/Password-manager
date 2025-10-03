import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Signup = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        pin: ''
    });
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');
        
        try {

            if (!formData.email || !formData.password || !formData.pin) {
                return setError('Please fill in all fields (Email, Password, and PIN).');
            }
            
            await api.post('/auth/signup', formData);
            setSuccessMsg('Registration successful! Redirecting to login...');
            

            setTimeout(() => navigate('/login'), 2000); 

        } catch (err) {
            setError(err.response?.data?.msg || 'An error occurred during signup.');
        }
    };

    return (
        <div 

            className="min-h-screen flex items-center justify-center p-4 sm:p-10"
            style={{ 
                background: 'linear-gradient(135deg, #121212 0%, #0D0D0D 100%)', 
            }}
        >
            <div 

                className="w-full max-w-xs sm:max-w-md p-6 sm:p-8 rounded-lg"
                style={{
                    backgroundColor: '#1A1A1A', 
                    border: '1px solid #333333',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.4)' 
                }}
            >
                <h2 
                    className="text-2xl text-center mb-6" 
                    style={{ 
                        color: '#FFB800', 
                        fontSize: '24px', 
                        fontWeight: '800'
                    }}
                >
                    Sign Up 
                </h2>
                

                {error && (
                    <p 
                        className="text-center mb-4 p-3 rounded text-sm" 
                        style={{ 
                            color: '#FF4500', 
                            backgroundColor: 'rgba(255, 69, 0, 0.1)',
                            border: '1px solid #FF4500' 
                        }}
                    >
                        {error}
                    </p>
                )}


                {successMsg && (
                    <p 
                        className="text-center mb-4 p-3 rounded text-sm" 
                        style={{ 
                            color: '#3CB371', 
                            backgroundColor: 'rgba(60, 179, 113, 0.1)',
                            border: '1px solid #3CB371' 
                        }}
                    >
                        {successMsg}
                    </p>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium" style={{ color: '#AAAAAA' }}>Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required

                            className="mt-1 block w-full px-4 py-3 rounded-md shadow-sm text-base sm:text-sm focus:ring-0"
                            style={{ 
                                backgroundColor: '#121212', 
                                color: '#F5F5F5', 
                                border: '1px solid #333333',
                                outline: 'none'
                            }}
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium" style={{ color: '#AAAAAA' }}>Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required

                            className="mt-1 block w-full px-4 py-3 rounded-md shadow-sm text-base sm:text-sm focus:ring-0"
                            style={{ 
                                backgroundColor: '#121212',
                                color: '#F5F5F5',
                                border: '1px solid #333333',
                                outline: 'none'
                            }}
                            placeholder="********"
                        />
                    </div>
                    <div>
                        <label htmlFor="pin" className="block text-sm font-medium" style={{ color: '#AAAAAA' }}>Login PIN (4-6 digits)</label>
                        <input
                            type="password"
                            id="pin"
                            name="pin"
                            value={formData.pin}
                            onChange={handleChange}
                            required
                            maxLength="6"

                            className="mt-1 block w-full px-4 py-3 rounded-md shadow-sm text-base sm:text-sm focus:ring-0"
                            style={{ 
                                backgroundColor: '#121212',
                                color: '#F5F5F5',
                                border: '1px solid #333333',
                                outline: 'none'
                            }}
                            placeholder="****"
                        />
                    </div>
                    
                    <button
                        type="submit"
                        className="w-full flex justify-center py-3 px-4 rounded-md shadow-sm text-base sm:text-sm font-medium transition duration-150" 
                        style={{
                            color: '#F5F5F5', 
                            fontWeight: '600', 
                            backgroundColor: '#FFB800', 
                            border: 'none',
                            '--tw-shadow': '0 2px 4px rgba(255, 184, 0, 0.3)',
                            boxShadow: 'var(--tw-shadow)'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#CCA000'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FFB800'}
                    >
                        Register
                    </button>
                </form>

                <p className="mt-6 text-center text-sm" style={{ color: '#AAAAAA' }}>
                    Already have an account? 
                    <Link 
                        to="/login" 
                        className="font-medium ml-1"
                        style={{ color: '#FFB800' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = '#F5F5F5'}
                        onMouseLeave={(e) => e.currentTarget.style.color = '#FFB800'}
                    >
                        Log In
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
