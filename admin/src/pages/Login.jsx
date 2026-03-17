import React, { useState, useContext, useEffect } from 'react';
import { Form, Button, Container, Alert } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Login = () => {

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, user, isAuthenticated } = useContext(AuthContext);

    const navigate = useNavigate();
    const location = useLocation();

    const returnTo = location.state?.from?.pathname || '/admin';

    const { email, password } = formData;

    const onChange = e =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login({ email, password });
        } catch (err) {
            const msg = err.response?.data?.msg || err.message || 'Login failed. Check your credentials and try again.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    // ✅ THIS is the important part (redirect after login)
    useEffect(() => {
        if (isAuthenticated && user) {

            if (user.isAdmin) {
                navigate('/admin', { replace: true });
            } else {
                setError('Access denied: Admins only.');
            }

        }
    }, [isAuthenticated, user, navigate, returnTo]);

    return (
        <Container>
            <div className="auth-container">
                <div className="text-center mb-4">
                    <h2 className="fw-bold text-gradient">Welcome Back</h2>
                    <p className="text-muted">Sign in to continue</p>
                </div>

                {error && <Alert variant="danger">{error}</Alert>}

                <Form onSubmit={onSubmit}>

                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="Enter email"
                            name="email"
                            value={email}
                            onChange={onChange}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-4" controlId="formBasicPassword">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Password"
                            name="password"
                            value={password}
                            onChange={onChange}
                            required
                        />
                    </Form.Group>

                    <Button variant="primary" type="submit" className="w-100 py-2" disabled={loading}>
                        {loading ? 'Signing in…' : 'Login'}
                    </Button>

                </Form>

                <div className="text-center mt-3">
                    <small>
                        Don't have an account? <Link to="/register">Sign Up</Link>
                    </small>
                </div>
            </div>
        </Container>
    );
};

export default Login;