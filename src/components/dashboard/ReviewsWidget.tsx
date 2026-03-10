'use client';

import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Star } from 'lucide-react';
import { reviewSentiment } from '@/lib/mock-data';

export default function ReviewsWidget() {
  const totalReviews = reviewSentiment.reduce((sum, item) => sum + item.count, 0);
  const avgRating = reviewSentiment.reduce(
    (sum, item) => sum + item.rating * item.count,
    0
  ) / totalReviews;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Review Sentiment</CardTitle>
        <CardDescription>Customer feedback analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center mb-6">
          <div className="text-center">
            <div className="text-5xl font-display font-light text-gold-primary tabular-nums">
              {avgRating.toFixed(1)}
            </div>
            <div className="flex items-center justify-center mt-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(avgRating) ? 'fill-gold-primary text-gold-primary' : 'text-light-gray'
                  }`}
                />
              ))}
            </div>
            <div className="text-sm text-medium-gray mt-1">{totalReviews} reviews</div>
          </div>
        </div>

        <div className="space-y-3">
          {reviewSentiment.map((item) => {
            const percentage = (item.count / totalReviews) * 100;
            return (
              <div key={item.rating} className="flex items-center gap-3">
                <span className="text-sm text-medium-gray w-8">{item.rating} ★</span>
                <div className="flex-1 h-2 bg-light-gray rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold-primary rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-dark-gray w-10 text-right tabular-nums">
                  {item.count}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-light-gray">
          <div className="flex items-center justify-between text-sm">
            <span className="text-medium-gray">Verified reviews</span>
            <span className="font-medium text-success">100%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
