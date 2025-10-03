import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const CredentialForm = ({ credentialToEdit, onSuccess, onCancel }) => {
    const [formData, setFormData] = useState({
        website: '',
        username: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const isEditing = !!credentialToEdit;

    useEffect(() => {
        if (isEditing) {

            setFormData({
                website: credentialToEdit.website,
                username: credentialToEdit.username,
                password: credentialToEdit.password 
            });
        }
    }, [credentialToEdit, isEditing]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            if (isEditing) {

                await api.put(`/credentials/${credentialToEdit._id}`, formData);
            } else {

                await api.post('/credentials', formData);
            }
            
            onSuccess();

        } catch (err) {
            setError(err.response?.data?.msg || `Failed to ${isEditing ? 'update' : 'save'} credential.`);
        } finally {
            setIsLoading(false);
        }
    };

    return (

        <div className="p-6 rounded-lg w-full" style={{ backgroundColor: '#1A1A1A', padding: '20px' }}>
            <h3 
                className="text-xl sm:text-2xl font-semibold mb-4 text-center sm:text-left" 
                style={{ color: '#F5F5F5', fontWeight: '700' }} 
            >
                {isEditing ? 'Edit Credential' : 'Add New Credential'}
            </h3>
            {error && (
                <p 
                    className="mb-4 p-2 rounded text-sm text-center" 
                    style={{ 
                        color: '#FF4500', 
                        backgroundColor: 'rgba(255, 69, 0, 0.1)',
                        border: '1px solid #FF4500' 
                    }}
                >
                    {error}
                </p>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="website" className="block text-sm font-medium" style={{ color: '#AAAAAA' }}>Website/App</label>
                    <input
                        type="text"
                        id="website"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        required

                        className="mt-1 block w-full p-3 text-base rounded-md focus:ring-0" 
                        style={{ 
                            backgroundColor: '#121212',
                            color: '#F5F5F5',
                            border: '1px solid #333333',
                            outline: 'none'
                        }}
                        placeholder="e.g., Google, Amazon"
                    />
                </div>
                <div>
                    <label htmlFor="username" className="block text-sm font-medium" style={{ color: '#AAAAAA' }}>Username/Email</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full p-3 text-base rounded-md focus:ring-0"
                        style={{ 
                            backgroundColor: '#121212',
                            color: '#F5F5F5',
                            border: '1px solid #333333',
                            outline: 'none'
                        }}
                        placeholder="Your username or email"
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
                        className="mt-1 block w-full p-3 text-base rounded-md focus:ring-0"
                        style={{ 
                            backgroundColor: '#121212',
                            color: '#F5F5F5',
                            border: '1px solid #333333',
                            outline: 'none'
                        }}
                        placeholder="********"
                    />
                </div>
                
                <div className="flex flex-col sm:flex-row-reverse justify-start sm:justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-2">

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full sm:w-auto py-2 px-4 rounded-md shadow-sm text-sm font-medium transition duration-150 disabled:opacity-50 order-1 sm:order-2" 
                        style={{
                            color: '#F5F5F5', 
                            fontWeight: '600', 
                            backgroundColor: '#FFB800', 
                            border: 'none',
                            '--tw-shadow': '0 2px 4px rgba(255, 184, 0, 0.3)',
                            boxShadow: 'var(--tw-shadow)'
                        }}
                        onMouseEnter={(e) => { if (!isLoading) e.currentTarget.style.backgroundColor = '#CCA000'; }}
                        onMouseLeave={(e) => { if (!isLoading) e.currentTarget.style.backgroundColor = '#FFB800'; }}
                    >
                        {isLoading ? (isEditing ? 'Updating...' : 'Saving...') : (isEditing ? 'Update' : 'Save Credential')}
                    </button>
                    
                    <button
                        type="button"
                        onClick={onCancel}
                        className="w-full sm:w-auto py-2 px-4 rounded-md shadow-sm text-sm font-medium transition duration-150 order-2 sm:order-1" 
                        style={{
                            color: '#F5F5F5',
                            backgroundColor: '#292929',
                            border: '1px solid #444444', 
                            fontWeight: '600',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#3A3A3A'; 
                            e.currentTarget.style.color = '#FFB800'; 
                            e.currentTarget.style.boxShadow = '0 2px 4px rgba(255, 184, 0, 0.1)'; 
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#292929';
                            e.currentTarget.style.color = '#F5F5F5';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CredentialForm;