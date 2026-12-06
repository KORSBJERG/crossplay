import test from 'node:test';
import assert from 'node:assert/strict';
import {compactRack,isRackBandHeight,isRackBandRow,rackJobsForBand} from '../src/ocr.js';

function imageWithSlots(slots,tileColor,background){
 return {getContext:()=>({getImageData:(x,y,width,height)=>{
  const data=new Uint8ClampedArray(width*height*4);
  for(let row=0;row<height;row++)for(let col=0;col<width;col++){
   const color=slots[Math.floor((x+col)/10)]?tileColor:background,index=(row*width+col)*4;
   data[index]=color[0];data[index+1]=color[1];data[index+2]=color[2];data[index+3]=255;
  }
  return {data};
 }})};
}

test('rack detection omits empty slots but keeps unreadable occupied tiles as wildcards',()=>{
 assert.equal(isRackBandRow(5,300),true);
 assert.equal(isRackBandRow(0,300),false);
 assert.equal(isRackBandHeight(15,300),true);
 assert.equal(isRackBandHeight(9,300),false);
 const slots=[true,false,true,false,true,false,false];
 for(const [profile,tile,background] of [
  [{game:'crossplay'},[50,80,180],[235,235,235]],
  [{game:'wordfeud'},[220,210,160],[135,135,135]]
 ]){
  const jobs=rackJobsForBand(imageWithSlots(slots,tile,background),{y:0},70,profile);
  assert.deepEqual(jobs.map(job=>job.rack),[0,2,4]);
 }
 assert.equal(compactRack(['A',null,'B',null,'',null,null]),'AB?');
});
