import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Upload, X, FileText, AlertCircle } from 'lucide-react';
import blogService from '../../Services/blogService';

const EditBlog = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });
  const [currentImage, setCurrentImage] = useState('');
  const [blogImage, setBlogImage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchBlog();
    }
  }, [id]);

  const fetchBlog = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await blogService.getBlogById(id);
      
      if (response.success) {
        const blog = response.data;
        setFormData({
          name: blog.name || '',
          description: blog.description || ''
        });
        setCurrentImage(blog.blog_image || '');
      } else {
        setError(response.message || 'Failed to fetch blog');
      }
    } catch (err) {
      console.error('Error fetching blog:', err);
      setError('An error occurred while fetching the blog');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Only image files are allowed');
        return;
      }
      
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }
      
      setBlogImage(file);
    }
  };

  const removeImage = () => {
    setBlogImage(null);
    setCurrentImage('');
    // Reset file input
    const fileInput = document.getElementById('blogImage');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const restoreOriginalImage = () => {
    setBlogImage(null);
    // The currentImage will be restored automatically from the API response
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Blog title is required');
      return false;
    }
    if (!formData.description.trim()) {
      setError('Blog description is required');
      return false;
    }
    if (formData.name.trim().length < 3) {
      setError('Blog title must be at least 3 characters long');
      return false;
    }
    if (formData.description.trim().length < 10) {
      setError('Blog description must be at least 10 characters long');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const blogData = new FormData();
      blogData.append('name', formData.name.trim());
      blogData.append('description', formData.description.trim());
      
      if (blogImage) {
        blogData.append('blog_image', blogImage);
      }

      const response = await blogService.updateBlog(id, blogData);
      
      if (response.success) {
        navigate('/admin/blogs');
      } else {
        setError(response.message || 'Failed to update blog');
      }
    } catch (err) {
      console.error('Error updating blog:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/admin/blogs')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Blog</h1>
          <p className="text-gray-600 mt-1">Update your blog post content and settings</p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2">
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          {/* Blog Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 md:p-6">
            <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Blog Content</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Blog Title *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter blog title"
                  maxLength={255}
                  required
                />
                <div className="text-xs text-gray-500 mt-1">
                  {formData.name.length}/255 characters
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Blog Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm md:text-base"
                  placeholder="Write your blog content here..."
                  maxLength={5000}
                  required
                />
                <div className="text-xs text-gray-500 mt-1">
                  {formData.description.length}/5000 characters
                </div>
              </div>
            </div>
          </div>

          {/* Blog Preview */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Preview</h2>
            
            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <div className="space-y-3">
                <div className="text-xs text-gray-500 uppercase tracking-wide">
                  Blog Preview
                </div>
                
                {blogImage ? (
                  <div className="mb-3">
                    <img
                      src={URL.createObjectURL(blogImage)}
                      alt="New blog preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="mt-1 text-xs text-blue-600">New image (not yet saved)</div>
                  </div>
                ) : currentImage ? (
                  <div className="mb-3">
                    <img
                      src={`http://localhost:3000${currentImage}`}
                      alt="Current blog preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="mt-1 text-xs text-gray-600">Current image</div>
                  </div>
                ) : (
                  <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                    <div className="text-center">
                      <FileText className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                      <div className="text-sm text-gray-500">No image</div>
                    </div>
                  </div>
                )}
                
                <h3 className="text-lg font-semibold text-gray-900">
                  {formData.name || 'Blog Title'}
                </h3>
                <p className="text-gray-600 text-sm">
                  {formData.description || 'Blog description will appear here...'}
                </p>
                <div className="text-xs text-gray-400">
                  By Admin User • Last updated {new Date().toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 md:space-y-6">
          {/* Featured Image */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 md:p-6">
            <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Featured Image</h2>
            
            <div className="space-y-4">
              {/* Current Image */}
              {currentImage && !blogImage && (
                <div className="relative">
                  <img
                    src={`http://localhost:3000${currentImage}`}
                    alt="Current blog image"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                    Current Image
                  </div>
                </div>
              )}

              {/* New Image Preview */}
              {blogImage && (
                <div className="relative">
                  <img
                    src={URL.createObjectURL(blogImage)}
                    alt="New blog preview"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="absolute bottom-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                    New Image
                  </div>
                </div>
              )}

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {currentImage && !blogImage ? 'Replace Image' : 'Upload New Image'}
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                  <input
                    type="file"
                    id="blogImage"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <label htmlFor="blogImage" className="cursor-pointer">
                    <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <div className="text-sm text-gray-600">
                      <span className="font-medium text-blue-600 hover:text-blue-500">
                        Click to upload
                      </span>
                      {' or drag and drop'}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      PNG, JPG, GIF up to 5MB
                    </div>
                  </label>
                </div>
              </div>

              {/* Image Actions */}
              {currentImage && !blogImage && (
                <button
                  type="button"
                  onClick={removeImage}
                  className="w-full text-red-600 hover:text-red-700 text-sm font-medium py-2 px-4 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
                >
                  Remove Current Image
                </button>
              )}

              {blogImage && (
                <button
                  type="button"
                  onClick={restoreOriginalImage}
                  className="w-full text-gray-600 hover:text-gray-700 text-sm font-medium py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Keep Original Image
                </button>
              )}
            </div>
          </div>

          {/* Blog Settings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 md:p-6">
            <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Blog Settings</h2>
            
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-start space-x-3">
                  <FileText className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-green-900">Publishing Status</h3>
                    <p className="text-xs text-green-700 mt-1">
                      Your blog will be updated immediately and changes will be visible on your website.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="text-sm font-medium text-blue-900 mb-2">Edit Tips</h3>
                <ul className="text-xs text-blue-700 space-y-1">
                  <li>• Changes are saved immediately</li>
                  <li>• You can upload a new image to replace the current one</li>
                  <li>• Removing an image will delete the current image</li>
                  <li>• Preview shows how your blog will look</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 md:p-6">
            <div className="space-y-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 md:py-3 px-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm md:text-base"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Updating...</span>
                  </div>
                ) : (
                  'Update Blog'
                )}
              </button>
              
              <button
                type="button"
                onClick={() => navigate('/admin/blogs')}
                className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 py-2 px-4 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditBlog;
