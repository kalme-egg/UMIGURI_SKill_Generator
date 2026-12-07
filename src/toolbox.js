const NormalSep = {kind: 'sep',gap: 24}
const SmallSep = {kind: 'sep',gap: 12}
const LargeSep = {kind: 'sep',gap: 36}

const toolbox = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: '構造文',
      colour: 285,
      contents: [
        {
          kind: 'block',
          type: 'meta'
        },
        {
          kind: 'block',
          type: 'onStart'
        },
        SmallSep,
        {
          kind: 'block',
          type: 'onFinish'
        },
        {
          kind: 'block',
          type: 'onJudge'
        },
        {
          kind: 'block',
          type: 'onTimer'
        },
      ]
    },
    {
      kind: 'category',
      name: "メタデータ設定",
      colour: 225,
      contents: [
        {
          kind: "block",
          type: "lang"
        },
        {
          kind: "block",
          type: "title"
        },
        {
          kind: "block",
          type: "desc"
        },
        SmallSep,
        {
          kind: "block",
          type: "descText"
        },
        {
          kind: "block",
          type: "descColorDirect"
        },
        SmallSep,
        {
          kind: "block",
          type: "descColor"
        },
        LargeSep,
        {
          kind: "block",
          type: "attr"
        },
        {
          kind: "block",
          type: "indicator"
        },
        SmallSep,
        {
          kind: "block",
          type: "indicator_element"
        },
        LargeSep,
        {
          kind: "block",
          type: "countDef"
        },
        LargeSep,
        {
          kind: "block",
          type: "targetChara"
        },
        SmallSep,
        {
          kind: "block",
          type: "targetChara_element"
        },
        LargeSep,
        {
          kind: "block",
          type: "judgeMode"
        },
      ]
    },
    {
      kind: 'category',
      name: 'ゲーム操作',
      colour: 100,
      contents: [
        {
          kind: "block",
          type: "boostAdd"
        },
        SmallSep,
        {
          kind: "block",
          type: "boostMul"
        },
        {
          kind: "block",
          type: "boostNone"
        },
        {
          kind: "block",
          type: "counterAdd"
        },
        SmallSep,
        {
          kind: "block",
          type: "counterSet"
        },
        LargeSep,
        {
          kind: "block",
          type: "kill"
        },
      ]
    },
    {
      kind: 'category',
      name: '条件分岐',
      colour: 360,
      contents: [
        {
          kind: "block",
          type: "if"
        },
        {
          kind: "block",
          type: "clearIf"
        }
      ]
    },
    {
      kind: 'sep',
    },
    {
      kind: 'category',
      name: '変数',
      colour: 50,
      contents: [
        {
          kind: "block",
          type: "noteCat"
        },
        SmallSep,
        {
          kind: "block",
          type: "noteType"
        },
        {
          kind: "block",
          type: "counter"
        },
        {
          kind: "block",
          type: "answer"
        },
        {
          kind: "block",
          type: "random"
        },
        {
          kind: "block",
          type: "gauge"
        },
        SmallSep,
        {
          kind: "block",
          type: "gaugeRaw"
        },
        {
          kind: "block",
          type: "prog"
        },
        SmallSep,
        {
          kind: "block",
          type: "progTime"
        },
        {
          kind: "block",
          type: "judgeCount"
        },
        {
          kind: "block",
          type: "combo"
        },
        SmallSep,
        {
          kind: "block",
          type: "comboMod"
        },
        {
          kind: "block",
          type: "score"
        },
        SmallSep,
        {
          kind: "block",
          type: "border"
        },
        SmallSep,
        {
          kind: "block",
          type: "achieve"
        },
        {
          kind: "block",
          type: "successAny"
        },
        LargeSep,
        {
          kind: "block",
          type: "ext"
        }
      ]
    },
    {
      kind: 'category',
      name: '定数',
      colour: 170,
      contents: [
        {
          kind: "block",
          type: "number"
        },
        {
          kind: "block",
          type: "bool"
        },
        {
          kind: "block",
          type: "judging"
        },
        {
          kind: "block",
          type: "nc"
        },
        SmallSep,
        {
          kind: "block",
          type: "nt"
        }
      ]
    },
    {
      kind: 'sep',
    },
    {
      kind: "category",
      name: "ツール",
      colour: 135,
      contents: [
        {
          kind: "block",
          type: "comment"
        },
        {
          kind: "block",
          type: "commentOut"
        }
      ]
    },
    {
      kind: 'sep',
    },
    {
      kind: "category",
      name: "関数",
      colour: "#000000",
      contents: [
        {
          kind: "block",
          type: "functionNum"
        },
        SmallSep,
        {
          kind: "block",
          type: "variable"
        },
        LargeSep,
        {
          kind: "block",
          type: "boostAddFunction"
        },
        SmallSep,
        {
          kind: "block",
          type: "boostMulFunction"
        },
        SmallSep,
        {
          kind: "block",
          type: "counterAddFunction"
        },
        SmallSep,
        {
          kind: "block",
          type: "counterSetFunction"
        },
        LargeSep,
        {
          kind: "block",
          type: "calculate"
        },
      ]
    }
  ],
};
