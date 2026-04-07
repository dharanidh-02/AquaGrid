const cron = require('node-cron');
const DailyLog = require('../models/DailyLog');
const Meter = require('../models/Meter');
const Alert = require('../models/Alert');

const USAGE_THRESHOLD = 500; // e.g., 500 Liters/Gallons per day threshold for anomaly

// Schedule tasks to be run on the server.
// Runs every night at midnight
const startCronJobs = () => {
    cron.schedule('0 0 * * *', async () => {
        console.log('Running daily report and anomaly check...');

        try {
            // Get yesterday's date
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            yesterday.setHours(0, 0, 0, 0);

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            // Find all daily logs for yesterday
            const logs = await DailyLog.find({
                date: {
                    $gte: yesterday,
                    $lt: today
                }
            });

            console.log(`Found ${logs.length} logs for yesterday. checking anomalies...`);

            for (const log of logs) {
                if (log.usage > USAGE_THRESHOLD) {
                    // Create an anomaly alert
                    await Alert.create({
                        meterId: log.meterId,
                        message: `High usage detected: ${log.usage} units`,
                        severity: log.usage > USAGE_THRESHOLD * 2 ? 'Critical' : 'High',
                    });
                    console.log(`Anomaly Alert created for meter: ${log.meterId}`);
                }
            }

        } catch (error) {
            console.error('Error running daily cron job:', error);
        }
    });
    console.log('Cron jobs initialized');
};

module.exports = { startCronJobs };
