import fs from 'fs';
import React from 'react';

export const text = `${[1]}`;
export const list = [1, 2].map(() => <b />);
export const cwd = fs.realpathSync('.');
