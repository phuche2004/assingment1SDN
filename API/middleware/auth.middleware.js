import jwt from "jsonwebtoken";
class AuthMiddleware {
    verifyToken = (req, res, next) => {
        try {
            // Prioritize Header (typical for API clients) over Cookie (browser)
            let token = req.headers.authorization || req.cookies.token;
            if (!token) {
                throw new Error('Token not found');
            }
            if (token.startsWith("Bearer ")) {
                token = token.slice(7, token.length);
            }
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
            res.locals.user = decoded; // For views
            next();
        } catch (error) {
            // For API endpoints, return JSON error. For views, maybe redirect?
            // Since this middleware is used for protection, usually 401 is correct.
            // But if we want to redirect to login for browser access:
            if (req.accepts('html')) {
                return res.redirect('/api/v1/user/login');
            }
            return res.status(401).json(
                {
                    message: "Unauthorized",
                    error: error.message
                }
            );
        }
    }

    // New middleware for public pages (soft check)
    attachUser = (req, res, next) => {
        try {
            let token = req.headers.authorization || req.cookies.token;
            if (token) {
                if (token.startsWith("Bearer ")) {
                    token = token.slice(7, token.length);
                }
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                req.user = decoded;
                res.locals.user = decoded;
            }
        } catch (error) {
            // Ignore invalid token for public pages
        }
        next();
    }
    verifyRole = (roles) => {
        return (req, res, next) => {
            if (!req.user || !roles.includes(req.user.role)) {
                return res.status(403).json({
                    message: "You do not have permission"
                });
            }
            next();
        }
    }
    redirectIfAuthenticated = (req, res, next) => {
        try {
            let token = req.headers.authorization || req.cookies.token;
            if (token) {
                if (token.startsWith("Bearer ")) {
                    token = token.slice(7, token.length);
                }
                const decoded = jwt.verify(token, process.env.JWT_SECRET);

                // If token is valid, redirect based on role or just to home
                if (decoded.role === 'admin') {
                    return res.redirect('/api/v1/admin/dashboard');
                } else if (decoded.role === 'owner') {
                    return res.redirect('/api/v1/cars/myCars');
                } else {
                    return res.redirect('/');
                }
            }
        } catch (error) {
            // If token is invalid, just proceed to login/register page (which is what we want)
        }
        next();
    }
}
export default AuthMiddleware;
