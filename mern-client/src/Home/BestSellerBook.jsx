import { useEffect, useState } from 'react';
import BookCard from '../components/BookCard';

const BestSellerBooks = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

        setLoading(true);
        fetch(`${API_URL}/all-books`)
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch books');
                return res.json();
            })
            .then(data => {
                
                setBooks(data.slice(0, 8));
                setLoading(false);
            })
            .catch(err => {
                console.error("Fetch error:", err);
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (error) {
        return (
            <div className="text-center py-20 text-red-500">
                <p>Oops! We couldn`&apos;`t load the best sellers. Please try again later.</p>
            </div>
        );
    }

    return (
        <section className="bg-slate-950 py-12">
            {loading ? (
                
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-cyan-400"></div>
                </div>
            ) : (
                <BookCard books={books} headline="Best Seller Books" />
            )}
        </section>
    );
}

export default BestSellerBooks;