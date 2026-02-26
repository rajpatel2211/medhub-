import { reportWebVitals } from 'web-vitals';

// Function to log web vitals metrics
const logWebVitals = (metric) => {
  console.log(metric);
};

// Call the reportWebVitals function and pass the log function
reportWebVitals(logWebVitals);

// If you want to export the logWebVitals function to be used in other files, you can do so like this:
export { logWebVitals };
