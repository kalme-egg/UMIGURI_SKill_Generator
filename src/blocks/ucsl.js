const blocks = Blockly.common.createBlockDefinitionsFromJsonArray([
{
  "type": "meta",
  "tooltip": Blockly.Msg.ucsl_meta_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_meta_message0,
  "message1": Blockly.Msg.ucsl_meta_message1,
  "args0": [
    {
      "type": "input_statement",
      "name": "contents"
    }
  ],
  "args1": [
    {
      "type": "field_number",
      "name": "version",
      "value": 1,
      "min": 0
    }
  ],
  "colour": 285,
  "inputsInline": false
},{
  "type": "onStart",
  "tooltip": Blockly.Msg.ucsl_onStart_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_onStart,
  "args0": [
    {
      "type": "input_statement",
      "name": "contents"
    }
  ],
  "colour": 285,
  "inputsInline": false
},{
  "type": "onFinish",
  "tooltip": Blockly.Msg.ucsl_onFinish_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_onFinish,
  "args0": [
    {
      "type": "input_statement",
      "name": "contents"
    }
  ],
  "colour": 285,
  "inputsInline": false
},{
  "type": "onJudge",
  "tooltip": Blockly.Msg.ucsl_onJudge_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_onJudge,
  "args0": [
    {
      "type": "input_statement",
      "name": "contents"
    }
  ],
  "colour": 285,
  "inputsInline": false
},{
  "type": "onTimer",
  "tooltip": Blockly.Msg.ucsl_onTimer_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_onTimer,
  "args0": [
    {
      "type": "input_statement",
      "name": "contents"
    }
  ],
  "colour": 285,
  "inputsInline": false
},

{
  "type": "lang",
  "tooltip": Blockly.Msg.ucsl_lang_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_lang,
  "args0": [
    {
      "type": "field_dropdown",
      "name": "lang",
      "options": [
		["日本語","ja"],
		["英語","en"],
	  ]
    },
    {
      "type": "input_statement",
      "name": "contents"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 225,
  "inputsInline": false
},{
  "type": "title",
  "tooltip": Blockly.Msg.ucsl_title_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_title,
  "args0": [
    {
      "type": "field_input",
      "name": "title",
      "text": "スキルジェネレータ"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 225,
  "inputsInline": false
},{
  "type": "desc",
  "tooltip": Blockly.Msg.ucsl_desc_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_desc,
  "args0": [
    {
      "type": "input_value",
      "name": "desc"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 225,
  "inputsInline": false
},{
  "type": "descText",
  "tooltip": Blockly.Msg.ucsl_descText_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_descText,
  "args0": [
    {
      "type": "field_input",
      "name": "desc",
      "text": "うにうにうにうに"
    },
    {
      "type": "input_value",
      "name": "otherDescription",
    }
  ],
  "output": null,
  "colour": 225,
  "inputsInline": false
},{
  "type": "descColorDirect",
  "tooltip": Blockly.Msg.ucsl_descColorDirect_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_descColorDirect,
  "args0": [
    {
      "type": "field_input",
      "name": "color",
	  "text": "0000ff"
    },
    {
      "type": "input_value",
      "name": "description",
    },
    {
      "type": "input_value",
      "name": "otherDescription"
    }
  ],
  "implicitAlign0": "RIGHT",
  "output": null,
  "colour": 225,
  "inputsInline": true,
  "extensions": ["colorDirectValidater"]
},{
  "type": "descColor",
  "tooltip": Blockly.Msg.ucsl_descColor_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_descColor,
  "args0": [
    {
      "type": "field_dropdown",
      "name": "color",
      "options": [
		["ブースト色","00f"],
		["ダメージ色","f00"],
		["カウント変動色","0da712"],
		["警告色","70f"],
		["JC判定色","bb0"],
		["JUSTICE判定色","e70"],
		["ATTACK判定色","0d0"],
		["MISS判定色","444"],
      ]
    },
    {
      "type": "input_value",
      "name": "description",
    },
    {
      "type": "input_value",
      "name": "otherDescription"
    }
  ],
  "output": null,
  "colour": 225,
  "inputsInline": true,
},{
  "type": "attr",
  "tooltip": Blockly.Msg.ucsl_attr_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_attr,
  "args0": [
    {
      "type": "field_dropdown",
      "name": "attribute",
      "options": [
		["MATCHING","Match"],
		["GUARD","Guard"],
		["SUPPORT","Support"],
		["NORMAL","BNormal"],
		["TARGET","BTarget"],
		["TECHNICAL","BTech"],
		["MANIAC","BManiac"],
		["HARD","DHard"],
		["ABSOLUTE","DAbs"],
		["CATASTROPHY","DCat"],
		["無し","None"],
      ]
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 225,
  "inputsInline": false
},{
  "type": "indicator",
  "tooltip": Blockly.Msg.ucsl_indicator_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_indicator,
  "args0": [
    {
      "type": "input_value",
      "name": "contents"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 225,
  "inputsInline": true
},{
  "type": "indicator_element",
  "tooltip": Blockly.Msg.ucsl_indicator_element_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_indicator_element,
  "args0": [
    {
      "type": "field_dropdown",
      "name": "indicator",
      "options": [
		["マッチング","INMatch"],
		["ガード","INGuard"],
		["サポート","INSupport"],
		["ブースト","INBoost"],
		["デンジャー","IDanger"],
		["危マッチング","IDMatch"],
		["危ガード","IDGuard"],
		["危サポート","IDSupport"],
		["危ブースト","IDBoost"],
      ]
    },
    {
      "type": "input_value",
      "name": "otherIndicator"
    }
  ],
  "output": null,
  "colour": 225,
  "inputsInline": false,
},{
  "type": "countDef",
  "tooltip": Blockly.Msg.ucsl_countDef_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_countDef,
  "args0": [
    {
      "type": "field_number",
      "name": "count",
      "value": 100,
      "min": 0
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 225,
  "inputsInline": false
},{
  "type": "targetChara",
  "tooltip": Blockly.Msg.ucsl_targetChara_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_targetChara,
  "args0": [
    {
      "type": "input_value",
      "name": "contents"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 225,
  "inputsInline": true
},{
  "type": "targetChara_element",
  "tooltip": Blockly.Msg.ucsl_targetChara_element_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_targetChara_element,
  "args0": [
    {
      "type": "field_input",
      "name": "chara",
      "text": "グループ/キャラID/トランスフォーム番号"
    },
    {
      "type": "input_value",
      "name": "otherChara"
    }
  ],
  "output": null,
  "colour": 225,
  "inputsInline": false
},{
  "type": "judgeMode",
  "tooltip": Blockly.Msg.ucsl_judgeMode_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_judgeMode,
  "args0": [
    {
      "type": "field_dropdown",
      "name": "mode",
      "options": [
		["通常","Normal"],
		["TAPを厳しくする","INGuard"],
		["TAPをより厳しくする","Hard2"],
		["TAPを極端に厳しくする","Hard3"],
		["AIR/AIR-HOLDをより厳しくする","HardAir"],
		["TAPとAIR/AIR-HOLDをより厳しくする","Hard2Air"],
      ]
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 225,
  "inputsInline": false,
},

{
  "type": "boostAdd",
  "tooltip": Blockly.Msg.ucsl_boostAdd_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_boostAdd,
  "args0": [
    {
      "type": "field_dropdown",
      "name": "indicator",
      "options": [
		["マッチング","INMatch"],
		["ガード","INGuard"],
		["サポート","INSupport"],
		["ブースト","INBoost"],
		["デンジャー","IDanger"],
		["危マッチング","IDMatch"],
		["危ガード","IDGuard"],
		["危サポート","IDSupport"],
		["危ブースト","IDBoost"],
      ]
    },
    {
      "type": "field_number",
      "name": "num",
      "value": 100
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 100,
  "inputsInline": true
},{
  "type": "boostMul",
  "tooltip": Blockly.Msg.ucsl_boostMul_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_boostMul,
  "args0": [
    {
      "type": "field_dropdown",
      "name": "indicator",
      "options": [
		["マッチング","INMatch"],
		["ガード","INGuard"],
		["サポート","INSupport"],
		["ブースト","INBoost"],
		["デンジャー","IDanger"],
		["危マッチング","IDMatch"],
		["危ガード","IDGuard"],
		["危サポート","IDSupport"],
		["危ブースト","IDBoost"],
      ]
    },
    {
      "type": "field_number",
      "name": "num",
      "value": 1.50
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 100,
  "inputsInline": true
},{
  "type": "boostNone",
  "tooltip": Blockly.Msg.ucsl_boostNone_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_boostNone,
  "args0": [
    {
      "type": "field_dropdown",
      "name": "indicator",
      "options": [
		["マッチング","INMatch"],
		["ガード","INGuard"],
		["サポート","INSupport"],
		["ブースト","INBoost"],
		["デンジャー","IDanger"],
		["危マッチング","IDMatch"],
		["危ガード","IDGuard"],
		["危サポート","IDSupport"],
		["危ブースト","IDBoost"],
      ]
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 100,
  "inputsInline": true
},{
  "type": "counterAdd",
  "tooltip": Blockly.Msg.ucsl_counterAdd_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_counterAdd,
  "args0": [
    {
      "type": "field_number",
      "name": "num",
      "value": 1
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 100,
  "inputsInline": true
},{
  "type": "counterSet",
  "tooltip": Blockly.Msg.ucsl_counterSet_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_counterSet,
  "args0": [
    {
      "type": "field_number",
      "name": "num",
      "value": 100
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 100,
  "inputsInline": true
},{
  "type": "kill",
  "tooltip": Blockly.Msg.ucsl_kill_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_kill,
  "args0": [
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 100,
  "inputsInline": true
},

{
  "type": "if",
  "tooltip": Blockly.Msg.ucsl_if_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_if,
  "args0": [
    {
      "type": "input_value",
      "name": "valiable"
    },
    {
      "type": "field_dropdown",
      "name": "compare",
	  "options": [
		["=","="],
		["!=","!="],
		[">",">"],
		[">=",">="],
		["<","<"],
		["<=","<="],
	  ]
    },
    {
      "type": "input_value",
      "name": "constant"
    },
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "inputsInline": true
},{
  "type": "clearIf",
  "tooltip": Blockly.Msg.ucsl_clearIf_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_clearIf,
  "args0": [
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "inputsInline": true
},

{
  "type": "noteCat",
  "tooltip": Blockly.Msg.ucsl_noteCat_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_noteCat,
  "args0": [
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "noteType",
  "tooltip": Blockly.Msg.ucsl_noteType_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_noteType,
  "args0": [
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "counter",
  "tooltip": Blockly.Msg.ucsl_counter_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_counter,
  "args0": [
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "answer",
  "tooltip": Blockly.Msg.ucsl_answer_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_answer,
  "args0": [
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "random",
  "tooltip": Blockly.Msg.ucsl_random_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_random,
  "args0": [
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "gauge",
  "tooltip": Blockly.Msg.ucsl_gauge_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_gauge,
  "args0": [
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "gaugeRaw",
  "tooltip": Blockly.Msg.ucsl_gaugeRaw_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_gaugeRaw,
  "args0": [
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "prog",
  "tooltip": Blockly.Msg.ucsl_prog_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_prog,
  "args0": [
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "progTime",
  "tooltip": Blockly.Msg.ucsl_progTime_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_progTime,
  "args0": [
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "judgeCount",
  "tooltip": Blockly.Msg.ucsl_judgeCount_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_judgeCount,
  "args0": [
	{
      "type": "field_dropdown",
      "name": "judge",
	  "options": [
		["MISS","M"],
		["ATTACK","A"],
		["JUSTICE","J"],
		["JUSTICE CRITICAL","JC"],
	  ]
	}
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "combo",
  "tooltip": Blockly.Msg.ucsl_combo_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_combo,
  "args0": [
	{
      "type": "field_dropdown",
      "name": "type",
	  "options": [
		["現在コンボ数","Combo"],
		["最大コンボ数","MaxCombo"],
	  ]
	}
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "comboMod",
  "tooltip": Blockly.Msg.ucsl_comboMod_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_comboMod,
  "args0": [
	{
      "type": "field_dropdown",
      "name": "type",
	  "options": [
		["現在コンボ数","Combo"],
		["最大コンボ数","MaxCombo"],
	  ]
	},
	{
      "type": "field_number",
      "name": "num",
      "value": 100,
      "precision": 1
	}
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "score",
  "tooltip": Blockly.Msg.ucsl_score_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_score,
  "args0": [
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "border",
  "tooltip": Blockly.Msg.ucsl_border_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_border,
  "args0": [
	{
      "type": "field_dropdown",
      "name": "type",
	  "options": [
		["SSS","SSS"],
		["SS","SS"],
		["S","S"],
	  ]
	}
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "achieve",
  "tooltip": Blockly.Msg.ucsl_achieve_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_achieve,
  "args0": [
	{
      "type": "field_dropdown",
      "name": "type",
	  "options": [
		["FULL COMBO","FullCombo"],
		["ALL JUSTICE","AllJustice"],
	  ]
	}
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "successAny",
  "tooltip": Blockly.Msg.ucsl_successAny_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_successAny,
  "args0": [
	{
      "type": "field_dropdown",
      "name": "type",
	  "options": [
		["TAP系ノーツ","CTap"],
		["HOLD系ノーツ","CHold"],
		["SLIDE系ノーツ","CSlide"],
		["AIR系ノーツ","CAir"],
		["FLICKノーツ","CFlick"],
		["TAP","Tap"],
		["ExTAP","ExTap"],
		["DAMAGE","Damage"],
		["HOLD始点","HoldB"],
		["ExHOLD始点","HoldX"],
		["HOLD中間判定","HoldS"],
		["HOLD終端","HoldE"],
		["SLIDE始点","SlideB"],
		["ExSLIDE始点","SlideX"],
		["SLIDE中間判定","SlideS"],
		["SLIDE中継点","SlideI"],
		["SLIDE終端","SlideE"],
		["振り上げ/振り下げAIR","Air"],
		["振り上げAIR","AirU"],
		["振り下げAIR","AirD"],
		["AIR-HOLD中間判定とAIR-ACTION","AirH"],
		["AIR-ACTION","AirA"],
		["AIR-HOLD中間判定","AirHI"],
		["AIR-CRUSH","AirC"],
		["FLICK","Flick"],
	  ]
	}
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},{
  "type": "ext",
  "tooltip": Blockly.Msg.ucsl_ext_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_ext,
  "args0": [
	{
      "type": "field_input",
      "name": "string",
      "text": "kalme."
	}
  ],
  "output": null,
  "colour": 50,
  "inputsInline": true
},

{
  "type": "number",
  "tooltip": Blockly.Msg.ucsl_number_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_number,
  "args0": [
	{
      "type": "field_number",
      "name": "num",
      "value": 10,
	},
	{
	  "type": "input_value",
	  "name": "otherConst"
	}
  ],
  "output": null,
  "colour": 170,
  "inputsInline": false
},{
  "type": "bool",
  "tooltip": Blockly.Msg.ucsl_bool_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_bool,
  "args0": [
	{
      "type": "field_dropdown",
      "name": "bool",
	  "options": [
		["○","True"],
		["✕","False"],
	  ]
	},
	{
	  "type": "input_value",
	  "name": "otherConst"
	}
  ],
  "output": null,
  "colour": 170,
  "inputsInline": false
},{
  "type": "judging",
  "tooltip": Blockly.Msg.ucsl_judging_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_judging,
  "args0": [
	{
      "type": "field_dropdown",
      "name": "judge",
	  "options": [
		["MISS","M"],
		["ATTACK","A"],
		["JUSTICE","J"],
		["JUSTICE CRITICAL","JC"],
	  ]
	},
	{
	  "type": "input_value",
	  "name": "otherConst"
	}
  ],
  "output": null,
  "colour": 170,
  "inputsInline": false
},{
  "type": "nc",
  "tooltip": Blockly.Msg.ucsl_nc_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_nc,
  "args0": [
	{
      "type": "field_dropdown",
      "name": "nc",
	  "options": [
		["TAP系ノーツ","CTap"],
		["HOLD系ノーツ","CHold"],
		["SLIDE系ノーツ","CSlide"],
		["AIR系ノーツ","CAir"],
		["FLICKノーツ","CFlick"],
	  ]
	},
	{
	  "type": "input_value",
	  "name": "otherConst"
	}
  ],
  "output": null,
  "colour": 170,
  "inputsInline": false
},{
  "type": "nt",
  "tooltip": Blockly.Msg.ucsl_nt_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_nt,
  "args0": [
	{
      "type": "field_dropdown",
      "name": "nt",
	  "options": [
		["TAP","Tap"],
		["ExTAP","ExTap"],
		["DAMAGE","Damage"],
		["HOLD始点","HoldB"],
		["ExHOLD始点","HoldX"],
		["HOLD中間判定","HoldS"],
		["HOLD終端","HoldE"],
		["SLIDE始点","SlideB"],
		["ExSLIDE始点","SlideX"],
		["SLIDE中間判定","SlideS"],
		["SLIDE中継点","SlideI"],
		["SLIDE終端","SlideE"],
		["AIR","Air"],
		["振り上げAIR","AirU"],
		["振り下げAIR","AirD"],
		["AIR-HOLD中間判定とAIR-ACTION","AirH"],
		["AIR-ACTION","AirA"],
		["AIR-HOLD中間判定","AirHI"],
		["AIR-CRUSH","AirC"],
		["FLICK","Flick"],
	  ]
	},
	{
	  "type": "input_value",
	  "name": "otherConst"
	}
  ],
  "output": null,
  "colour": 170,
  "inputsInline": false
},

{
  "type": "comment",
  "tooltip": Blockly.Msg.ucsl_comment_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_comment,
  "args0": [
	{
      "type": "field_input",
      "name": "string",
      "text": "コメント"
	}
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 135,
  "inputsInline": true
},{
  "type": "commentOut",
  "tooltip": Blockly.Msg.ucsl_commentOut_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_commentOut,
  "args0": [
	{
      "type": "field_input",
      "name": "string",
      "text": "コメントアウト"
	},
    {
      "type": "input_statement",
      "name": "contents"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 135,
  "inputsInline": false
},



{
  "type": "functionNum",
  "tooltip": Blockly.Msg.ucsl_functionNum_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_functionNum_message0,
  "message1": Blockly.Msg.ucsl_functionNum_message1,
  "args1": [
	{
      "type": "field_dropdown",
      "name": "var",
	  "options": [
      ["A","A"],
      ["B","B"],
      ["C","C"],
      ["D","D"],
      ["E","E"],
      ["F","F"],
      ["G","G"],
      ["H","H"],
      ["I","I"],
      ["J","J"],
      ["K","K"],
      ["L","L"],
      ["M","M"],
      ["N","N"],
      ["O","O"],
      ["P","P"],
      ["Q","Q"],
      ["R","R"],
      ["S","S"],
      ["T","T"],
      ["Y","Y"],
      ["V","V"],
      ["W","W"],
      ["X","X"],
      ["Y","Y"],
      ["Z","Z"],
	  ]
	},
    {
      "type": "field_number",
      "name": "origin",
      "value": 1
    },
    {
      "type": "field_number",
      "name": "limit",
      "value": 100
    },
    {
      "type": "field_number",
      "name": "step",
      "value": 10
    }
  ],
  "message2": "%1",
  "args2": [
    {
      "type": "input_statement",
      "name": "contents"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": "#000000",
  "inputsInline": false
},
{
  "type": "variable",
  "tooltip": Blockly.Msg.ucsl_variable_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_variable,
  "args0": [
	{
      "type": "field_dropdown",
      "name": "var",
	  "options": [
      ["A","A"],
      ["B","B"],
      ["C","C"],
      ["D","D"],
      ["E","E"],
      ["F","F"],
      ["G","G"],
      ["H","H"],
      ["I","I"],
      ["J","J"],
      ["K","K"],
      ["L","L"],
      ["M","M"],
      ["N","N"],
      ["O","O"],
      ["P","P"],
      ["Q","Q"],
      ["R","R"],
      ["S","S"],
      ["T","T"],
      ["Y","Y"],
      ["V","V"],
      ["W","W"],
      ["X","X"],
      ["Y","Y"],
      ["Z","Z"],
	  ]
	}
  ],
  "output": null,
  "colour": "#000000",
  "inputsInline": false
},{
  "type": "boostAddFunction",
  "tooltip": Blockly.Msg.ucsl_boostAddFunction_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_boostAddFunction,
  "args0": [
    {
      "type": "field_dropdown",
      "name": "indicator",
      "options": [
		["マッチング","INMatch"],
		["ガード","INGuard"],
		["サポート","INSupport"],
		["ブースト","INBoost"],
		["デンジャー","IDanger"],
		["危マッチング","IDMatch"],
		["危ガード","IDGuard"],
		["危サポート","IDSupport"],
		["危ブースト","IDBoost"],
      ]
    },
    {
      "type": "input_value",
      "name": "num",
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": "#000000",
  "inputsInline": true
},{
  "type": "boostMulFunction",
  "tooltip": Blockly.Msg.ucsl_boostMulFunction_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_boostMulFunction,
  "args0": [
    {
      "type": "field_dropdown",
      "name": "indicator",
      "options": [
		["マッチング","INMatch"],
		["ガード","INGuard"],
		["サポート","INSupport"],
		["ブースト","INBoost"],
		["デンジャー","IDanger"],
		["危マッチング","IDMatch"],
		["危ガード","IDGuard"],
		["危サポート","IDSupport"],
		["危ブースト","IDBoost"],
      ]
    },
    {
      "type": "input_value",
      "name": "num",
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": "#000000",
  "inputsInline": true
},{
  "type": "counterAddFunction",
  "tooltip": Blockly.Msg.ucsl_counterAddFunction_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_counterAddFunction,
  "args0": [
    {
      "type": "input_value",
      "name": "num",
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": "#000000",
  "inputsInline": true
},{
  "type": "counterSetFunction",
  "tooltip": Blockly.Msg.ucsl_counterSetFunction_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_counterSetFunction,
  "args0": [
    {
      "type": "input_value",
      "name": "num",
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": "#000000",
  "inputsInline": true
},{
  "type": "calculate",
  "tooltip": Blockly.Msg.ucsl_calculate_tooltip,
  "helpUrl": "",
  "message0": Blockly.Msg.ucsl_calculate,
  "args0": [
	{
      "type": "input_value",
  	  "name": "num1"
  },
    {
      "type": "field_dropdown",
      "name": "operand",
      "options": [
		["+","+"],
		["-","-"],
		["*","*"],
		["/","/"],
		["mod","%"],
      ]
    },
	{
	  "type": "input_value",
	  "name": "num2"
	}
  ],
  "output": null,
  "colour": "#000000",
  "inputsInline": true
}




]);
