// Strapi API Service for Blog Posts
const STRAPI_URL = process.env.REACT_APP_STRAPI_URL || 'http://localhost:1337';
const API_URL = `${STRAPI_URL}/api`;

class StrapiService {
  // Get all published blog posts
  async getBlogPosts(params = {}) {
    try {
      const queryParams = new URLSearchParams({
        'populate': 'featuredImage',
        'sort': 'publishedAt:desc',
        ...params
      });

      const response = await fetch(`${API_URL}/blog-posts?${queryParams}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      throw error;
    }
  }

  // Get blog post by slug
  async getBlogPostBySlug(slug) {
    try {
      const response = await fetch(`${API_URL}/blog-posts/slug/${slug}?populate=featuredImage`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching blog post:', error);
      throw error;
    }
  }

  // Get blog posts by category
  async getBlogPostsByCategory(category, params = {}) {
    try {
      const queryParams = new URLSearchParams({
        'populate': 'featuredImage',
        'sort': 'publishedAt:desc',
        ...params
      });

      const response = await fetch(`${API_URL}/blog-posts/category/${category}?${queryParams}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching blog posts by category:', error);
      throw error;
    }
  }

  // Get blog posts with pagination
  async getBlogPostsWithPagination(page = 1, pageSize = 10, category = null, search = null) {
    try {
      const queryParams = new URLSearchParams({
        'populate': 'featuredImage',
        'sort': 'publishedAt:desc',
        'pagination[page]': page,
        'pagination[pageSize]': pageSize
      });

      if (category) {
        queryParams.append('filters[category][$eq]', category);
      }

      if (search) {
        queryParams.append('filters[$or][0][title][$containsi]', search);
        queryParams.append('filters[$or][1][content][$containsi]', search);
        queryParams.append('filters[$or][2][excerpt][$containsi]', search);
      }

      const response = await fetch(`${API_URL}/blog-posts?${queryParams}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching blog posts with pagination:', error);
      throw error;
    }
  }

  // Get image URL from Strapi media
  getImageUrl(image) {
    if (!image) return null;
    
    if (image.url) {
      return image.url.startsWith('http') 
        ? image.url 
        : `${STRAPI_URL}${image.url}`;
    }
    
    return null;
  }

  // Get formatted date
  formatDate(dateString) {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  // Get read time estimate
  calculateReadTime(content) {
    if (!content) return '5 min read';
    
    const wordsPerMinute = 200;
    const wordCount = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    const readTime = Math.ceil(wordCount / wordsPerMinute);
    
    return `${readTime} min read`;
  }
}

export default new StrapiService();
