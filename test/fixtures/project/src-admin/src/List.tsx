import React from 'react';

async function load(): Promise<void> {
    await Promise.resolve();
}

load();

export const list = [1, 2].map(() => <b />);

export const text = `${[1]}`;
