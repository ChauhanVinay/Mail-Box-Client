import { useEffect, useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { setInbox, setSent } from '../store/mailSlice';


export default function useFetchMails(endpoint= 'inbox') {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);

    const fetchMails = useCallback(async () => {
        const rawEmail = localStorage.getItem('email');
        if(!rawEmail) {
            setLoading(false);
            return;
        }

        const userEmail = rawEmail.replace(/[@.]/g, "");
        const url = `https://react-form-24af0-default-rtdb.firebaseio.com/mails/${userEmail}/${endpoint}.json`;

        try {
            const res = await fetch(url);
            const data = await res.json();

            if(data) {
    const loaded = Object.entries(data).map(([key, value]) => ({
        id: key,
        ...value
    }));
    if(endpoint === 'inbox') {
        dispatch(setInbox(loaded));
    } else if (endpoint === 'sentbox' || endpoint === 'sent') {
        dispatch(setSent(loaded));
    }
            } else {
         if (endpoint === 'inbox') dispatch(setInbox([]));
         if (endpoint === 'sentbox' || endpoint === 'sent') dispatch(setSent([]));
            }
        } catch (error) {
            console.error(`Error fetching ${endpoint}:`, error);
        } finally {
            setLoading(false);
        }
    }, [dispatch, endpoint]);

    useEffect(() => {
        fetchMails();
        const interval = setInterval(fetchMails, 2000);
        return () => clearInterval(interval);
    }, [fetchMails]);

    return { refetch: fetchMails, loading };
}