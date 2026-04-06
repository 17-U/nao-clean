'use client'

import { useEffect, useState } from 'react'

export default function AdminPage() {
  const [quotes, setQuotes] = useState([])
  const [reviews, setReviews] = useState([])
  const [activeTab, setActiveTab] = useState('quotes')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/quotes').then(r => r.json()),
      fetch('/api/reviews').then(r => r.json())
    ]).then(([quotesData, reviewsData]) => {
      if (quotesData.success) setQuotes(quotesData.quotes)
      if (reviewsData.success) setReviews(reviewsData.reviews)
      setLoading(false)
    })
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 shadow-sm text-center">
          <p className="text-3xl font-bold text-blue-700">{quotes.length}</p>
          <p className="text-gray-500 text-sm mt-1">Total Quotes</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm text-center">
          <p className="text-3xl font-bold text-green-600">
            {quotes.filter(q => q.status === 'pending').length}
          </p>
          <p className="text-gray-500 text-sm mt-1">Pending</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm text-center">
          <p className="text-3xl font-bold text-yellow-500">{reviews.length}</p>
          <p className="text-gray-500 text-sm mt-1">Reviews</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('quotes')}
          className={`px-5 py-2 rounded-full font-semibold text-sm transition ${
            activeTab === 'quotes'
              ? 'bg-blue-700 text-white'
              : 'bg-white text-gray-600 hover:bg-gray-100'
          }`}
        >
          📋 Quote Requests
        </button>
        <button
          onClick={() => setActiveTab('reviews')}
          className={`px-5 py-2 rounded-full font-semibold text-sm transition ${
            activeTab === 'reviews'
              ? 'bg-blue-700 text-white'
              : 'bg-white text-gray-600 hover:bg-gray-100'
          }`}
        >
          ★ Reviews
        </button>
      </div>

      {/* Contenu */}
      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading...</div>
      ) : activeTab === 'quotes' ? (

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Phone</th>
                <th className="px-4 py-3 text-left">Service</th>
                <th className="px-4 py-3 text-left">City</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {quotes.map((quote) => (
                <tr key={quote.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 text-gray-400">#{quote.id}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {quote.first_name} {quote.last_name}
                  </td>
                  <td className="px-4 py-3">
                    <a href={`tel:${quote.phone}`} className="text-blue-600 hover:underline">
                      {quote.phone}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{quote.service_type}</td>
                  <td className="px-4 py-3 text-gray-600">{quote.city}</td>
                  <td className="px-4 py-3">
                    <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-semibold">
                      {quote.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">
                    {new Date(quote.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      ) : (

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Location</th>
                <th className="px-4 py-3 text-left">Rating</th>
                <th className="px-4 py-3 text-left">Comment</th>
                <th className="px-4 py-3 text-left">Verified</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {reviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 text-gray-400">#{review.id}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{review.name}</td>
                  <td className="px-4 py-3 text-gray-600">{review.location}</td>
                  <td className="px-4 py-3 text-yellow-400">{"★".repeat(review.rating)}</td>
                  <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{review.comment}</td>
                  <td className="px-4 py-3">
                    {review.verified ? (
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold">
                        ✓ Verified
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-full text-xs font-semibold">
                        Pending
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      )}
    </div>
  )
}