import NavbarComponent from '../components/Navbar';
import React, { useContext, useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import './MyProfile.css';

const MyProfile = () => {
    const { user, updateProfile } = useContext(AuthContext);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || ''
    });
    const [message, setMessage] = useState({ type: '', text: '' });

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleUpdate = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });
        try {
            await updateProfile(formData);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            setEditing(false);
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        } catch (err) {
            setMessage({ type: 'danger', text: err.response?.data?.msg || 'Failed to update profile.' });
        }
    };

    const startEdit = () => {
        setFormData({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
        setEditing(true);
    };

    if (!user) return null;

    return (
        <Container className="my-profile-page py-5">
                <div className="profile-header-card">
                    <div className="avatar-wrap">
                        <div className="profile-avatar">
                            {user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                    </div>
                    <h2 className="profile-name">{user?.name || 'User'}</h2>
                    {!editing ? (
                        <>
                            <p className="profile-email">{user?.email}</p>
                            <p className="profile-phone">{user?.phone}</p>
                            <Button variant="primary" className="update-profile-btn mt-3" onClick={startEdit}>
                                <i className="fa-solid fa-pen me-2"></i>Update Profile
                            </Button>
                        </>
                    ) : (
                        <Card className="profile-edit-card mt-4">
                            <Card.Body>
                                {message.text && <Alert variant={message.type}>{message.text}</Alert>}
                                <Form onSubmit={handleUpdate}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={onChange}
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Email</Form.Label>
                                        <Form.Control
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={onChange}
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-4">
                                        <Form.Label>Phone</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={onChange}
                                            required
                                        />
                                    </Form.Group>
                                    <div className="d-flex gap-2">
                                        <Button type="submit" variant="primary">Save changes</Button>
                                        <Button type="button" variant="outline-secondary" onClick={() => setEditing(false)}>Cancel</Button>
                                    </div>
                                </Form>
                            </Card.Body>
                        </Card>
                    )}
                </div>
                {message.text && !editing && <Alert variant={message.type} className="mt-3">{message.text}</Alert>}
        </Container>
    );
};

export default MyProfile;
