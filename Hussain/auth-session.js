(function () {
    "use strict";

    window.KaamkaajAuth = {
        clear: function () {
            localStorage.removeItem("loggedIn");
            localStorage.removeItem("userName");
            localStorage.removeItem("userType");
        },
        getApiBase: function () {
            return window.PRONTO_API_BASE_URL || window.location.origin;
        },
        check: async function (requiredRole) {
            try {
                const response = await fetch(`${this.getApiBase()}/auth/me`, {
                    credentials: "include",
                    cache: "no-store"
                });
                if (!response.ok) {
                    this.clear();
                    const current = `${window.location.pathname.split("/").pop()}${window.location.search}`;
                    window.location.replace(`login.html?redirect=${encodeURIComponent(current)}`);
                    return null;
                }
                const account = await response.json();
                if (requiredRole && account.role !== requiredRole) {
                    window.location.replace(account.role === "worker" ? "workers_home.html" : "home.html");
                    return null;
                }
                localStorage.setItem("loggedIn", "true");
                localStorage.setItem("userName", account.name || "");
                localStorage.setItem("userType", account.role || "");
                return account;
            } catch (error) {
                this.clear();
                const current = `${window.location.pathname.split("/").pop()}${window.location.search}`;
                window.location.replace(`login.html?redirect=${encodeURIComponent(current)}`);
                return null;
            }
        }
    };
})();
