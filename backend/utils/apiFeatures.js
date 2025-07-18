/**
 * Class to handle API features like filtering, sorting, field limiting, and pagination
 * This helps create reusable query building logic for MongoDB queries
 */
class APIFeatures {
  /**
   * @param {Object} query - Mongoose query object
   * @param {Object} queryString - Query string from Express request
   */
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  /**
   * Filter the query based on query parameters
   * Excludes special query parameters like page, sort, limit, fields
   * @returns {APIFeatures} - Returns this for method chaining
   */
  filter() {
    // Create a copy of the query string
    const queryObj = { ...this.queryString };
    
    // Fields to exclude from filtering
    const excludedFields = ['page', 'sort', 'limit', 'fields', 'search'];
    
    // Remove excluded fields from query object
    excludedFields.forEach(field => delete queryObj[field]);

    // Advanced filtering for operators like gte, gt, lte, lt
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);

    // Update the query
    this.query = this.query.find(JSON.parse(queryStr));

    return this;
  }

  /**
   * Sort the results based on sort parameter
   * @returns {APIFeatures} - Returns this for method chaining
   */
  sort() {
    if (this.queryString.sort) {
      // Handle multiple sort fields separated by comma
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      // Default sort by createdAt descending
      this.query = this.query.sort('-createdAt');
    }

    return this;
  }

  /**
   * Limit fields returned in the response
   * @returns {APIFeatures} - Returns this for method chaining
   */
  limitFields() {
    if (this.queryString.fields) {
      // Handle multiple fields separated by comma
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      // Exclude MongoDB __v field by default
      this.query = this.query.select('-__v');
    }

    return this;
  }

  /**
   * Implement pagination
   * @returns {APIFeatures} - Returns this for method chaining
   */
  paginate() {
    // Convert query string parameters to numbers with defaults
    const page = parseInt(this.queryString.page, 10) || 1;
    const limit = parseInt(this.queryString.limit, 10) || 100;
    
    // Calculate skip value for pagination
    const skip = (page - 1) * limit;

    // Apply pagination to query
    this.query = this.query.skip(skip).limit(limit);

    return this;
  }

  /**
   * Add text search functionality
   * @returns {APIFeatures} - Returns this for method chaining
   */
  search() {
    if (this.queryString.search) {
      // Use MongoDB text search if the model has a text index
      // Otherwise, you can implement custom search logic here
      this.query = this.query.find(
        { $text: { $search: this.queryString.search } },
        { score: { $meta: 'textScore' } }
      ).sort({ score: { $meta: 'textScore' } });
    }

    return this;
  }
}

export default APIFeatures; 