module.exports = {
    presets: [
      // Preset for compiling modern JS features down to ES5 (needed for Node/Jest)
      ['@babel/preset-env', { targets: { node: 'current' } }],
      // Preset to handle JSX and React syntax
      ['@babel/preset-react', { runtime: 'automatic' }],
    ],
  };