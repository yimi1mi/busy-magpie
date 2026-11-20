'use strict';

// Starting Electron from the shell directory leaves the repository root
// available to Magpie as a hooks-only plugin.
const { app } = require('electron');
app.setVersion(require('../package.json').version);
require('./bootstrap.cjs');
