// import type {Config} from 'jest';

// const config: Config = {
//   verbose: true,
//   preset: "ts-jest",
//   testEnvironment: "node",
//   maxWorkers: "50%",
// };

// export default config;

/** @type {import('jest').Config} */
const config = {
  verbose: true,
  preset: "ts-jest",
  testEnvironment: "node",
  maxWorkers: "50%",
};

module.exports = config;