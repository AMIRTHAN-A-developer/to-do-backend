const allowOrigins = ( process.env.VITE_BASE_URL || "http://localhost:5173").split(".").map((url) => url.trim());

const corsOptions = {
    origin: allowOrigins,
    method: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
};

module.exports = corsOptions;


