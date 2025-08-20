// Image Manager for Blog Posts
// This utility helps manage images for blog posts in a centralized way

const BLOG_IMAGES = {
  // Featured images for blog posts
  featured: {
    'post-1': '/blog-images/post-1/featured.jpg',
    'post-2': '/blog-images/post-2/featured.jpg',
    'post-3': '/blog-images/post-3/featured.jpg',
    // Add more as needed
  },
  
  // Content images for specific posts
  content: {
    'post-1': {
      'image-1': '/blog-images/post-1/content-1.jpg',
      'image-2': '/blog-images/post-1/content-2.jpg',
    },
    'post-2': {
      'image-1': '/blog-images/post-2/content-1.jpg',
      'image-2': '/blog-images/post-2/content-2.jpg',
    },
    // Add more as needed
  }
};

// Function to get featured image for a blog post
export const getFeaturedImage = (postId) => {
  return BLOG_IMAGES.featured[postId] || '/blog-images/default-featured.jpg';
};

// Function to get content image for a blog post
export const getContentImage = (postId, imageKey) => {
  return BLOG_IMAGES.content[postId]?.[imageKey] || '/blog-images/default-content.jpg';
};

// Function to get all images for a blog post
export const getPostImages = (postId) => {
  return {
    featured: getFeaturedImage(postId),
    content: BLOG_IMAGES.content[postId] || {}
  };
};

// Function to add new image to the system
export const addImage = (postId, imageKey, imagePath) => {
  if (!BLOG_IMAGES.content[postId]) {
    BLOG_IMAGES.content[postId] = {};
  }
  BLOG_IMAGES.content[postId][imageKey] = imagePath;
};

// Function to add featured image
export const addFeaturedImage = (postId, imagePath) => {
  BLOG_IMAGES.featured[postId] = imagePath;
};

export default BLOG_IMAGES;
