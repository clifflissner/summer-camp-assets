// Camp work station: a raised central board and low return wings, enclosing
// the activity space behind the boards for the Realm World interpretation.
export function poultryStation(T,{group,W,D,box,mesh,white}){
 const wall=white?'#edece0':'#c1a078',wing=white?'#dddcd0':'#af8964';
 const frame=white?'#f5f1e2':'#8f6a4d',roof=white?'#777e78':'#756659';
 const W1=W*.62, F=D/2, a=W1/2, high=2.30, low=1.58, ridge=2.70, back=-F+.08;
 const B=(w,h,d,c,x,y,z,name)=>{const o=box(w,h,d,c,x,y,z,group);if(name)o.name=name;return o;};
 B(W1,high,.17,wall,0,high/2,F-.10,'Poultry raised central plank screen');
 B(W1*.52,.35,.16,wall,0,high+.175,F-.10,'Poultry stepped central crown');
 for(const s of [-1,1]){
  const mid=s*(a+W/2)/2;
  B(W/2-a,low,.17,wing,mid,low/2,F-.10,'Poultry low return wing');
  B(W/2-a+.04,.095,.22,frame,mid,low-.025,F-.10);
  B(.16,low,.18,frame,s*(W/2-.08),low/2,F-.08);
  B(.16,high,.17,frame,s*(a-.04),high/2,F-.09);
  B(.16,low,D-.25,wing,s*(W/2-.08),low/2,-.05,'Poultry enclosed return wall');
  B(.095,.80,D-.27,wall,s*(a-.05),low+.40,-.16,'Poultry upper center wall');
  B(W/2-a+.075,.10,D-.13,roof,mid,low+.025,-.04,'Poultry low wing cap');
  B(W/2-a+.10,low,.16,wing,mid,low/2,back,'Poultry enclosing low rear wing');
  for(let z=-F+.28;z<F-.32;z+=.27)B(.02,low-.08,.013,frame,s*(W/2+.008),low/2,z);
 }
 B(W1,2.37,.16,wing,0,1.185,back,'Poultry enclosed back wall');
 B(W1,2.37,.16,wing,0,1.185,F-.23,'Poultry enclosed inner front wall');
 B(W1+.12,.12,D-.24,roof,0,2.42,-.16,'Poultry shallow roof behind stepped screen');
 B(W1*.52+.06,.075,.217,frame,0,high+.34,F-.08);
 for(let x=-a+.19;x<a-.10;x+=.25)B(.012,high-.08,.018,white?'#d6d5cb':'#a78665',x,high/2,F-.005);
 const doorX=W*.08;
 B(.91,1.65,.055,frame,doorX,.83,-F-.02,'Poultry rear access door');
 B(.74,1.49,.036,white?'#c5c5b7':'#82654e',doorX,.82,-F-.045);
 B(.058,.058,.057,'#493d32',doorX-.24,.82,-F-.069);
 const badgeZ=F+.005, badgeY=ridge+.39;
 for(const s of [-1,1]){
  const x=s*W1*.36;
  B(.063,.84,.068,'#927359',x,badgeY-.32,badgeZ-.054,'Poultry marker upright');
  const face=mesh(new T.CylinderGeometry(.205,.205,.048,16),s===-1?'#eee6d1':'#c5a17a',x,badgeY,badgeZ,group);
  face.rotation.x=Math.PI/2;face.name='Poultry pale round board marker';
  if(s===1)for(const tilt of [-1,1])B(.080,.43,.045,'#b48f6a',x,badgeY,badgeZ+.037,'Poultry crossed wood slat').rotation.z=tilt*Math.PI/4;
 }
}
