import {reactions} from '../data/reactions.mjs';
import {esc} from './format.mjs';

export function initializeReview({ui, detail, reactionRecord, getQuizAccount}) {
  const reviewEntries=new Map();
  const reviewKey=r=>JSON.stringify([r.from,r.to,r.name,r.reagent]);
  const hasRevision=entry=>Boolean(entry?.note||reviewPicture(entry));
  const maxRevisionPictureSize=10*1024*1024;
  const revisionImageUrls=new Set();
  const pendingRevisionDrafts=new Set();
  const reviewUpdates=typeof BroadcastChannel==='function'?new BroadcastChannel('atlas-review-changes'):null;
  let reviewDatabase;
  let reviewUnavailable=false;
  let reviewFilter='saved';

  let activeReviewAccount;
  let accountVersion = 0;
  let reviewRevision = 0;
  let reviewRefreshTimer;
  const cloudWrites = new Set();

  function reviewPicture(entry){
   return entry?.picture || entry?.picturePath;
  }
  function revisionStorageUnavailable(){
   return !activeReviewAccount && reviewUnavailable;
  }
  async function refreshCloudReviews(){
   const account = activeReviewAccount;
   const version = reviewRevision;
   const entries = await account.entries();
   if(account!==activeReviewAccount) return;
   if(version!==reviewRevision){
    scheduleReviewRefresh();
    return;
   }
   const next = new Map(entries.map(entry=>[entry.key,entry]));
   const keys = new Set([...reviewEntries.keys(),...next.keys()]);
   let changed = false;
   for(const key of keys){
    const before=reviewEntries.get(key), after=next.get(key);
    if(!before&&!after?.saved&&!hasRevision(after)) continue;
    if(before&&after&&before.saved===after.saved&&before.note===after.note&&before.picturePath===after.picturePath) continue;
    applyReviewEntry(key,after);
    changed=true;
   }
   if(changed&&!detail.open) renderReview();
  }
  function scheduleReviewRefresh(){
   if(!activeReviewAccount) return;
   clearTimeout(reviewRefreshTimer);
   reviewRefreshTimer=setTimeout(()=>refreshCloudReviews().catch(()=>{}),250);
  }
  document.addEventListener('visibilitychange',()=>{
   if(!document.hidden) scheduleReviewRefresh();
  });
  window.addEventListener('focus',scheduleReviewRefresh);

  function rememberCloudWrite(promise){
   cloudWrites.add(promise);
   promise.then(()=>cloudWrites.delete(promise),()=>cloudWrites.delete(promise));
   return promise;
  }
  async function finishReviewDrafts(){
   await Promise.all(flushRevisionDrafts());
   await Promise.all([...cloudWrites]);
  }
  function saveToReviewAccount(account,key,patch,fillOnly=false){
   return rememberCloudWrite(account.patch(key,patch,fillOnly).then(entry=>{
    if(activeReviewAccount===account){
     reviewRevision++;
     applyReviewEntry(key,entry);
    }
    return entry;
   }));
  }

  const atlasAccountBridge={
   async switchAccount(account){
    getQuizAccount().switchAccount(account);
    const version=++accountVersion;
    await reviewReady;
    await finishReviewDrafts().catch(()=>{});
    if(version!==accountVersion){ account?.dispose(); return; }
    if(detail.open) detail.close();
    releaseRevisionPictures();
    ui['dialog-body'].replaceChildren();
    clearTimeout(reviewRefreshTimer);
    activeReviewAccount?.dispose();
    activeReviewAccount=account;
    reviewRevision++;
    reviewEntries.clear();
    ui['review-status'].textContent='';
    renderReview();
    if(account) await refreshCloudReviews();
    else if(!reviewUnavailable){
     const entries=await readReview();
     if(version===accountVersion){
      for(const entry of entries) reviewEntries.set(entry.key,entry);
      renderReview();
     }
    }
   },
   scheduleRefresh:scheduleReviewRefresh,
   scheduleQuizRefresh:()=>getQuizAccount().scheduleSync(),
   async finishDrafts(){
    await Promise.all([finishReviewDrafts(),getQuizAccount().finish().catch(()=>{})]);
   },
   async importGuest(){
    const account=activeReviewAccount;
    if(!account||reviewUnavailable) return 0;
    const entries=await readReview();
    const knownReactions=new Set(reactions.map(reviewKey));
    let copied=0;
    for(const entry of entries){
     if(activeReviewAccount!==account) throw Error('Account changed');
     if(!knownReactions.has(entry.key)) continue;
     const cloud=reviewEntries.get(entry.key);
     const patch={};
     if(entry.saved&&!cloud?.saved) patch.saved=true;
     if(entry.note&&!cloud?.note) patch.note=entry.note;
     if(entry.picture&&!reviewPicture(cloud)) patch.picture=entry.picture;
     if(Object.keys(patch).length){
      await saveToReviewAccount(account,entry.key,patch,true);
      copied++;
     }
    }
    renderReview();
    return copied;
   },
   setTesterInterest(value){
    return activeReviewAccount.setTesterInterest(value);
   },
  };

  function openReviewDatabase(){
   return new Promise((resolve,reject)=>{
    const request=indexedDB.open('organic-reaction-atlas-review',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('reactions',{keyPath:'key'});
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
    request.onblocked=()=>reject(new Error('Revision storage is busy.'));
   });
  }
  function readReview(key){
   return new Promise((resolve,reject)=>{
    const store=reviewDatabase.transaction('reactions').objectStore('reactions');
    const request=key===undefined?store.getAll():store.get(key);
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
   });
  }
  async function loadReview(){
   try{
    reviewDatabase=await openReviewDatabase();
    for(const entry of await readReview()) reviewEntries.set(entry.key,entry);
   }catch{
    reviewUnavailable=true;
   }
   renderReview();
  }
  const reviewReady=loadReview();

  function applyReviewEntry(key,entry){
   if(entry?.saved||hasRevision(entry)) reviewEntries.set(key,entry);
   else reviewEntries.delete(key);
   if(detail.open){
    for(const editor of detail.querySelectorAll('[data-revision-ready]')){
     if(reviewKey(reactions[Number(editor.dataset.revision)])===key){
      editor.dispatchEvent(new CustomEvent('review-updated',{detail:entry}));
     }
    }
   }
  }
  async function syncReviewEntry(key){
   await reviewReady;
   if(revisionStorageUnavailable()||activeReviewAccount||typeof key!=='string') return;
   try{
    const entry=await readReview(key);
    if(activeReviewAccount) return;
    applyReviewEntry(key,entry);
    if(!detail.open) renderReview();
   }catch{
    // Keep the last readable version until the next successful storage update.
   }
  }
  reviewUpdates?.addEventListener('message',event=>syncReviewEntry(event.data));
  window.addEventListener('storage',event=>{
   if(event.key==='atlas-review-change'&&event.newValue) syncReviewEntry(JSON.parse(event.newValue).key);
  });

  function writeReview(r,patch,owner=activeReviewAccount){
   if(owner!==activeReviewAccount) return Promise.reject(Error('Account changed'));
   const key=reviewKey(r);
   if(activeReviewAccount) return saveToReviewAccount(activeReviewAccount,key,patch);
   return new Promise((resolve,reject)=>{
    const transaction=reviewDatabase.transaction('reactions','readwrite');
    const store=transaction.objectStore('reactions');
    const current=store.get(key);
    let entry;
    current.onsuccess=()=>{
     // Apply only the changed fields to the latest record, including edits from another tab.
     entry={...current.result,key,...patch};
     if(entry.saved||hasRevision(entry)) store.put(entry);
     else store.delete(key);
    };
    transaction.oncomplete=()=>{
     if(!activeReviewAccount) applyReviewEntry(key,entry);
     if(reviewUpdates) reviewUpdates.postMessage(key);
     else{
      try{ localStorage.setItem('atlas-review-change',JSON.stringify({key,time:Date.now()})); }catch{}
     }
     resolve(entry);
    };
    transaction.onabort=()=>reject(transaction.error);
   });
  }
  function renderReview(){
   const list=ui['review-list'];
   if(revisionStorageUnavailable()){
    ui['review-count'].textContent='';
    list.innerHTML='<p class="empty">This browser could not open revision storage.</p>';
    return;
   }
   const result=reactions.filter(r=>{
    const entry=reviewEntries.get(reviewKey(r));
    return reviewFilter==='saved'?entry?.saved:hasRevision(entry);
   });
   const saved=reviewFilter==='saved';
   ui['review-count'].textContent=result.length+' '+(saved?'saved':'with notes');
   list.innerHTML=result.length?result.map(r=>{
    const entry=reviewEntries.get(reviewKey(r));
    const note=entry.note||'';
    const excerpt=note.length>160?note.slice(0,157)+'…':note;
    return `<article class="review-item">${reactionRecord(r)}
     ${entry.saved?`<button type="button" class="more" data-unsave="${r.id}" aria-label="Remove bookmark for ${esc(r.name)}">Remove bookmark</button>`:''}
     ${hasRevision(entry)?`<div class="review-note-preview">${esc(excerpt)}${reviewPicture(entry)?'<small>Picture attached</small>':''}</div>`:''}
    </article>`;
   }).join(''):`<p class="empty">${saved?'Open any reaction and select “Save for review” to bookmark it here.':'Open any reaction and use “My notes” to add text or a picture.'}</p>`;
  }
  function chooseReviewFilter(button){
   reviewFilter=button.dataset.reviewFilter;
   for(const option of ui['review-filters'].querySelectorAll('button')){
    option.setAttribute('aria-pressed',String(option===button));
   }
   renderReview();
  }
  ui['review-filters'].addEventListener('click',event=>{
   const button=event.target.closest('[data-review-filter]');
   if(button) chooseReviewFilter(button);
  });
  ui['review-list'].addEventListener('click',async event=>{
   const button=event.target.closest('[data-unsave]');
   if(!button||button.disabled) return;
   button.disabled=true;
   const r=reactions[Number(button.dataset.unsave)];
   try{
    await writeReview(r,{saved:false});
    renderReview();
    (ui['review-list'].querySelector(`[data-reaction="${r.id}"]`)||
     ui['review-list'].querySelector('[data-reaction]')||
     ui['review-filters'].querySelector('[aria-pressed="true"]')).focus({preventScroll:true});
    ui['review-status'].textContent='Bookmark removed.';
   }catch{
    button.disabled=false;
    ui['review-status'].textContent='Could not remove the bookmark. Try again.';
   }
  });

  function revisionMarkup(r,open=false){
   return `<section class="revision" aria-label="Review and notes for ${esc(r.name)}" data-revision="${r.id}">
    <div class="revision-bar">
     <button type="button" class="more" data-bookmark aria-pressed="false" disabled><span class="revision-star" aria-hidden="true">☆</span>Save for review</button>
     <details class="revision-notes" ${open?'open':''}>
      <summary>My notes</summary>
      <div class="revision-editor">
       <label>Revision note<textarea rows="3" placeholder="Add a reminder for this reaction" disabled></textarea></label>
       <div class="revision-actions"><button type="button" class="more" data-save-note disabled>Save note</button><span class="revision-attachment">Changes save automatically.</span></div>
       <label class="revision-attachment">Attach a picture · up to 10 MB<input type="file" accept="image/*" disabled></label>
       <div class="revision-picture-actions">
        <button type="button" class="more" data-remove-picture hidden>Remove picture</button>
       </div>
       <img class="revision-preview" alt="Your revision picture" hidden>
      </div>
     </details>
    </div>
    <p class="revision-status" role="status"></p>
   </section>`;
  }
  function releaseRevisionImage(url){
   if(!url) return;
   URL.revokeObjectURL(url);
   revisionImageUrls.delete(url);
  }
  async function connectRevisionEditors(){
   await reviewReady;
   if(!detail.open) return;
   for(const editor of detail.querySelectorAll('[data-revision]:not([data-revision-ready])')){
    editor.dataset.revisionReady='';
    if(revisionStorageUnavailable()){
     editor.querySelector('.revision-status').textContent='This browser could not open revision storage.';
     continue;
    }
    connectRevisionEditor(editor,reactions[Number(editor.dataset.revision)]);
   }
  }
  function connectRevisionEditor(editor,r){
   const field=editor.querySelector('textarea');
   const status=editor.querySelector('.revision-status');
   const bookmark=editor.querySelector('[data-bookmark]');
   const star=bookmark.querySelector('.revision-star');
   const save=editor.querySelector('[data-save-note]');
   const input=editor.querySelector('input');
   const remove=editor.querySelector('[data-remove-picture]');
   const preview=editor.querySelector('img');
   const owner=activeReviewAccount;
   let entry=reviewEntries.get(reviewKey(r))||{};
   let shownPicture;
   let pictureUrl;
   let busy=false;
   let noteTimer;
   let queuedNote=entry.note||'';
   let noteWrites=0;
   const speak=message=>{
    if(status.textContent!==message) status.textContent=message;
   };
   function update(){
    bookmark.disabled=input.disabled=remove.disabled=busy;
    bookmark.setAttribute('aria-pressed',String(Boolean(entry.saved)));
    star.textContent=entry.saved?'★':'☆';
    save.disabled=field.value.trim()===queuedNote;
    const attached=reviewPicture(entry);
    remove.hidden=!attached;
    if(attached!==shownPicture){
     shownPicture=attached;
     releaseRevisionImage(pictureUrl);
     pictureUrl=undefined;
     preview.hidden=true;
     preview.removeAttribute('src');
     if(attached){
      const download=typeof attached==='string'?activeReviewAccount.getPicture(attached):Promise.resolve(attached);
      download.then(blob=>{
       if(!detail.open||!editor.isConnected||shownPicture!==attached) return;
       pictureUrl=URL.createObjectURL(blob);
       revisionImageUrls.add(pictureUrl);
       preview.src=pictureUrl;
       preview.hidden=false;
      }).catch(()=>{
       if(editor.isConnected&&shownPicture===attached) speak('Could not load the saved picture.');
      });
     }
    }
   }
   async function change(makePatch,message){
    if(busy) return;
    busy=true;
    update();
    speak('Saving…');
    try{
     entry=await writeReview(r,await makePatch(),owner);
     if(detail.open&&editor.isConnected){
      const noteIsDirty=field.value.trim()!==(entry.note||'');
      speak(noteIsDirty?message+' Your note has unsaved changes.':message);
     }else renderReview();
    }catch(err){
     speak(err instanceof RevisionPictureError?err.message:'Could not save. Browser storage may be full or unavailable.');
    }finally{
     busy=false;
     if(detail.open&&editor.isConnected) update();
    }
   }
   function saveDraft(){
    clearTimeout(noteTimer);
    noteTimer=undefined;
    pendingRevisionDrafts.delete(saveDraft);
    const note=field.value.trim();
    if(note===queuedNote) return;
    queuedNote=note;
    noteWrites++;
    save.disabled=true;
    const request=writeReview(r,{note},owner);
    request.then(saved=>{
     entry=saved;
     if(field.value.trim()===note) speak('Note saved.');
     if(!detail.open) renderReview();
    }).catch(()=>{
     if(queuedNote===note) queuedNote=entry.note||'';
     speak('Could not save your note. Use Save note to retry.');
    }).finally(()=>{
     noteWrites--;
     if(editor.isConnected) save.disabled=field.value.trim()===queuedNote;
    });
    return request;
   }
   field.value=queuedNote;
   if(owner) field.maxLength=20000;
   field.disabled=false;
   field.addEventListener('input',()=>{
    clearTimeout(noteTimer);
    pendingRevisionDrafts.add(saveDraft);
    noteTimer=setTimeout(saveDraft,350);
    save.disabled=field.value.trim()===queuedNote;
    if(!save.disabled) speak('Saving note…');
   });
   save.addEventListener('click',saveDraft);
   editor.addEventListener('review-updated',event=>{
    const canReplaceDraft=noteTimer===undefined&&!noteWrites&&field.value.trim()===(entry.note||'');
    entry=event.detail||{};
    if(canReplaceDraft) field.value=queuedNote=entry.note||'';
    update();
   });
   bookmark.addEventListener('click',()=>{
    const saved=!entry.saved;
    change(()=>({saved}),saved?'Saved to Review.':'Bookmark removed.');
   });
   input.addEventListener('change',()=>{
    const file=input.files[0];
    input.value='';
    if(file) change(async()=>({picture:await revisionPicture(file)}),'Picture saved.');
   });
   remove.addEventListener('click',()=>change(()=>({picture:null}),'Picture removed.'));
   update();
  }
  class RevisionPictureError extends Error {}
  async function revisionPicture(file){
   if(!file.size||file.size>maxRevisionPictureSize) throw new RevisionPictureError('Choose a picture under 10 MB.');
   if(file.type&&!file.type.startsWith('image/')) throw new RevisionPictureError('Choose a picture file, such as a JPG or PNG.');
   const url=URL.createObjectURL(file);
   const image=new Image();
   image.src=url;
   try{
    await image.decode();
    return file;
   }catch{
    throw new RevisionPictureError('This picture could not be opened. Try a JPG or PNG.');
   }finally{
    URL.revokeObjectURL(url);
   }
  }

  function flushRevisionDrafts(){
   return [...pendingRevisionDrafts].map(saveDraft=>saveDraft());
  }
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden) flushRevisionDrafts();
  });
  window.addEventListener('pagehide',flushRevisionDrafts);

  function releaseRevisionPictures(){
   for(const url of revisionImageUrls) URL.revokeObjectURL(url);
   revisionImageUrls.clear();
  }

  return {atlasAccountBridge, connectRevisionEditors, flushRevisionDrafts, releaseRevisionPictures, renderReview, revisionMarkup};
}
