import { MessageSquare } from 'lucide-react';

export default function Reviews() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gold-primary/10 rounded-[2px] flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-gold-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-light text-black">Reviews</h1>
          <p className="text-sm text-medium-gray">Customer feedback and ratings</p>
        </div>
      </div>

      <div className="bg-white border border-light-gray rounded-[2px] p-8 text-center">
        <p className="text-medium-gray">Reviews management coming soon...</p>
      </div>
    </div>
  );
}
