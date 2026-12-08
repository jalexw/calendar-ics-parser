#!/usr/bin/env node

// Load the built CommonJS bundle by path, so this works however the package
// is installed (locally, globally, or run via npx).
const { runCalendarIcsParserCLI } = require("./dist-cjs/index.cjs");

runCalendarIcsParserCLI(process.argv)
  .then(() => {
    // Set the exit code instead of calling process.exit(), which can cut off
    // output that is still being written to a pipe.
    process.exitCode = 0;
  })
  .catch((e) => {
    console.error("Error running @jalexw/calendar-ics-parser: ", e);
    process.exitCode = 1;
  });
