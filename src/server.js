require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const helmet = require("helmet");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const ProjectRoutes = require('./routes/ProjectRoutes');
const PersonalRoutes = require('./routes/personalRoutes');
const ScheduledRoutes = require('./routes/scheduledRoutes');
const DailyRoutes = require('./routes/dailyRoute');
const corsOptions = require('./config/cors');

const app = express();
const PORT = process.env.PORT || 5000 ;


app.use(express.json());
app.use(cors(corsOptions));
app.use(helmet());

// Make sure the DB is connected before handling a request (needed on serverless)
app.use(async (req, res, next) => {
    await connectDB();
    next();
});


app.use("/api/v1-route", authRoutes);

app.use('/api/v1-route/get-project', ProjectRoutes);
app.use('/api/v1-route/create-project', ProjectRoutes);
app.use('/api/v1-route/update-project', ProjectRoutes);
app.use('/api/v1-route/delete-project', ProjectRoutes)

app.use('/api/v1-route/get-personal', PersonalRoutes);
app.use('/api/v1-route/create-personal', PersonalRoutes);
app.use('/api/v1-route/update-personal', PersonalRoutes);
app.use('/api/v1-route/delete-personal', PersonalRoutes);

app.use('/api/v1-route/get-schedule', ScheduledRoutes);
app.use('/api/v1-route/create-schedule', ScheduledRoutes);
app.use('/api/v1-route/update-schedule', ScheduledRoutes);
app.use('/api/v1-route/delete-schedule', ScheduledRoutes);

app.use('/api/v1-route/get-tasks', DailyRoutes);
app.use('/api/v1-route/create-daily', DailyRoutes);
app.use('/api/v1-route/delete-task', DailyRoutes);


// 404 for unknown routes
app.use((req, res) => {
    res.status(404).json({ message: "Route not found, Check the Route" });
});

// error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
});


// Run directly (npm start / npm run dev): start a server.
// On Vercel this file is imported instead, and the exported app handles requests.
if (require.main === module) {
    connectDB()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server is Running on the PORT ${PORT}`);
            });
        })
        .catch(() => process.exit(1));
}

module.exports = app;

