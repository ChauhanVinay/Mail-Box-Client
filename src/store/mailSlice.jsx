import { createSlice } from '@reduxjs/toolkit';

const mailSlice = createSlice({
    name: 'mail',
    initialState: { 
        inbox: [], 
        sent: [] 
    },
    reducers: {
        setInbox: (state, action) => {
            state.inbox = action.payload;
        },
        setSent: (state, action) => {
            state.sent = action.payload; 
        },
        markRead: (state, action) => {
            const mail = state.inbox.find(m => m.id === action.payload);
            if(mail) mail.read = true;
        },
        deleteMail: (state, action) => {
            state.inbox = state.inbox.filter(mail => mail.id !== action.payload);
        },
        deleteSentMail: (state, action) => {
            state.sent = state.sent.filter(mail => mail.id !== action.payload);
        }
    }
});

export const { setInbox, setSent, markRead, deleteMail, deleteSentMail } = mailSlice.actions;
export default mailSlice.reducer;