import { Bookmark, ListVideo } from "lucide-react";

import React from 'react'

export function Watchlist() {
  return (
    <>
    <div className="flex items-center gap-2 dark:text-white text-white transition cursor-pointer hover:scale-105">
      <Bookmark className="w-5 h-5" />
      Watchlist
    </div>

    </>
  );
  
}





