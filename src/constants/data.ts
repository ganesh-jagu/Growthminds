/**
 * ============================================================================
 *  ACTIVE DATA SOURCE  (this is what the website renders)
 * ----------------------------------------------------------------------------
 *  The site currently runs on the STARTUP / new-institute data set.
 *  Every component imports from "../constants/data", and this file simply
 *  re-exports the chosen data set below — so switching all the site's data
 *  is a one-line change here.
 *
 *  SWITCH DATA SETS:
 *    • New-institute (modest) numbers →  export * from "./data.startup";
 *    • Established (large) numbers     →  export * from "./data.reference";
 *
 *  To EDIT the live numbers, edit the file referenced below (data.startup.ts).
 * ============================================================================
 */
 export * from "./data.startup";
// export * from "./data.reference";
