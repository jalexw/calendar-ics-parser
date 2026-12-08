/**
 * @jalexw/calendar-ics-parser
 *
 * A comprehensive ICS (iCalendar) parser with TypeScript support and Zod validation.
 * Supports parsing VEVENT, VTODO, VJOURNAL, VFREEBUSY, and VTIMEZONE components.
 */

import cli from "./cli.js";

// Main parsing function
export { default as parseIcsData } from "./parseIcsData.js";

// CLI entry point (also the default export), used by run-built-cli.cjs
export { default as runCalendarIcsParserCLI } from "./cli.js";

// Core types
export type { ParsedIcsData } from "./types/ParsedIcsData.js";
export type {
  IcsCalendar,
  IcsTodo,
  IcsJournal,
  IcsFreeBusy,
  IcsTimezone,
} from "./types/IcsCalendar.js";
export type { IcsEvent } from "./types/IcsEvent.js";

// Zod schemas for validation
export { parsedIcsDataSchema } from "./types/ParsedIcsData.js";
export { icsCalendarSchema } from "./types/IcsCalendar.js";
export { icsEventSchema } from "./types/IcsEvent.js";

// Parsing utilities
export {
  unfoldLines,
  parsePropertyLine,
  parseParameters,
  unescapeValue,
  formatIcsDate,
  parseIcsDate,
  parsePersonProperty,
  splitCommaSeparated,
  formatEventSummary,
  validatePropertyFormat,
} from "./utils/icsUtils.js";

// Display formatting utilities
export {
  formatParsedData,
  formatMetadata,
  formatCalendar,
  formatEvent,
  formatTodo,
  formatJournal,
  formatFreeBusy,
  formatEventsTable,
  formatAsSimpleJson,
} from "./utils/displayFormatter.js";

// File reading utility
export { default as readUtf8 } from "./readUtf8.js";

if (require.main === module) {
  cli(process.argv)
    .then((): void => {
      process.exit(0);
    })
    .catch((e: unknown): void => {
      console.error("Error running @jalexw/calendar-ics-parser: ", e);
      process.exit(1);
    });
}

export default cli;
