import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import './AddProduct.css';

const AddProduct = () => {

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: 'Books'
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const { title, description, price, category } = formData;

    const onChange = e =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onFileChange = e => {
        const file = e.target.files[0];
        if (!file) return;
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const onSubmit = async e => {
        e.preventDefault();

        const data = new FormData();
        data.append('title', title);
        data.append('description', description);
        data.append('price', price);
        data.append('category', category);
        data.append('image', image);

        try {
            await api.post('/products', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            navigate('/home');
        } catch (err) {
            setError(err.response?.data?.msg || 'Error adding product');
        }
    };

    return (
        <div className="sell-page">

            {/* Background */}
            <div className="sell-page-bg">
                <div className="bg-shape bg-shape-1"></div>
                <div className="bg-shape bg-shape-2"></div>
                <div className="bg-shape bg-shape-3"></div>
                <div className="bg-gradient-overlay"></div>
            </div>

            <div className="sell-page-container">

                   <Link
                to="/home"
                className="sell-back-link"
                style={{
                    fontSize: '1.5rem',
                    fontWeight: '400',
                    marginLeft: '20px', // corrected camelCase
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px' // small gap between arrow and text
                }}
                >
                <i className="fa-solid fa-arrow-left"></i> Back to Marketplace
                </Link>

                <div className="sell-header">
                    <h1 className="page-title">
                        <i className="fa-solid fa-tag"></i> Sell Your Item
                    </h1>
                    <p className="page-subtitle">
                        Create a listing for your college marketplace.
                    </p>
                </div>

                <div className="d-flex justify-content-center">

                    {/* LEFT FORM */}
                        <div className="form-card" style={{ maxWidth: '600px', width: '100%' }}>

                        {error && (
                            <div className="alert alert-danger">{error}</div>
                        )}

                        <form onSubmit={onSubmit}>

                            {/* Image */}
                            <div className="form-section">
                                <h3 className="form-section-title">
                                    <i className="fa-solid fa-image"></i> Product Photo
                                </h3>

                                <div className="image-upload-box">
                                    <label className="upload-area">
                                        <div className="upload-content">
                                            {!preview && (
                                                <>
                                                    <i className="fa-solid fa-cloud-arrow-up upload-icon-placeholder"></i>
                                                    <p id="uploadText">Click to upload image</p>
                                                    <span className="upload-hint">PNG, JPG up to 5MB</span>
                                                </>
                                            )}

                                            {preview && (
                                                <img
                                                    src={preview}
                                                    alt="preview"
                                                    className="upload-icon"
                                                />
                                            )}
                                        </div>

                                        <input
                                            type="file"
                                            accept="image/*"
                                            hidden
                                            onChange={onFileChange}
                                            required
                                        />
                                    </label>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="form-section">
                                <h3 className="form-section-title">
                                    <i className="fa-solid fa-pen"></i> Item Details
                                </h3>

                                <div className="form-group">
                                    <label>
                                        <i className="fa-solid fa-cube"></i> Product Name
                                    </label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={title}
                                        onChange={onChange}
                                        placeholder="Eg. Engineering Mathematics Book"
                                        required
                                    />
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>
                                            <i className="fa-solid fa-folder"></i> Category
                                        </label>
                                        <select
                                            name="category"
                                            value={category}
                                            onChange={onChange}
                                        >
                                            <option value="Books">Books</option>
                                            <option value="Notes">Notes</option>
                                            <option value="Calculator">Calculator</option>
                                            <option value="Projects">Projects</option>
                                            <option value="Hardware">Hardware</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>
                                        <i className="fa-solid fa-align-left"></i> Product Description
                                    </label>
                                    <textarea
                                        name="description"
                                        value={description}
                                        onChange={onChange}
                                        rows="4"
                                        placeholder="Describe your item..."
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>
                                        <i className="fa-solid fa-indian-rupee-sign"></i> Selling Price
                                    </label>
                                    <div className="price-input-wrapper">
                                        <span className="price-prefix">₹</span>
                                        <input
                                            type="number"
                                            name="price"
                                            value={price}
                                            onChange={onChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="action-buttons">
                                    <button type="submit" className="post-btn">
                                        <i className="fa-solid fa-paper-plane"></i> Post Item
                                    </button>
                                </div>

                            </div>
                        </form>
                    </div>

                    

                </div>
            </div>
        </div>
    );
};

export default AddProduct;