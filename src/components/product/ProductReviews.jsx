import { useState } from 'react'
import { Star, ThumbsUp, ThumbsDown, User, Calendar, CheckCircle } from 'lucide-react'

const ProductReviews = ({ productId, reviews = [] }) => {
  const [sortBy, setSortBy] = useState('newest')
  const [filterRating, setFilterRating] = useState('all')
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: '',
    recommend: true
  })

  // Mock reviews data
  const mockReviews = [
    {
      id: 1,
      user: 'Sarah M.',
      rating: 5,
      title: 'Perfect fit and amazing quality!',
      comment: 'These shoes are absolutely gorgeous and so comfortable. I wore them to a wedding and received so many compliments. The quality is outstanding and they fit true to size.',
      date: '2024-01-15',
      verified: true,
      helpful: 12,
      size: '8',
      recommend: true
    },
    {
      id: 2,
      user: 'Mike R.',
      rating: 4,
      title: 'Great shoes, minor sizing issue',
      comment: 'Love the style and comfort of these shoes. Only issue is they run slightly small, so I would recommend ordering half a size up. Otherwise, excellent quality.',
      date: '2024-01-10',
      verified: true,
      helpful: 8,
      size: '10',
      recommend: true
    },
    {
      id: 3,
      user: 'Emma L.',
      rating: 5,
      title: 'Exceeded expectations!',
      comment: 'I was hesitant to order online but these shoes are even better in person. The color is exactly as shown and they are incredibly comfortable for all-day wear.',
      date: '2024-01-08',
      verified: false,
      helpful: 15,
      size: '7',
      recommend: true
    },
    {
      id: 4,
      user: 'David K.',
      rating: 3,
      title: 'Good but not great',
      comment: 'Decent shoes for the price. The material feels a bit cheap and they are not as comfortable as I expected. They look nice though.',
      date: '2024-01-05',
      verified: true,
      helpful: 3,
      size: '9',
      recommend: false
    }
  ]

  const allReviews = reviews.length > 0 ? reviews : mockReviews

  const filteredReviews = allReviews.filter(review => {
    if (filterRating === 'all') return true
    return review.rating === parseInt(filterRating)
  })

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date) - new Date(a.date)
      case 'oldest':
        return new Date(a.date) - new Date(b.date)
      case 'highest':
        return b.rating - a.rating
      case 'lowest':
        return a.rating - b.rating
      case 'helpful':
        return b.helpful - a.helpful
      default:
        return 0
    }
  })

  const averageRating = allReviews.reduce((sum, review) => sum + review.rating, 0) / allReviews.length
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: allReviews.filter(review => review.rating === rating).length,
    percentage: (allReviews.filter(review => review.rating === rating).length / allReviews.length) * 100
  }))

  const renderStars = (rating, size = 16) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={size}
          className={i <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
        />
      )
    }
    return stars
  }

  const handleSubmitReview = (e) => {
    e.preventDefault()
    // In a real app, this would submit to an API
    console.log('Submitting review:', newReview)
    setShowReviewForm(false)
    setNewReview({ rating: 5, title: '', comment: '', recommend: true })
  }

  return (
    <div className="space-y-8">
      {/* Reviews Summary */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">Customer Reviews</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Overall Rating */}
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              {averageRating.toFixed(1)}
            </div>
            <div className="flex justify-center mb-2">
              {renderStars(Math.round(averageRating), 20)}
            </div>
            <p className="text-gray-600 dark:text-gray-300">
              Based on {allReviews.length} reviews
            </p>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {ratingDistribution.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 dark:text-gray-300 w-8">
                  {rating}★
                </span>
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-300 w-8">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Write Review Button */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setShowReviewForm(true)}
            className="btn-primary"
          >
            Write a Review
          </button>
        </div>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-6">Write Your Review</h4>
          
          <form onSubmit={handleSubmitReview} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Rating *
              </label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(rating => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => setNewReview(prev => ({ ...prev, rating }))}
                    className="p-1"
                  >
                    <Star
                      size={24}
                      className={rating <= newReview.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Review Title *
              </label>
              <input
                type="text"
                value={newReview.title}
                onChange={(e) => setNewReview(prev => ({ ...prev, title: e.target.value }))}
                className="input-field"
                placeholder="Summarize your experience"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your Review *
              </label>
              <textarea
                value={newReview.comment}
                onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                rows={4}
                className="input-field resize-none"
                placeholder="Tell others about your experience with this product"
                required
              />
            </div>

            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={newReview.recommend}
                  onChange={(e) => setNewReview(prev => ({ ...prev, recommend: e.target.checked }))}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                  I would recommend this product to others
                </span>
              </label>
            </div>

            <div className="flex gap-4">
              <button type="submit" className="btn-primary">
                Submit Review
              </button>
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="btn-outline"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters and Sorting */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Rated</option>
            <option value="lowest">Lowest Rated</option>
            <option value="helpful">Most Helpful</option>
          </select>

          <select
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
            className="input-field"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-300">
          Showing {sortedReviews.length} of {allReviews.length} reviews
        </p>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {sortedReviews.map((review) => (
          <div key={review.id} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <User size={20} className="text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-800 dark:text-gray-100">{review.user}</span>
                    {review.verified && (
                      <CheckCircle size={16} className="text-green-500" title="Verified Purchase" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <Calendar size={14} />
                    {new Date(review.date).toLocaleDateString()}
                    <span>•</span>
                    <span>Size: {review.size}</span>
                  </div>
                </div>
              </div>
              <div className="flex">
                {renderStars(review.rating)}
              </div>
            </div>

            <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">{review.title}</h4>
            <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{review.comment}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {review.recommend && (
                  <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                    ✓ Recommends this product
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Was this helpful?
                </span>
                <button className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-300 hover:text-primary-600">
                  <ThumbsUp size={14} />
                  {review.helpful}
                </button>
                <button className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-300 hover:text-primary-600">
                  <ThumbsDown size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductReviews
