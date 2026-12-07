let storageKey = 'umiguri_skill_generator_';
var storageMasterKey = "umiguri_skill_generator_master"
var saveSlotNum = 16;
var useSaveSlot = 1;

const initData = {
  ver: [1,0,0],
  maked: Date.now(),
  useSaveSlot: 1
}

let masterData = window.localStorage?.getItem(storageMasterKey);
if (!masterData) {
  window.localStorage?.setItem(storageMasterKey,JSON.stringify(initData))
  masterData = window.localStorage?.getItem(storageMasterKey)
}
useSaveSlot = JSON.parse(masterData).useSaveSlot ?? 1


function save (workspace,dataSlot,fileName) {
  changeUseSaveSlot(dataSlot)
  
  const data = JSON.stringify({
    blockData: Blockly.serialization.workspaces.save(workspace),
    ver: initData.ver,
    fileName: fileName,
    maked: Date.now()
  })
  window.localStorage?.setItem(storageKey+dataSlot, data);
  return data
};

function load (workspace,dataSlot) {
  changeUseSaveSlot(dataSlot)

  const data = window.localStorage?.getItem(storageKey+dataSlot);
  if (!data) { 
    Blockly.Events.disable();
    Blockly.serialization.workspaces.load({}, workspace, false);
    Blockly.Events.enable();
    document.getElementById("file_name").value = "New_skill"
  }

  const parsed = JSON.parse(data)
  if (parsed?.ver[0] == 1 && parsed?.maked <= Date?.now()) {
    Blockly.Events.disable();
    Blockly.serialization.workspaces.load(parsed.blockData, workspace, false);
    Blockly.Events.enable();
    document.getElementById("file_name").value = parsed.fileName == "一時ファイル" ? "New_skill" : parsed.fileName
  }
};

function loadDirect(workspace,data){
  const parsed = JSON.parse(data)
  if (parsed.ver[0] == 1 && parsed.maked <= Date.now()) {
    Blockly.Events.disable();
    Blockly.serialization.workspaces.load(parsed.blockData, workspace, false);
    Blockly.Events.enable();
    document.getElementById("file_name").value = parsed.fileName == "一時ファイル" ? "New_skill" : parsed.fileName
  }
}

function getFileName (dataSlot) {
  const data = window.localStorage?.getItem(storageKey+dataSlot);
  if (!data) return "";
  return JSON.parse(data).fileName
}

function getMaked (dataSlot) {
  const data = window.localStorage?.getItem(storageKey+dataSlot);
  if (!data) return false;
  return JSON.parse(data).maked
}

function changeUseSaveSlot(dataSlot) {
  const newMasterData = JSON.parse(masterData)
  newMasterData.useSaveSlot = dataSlot
  window.localStorage?.setItem(storageMasterKey,JSON.stringify(newMasterData))
  masterData = window.localStorage?.getItem(storageMasterKey)
}

function reset (dataSlot) {
  changeUseSaveSlot(dataSlot)
  window.localStorage?.removeItem(storageKey+dataSlot)
}