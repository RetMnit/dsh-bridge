import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';

// Minimal synthetic ASAR fixture. No DSH executable or model is run by tests.
export function fakeConfig(root, overrides = {}) {
  const installDir=path.join(root,'runtime');fs.mkdirSync(path.join(installDir,'resources'),{recursive:true});
  const manifest=Buffer.from(JSON.stringify({name:'@deepseek-ai/dsh-desktop',version:'0.3.0-rc.2',dshBuildCommit:'7196f87a0274d73be3e5317f856286ca0487a298',...overrides}));
  const header=Buffer.from(JSON.stringify({files:{'package.json':{size:manifest.length,offset:'0'}}}));
  const prefix=Buffer.alloc(16);prefix.writeUInt32LE(8+header.length,4);prefix.writeUInt32LE(header.length,12);
  fs.writeFileSync(path.join(installDir,'resources/app.asar'),Buffer.concat([prefix,header,manifest]));
  fs.writeFileSync(path.join(installDir,'DeepSeek Harness.exe'),'');
  return {runtime:{installDir},defaults:{workspace:root,permission:'danger-full-access'},token:randomUUID()};
}
