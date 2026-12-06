import {readFile,writeFile} from 'node:fs/promises';

const infoPath=new URL('../ios/App/App/Info.plist',import.meta.url);
let plist=await readFile(infoPath,'utf8');
if(!plist.includes('<key>NSPhotoLibraryUsageDescription</key>')){
 const closeIndex=plist.lastIndexOf('</dict>');
 if(closeIndex<0)throw new Error('Could not find the root dictionary in ios/App/App/Info.plist.');
 const permission='<key>NSPhotoLibraryUsageDescription</key>\n\t<string>TileMuse needs access to your photo library to load your latest screenshot for board recognition.</string>\n\t';
 plist=plist.slice(0,closeIndex)+permission+plist.slice(closeIndex);
 await writeFile(infoPath,plist);
}
