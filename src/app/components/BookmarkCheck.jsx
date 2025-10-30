import { BookmarkCheck } from 'lucide-react';

export default function BookmarkCheckicon() {
  return (
    <div>
         <div className="flex items-center gap-2 dark:text-white text-white transition cursor-pointer hover:scale-105">
      <BookmarkCheck className="w-5 h-5" />
      Watchlist
    </div>

    </div>
  )
}