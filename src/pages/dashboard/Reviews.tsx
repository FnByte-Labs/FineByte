'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Star, Filter, Reply, CheckCircle2, Clock, AlertCircle, User } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { useState } from 'react';

export default function Reviews() {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filters = ['All', '5★', '4★', '3★', '2★', '1★'];

  const reviewSentiment = [
    { rating: 5, count: 142, percentage: 63 },
    { rating: 4, count: 58, percentage: 26 },
    { rating: 3, count: 18, percentage: 8 },
    { rating: 2, count: 5, percentage: 2 },
    { rating: 1, count: 2, percentage: 1 },
  ];

  const totalReviews = reviewSentiment.reduce((sum, item) => sum + item.count, 0);
  const avgRating = reviewSentiment.reduce(
    (sum, item) => sum + item.rating * item.count,
    0
  ) / totalReviews;

  const reviews = [
    {
      id: 1,
      customer: 'Sarah Wijaya',
      rating: 5,
      date: '2 hours ago',
      comment: 'Amazing experience! The food was delicious and the service was impeccable. Will definitely come back!',
      response: 'responded',
      responseTime: '1 hour ago',
    },
    {
      id: 2,
      customer: 'John Putra',
      rating: 5,
      date: '4 hours ago',
      comment: 'Best Nasi Goreng in Jakarta. The portion was generous and flavors were authentic.',
      response: 'responded',
      responseTime: '2 hours ago',
    },
    {
      id: 3,
      customer: 'Maya Sari',
      rating: 4,
      date: 'Yesterday',
      comment: 'Great food and atmosphere. The wait time was a bit long but worth it.',
      response: 'pending',
      responseTime: null,
    },
    {
      id: 4,
      customer: 'David Chen',
      rating: 5,
      date: 'Yesterday',
      comment: 'Exceptional dining experience. The Rendang was perfectly cooked and spiced.',
      response: 'responded',
      responseTime: '5 hours ago',
    },
    {
      id: 5,
      customer: 'Linda Kusuma',
      rating: 3,
      date: '2 days ago',
      comment: 'Food was good but service was slow. Needs improvement in staffing.',
      response: 'pending',
      responseTime: null,
    },
    {
      id: 6,
      customer: 'Rudi Hartono',
      rating: 5,
      date: '2 days ago',
      comment: 'Our family celebration was perfect here. Thank you for the excellent service!',
      response: 'responded',
      responseTime: '1 day ago',
    },
  ];

  const responseStats = [
    { label: 'Responded', value: '184', color: 'text-success', icon: CheckCircle2 },
    { label: 'Pending', value: '41', color: 'text-warning', icon: Clock },
    { label: 'Flagged', value: '3', color: 'text-error', icon: AlertCircle },
  ];

  const getResponseBadge = (status: string, responseTime: string | null) => {
    if (status === 'responded') {
      return (
        <span className="flex items-center gap-1 text-xs text-success bg-success/10 px-2 py-1 rounded-[2px]">
          <CheckCircle2 className="w-3 h-3" />
          Responded {responseTime}
        </span>
      );
    }
    return (
      <span className="flex items-center gap-1 text-xs text-warning bg-warning/10 px-2 py-1 rounded-[2px]">
        <Clock className="w-3 h-3" />
        Pending response
      </span>
    );
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-gold-primary text-gold-primary' : 'text-light-gray'
        }`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gold-primary/10 rounded-[2px] flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-gold-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-light text-black">Reviews</h1>
            <p className="text-sm text-medium-gray">Customer feedback and ratings</p>
          </div>
        </div>
      </motion.div>

      {/* Rating Summary & Response Stats */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Rating Summary */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Rating Summary</CardTitle>
              <CardDescription>Overall customer satisfaction</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-8">
                <div className="flex-shrink-0 text-center">
                  <div className="text-5xl font-display font-light text-gold-primary tabular-nums">
                    {avgRating.toFixed(1)}
                  </div>
                  <div className="flex items-center justify-center mt-2">
                    {renderStars(Math.floor(avgRating))}
                  </div>
                  <div className="text-sm text-medium-gray mt-1">{totalReviews} reviews</div>
                </div>

                <div className="flex-1 space-y-3">
                  {reviewSentiment.map((item) => (
                    <div key={item.rating} className="flex items-center gap-3">
                      <span className="text-sm text-medium-gray w-6">{item.rating} ★</span>
                      <div className="flex-1 h-2 bg-light-gray rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.percentage}%` }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          className="h-full bg-gold-primary rounded-full"
                        />
                      </div>
                      <span className="text-sm text-dark-gray w-10 text-right tabular-nums">
                        {item.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Response Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Response Status</CardTitle>
              <CardDescription>Review management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {responseStats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.25 + index * 0.1 }}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${stat.color}`} />
                        <span className="text-sm text-dark-gray">{stat.label}</span>
                      </div>
                      <span className={`text-lg font-display font-light ${stat.color} tabular-nums`}>
                        {stat.value}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-light-gray">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-medium-gray">Response rate</span>
                  <span className="font-medium text-gold-primary">82%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Reviews */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Reviews</CardTitle>
                <CardDescription>Latest customer feedback</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filter Controls */}
            <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
              <Filter className="w-4 h-4 text-medium-gray flex-shrink-0" />
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-3 py-1.5 text-sm rounded-[2px] transition-colors flex-shrink-0 ${
                    selectedFilter === filter
                      ? 'bg-gold-primary text-white'
                      : 'bg-light-gray/50 text-medium-gray hover:bg-light-gray'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
              {reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.35 + index * 0.05 }}
                  className="p-4 border border-light-gray rounded-[2px] bg-white"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gold-primary/10 rounded-[2px] flex items-center justify-center">
                        <User className="w-5 h-5 text-gold-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-black">{review.customer}</div>
                        <div className="text-xs text-medium-gray">{review.date}</div>
                      </div>
                    </div>
                    {getResponseBadge(review.response, review.responseTime)}
                  </div>

                  <div className="flex items-center gap-1 mb-2">
                    {renderStars(review.rating)}
                  </div>

                  <p className="text-sm text-dark-gray">{review.comment}</p>

                  {review.response === 'pending' && (
                    <button className="mt-3 flex items-center gap-2 text-sm text-gold-primary hover:underline">
                      <Reply className="w-4 h-4" />
                      Reply to review
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
