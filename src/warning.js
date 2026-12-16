const ForMeta = [
	"lang",
	"title",
	"desc",
	"descText",
	"descColorDirect",
	"descColor",
	"attr",
	"indicator",
	"indicator_element",
	"countDef",
	"targetChara",
	"targetChara_element",
	"judgeMode"
]

function resetWarn(block) {
	if(block==undefined)return
    block.setWarningText(null)
    for (const reasonKey of WarnReasonList) {
      block.setDisabledReason(false,reasonKey)
    }
	forChild(block,resetWarn)
    resetWarn(block.getNextBlock())
}

function setWarn(block,reasonKey){
	setTimeout(()=>{
		block.setWarningText(Blockly.Msg["ucsl_warn_"+reasonKey],reasonKey)
	},0)
}
function setDisable(block,reasonKey){
	setTimeout(()=>{
		block.setDisabledReason(true,reasonKey)
	},0)
	setWarn(block,reasonKey)
}

function validateIf(block) {
	const stmts = [];
	let cur = block.getInputTargetBlock("contents");
	while (cur) {
		stmts.push(cur);
		cur = cur.getNextBlock();
	}

	// 既存の警告をリセット
	stmts.forEach(b => {
		b.setWarningText(null);
	});

	// If/ ClearIf の整合性検証
	const openIfStack = [];
	const valiableStack = [];
	for (let i = 0; i < stmts.length; i++) {
		const b = stmts[i];
		if (b.type === "if") {
/*			const valiable = b.getInputTargetBlock("valiable").type
			if (valiableStack.includes(valiable)&&b.getFieldValue("compare")=="=") {
				setTimeout(()=>b.setWarningText("同じ内部変数と複数回等価比較しています。","deplicateValiable"),0)
			}
			b.getFieldValue("compare")=="=" ? valiableStack.push(valiable) : ""*/
			openIfStack.push(b);
		} else if (b.type === "clearIf") {
			if (openIfStack.length === 0) {
				// 対応する If がない
				setDisable(b,WarnReason.noIf)
			} else {
				// すべてクリアしてスタックを空にする
				openIfStack.length = 0;
				valiableStack.length = 0
			}
		}
	}

	// 走査後に未解決の If が残っていれば警告
	if (openIfStack.length > 0) {
		openIfStack.forEach(b => setWarn(b,WarnReason.noClearIf))
	}
}
function validateMeta(block) {
	if(block==undefined)return
	if (!ForMeta.includes(block.type)&&block.type!="meta") {
		setDisable(block,WarnReason.notAllowedForMeta)
	}
	forChild(block,validateMeta)
	validateMeta(block.getNextBlock())
}
function metaInternal(block) {
	const needBlocks = {
		title: 0,
		desc: 0,
		attr: 0,
		indicator: 0,
	}
	let useLang = 0
	const first = block.getInputTargetBlock("contents")
	let cur = first
	while(cur){
		if (cur.type == "lang") {
			useLang = 1
			needBlocks.title = 1
			needBlocks.desc = 1
		}
		cur = cur.getNextBlock()
	}
	cur = first
	while(cur){
		switch (cur.type) {
			case "title":
				if(needBlocks.title)setDisable(cur,WarnReason.metaDeprecate)
				needBlocks.title = 1
				break;
			case "desc":
				needBlocks.desc = 1
				checkHasChild(cur)
				break;
			case "attr":
				if(needBlocks.attr)setDisable(cur,WarnReason.metaDeprecate)
				needBlocks.attr = 1
				break
			case "indicator":
				if(needBlocks.indicator)setDisable(cur,WarnReason.metaDeprecate)
				needBlocks.indicator = 1
				checkHasChild(cur)
				break
			case "targetChara":
				if(needBlocks.targetChara)setDisable(cur,WarnReason.metaDeprecate)
				needBlocks.targetChara = 1
				checkHasChild(cur)
				break
			case "countDef":
				if(needBlocks.countDef)setDisable(cur,WarnReason.metaDeprecate)
				needBlocks.countDef = 1
				break
			case "judgeMode":
				if(needBlocks.judgeMode)setDisable(cur,WarnReason.metaDeprecate)
				needBlocks.judgeMode = 1
				break

			default:
				break;
		}
		cur = cur.getNextBlock()
	}
}

function checkHasChild(block) {
	if(block==undefined)return
	if(!hasChild(block)){
		setWarn(block,WarnReason.sholdChild)
	}
}


function validateUnMeta(block) {
	if(block==undefined)return
	if (ForMeta.includes(block.type)) {
		setDisable(block,WarnReason.notAllowedOutMeta)
	}
	forChild(block,validateUnMeta)
	validateUnMeta(block.getNextBlock())
}

