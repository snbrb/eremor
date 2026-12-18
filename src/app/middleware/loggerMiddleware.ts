import type { Middleware } from "@reduxjs/toolkit";


const loggerMiddleware: Middleware  =   (store)  => (next) => (action) => {

    console.log("before initializing middleware", store.getState());

    const result = next(action)

    console.log("after initializing middleware", store.getState(), result);

    return result;

}

export default loggerMiddleware;