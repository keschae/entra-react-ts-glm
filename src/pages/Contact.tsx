/**
 * Contact Page Component
 * 
 * This is a publicly accessible page for user inquiries.
 * No authentication is required to view or use this page.
 * 
 * In a real application, this would submit the form to a backend service.
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * Contact Component
 * 
 * A contact form page that demonstrates a public route
 * with no authentication requirements.
 */
export const Contact: React.FC = () => {
    /**
     * Form state management
     * Stores the user's input for the contact form
     */
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    /**
     * Form submission state
     */
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    /**
     * Handle input changes
     * Updates the form state when user types in any field
     */
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    /**
     * Handle form submission
     * In a real app, this would send data to a backend API
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        console.log('Form submitted:', formData);
        setIsSubmitting(false);
        setSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 3000);
    };

    return (
        <div style={{ 
            maxWidth: '600px', 
            margin: '0 auto', 
            padding: '2rem' 
        }}>
            {/* Navigation */}
            <nav style={{ marginBottom: '2rem' }}>
                <Link 
                    to="/"
                    style={{ 
                        color: '#0066cc', 
                        textDecoration: 'none',
                        fontWeight: '500' 
                    }}
                >
                    ← Back to Home
                </Link>
            </nav>

            <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                Contact Us
            </h1>
            <p style={{ color: '#666', marginBottom: '2rem' }}>
                Have questions about Microsoft Entra ID or this demo? 
                Send us a message and we'll get back to you soon.
            </p>

            {/* Success Message */}
            {submitted && (
                <div style={{
                    background: '#d4edda',
                    color: '#155724',
                    padding: '1rem',
                    borderRadius: '6px',
                    marginBottom: '1.5rem',
                    border: '1px solid #c3e6cb'
                }}>
                    ✅ Message sent successfully! We'll get back to you soon.
                </div>
            )}

            {/* Contact Form */}
            <form 
                onSubmit={handleSubmit}
                style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '1.25rem' 
                }}
            >
                {/* Name Field */}
                <div>
                    <label 
                        htmlFor="name"
                        style={{ 
                            display: 'block', 
                            marginBottom: '0.5rem',
                            fontWeight: '500'
                        }}
                    >
                        Your Name *
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '1px solid #ddd',
                            borderRadius: '6px',
                            fontSize: '1rem',
                            boxSizing: 'border-box' as const
                        }}
                    />
                </div>

                {/* Email Field */}
                <div>
                    <label 
                        htmlFor="email"
                        style={{ 
                            display: 'block', 
                            marginBottom: '0.5rem',
                            fontWeight: '500'
                        }}
                    >
                        Email Address *
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '1px solid #ddd',
                            borderRadius: '6px',
                            fontSize: '1rem',
                            boxSizing: 'border-box' as const
                        }}
                    />
                </div>

                {/* Subject Field */}
                <div>
                    <label 
                        htmlFor="subject"
                        style={{ 
                            display: 'block', 
                            marginBottom: '0.5rem',
                            fontWeight: '500'
                        }}
                    >
                        Subject *
                    </label>
                    <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '1px solid #ddd',
                            borderRadius: '6px',
                            fontSize: '1rem',
                            backgroundColor: '#fff',
                            boxSizing: 'border-box' as const
                        }}
                    >
                        <option value="">Select a subject...</option>
                        <option value="general">General Inquiry</option>
                        <option value="technical">Technical Question</option>
                        <option value="documentation">Documentation Issue</option>
                        <option value="feature">Feature Request</option>
                        <option value="bug">Bug Report</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                {/* Message Field */}
                <div>
                    <label 
                        htmlFor="message"
                        style={{ 
                            display: 'block', 
                            marginBottom: '0.5rem',
                            fontWeight: '500'
                        }}
                    >
                        Message *
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="How can we help you?"
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '1px solid #ddd',
                            borderRadius: '6px',
                            fontSize: '1rem',
                            resize: 'vertical' as const,
                            fontFamily: 'inherit',
                            boxSizing: 'border-box' as const
                        }}
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                        padding: '0.875rem 1.5rem',
                        background: isSubmitting ? '#6c757d' : '#0066cc',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '1rem',
                        fontWeight: '500',
                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                        transition: 'background-color 0.2s'
                    }}
                >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
            </form>

            {/* Additional Information */}
            <div style={{ 
                marginTop: '2rem',
                paddingTop: '2rem',
                borderTop: '1px solid #eee'
            }}>
                <h3 style={{ marginBottom: '1rem' }}>Other Ways to Reach Us</h3>
                <ul style={{ lineHeight: '1.8', paddingLeft: '1.5rem' }}>
                    <li>
                        <strong>Documentation:</strong>{' '}
                        <Link to="/about" style={{ color: '#0066cc' }}>
                            View our About page
                        </Link>
                    </li>
                    <li>
                        <strong>Microsoft Entra ID:</strong>{' '}
                        <a 
                            href="https://learn.microsoft.com/entra/identity-platform/"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#0066cc' }}
                        >
                            Official Documentation
                        </a>
                    </li>
                </ul>
            </div>

            {/* Note about this being a demo */}
            <div style={{
                marginTop: '2rem',
                padding: '1rem',
                background: '#f8f9fa',
                borderRadius: '6px',
                fontSize: '0.9rem',
                color: '#666'
            }}>
                💡 <strong>Note:</strong> This is a demo contact form. In a real application,
                the form would submit data to a backend service for processing.
            </div>
        </div>
    );
};
