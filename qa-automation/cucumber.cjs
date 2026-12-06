module.exports = {
  default: {
    paths: ['features/**/*.feature'],

    requireModule: [
      'tsx/cjs',
      'dotenv/config',
    ],

    require: [
      'support/**/*.ts',
      'step-definitions/**/*.ts',
    ],

    format: ['progress'],
    publishQuiet: true,
    failFast: false,
  },
};
