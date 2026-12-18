import fs from 'node:fs';
import folderHash, { hashElement, prep } from 'folder-hash';
import type { HashCallback, HashedElement, Options } from 'folder-hash';

const options: Options = {
  encoding: 'hex',
  files: { exclude: ['*.tmp'] },
  folders: { include: name => name !== 'node_modules' },
  symbolicLinks: { include: false },
};
const callback: HashCallback = (err, hash) => {
  if (err) throw err;
  if (hash) hash.hash.toUpperCase();
};

async function checkTypes() {
  const result: HashedElement = await hashElement('./folder');
  result.hash.toUpperCase();

  const promises: Promise<HashedElement>[] = [
    hashElement('./folder', options),
    hashElement('folder', '.'),
    hashElement('folder', '.', options),
    hashElement('./folder', undefined),
    folderHash.hashElement('./folder'),
    prep(fs)('./folder', options),
  ];

  const callbacks: Promise<void>[] = [
    hashElement('./folder', callback),
    hashElement('./folder', options, callback),
    hashElement('folder', '.', callback),
    hashElement('folder', '.', options, callback),
    hashElement('folder', '.', undefined, callback),
    folderHash.hashElement('./folder', callback),
    prep(fs)('./folder', callback),
    hashElement('./folder', (err, hash) => {
      if (err) throw err;
      if (hash) hash.hash.toUpperCase();
    }),
  ];

  // The defaults are fully populated even though caller options are partial.
  folderHash.defaults.files.ignoreBasename.valueOf();

  // @ts-expect-error A name is required.
  hashElement();
  // @ts-expect-error Invalid nested option type.
  hashElement('./folder', { files: { exclude: true } });
  // @ts-expect-error Callback usage does not return the hash.
  const hash: HashedElement = await hashElement('./folder', callback);
}
