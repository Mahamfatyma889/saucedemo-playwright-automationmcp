export interface DemoAccount {
  readonly username: string;
  readonly password: string;
}

export type DemoAccountName =
  | 'standardUser'
  | 'lockedOutUser'
  | 'problemUser'
  | 'performanceGlitchUser'
  | 'errorUser'
  | 'visualUser';

const demoPassword = process.env.SAUCEDEMO_PASSWORD ?? 'secret_sauce';

export const demoAccounts: Readonly<Record<DemoAccountName, DemoAccount>> = {
  standardUser: {
    username: process.env.SAUCEDEMO_STANDARD_USER ?? 'standard_user',
    password: demoPassword,
  },
  lockedOutUser: {
    username: process.env.SAUCEDEMO_LOCKED_OUT_USER ?? 'locked_out_user',
    password: demoPassword,
  },
  problemUser: {
    username: process.env.SAUCEDEMO_PROBLEM_USER ?? 'problem_user',
    password: demoPassword,
  },
  performanceGlitchUser: {
    username: process.env.SAUCEDEMO_PERFORMANCE_GLITCH_USER ?? 'performance_glitch_user',
    password: demoPassword,
  },
  errorUser: {
    username: process.env.SAUCEDEMO_ERROR_USER ?? 'error_user',
    password: demoPassword,
  },
  visualUser: {
    username: process.env.SAUCEDEMO_VISUAL_USER ?? 'visual_user',
    password: demoPassword,
  },
};

export const invalidUsername = 'invalid_user';
export const invalidPassword = 'wrong_password';