function forChild(block,func){
	if(block==undefined)return
	switch (block?.type) {
		case "meta":
		case "onStart":
		case "onFinish":
		case "onJudge":
		case "onTimer":
		case "lang":
		case "indicator":
		case "targetChara":
		case "functionNum":
			block.getInputTargetBlock("contents") != undefined ? func(block.getInputTargetBlock("contents")) : ""
			break;
		case "desc":
			block.getInputTargetBlock("desc") != undefined ? func(block.getInputTargetBlock("desc")) : ""
			break;
		case "descText":
			block.getInputTargetBlock("otherDescription") != undefined ? func(block.getInputTargetBlock("otherDescription")) : ""
			break;
		case "descColorDirect":
		case "descColor":
			block.getInputTargetBlock("description") != undefined ? func(block.getInputTargetBlock("description")) : ""
			block.getInputTargetBlock("otherDescription") != undefined ? func(block.getInputTargetBlock("otherDescription")) : ""
			break;
		case "indicator_element":
			block.getInputTargetBlock("otherIndicator") != undefined ? func(block.getInputTargetBlock("otherIndicator")) : ""
			break;
		case "targetChara_element":
			block.getInputTargetBlock("otherChara") != undefined ? func(block.getInputTargetBlock("otherChara")) : ""
			break;
		case "if":
			block.getInputTargetBlock("valiable") != undefined ? func(block.getInputTargetBlock("valiable")) : ""
			block.getInputTargetBlock("constant") != undefined ? func(block.getInputTargetBlock("constant")) : ""
			break;
		case "number":
		case "bool":
		case "judging":
		case "nc":
		case "nt":
			block.getInputTargetBlock("otherConst") != undefined ? func(block.getInputTargetBlock("otherConst")) : ""
			break;
		case "boostAddFunction":
		case "boostMulFunction":
		case "counterAddFunction":
		case "counterSetFunction":
			block.getInputTargetBlock("num") != undefined ? func(block.getInputTargetBlock("num")) : ""
			break;
		case "calculate":
			block.getInputTargetBlock("num1") != undefined ? func(block.getInputTargetBlock("num1")) : ""
			block.getInputTargetBlock("num2") != undefined ? func(block.getInputTargetBlock("num2")) : ""
			break;
	}
}

function hasChild(block){
	if(block==undefined)return
	switch (block?.type) {
		case "meta":
		case "onStart":
		case "onFinish":
		case "onJudge":
		case "onTimer":
		case "lang":
		case "indicator":
		case "targetChara":
		case "functionNum":
			return block.getInputTargetBlock("contents") != undefined
		case "desc":
			return block.getInputTargetBlock("desc") != undefined
		case "descText":
			return block.getInputTargetBlock("otherDescription") != undefined
		case "descColorDirect":
		case "descColor":
			return block.getInputTargetBlock("description") != undefined
			&& block.getInputTargetBlock("otherDescription") != undefined
		case "indicator_element":
			return block.getInputTargetBlock("otherIndicator") != undefined
		case "targetChara_element":
			return block.getInputTargetBlock("otherChara") != undefined
		case "if":
			return block.getInputTargetBlock("valiable") != undefined
			&& block.getInputTargetBlock("constant") != undefined
		case "number":
		case "bool":
		case "judging":
		case "nc":
		case "nt":
			return block.getInputTargetBlock("otherConst") != undefined
		case "boostAddFunction":
		case "boostMulFunction":
		case "counterAddFunction":
		case "counterSetFunction":
			return block.getInputTargetBlock("num") != undefined
		case "calculate":
			return block.getInputTargetBlock("num1") != undefined
			&& block.getInputTargetBlock("num2") != undefined
	}
}

function toDisable(block) {
	if (block == undefined)return
	setDisable(block,WarnReason.outOfStructure)
	forChild(block,toDisable)
	toDisable(block.getNextBlock())
}

function generalValidate(blocks) {
	Blockly.Events.disable()
	let meta = 0
	let onStart = 0
	let onFinish = 0
	let onJudge = 0
	let onTimer = 0
	for (const block of blocks) {
		switch (block.type) {
			case "meta":
				if(meta)setDisable(block,WarnReason.structureDeprecate)
				meta = 1
				break;
			case "onStart":
				if(onStart)setDisable(block,WarnReason.structureDeprecate)
				onStart = 1
				break;
			case "onFinish":
				if(onFinish)setDisable(block,WarnReason.structureDeprecate)
				onFinish = 1
				break;
			case "onJudge":
				if(onJudge)setDisable(block,WarnReason.structureDeprecate)
				onJudge = 1
				break;
			case "onTimer":
				if(onTimer)setDisable(block,WarnReason.structureDeprecate)
				onTimer = 1
				break;
			default:
				break;
		}
	}
	Blockly.Events.enable()
}

var validateContents = {
	meta: [validateMeta,metaInternal],
	onStart: [validateUnMeta,validateIf],
	onFinish: [validateUnMeta,validateIf],
	onJudge: [validateUnMeta,validateIf],
	onTimer: [validateUnMeta,validateIf],
	Other: [toDisable]
}	

var WarnReason = {
	noIf: "noIf",
	noClearIf: "noClearIf",
	notAllowedForMeta: "notAllowedForMeta",
	notAllowedOutMeta: "notAllowedOutMeta",
	outOfStructure: "outOfStructure",
	structureDeprecate: "structureDeprecate",
	metaDeprecate: "metaDeprecate",
	sholdChild: "shouldChild"
}

var WarnReasonList = Object.values(WarnReason)