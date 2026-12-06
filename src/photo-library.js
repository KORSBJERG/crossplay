export async function getLatestPhotoFile(media, fetchFile=fetch){
 const {medias=[]}=await media.getMedias({quantity:1,types:'photos'});
 const latest=medias[0];
 if(!latest)return null;
 const {medias:fullSizeMedias=[]}=await media.getMedias({
  quantity:1,
  types:'photos',
  thumbnailWidth:latest.fullWidth,
  thumbnailHeight:latest.fullHeight,
  thumbnailQuality:100
 });
 const fullSize=fullSizeMedias.find(item=>item.identifier===latest.identifier);
 if(!fullSize?.data)throw new Error('Could not read the latest photo. Try again.');
 const response=await fetchFile(`data:image/jpeg;base64,${fullSize.data}`);
 if(!response.ok)throw new Error('Could not read the latest photo. Try again.');
 const blob=await response.blob();
 if(!blob.size)throw new Error('The latest photo is empty. Choose another screenshot.');
 return new File([blob],'latest-photo.jpg',{type:'image/jpeg'});
}

export async function loadLatestPhotoFile(){
 const {Media}=await import('@capacitor-community/media');
 const file=await getLatestPhotoFile(Media);
 if(!file)throw new Error('No photos were found. Take a screenshot and try again.');
 return file;
}
