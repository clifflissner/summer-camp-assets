import * as core from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
globalThis.THREE={...core,GLTFLoader,DRACOLoader,MeshoptDecoder};
import('./prototype.js').then(()=>document.documentElement.dataset.realmBoot='ready').catch(err=>{
 document.documentElement.dataset.realmBoot='error';
 document.getElementById('local-zoe-status').textContent='Could not start Realm World: '+err.message;
 console.error(err);
});
