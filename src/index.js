Blockly.common.defineBlocks(blocks);

function colorDirectValidater(newValue) {
  if (newValue.match(/^([0-9a-f]{3}|[0-9a-f]{6})$/)) {
	return newValue;
  }
  return null
};
Blockly.Extensions.register("colorDirectValidater",function(){this.getField("color").setValidator(colorDirectValidater)})

const codeDiv = document.getElementById('generatedCode').firstChild;
const blocklyDiv = document.getElementById('blocklyDiv');
const ws = Blockly.inject(blocklyDiv, {
  toolbox: toolbox,
  zoom: {
	controls: true,
    wheel: true,
    startScale: 1.0,
    maxScale: 3,
    minScale: 0.3,
    scaleSpeed: 1.2,
  }
});

const runCode = () => {
  setTimeout(() => {
  const code = ucslGenerator.call(ws);
  codeDiv.innerText = code;
  }, 5);
};

// Load the initial state from storage and run the code.
Blockly.Events.setRecordUndo(false)
Blockly.ShortcutRegistry.registry.unregister("undo");
Blockly.ShortcutRegistry.registry.unregister("redo");
load(ws,useSaveSlot);
validate()
runCode();

// Every time the workspace changes state, save the changes to storage.
ws.addChangeListener((e) => {
  if (e.isUiEvent) return;
  save(ws,0,"一時ファイル");
  reloadSaveSlot()
});

var shouldNotFollowEvent = false
ws.addChangeListener((e) => {
  if (
	e.isUiEvent ||
	e.type == Blockly.Events.FINISHED_LOADING ||
	ws.isDragging()||shouldNotFollowEvent
  ) {
//    e.setRecordUndo(false)
	  return;
  }
  if (e.type == Blockly.Events.BLOCK_CHANGE){
//    e.setRecordUndo(e.getRecordUndo())
  }
  
  let runWillEnd = undefined
  clearTimeout(runWillEnd)
  runWillEnd = setTimeout(()=>{
    validate()
    runCode();
  }, 50)
});

function ucslDownload() {
  const content = ucslGenerator.call(ws,{enableAdvanced: true});
  console.log(content)
  const blob = new Blob([content], { "type" : "text/plaintext" });
          
  const a_element = document.getElementById("download_a")
  a_element.download = document.getElementById("file_name").value + document.getElementById("file_name_reserved").value
  a_element.href = window.URL.createObjectURL(blob);
}

function blockDownload() {
  useSaveSlot = Number(slotSelection.value)
  const content = save(ws,useSaveSlot,document.getElementById("file_name").value)
  const blob = new Blob([content], { "type" : "application/json" });
          
  const a_element = document.getElementById("download_block")
  a_element.download = document.getElementById("file_name").value + "_block.json"
  a_element.href = window.URL.createObjectURL(blob);
}

document.getElementById("upload_block").addEventListener("click",()=>{document.getElementById("upload").click()})

document.getElementById("upload").addEventListener("change",blockUpload)
function blockUpload() {
  try{
    const file = this.files[0]
    if(file.type != "application/json") return
    if(file.text && window.confirm("保存されていないブロックは失われます。\nデータを読み込み、置き換えて良いですか?\n(ファイル名は引き継ぎます。)"))
      file.text().then((text)=>{
    loadDirect(ws,text)
    reloadSaveSlot()
    validate()
    runCode()
    save(ws,0,"一時ファイル");
  })
  }catch(e){if(e.name != "TypeError")throw e}
}

const slotSelection = document.getElementById("saveSlot")
function reloadSaveSlot() {
  while(slotSelection.hasChildNodes())slotSelection.firstChild.remove()
  for (let i = 0; i <= saveSlotNum; i++) {
    slotSelection.appendChild(new Option(`${Blockly.Msg.ucsl_HTML_slot}${i}:${getFileName(i)} ${getMaked(i) ? new Date(getMaked(i)).toLocaleDateString() : "未セーブ"}`,i))  
  }
  slotSelection.value = useSaveSlot
}

reloadSaveSlot()

const saveDevice = () => {useSaveSlot = Number(slotSelection.value);if(window.confirm("セーブスロットのファイル名などが書き換わります。\nセーブスロットにセーブして良いですか?"))save(ws,useSaveSlot,document.getElementById("file_name").value);reloadSaveSlot();
    validate();runCode();}
const loadDevice = () => {useSaveSlot = Number(slotSelection.value);if(window.confirm("保存されていないブロックは失われます。\nデータを読み込み、置き換えて良いですか?"))load(ws,useSaveSlot);reloadSaveSlot();
    validate();runCode()}

const slotReset = () => {useSaveSlot = Number(slotSelection.value);if(window.confirm("データは失われます。\nデータを削除して良いですか?\n(配置済みのブロックは消えません。)"))reset(useSaveSlot);reloadSaveSlot();
    validate();runCode()}

function validate(){
  shouldNotFollowEvent = true
  const blocks = ws.getTopBlocks(true)
  for (const block of blocks) {
    resetWarn(block)
  }
  for (const block of blocks) {
      for (const validate of getValidate(block)) {
        validate(block)
      }
  }
  generalValidate(blocks)
  setTimeout(()=>shouldNotFollowEvent = false,10)
}

function getValidate(block){
  return validateContents[block.type] ?? validateContents.Other
}