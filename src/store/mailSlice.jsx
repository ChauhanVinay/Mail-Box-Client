import { createSlice } from '@reduxjs/toolkit';

const mailSlice = createSlice({
    name: 'mail',
    initialState: { inbox: [] },
    reducers: {
        setInbox: (state, action) => {
            state.inbox = action.payload;
        },
        markRead: (state, action) => {
    const mail = state.inbox.find(m => m.id === action.payload);
      if(mail) mail.read = true;
        },

        deleteMail: (state, action) => {
            state.inbox = state.inbox.filter(mail => mail.id !== action.payload);
        }
    }

});

export const { setInbox, markRead } = mailSlice.actions;
export default mailSlice.reducer;