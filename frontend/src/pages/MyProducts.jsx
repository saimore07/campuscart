import React, { useContext, useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert, Badge, Nav } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { Link } from 'react-router-dom';
import './MyProducts.css';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const MyProducts = () => {
    const { user } = useContext(AuthContext);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [ordersLoading, setOrdersLoading] = useState(true);
    const [deleting, setDeleting] = useState(null);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [activeTab, setActiveTab] = useState('listings');

    useEffect(() => {
        const fetchMyProducts = async () => {
            try {
                const res = await api.get('/products/myproducts');
                setProducts(res.data);
            } catch (err) {
                console.error(err);
                setMessage({ type: 'danger', text: 'Failed to load your listings' });
            } finally {
                setLoading(false);
            }
        };
        fetchMyProducts();
    }, []);

    useEffect(() => {
        const fetchMyOrders = async () => {
            try {
                const res = await api.get('/orders/my');
                setOrders(res.data || []);
            } catch (err) {
                console.error(err);
            } finally {
                setOrdersLoading(false);
            }
        };
        fetchMyOrders();
    }, []);

    const deleteProduct = async (id) => {
        const product = products.find(p => p._id === id);
        const confirmMessage = `Are you sure you want to delete "${product?.title}"?\n\nThis item will be permanently removed and cannot be undone.`;

        if (window.confirm(confirmMessage)) {
            setDeleting(id);
            setMessage({ type: '', text: '' });

            try {
                await api.delete(`/products/${id}`);
                setProducts(products.filter(p => p._id !== id));
                setMessage({ type: 'success', text: 'Item deleted successfully!' });
                setTimeout(() => setMessage({ type: '', text: '' }), 3000);
            } catch (err) {
                console.error(err);
                setMessage({
                    type: 'danger',
                    text: err.response?.data?.msg || 'Failed to delete item. Please try again.'
                });
            } finally {
                setDeleting(null);
            }
        }
    };

    if (loading && !products.length)
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
                <Spinner animation="border" variant="primary" />
            </div>
        );

    return (
        <Container className="py-5 profile-page">

            {message.text && (
                <Alert
                    variant={message.type}
                    dismissible
                    onClose={() => setMessage({ type: '', text: '' })}
                >
                    {message.text}
                </Alert>
            )}

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                <h3 className="fw-bold mb-0">My Products</h3>
                <Link to="/add-product">
                    <Button variant="primary" size="sm">+ Add New Item</Button>
                </Link>
            </div>

            <Nav variant="tabs" className="profile-tabs mb-4">
                <Nav.Item>
                    <Nav.Link
                        eventKey="listings"
                        active={activeTab === 'listings'}
                        onClick={() => setActiveTab('listings')}
                    >
                        My Listings <Badge bg="secondary" className="ms-1">{products.length}</Badge>
                    </Nav.Link>
                </Nav.Item>

                <Nav.Item>
                    <Nav.Link
                        eventKey="purchases"
                        active={activeTab === 'purchases'}
                        onClick={() => setActiveTab('purchases')}
                    >
                        My Purchases <Badge bg="secondary" className="ms-1">{orders.length}</Badge>
                    </Nav.Link>
                </Nav.Item>
            </Nav>

            {activeTab === 'listings' && (
                products.length === 0 ? (
                    <Alert variant="info" className="text-center">
                        <h5>You haven't listed any items yet.</h5>
                        <p className="mb-0">Start selling by adding your first item!</p>
                        <Link to="/add-product">
                            <Button variant="primary" className="mt-3">Add Your First Item</Button>
                        </Link>
                    </Alert>
                ) : (
                    <Row xs={1} md={2} lg={3} className="g-4">
                        {products.map((product) => (
                            <Col key={product._id}>
                                <Card className="h-100 border-0 shadow-sm position-relative profile-product-card">

                                    <div className="position-relative">
                                        <Card.Img
                                            variant="top"
                                            src={`${BASE_URL}/${product.image}`}
                                            style={{ height: '200px', objectFit: 'cover' }}
                                        />

                                        {product.status === 'sold' &&
                                            <span className="profile-sold-badge">Sold</span>
                                        }
                                    </div>

                                    <Card.Body className="d-flex flex-column">

                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <Badge bg="light" text="dark">{product.category}</Badge>
                                            <h5 className="text-primary mb-0 fw-bold">₹{product.price}</h5>
                                        </div>

                                        <Card.Title style={{ fontSize: '1.1rem' }}>
                                            {product.title}
                                        </Card.Title>

                                        <Card.Text
                                            className="text-muted small flex-grow-1"
                                            style={{
                                                display: '-webkit-box',
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: 'vertical',
                                                overflow: 'hidden'
                                            }}
                                        >
                                            {product.description}
                                        </Card.Text>

                                        <div className="mt-auto pt-3">
                                            <small className="text-muted d-block mb-2">
                                                Listed on {new Date(product.createdAt).toLocaleDateString()}
                                            </small>

                                            {product.status !== 'sold' && (
                                                <div className="d-flex gap-2">
                                                    <Button
                                                        as={Link}
                                                        to={`/edit-product/${product._id}`}
                                                        variant="outline-primary"
                                                        size="sm"
                                                        className="flex-fill"
                                                    >
                                                        Edit
                                                    </Button>

                                                    <Button
                                                        variant="outline-danger"
                                                        size="sm"
                                                        className="flex-fill"
                                                        onClick={() => deleteProduct(product._id)}
                                                        disabled={deleting === product._id}
                                                    >
                                                        {deleting === product._id
                                                            ? (
                                                                <>
                                                                    <Spinner animation="border" size="sm" className="me-2" />
                                                                    Deleting...
                                                                </>
                                                            )
                                                            : 'Delete'}
                                                    </Button>
                                                </div>
                                            )}
                                        </div>

                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )
            )}

            {activeTab === 'purchases' && (
                ordersLoading ? (
                    <div className="text-center py-5">
                        <Spinner animation="border" variant="primary" />
                    </div>
                ) : orders.length === 0 ? (
                    <Alert variant="info" className="text-center">
                        <h5>You haven't bought any items yet.</h5>
                        <Link to="/home">
                            <Button variant="primary" className="mt-3">Browse Marketplace</Button>
                        </Link>
                    </Alert>
                ) : (
                    <Row xs={1} md={2} lg={3} className="g-4">

                        {orders.map((order) => {

                            const title = order.productId?.title || order.productTitle || "Product removed";
                            const image = order.productId?.image || order.productImage;
                            const category = order.productId?.category || "Unavailable";

                            return (
                                <Col key={order._id}>
                                    <Card className="h-100 border-0 shadow-sm profile-product-card">

                                        {image ? (
                                            <Card.Img
                                                variant="top"
                                                src={`${BASE_URL}/${image}`}
                                                style={{ height: '200px', objectFit: 'cover' }}
                                            />
                                        ) : (
                                            <div style={{
                                                height: '200px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                background: '#f5f5f5',
                                                color: '#888'
                                            }}>
                                                Image not available
                                            </div>
                                        )}

                                        <Card.Body className="d-flex flex-column">

                                            <Badge bg="success" className="align-self-start mb-2">
                                                Purchased
                                            </Badge>

                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                <Badge bg="light" text="dark">{category}</Badge>
                                                <h5 className="text-primary mb-0 fw-bold">₹{order.amount}</h5>
                                            </div>

                                            <Card.Title style={{ fontSize: '1.1rem' }}>
                                                {title}
                                            </Card.Title>

                                            {!order.productId &&
                                                <small className="text-danger">
                                                    Product removed by seller
                                                </small>
                                            }

                                            <small className="text-muted mt-auto">
                                                Ordered on {new Date(order.createdAt).toLocaleDateString()}
                                            </small>

                                        </Card.Body>

                                    </Card>
                                </Col>
                            );
                        })}

                    </Row>
                )
            )}

        </Container>
    );
};

export default MyProducts;