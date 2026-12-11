export function resolveNode(tree,id,booths) {
  const node=tree.nodes[id];if(!node)throw Error(`Missing dialogue node: ${id}`);
  const pitch=node.pitchRef?booths.find(b=>b.id===node.pitchRef)?.pitch:null;
  if(node.pitchRef&&!pitch)throw Error(`Missing pitch: ${node.pitchRef}`);
  return {...node,text:[pitch,node.text].filter(Boolean).join(' ')};
}
export function dialogueView(dialog,booths,onClose,onVisit) {
  let actor=null,tree=null,previousFocus=null;
  const title=dialog.querySelector('[data-name]'),body=dialog.querySelector('[data-line]'),choices=dialog.querySelector('[data-choices]');
  function close(){dialog.close();}
  dialog.addEventListener('close',()=>{actor?.resume();actor=null;tree=null;onClose();previousFocus?.focus();});
  dialog.querySelector('[data-close]').addEventListener('click',close);
  function show(id){
    const node=resolveNode(tree,id,booths);body.textContent=node.text;choices.replaceChildren();
    for(const choice of node.choices){const b=document.createElement('button');b.textContent=choice.label;b.onclick=()=>{if(choice.visit){close();onVisit(choice.visit);}else if(choice.next===null)close();else show(choice.next);};choices.append(b);}
    choices.querySelector('button')?.focus();
  }
  return {open(controller,dialogue){
    previousFocus=document.activeElement;actor=controller;tree=dialogue;actor.talk();title.textContent=actor.def.name;
    if(document.pointerLockElement)document.exitPointerLock();
    dialog.showModal();
    if(tree)show(tree.start);else{body.textContent=actor.def.line;choices.replaceChildren();dialog.querySelector('[data-close]').focus();}
  },close};
}
