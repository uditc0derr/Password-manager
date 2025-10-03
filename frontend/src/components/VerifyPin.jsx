import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const VerifyPin = () => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const tempToken = localStorage.getItem('tempToken');

    if (!tempToken) {

        navigate('/login');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        try {
            const res = await api.post('/auth/verify-pin', { pin }, {
                headers: {

                    Authorization: `Bearer ${tempToken}` 
                }
            });
            

            localStorage.setItem('token', res.data.token);
            localStorage.removeItem('tempToken');
            

            navigate('/dashboard');

        } catch (err) {
            setError(err.response?.data?.msg || 'An error occurred during PIN verification.');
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

                className="w-full max-w-xs sm:max-w-sm p-6 sm:p-8 rounded-lg"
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
                    Verify PIN 🔒
                </h2>
                <p className="text-center mb-4 text-sm sm:text-base" style={{ color: '#AAAAAA' }}>Enter your 4-6 digit login PIN.</p>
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

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="pin" className="sr-only">Login PIN</label>
                        <input
                            type="password"
                            id="pin"
                            name="pin"
                            value={pin}
                            onChange={(e) => setPin(e.target.value)}
                            required
                            maxLength="6"

                            className="mt-1 block w-full text-center text-3xl tracking-widest px-4 py-4 rounded-md shadow-sm focus:ring-0" 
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
                        Verify & Log In
                    </button>
                </form>

                <button 
                    onClick={() => navigate('/login')}
                    className="mt-4 w-full text-sm text-center"
                    style={{ color: '#AAAAAA' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#FFB800'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#AAAAAA'}
                >
                    Go back to Password Login
                </button>
            </div>
        </div>
    );
};

export default VerifyPin;