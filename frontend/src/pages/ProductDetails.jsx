import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Image, Button, Card, Badge, Spinner } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated, user, loadUser } = useContext(AuthContext);
    const wishlistIds = (user?.wishlist || []).map(p => (typeof p === 'object' && p._id) ? p._id : p);
    const inWishlist = product && wishlistIds.includes(product._id);
    const isSold = product?.status === 'sold';
    const userId = user?.id || user?._id;
    const sellerIdStr = product?.sellerId?._id ? String(product.sellerId._id) : (product?.sellerId ? String(product.sellerId) : null);
    const isOwnProduct = !!userId && !!sellerIdStr && sellerIdStr === String(userId);

    const toggleWishlist = async (e) => {
        e.preventDefault();
        if (!isAuthenticated || !product) return;
        try {
            await api.post(`/auth/wishlist/${product._id}`);
            loadUser();
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/products/${id}`);
                setProduct(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return (
        <div className="pd-loading-wrap">
            <Spinner animation="border" variant="primary" />
        </div>
    );

    if (!product) return (
        <Container className="py-5">
            <div className="pd-not-found">
                <h4>Product not found</h4>
                <Link to="/home"><Button variant="primary" className="mt-3">Back to Home</Button></Link>
            </div>
        </Container>
    );

    return (
        <div className="product-details-page">
            <Container className="pd-container">
                <Card className="pd-card-wrap">
                    <Row className="g-0">
                        <Col md={6} className="pd-image-col">
                            <Image
                                src={`http://localhost:5000/${product.image}`}
                                alt={product.title}
                                fluid
                                className="pd-img"
                            />
                            {isAuthenticated && (
                                <button
                                    type="button"
                                    className="pd-wishlist-btn"
                                    onClick={toggleWishlist}
                                    aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                                >
                                    <i className={inWishlist ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
                                </button>
                            )}
                        </Col>
                        <Col md={6}>
                            <Card.Body className="pd-content">
                                <div className="pd-badges">
                                    <Badge bg="primary" className="pd-category">{product.category}</Badge>
                                    {isSold && <span className="pd-sold-badge">Sold</span>}
                                    <span className="pd-date">{new Date(product.createdAt).toLocaleDateString()}</span>
                                </div>

                                <h1 className="pd-title">{product.title}</h1>
                                <p className="pd-price">₹{product.price}</p>

                                <h6 className="pd-desc-heading">Description</h6>
                                <p className="pd-desc-text">{product.description}</p>

                                <Card className="pd-seller-card">
                                    <h6>Seller information</h6>
                                    <p className="seller-name mb-1">{product.sellerId?.name}</p>
                                    <a href={`mailto:${product.sellerId?.email}`}>{product.sellerId?.email}</a>
                                    <br />
                                    <a href={`tel:${product.sellerId?.phone}`}>{product.sellerId?.phone}</a>
                                </Card>

                                <div className="pd-actions">
                                    {!isSold && isAuthenticated && !isOwnProduct && (
                                        <Button as={Link} to={`/buy/${product._id}`} variant="success" size="lg" className="pd-buy-now-btn">
                                            Buy now
                                        </Button>
                                    )}
                                    <Button as={Link} to="/home" variant="outline-secondary" size="lg">
                                        Back to listings
                                    </Button>
                                </div>
                            </Card.Body>
                        </Col>
                    </Row>
                </Card>
            </Container>
        </div>
    );
};

export default ProductDetails;
