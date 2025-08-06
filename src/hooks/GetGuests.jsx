import { useEffect, useState} from 'react'

export default function GetGuests(url) {
    const [guests, setGuests] = useState([]);
    const [error, setError] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getGuests = async () => {
            try {
                const result = await fetch(url);
                const data = await result.json();
                console.log(data.data);
                setGuests(data.data);
            } catch (error) {
                console.error(error);
                setError(error);
            } finally {
                setLoading(false);
            }
        };
        getGuests();
    }, [url]);
  return { guests, loading, error };
}
