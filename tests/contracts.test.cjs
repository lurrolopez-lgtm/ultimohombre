const {test} = require('node:test');

const assert = require('node:assert/strict');

const fs = require('node:fs');

const path = require('node:path');

const vm = require('node:vm');

const site = path.resolve(__dirname,'..');

const script = fs.readFileSync(path.join(site,'app.js'),'utf8');



class Element {

 constructor(data={}) { this.dataset={...data};this.attributes={};this.handlers={};this.children=[];this.hidden=true;this.focused=false;this.open=false;this.classes=new Set();this.classList={add:n=>this.classes.add(n),remove:n=>this.classes.delete(n),toggle:(n,on)=>on?this.classes.add(n):this.classes.delete(n)}; }

 setAttribute(k,v) {this.attributes[k]=v;}

 getAttribute(k) {return this.attributes[k]??null;}

 addEventListener(name,fn) {(this.handlers[name]??=[]).push(fn);}

 fire(name,event={}) {(this.handlers[name]??[]).forEach(fn=>fn(event));}

 focus() {this.focused=true;}

 replaceChildren(...children) {this.children=children;}

 showModal() {this.open=true;}

 close() {this.open=false;this.fire('close');}

 getBoundingClientRect() {return {left:0,right:100,top:0,bottom:100};}

}

function run(id,protocol='https:') {

 const selectors=['.menu-toggle','.navigation','#caminos-premiere','#premiere-play','#poster-status','#premiere-state','#video-dialog','#video-container','#video-title','#youtube-fallback','.dialog-close','#year'];

 const elements=Object.fromEntries(selectors.map(s=>[s,new Element()]));

 elements['.menu-toggle'].setAttribute('aria-expanded','false');

 elements['#caminos-premiere'].dataset.state='upcoming';

 elements['#premiere-play'].dataset.title='Caminos · Sonido directo';

 const links=[new Element(),new Element()];

 elements['.navigation'].querySelectorAll=()=>links;

 const videos=[new Element({video:'cH-hSFpNE2I',title:'Alcanza el cielo'}),new Element({video:'kcP7btKN1EM',title:'Las dos mareas'})];

 const document=new Element();document.body=new Element();document.querySelector=s=>{assert(elements[s],`Unknown selector ${s}`);return elements[s];};

 document.querySelectorAll=s=>{assert.equal(s,'[data-video]');return [...videos,...(elements['#premiere-play'].dataset.video?[elements['#premiere-play']]:[])];};

 document.createElement=()=>new Element();

 const opened=[];const window={ULTIMO_HOMBRE:{premiere:{youtubeId:id}},matchMedia:()=>new Element(),open:(...args)=>opened.push(args)};

 vm.runInNewContext(script,{document,window,location:{protocol},Date});

 return {elements,document,videos,links,opened};

}

test('Unreleased Caminos has no play action or substitute video',()=>{

 const {elements,videos}=run(null);

 assert.equal(elements['#premiere-play'].hidden,true);

 assert.equal(elements['#premiere-play'].dataset.video,undefined);

 assert.equal(elements['#premiere-play'].handlers.click,undefined);

 assert.equal(elements['#caminos-premiere'].dataset.state,'upcoming');

 assert.equal(videos.length,2);

});

test('Invalid premiere IDs keep the honest upcoming state',()=>{

 for(const id of ['',false,'https://youtube.com/watch?v=wrong','123'])assert.equal(run(id).elements['#premiere-play'].hidden,true);

});

test('A future official Caminos ID activates only its own player',()=>{

 const {elements,document}=run('AbCdEf12345');

 const play=elements['#premiere-play'];

 assert.equal(play.hidden,false);assert.equal(elements['#poster-status'].hidden,true);

 assert.equal(elements['#caminos-premiere'].dataset.state,'available');

 play.fire('click');

 const frame=elements['#video-container'].children[0];

 assert(frame.src.includes('/AbCdEf12345?'));

 assert(frame.title.includes('Caminos'));

 assert.equal(elements['#video-dialog'].open,true);

 assert(document.body.classes.has('modal-open'));

 elements['.dialog-close'].fire('click');

 assert.equal(elements['#video-container'].children.length,0);

 assert.equal(document.body.classes.has('modal-open'),false);

 assert.equal(play.focused,true);

});

test('Acoustic videos keep independent playback below the premiere',()=>{

 const {elements,videos}=run(null);videos[1].fire('click');

 assert(elements['#video-container'].children[0].src.includes('kcP7btKN1EM'));

 assert.equal(elements['#premiere-play'].hidden,true);

});

test('The mobile menu closes on navigation and Escape',()=>{

 const {elements,document,links}=run(null);const menu=elements['.menu-toggle'];

 menu.fire('click');assert.equal(menu.getAttribute('aria-expanded'),'true');

 links[0].fire('click');assert.equal(menu.getAttribute('aria-expanded'),'false');

 menu.fire('click');document.fire('keydown',{key:'Escape'});

 assert.equal(menu.getAttribute('aria-expanded'),'false');assert.equal(menu.focused,true);

});

test('Opening from a downloaded file uses the correct external video',()=>{

 const {elements,opened}=run('AbCdEf12345','file:');elements['#premiere-play'].fire('click');

 assert.equal(opened[0][0],'https://www.youtube.com/watch?v=AbCdEf12345');

 assert.equal(elements['#video-dialog'].open,false);

});

