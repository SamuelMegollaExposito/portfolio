/**
 * Real data from the C++ projects, used to draw their covers.
 * Each constant names the file of the repository it comes from.
 */

/** Processing time per machine and job in `instances/tai20_5_0.fsp`. */
export const FLOW_SHOP_TIMES = [
  [54, 83, 15, 71, 77, 36, 53, 38, 27, 87, 76, 91, 14, 29, 12, 77, 32, 87, 68, 94],
  [79, 3, 11, 99, 56, 70, 99, 60, 5, 56, 3, 61, 73, 75, 47, 14, 21, 86, 5, 77],
  [16, 89, 49, 15, 89, 45, 60, 23, 57, 64, 7, 1, 63, 41, 63, 47, 26, 75, 77, 40],
  [66, 58, 31, 68, 78, 91, 13, 59, 49, 85, 85, 9, 39, 41, 56, 40, 54, 77, 51, 31],
  [58, 56, 20, 85, 53, 35, 53, 41, 69, 13, 86, 72, 8, 49, 47, 87, 58, 18, 68, 28],
];

/** Sequence found by the genetic algorithm with seed 1111. Its makespan is 1286. */
export const FLOW_SHOP_SEQUENCE = [3, 17, 9, 15, 8, 14, 11, 16, 13, 19, 6, 4, 5, 18, 1, 2, 10, 7, 20, 12];

/** Costs in `entornos/entorno04.txt`: 0 is the start, 10 the goal and -1 a wall. */
export const PATH_MAP = [
  [2, 2, 2, 5, 5, 5, 8, 8, 8, 5, 2],
  [2, 0, 5, 5, 5, 8, 8, 8, 5, 5, 2],
  [2, 5, 5, 5, 8, 8, 8, 5, 5, 5, 2],
  [2, 5, 5, -1, -1, -1, 8, 5, 5, 2, 2],
  [2, 5, 2, -1, 5, -1, 8, 5, 5, 2, 2],
  [2, 5, 2, -1, 5, -1, 8, 8, 5, 2, 2],
  [2, 5, 2, -1, 5, -1, 8, 8, 5, 2, 2],
  [2, 5, 2, 5, 5, 5, 5, 5, 5, 2, 2],
  [2, 2, 2, 5, 5, 5, 5, 5, 2, 10, 2],
  [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
];

/** Route found by A* on that map, as [row, column]. */
export const PATH_ROUTE: readonly (readonly [number, number])[] = [
  [1, 1],
  [1, 0],
  [2, 0],
  [3, 0],
  [4, 0],
  [5, 0],
  [6, 0],
  [7, 0],
  [8, 0],
  [8, 1],
  [8, 2],
  [9, 2],
  [9, 3],
  [9, 4],
  [9, 5],
  [9, 6],
  [9, 7],
  [9, 8],
  [8, 8],
  [8, 9],
];

/** Session of the FTP server, as documented in its README. */
export const FTP_SESSION = `S: 220 Service ready
C: USER samuel
S: 331 User name okay, need password.
C: PASS ********
S: 230 User logged in, proceed.
C: PASV
S: 227 Entering Passive Mode
C: RETR notas.txt
S: 150 Opening BINARY mode data connection
S: 226 Transfer complete.
C: QUIT
S: 221 Goodbye.`;
