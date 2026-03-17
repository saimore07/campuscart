import React, { useContext } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Wishlist.css';

const Wishlist = () => {
    const { user } = useContext(AuthContext);
    const wishlist = user?.wishlist || [];

    return (
        <Container className="py-5 wishlist-page">
                <h2 className="fw-bold mb-4">My Wishlist</h2>
                {wishlist.length === 0 ? (
                    <div className="empty-wishlist text-center py-5">
                        <i className="fa-regular fa-heart fa-4x text-muted mb-3"></i>
                        <h5 className="text-muted">Your wishlist is empty</h5>
                        <p className="text-muted mb-4">Save items you like by clicking the heart on product cards.</p>
                        <Button as={Link} to="/home" variant="primary" className="rounded-pill px-4">
                            Browse Marketplace
                        </Button>
                    </div>
                ) : (
                    <Row xs={1} md={2} lg={4} className="g-4">
                        {wishlist.map((product) => (
                            <Col key={product._id}>
                                <Card
                                    as={Link}
                                    to={`/product/${product._id}`}
                                    className="wishlist-card h-100 text-decoration-none text-dark border-0 shadow-sm"
                                >
                                    <div className="card-img-wrap">
                                        <Card.Img
                                            variant="top"
                                            src={`http://localhost:5000/${product.image}`}
                                            style={{ height: '200px', objectFit: 'cover' }}
                                        />
                                    </div>

                                    <Card.Body>
                                        <h6 className="fw-bold text-truncate">{product.title}</h6>
                                        <p className="text-primary fw-bold mb-0">₹{product.price}</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )}
        </Container>
    );
};

export default Wishlist;