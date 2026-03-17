import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Image, Button, Card, Badge, Spinner, Alert, Modal } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import './BuyProduct.css';

const BuyProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [confirming, setConfirming] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/products/${id}`);
                setProduct(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
                setError('Product not found');
            }
        };
        fetchProduct();
    }, [id]);

    const handleConfirmOrder = async () => {
        if (!product) return;
        setError('');
        setConfirming(true);
        try {
            await api.post('/orders', { productId: product._id });
            setSuccess(true);
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to confirm order');
        } finally {
            setConfirming(false);
        }
    };

    const handleClosePopup = () => {
        setSuccess(false);
        navigate('/home');
    };

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center py-5">
            <Spinner animation="border" variant="primary" />
        </div>
    );

    if (!product || error) return (
        <Container className="py-5">
            <Alert variant="danger">{error || 'Product not found'}</Alert>
            <Button variant="outline-primary" onClick={() => navigate('/home')}>Back to Home</Button>
        </Container>
    );

    if (product.status === 'sold') return (
        <Container className="py-5 buy-page">
            <Alert variant="warning">This item has already been sold.</Alert>
            <Button variant="primary" onClick={() => navigate('/home')}>Browse more items</Button>
        </Container>
    );

    const userId = user?.id || user?._id;
    const sellerIdStr = product.sellerId?._id ? String(product.sellerId._id) : (product.sellerId ? String(product.sellerId) : null);
    const isOwnProduct = !!userId && !!sellerIdStr && sellerIdStr === String(userId);

    return (
        <div className="buy-page">
            <Container className="py-5">
                <h2 className="buy-page-title">Confirm your order</h2>
                {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}

                <Card className="buy-summary-card">
                    <Row className="g-0">
                        <Col md={5}>
                            <div className="buy-image-wrap">
                                <Image
                                    src={`http://localhost:5000/${product.image}`}
                                    alt={product.title}
                                    fluid
                                    className="buy-product-img"
                                />
                            </div>
                        </Col>
                        <Col md={7}>
                            <Card.Body className="buy-details">
                                <Badge bg="primary" className="mb-2">{product.category}</Badge>
                                <h1 className="buy-product-title">{product.title}</h1>
                                <p className="buy-price">₹{product.price}</p>
                                <p className="buy-desc">{product.description}</p>
                                <Card className="seller-card">
                                    <Card.Body>
                                        <h6 className="mb-2">Seller</h6>
                                        <p className="mb-0"><strong>{product.sellerId?.name}</strong></p>
                                        <small className="text-muted">{product.sellerId?.email}</small>
                                    </Card.Body>
                                </Card>
                                {!isOwnProduct && (
                                    <Button
                                        variant="success"
                                        size="lg"
                                        className="confirm-order-btn"
                                        onClick={handleConfirmOrder}
                                        disabled={confirming}
                                    >
                                        {confirming ? (
                                            <>
                                                <Spinner animation="border" size="sm" className="me-2" />
                                                Confirming...
                                            </>
                                        ) : (
                                            <>Confirm order</>
                                        )}
                                    </Button>
                                )}
                            </Card.Body>
                        </Col>
                    </Row>
                </Card>

                <Modal show={success} onHide={handleClosePopup} centered>
                    <Modal.Body className="text-center py-4">
                        <p className="mb-0 fs-5">Order confirmed. Enjoy your shopping!</p>
                    </Modal.Body>
                    <Modal.Footer className="justify-content-center border-0 pb-4">
                        <Button variant="primary" onClick={handleClosePopup}>
                            OK
                        </Button>
                    </Modal.Footer>
                </Modal>
            </Container>
        </div>
    );
};

export default BuyProduct;
