
const $=id=>document.getElementById(id);
const charKey='dngCharacterConfig';
function config(){return{name:$('charName').value,type:$('charType').value,style:$('charStyle').value,skin:$('skin').value,hair:$('hair').value,outfit:$('outfit').value,gear:$('gear').value,engineTargets:['Unity','Godot'],format:'JSON configuration'};}
function update(){const c=config();$('charTitle').textContent=c.name;$('headShape').style.background=c.skin;$('torsoShape').style.background=c.outfit;$('torsoShape').style.setProperty('--outfit',c.outfit);$('characterStage').dataset.style=c.style;$('characterStage').dataset.gear=c.gear;$('characterStage').dataset.hair=c.hair;}
['charName','charType','charStyle','skin','hair','outfit','gear'].forEach(id=>$(id).addEventListener('input',update));
$('charPhoto').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{$('characterStage').style.backgroundImage=`linear-gradient(#08172a55,#08172a55),url("${r.result}")`;$('characterStage').style.backgroundSize='cover';$('characterStage').style.backgroundPosition='center';};r.readAsDataURL(f);});
function save(){const c=config();localStorage.setItem(charKey,JSON.stringify(c));return c;}
function download(c){const blob=new Blob([JSON.stringify({app:'DNG CHARACTER AI',kind:'character-concept',...c,notice:'Configuration de concept uniquement : ce fichier ne contient pas de maillage 3D.'},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='dng-character-config.json';a.click();URL.revokeObjectURL(a.href);}
$('saveCharacter').onclick=()=>download(save());$('exportChar').onclick=()=>download(save());
$('resetChar').onclick=()=>{localStorage.removeItem(charKey);location.reload();};
update();
