// Resolves after `ms`, or rejects with an AbortError as soon as `signal` aborts (and stops the timer).
export function delay(ms: number, signal?: AbortSignal): Promise<void> {
    return new Promise((resolve, reject) => {
        const abortError = () =>
            new DOMException(String(signal?.reason ?? "Aborted"), "AbortError");

        if (signal?.aborted) {
            reject(abortError());
            return;
        }

        const onAbort = () => {
            clearTimeout(timer);
            reject(abortError());
        };

        const timer = setTimeout(() => {
            signal?.removeEventListener("abort", onAbort);
            resolve();
        }, ms);

        signal?.addEventListener("abort", onAbort, { once: true });
    });
}
