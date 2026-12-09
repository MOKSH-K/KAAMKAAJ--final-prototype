(function () {
    "use strict";

    window.KaamkaajAuth = {
        clear: function () {
            localStorage.removeItem("loggedIn");
            localStorage.removeItem("userName");
            localStorage.removeItem("userType");
        },
        hideAuthenticationLinks: function () {
            document.querySelectorAll('a[href]').forEach(function (link) {
                const destination = new URL(link.href, window.location.href);
                const page = destination.pathname.split("/").pop().toLowerCase();
                if (
                    destination.origin === window.location.origin &&
                    (page === "login.html" || page === "signup.html")
                ) {
                    link.remove();
                }
            });
        },
        getApiBase: function () {
            return window.PRONTO_API_BASE_URL || window.location.origin;
        },
        getDestination: function (role, requestedRedirect) {
            const homePage = role === "worker" ? "workers_home.html" : "home.html";
            if (!requestedRedirect) return homePage;

            try {
                const destination = new URL(requestedRedirect, window.location.href);
                if (destination.origin !== window.location.origin) return homePage;

                const page = destination.pathname.split("/").pop();
                const allowedPages = role === "worker"
                    ? new Set(["workers_home.html"])
                    : new Set([
                        "home.html",
                        "about.html",
                        "contactpage.html",
                        "moksh_homeservices.html",
                        "packages.html",
                        "booking_submission.html",
                        "booking_waiting.html"
                    ]);
                return allowedPages.has(page) ? destination.href : homePage;
            } catch (error) {
                return homePage;
            }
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
                this.hideAuthenticationLinks();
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
