
import { Watchlist } from './Watchlist'
import { Bookmark } from 'lucide-react'
import { useState } from 'react'
import BookmarkCheckicon from './BookmarkCheck'

const MovieCard = ({ name, rate, image }) => {
    const [save, setSave] = useState(false)

    function handleSave() {
        setSave(!save)
    }

    return (
        <div>
            <div className='dark:bg-gray-600 bg-gray-400 rounded-2xl cursor-pointer hover:scale-105 transition'>
                <div className='p-1 mb-2'>
                    <img src={image} alt="Maharaja" className="rounded-lg h-50 w-50" /></div>
                <div className='flex flex-col ml-3 pb-2 dark:text-white text-white'>
                    <h2 className='font-bold text-lg'>{name}</h2>
                    <p className='dark:text-gray-300 text-gray-300'>Rating {rate}</p>

                    <button onClick={handleSave}>
                        {save ? <BookmarkCheckicon /> : <Watchlist />}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default MovieCard