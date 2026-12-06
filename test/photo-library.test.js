import test from 'node:test';
import assert from 'node:assert/strict';
import {getLatestPhotoFile} from '../src/photo-library.js';

test('loads the latest photo at its full dimensions for screenshot recognition',async()=>{
 const requests=[];
 const media={getMedias:async options=>{
  requests.push(options);
  return requests.length===1
   ? {medias:[{identifier:'latest',fullWidth:1179,fullHeight:2556}]}
   : {medias:[{identifier:'latest',data:'aGVsbG8='}]};
 }};
 const file=await getLatestPhotoFile(media,async url=>{
  assert.equal(url,'data:image/jpeg;base64,aGVsbG8=');
  return new Response(new Blob(['image bytes'],{type:'image/jpeg'}));
 });
 assert.deepEqual(requests,[
  {quantity:1,types:'photos'},
  {quantity:1,types:'photos',thumbnailWidth:1179,thumbnailHeight:2556,thumbnailQuality:100}
 ]);
 assert.equal(file.name,'latest-photo.jpg');
 assert.equal(file.type,'image/jpeg');
 assert.equal(await file.text(),'image bytes');
});

test('returns null when the photo library is empty',async()=>{
 const file=await getLatestPhotoFile({getMedias:async()=>({medias:[]})});
 assert.equal(file,null);
});

test('fails explicitly when the selected latest photo cannot be fetched at full size',async()=>{
 const media={getMedias:async()=>({medias:[{identifier:'latest',fullWidth:1179,fullHeight:2556}]})};
 await assert.rejects(getLatestPhotoFile(media),/Could not read the latest photo/);
});
