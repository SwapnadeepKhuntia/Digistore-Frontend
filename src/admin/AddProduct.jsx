import { useState } from 'react';
import { productAPI } from '../api/api';
import '../styles/AdminProductForm.css';

export default function AddProduct() {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: '',
        fileType: 'pdf',
        image: '',
        fileUrl: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            await productAPI.create(formData);
            setSuccess('Product added successfully!');
            setFormData({
                title: '',
                description: '',
                price: '',
                category: '',
                fileType: 'pdf',
                image: '',
                fileUrl: '',
            });
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to add product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-product-page">
            <h1>Add New Product</h1>

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            <form onSubmit={handleSubmit} className="product-form">
                <div className="form-group">
                    <label htmlFor="title">Product Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="5"
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="price">Price (₹)</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <select
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Category</option>
                            <option value="course">Course</option>
                            <option value="ebook">E-Book</option>
                            <option value="template">Template</option>
                        </select>
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="image">Product Image URL</label>
                        <input
                            type="url"
                            id="image"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="fileType">File Type</label>
                        <select
                            id="fileType"
                            name="fileType"
                            value={formData.fileType}
                            onChange={handleChange}
                        >
                            <option value="pdf">PDF</option>
                            <option value="zip">ZIP</option>
                            <option value="course">Course</option>
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="fileUrl">File URL (Cloudinary/Storage)</label>
                    <input
                        type="url"
                        id="fileUrl"
                        name="fileUrl"
                        value={formData.fileUrl}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Adding...' : 'Add Product'}
                </button>
            </form>
        </div>
    );
}
