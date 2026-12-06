// Replaced in every Electron bundle; Node tests read the same build switch from their environment.
declare const __CODYNC_SELF_HOSTED__: boolean

export const SELF_HOSTED = typeof __CODYNC_SELF_HOSTED__ !== 'undefined'
  ? __CODYNC_SELF_HOSTED__
  : typeof process !== 'undefined' && process.env.CODYNC_SELF_HOSTED === '1'
