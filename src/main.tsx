import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './shared/utilities/index.css'
import { RouterProvider } from "react-router/dom";
import router from "./app/router.ts";

import { Provider } from "react-redux";
import { store } from "./app/store";

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Root element #root not found')
}

createRoot(rootElement).render(
  <StrictMode>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
  </StrictMode>,
)
