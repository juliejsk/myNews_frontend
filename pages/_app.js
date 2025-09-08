import '../styles/globals.css';
import Head from 'next/head';
import Header from '../components/Header';

// redux imports 
import { Provider } from 'react-redux';
// import { configureStore } from '@reduxjs/toolkit';
//remplace par : 
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import bookmarks from '../reducers/bookmarks';
import user from '../reducers/user';
import hiddenArticles from '../reducers/hiddenArticles';

// const store = configureStore({
//   reducer: { bookmarks, user },
// });


// redux persist imports
import { persistStore, persistReducer } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';
import storage from 'redux-persist/lib/storage';


const reducers = combineReducers({ bookmarks, user, hiddenArticles });
const persistConfig = { key: 'morningNews', storage };

const store = configureStore({
  reducer: persistReducer(persistConfig, reducers),
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: false }),
});

const persistor = persistStore(store);

function App({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <Head>
          <title>Morning News</title>
        </Head>
        <Header />
        <Component {...pageProps} />
      </PersistGate>

    </Provider>
  );
}

export default App;
