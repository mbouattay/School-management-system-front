import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "./services/axios-global.js";
import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import AppRouter from './routes/AppRouter.tsx'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { persistor, store } from './store/index.ts'
const colors = {
  brand: {
    900: '#1a365d',
    800: '#153e75',
    700: '#2a69ac',
  },
}

const theme = extendTheme({ colors })
createRoot(document.getElementById('root')!).render(
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
                <StrictMode>
    <ChakraProvider theme={theme}>
    <AppRouter />
    </ChakraProvider>
    
  </StrictMode>,
      </PersistGate>
  
    </Provider>
  
)
