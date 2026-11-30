(() => {
    const configuredApiBase = window.PRONTO_API_BASE_URL;
    const isLocalFrontend =
        window.location.protocol === "file:" ||
        (
            ["localhost", "127.0.0.1"].includes(window.location.hostname) &&
            window.location.port !== "8000"
        );
    const localApiHost = window.location.hostname === "localhost"
        ? "localhost"
        : "127.0.0.1";
    const apiBase = configuredApiBase || (
        isLocalFrontend
            ? `http://${localApiHost}:8000`
            : window.location.origin
    );

    window.PRONTO_API_BASE_URL = apiBase.replace(/\/+$/, "");
})();
