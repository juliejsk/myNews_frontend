import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    value: {articlesLsit:[], isModalVisible: true, isNotVisible : true },
};

export const hiddenArticlesSlice = createSlice({
    name: 'hiddenArticles ',
    initialState,
    reducers: {
        articlesToHide: (state, action) => {
            state.value.push(action.payload);
         },
        isInHiddenState: (state) => {
            state.value.isModalVisible = true
         

        },
        // hideSelectedArticles: (state ) => {
        //     state.value.isModalVisible = false
            
        // },
        hiddenArticles: (state, action) => {
            state.value = state.value.filter(article => article.title !== action.payload.title);
        },
        restart: (state) => {
            state.value = [];
        },
    },
});

export const { articlesToHide, isInHiddenState, removeAllArticles} = hiddenArticlesSlice.actions;
export default hiddenArticlesSlice.reducer;