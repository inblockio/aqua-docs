(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,1819,a=>{"use strict";var b=a.i(318769),c=a.i(419882),d=a.i(787198),e=a.i(122699),f=a.i(449266),g=a.i(531849);a.i(822315),a.i(424154);let h=new g.default,i={},j={},k={},l=async function(a,b,c,d,g,h,i){let j=c.select(`[id="${b}"]`).insert("g").attr("class","nodes"),l=Object.keys(a);return await Promise.all(l.map(async function(b){let c,i,l=a[b],m="default";l.classes.length>0&&(m=l.classes.join(" ")),m+=" flowchart-label";let n=(0,f.k)(l.styles),o=void 0!==l.text?l.text:l.id,p={width:0,height:0},q=[{id:l.id+"-west",layoutOptions:{"port.side":"WEST"}},{id:l.id+"-east",layoutOptions:{"port.side":"EAST"}},{id:l.id+"-south",layoutOptions:{"port.side":"SOUTH"}},{id:l.id+"-north",layoutOptions:{"port.side":"NORTH"}}],r=0,s="",t={};switch(l.type){case"round":r=5,s="rect";break;case"square":case"group":default:s="rect";break;case"diamond":s="question",t={portConstraints:"FIXED_SIDE"};break;case"hexagon":s="hexagon";break;case"odd":case"odd_right":s="rect_left_inv_arrow";break;case"lean_right":s="lean_right";break;case"lean_left":s="lean_left";break;case"trapezoid":s="trapezoid";break;case"inv_trapezoid":s="inv_trapezoid";break;case"circle":s="circle";break;case"ellipse":s="ellipse";break;case"stadium":s="stadium";break;case"subroutine":s="subroutine";break;case"cylinder":s="cylinder";break;case"doublecircle":s="doublecircle"}let u={labelStyle:n.labelStyle,shape:s,labelText:o,labelType:l.labelType,rx:r,ry:r,class:m,style:n.style,id:l.id,link:l.link,linkTarget:l.linkTarget,tooltip:g.db.getTooltip(l.id)||"",domId:g.db.lookUpDomId(l.id),haveCallback:l.haveCallback,width:"group"===l.type?500:void 0,dir:l.dir,type:l.type,props:l.props,padding:(0,f.F)().flowchart.padding};if("group"!==u.type)c=(i=await (0,e.e)(j,u,l.dir)).node().getBBox();else{d.createElementNS("http://www.w3.org/2000/svg","text");let{shapeSvg:a,bbox:b}=await (0,e.l)(j,u,void 0,!0);p.width=b.width,p.wrappingWidth=(0,f.F)().flowchart.wrappingWidth,p.height=b.height,p.labelNode=a.node(),u.labelData=p}let v={id:l.id,ports:"diamond"===l.type?q:[],layoutOptions:t,labelText:o,labelData:p,domId:g.db.lookUpDomId(l.id),width:null==c?void 0:c.width,height:null==c?void 0:c.height,type:l.type,el:i,parent:h.parentById[l.id]};k[u.id]=v})),i},m=(a,b,c)=>{let d={TB:{in:{north:"north"},out:{south:"west",west:"east",east:"south"}},LR:{in:{west:"west"},out:{east:"south",south:"north",north:"east"}},RL:{in:{east:"east"},out:{west:"north",north:"south",south:"west"}},BT:{in:{south:"south"},out:{north:"east",east:"west",west:"north"}}};return d.TD=d.TB,d[c][b][a]},n=(a,b,c)=>{if(f.l.info("getNextPort",{node:a,edgeDirection:b,graphDirection:c}),!i[a])switch(c){case"TB":case"TD":i[a]={inPosition:"north",outPosition:"south"};break;case"BT":i[a]={inPosition:"south",outPosition:"north"};break;case"RL":i[a]={inPosition:"east",outPosition:"west"};break;case"LR":i[a]={inPosition:"west",outPosition:"east"}}let d="in"===b?i[a].inPosition:i[a].outPosition;return"in"===b?i[a].inPosition=m(i[a].inPosition,b,c):i[a].outPosition=m(i[a].outPosition,b,c),d},o=function(a,b,c,g){let h,i;f.l.info("abc78 edges = ",a);let l=g.insert("g").attr("class","edgeLabels"),m={},o=b.db.getDirection();if(void 0!==a.defaultStyle){let b=(0,f.k)(a.defaultStyle);h=b.style,i=b.labelStyle}return a.forEach(function(b){let g,p,q,r,s,t,u="L-"+b.start+"-"+b.end;void 0===m[u]?m[u]=0:m[u]++,f.l.info("abc78 new entry",u,m[u]);let v=u+"-"+m[u];f.l.info("abc78 new link id to be used is",u,v,m[u]);let w="LS-"+b.start,x="LE-"+b.end,y={style:"",labelStyle:""};switch(y.minlen=b.length||1,"arrow_open"===b.type?y.arrowhead="none":y.arrowhead="normal",y.arrowTypeStart="arrow_open",y.arrowTypeEnd="arrow_open",b.type){case"double_arrow_cross":y.arrowTypeStart="arrow_cross";case"arrow_cross":y.arrowTypeEnd="arrow_cross";break;case"double_arrow_point":y.arrowTypeStart="arrow_point";case"arrow_point":y.arrowTypeEnd="arrow_point";break;case"double_arrow_circle":y.arrowTypeStart="arrow_circle";case"arrow_circle":y.arrowTypeEnd="arrow_circle"}let z="",A="";switch(b.stroke){case"normal":z="fill:none;",void 0!==h&&(z=h),void 0!==i&&(A=i),y.thickness="normal",y.pattern="solid";break;case"dotted":y.thickness="normal",y.pattern="dotted",y.style="fill:none;stroke-width:2px;stroke-dasharray:3;";break;case"thick":y.thickness="thick",y.pattern="solid",y.style="stroke-width: 3.5px;fill:none;"}if(void 0!==b.style){let a=(0,f.k)(b.style);z=a.style,A=a.labelStyle}y.style=y.style+=z,y.labelStyle=y.labelStyle+=A,void 0!==b.interpolate?y.curve=(0,f.n)(b.interpolate,d.t):void 0!==a.defaultInterpolate?y.curve=(0,f.n)(a.defaultInterpolate,d.t):y.curve=(0,f.n)(j.curve,d.t),void 0===b.text?void 0!==b.style&&(y.arrowheadStyle="fill: #333"):(y.arrowheadStyle="fill: #333",y.labelpos="c"),y.labelType=b.labelType,y.label=b.text.replace(f.e.lineBreakRegex,"\n"),void 0===b.style&&(y.style=y.style||"stroke: #333; stroke-width: 1.5px;fill:none;"),y.labelStyle=y.labelStyle.replace("color:","fill:"),y.id=v,y.classes="flowchart-link "+w+" "+x;let B=(0,e.f)(l,y),{source:C,target:D,sourceId:E,targetId:F}=(g=b.start,p=b.end,q=g,r=p,s=k[g],t=k[p],s&&t?("diamond"===s.type&&(g=`${g}-${n(g,"out",o)}`),"diamond"===t.type&&(p=`${p}-${n(p,"in",o)}`),{source:g,target:p,sourceId:q,targetId:r}):{source:g,target:p});f.l.debug("abc78 source and target",C,D),c.edges.push({id:"e"+b.start+b.end,sources:[C],targets:[D],sourceId:E,targetId:F,labelEl:B,labels:[{width:y.width,height:y.height,orgWidth:y.width,orgHeight:y.height,text:y.label,layoutOptions:{"edgeLabels.inline":"true","edgeLabels.placement":"CENTER"}}],edgeData:y})}),c},p=function(a,b,c,d,f){let g="";d&&(g=(g=(g=window.location.protocol+"//"+window.location.host+window.location.pathname+window.location.search).replace(/\(/g,"\\(")).replace(/\)/g,"\\)")),(0,e.m)(a,b,g,f,c)},q=function(a){let b={parentById:{},childrenById:{}},c=a.getSubGraphs();return f.l.info("Subgraphs - ",c),c.forEach(function(a){a.nodes.forEach(function(c){b.parentById[c]=a.id,void 0===b.childrenById[a.id]&&(b.childrenById[a.id]=[]),b.childrenById[a.id].push(c)})}),c.forEach(function(a){a.id,void 0!==b.parentById[a.id]&&b.parentById[a.id]}),b},r=function(a,b,c){let d=((a,b,c)=>{let{parentById:d}=c,e=new Set,f=a;for(;f;){if(e.add(f),f===b)return f;f=d[f]}for(f=b;f;){if(e.has(f))return f;f=d[f]}return"root"})(a,b,c);if(void 0===d||"root"===d)return{x:0,y:0};let e=k[d].offset;return{x:e.posX,y:e.posY}},s=function(a,b,f,g,h,i){let j=r(b.sourceId,b.targetId,h),k=b.sections[0].startPoint,l=b.sections[0].endPoint,m=(b.sections[0].bendPoints?b.sections[0].bendPoints:[]).map(a=>[a.x+j.x,a.y+j.y]),n=[[k.x+j.x,k.y+j.y],...m,[l.x+j.x,l.y+j.y]],{x:o,y:q}=(0,e.k)(b.edgeData),s=(0,d.Y)().x(o).y(q).curve(d.t),t=a.insert("path").attr("d",s(n)).attr("class","path "+f.classes).attr("fill","none"),u=a.insert("g").attr("class","edgeLabel"),v=(0,c.W)(u.node().appendChild(b.labelEl)),w=v.node().firstChild.getBoundingClientRect();v.attr("width",w.width),v.attr("height",w.height),u.attr("transform",`translate(${b.labels[0].x+j.x}, ${b.labels[0].y+j.y})`),p(t,f,g.type,g.arrowMarkerAbsolute,i)},t=(a,b)=>{a.forEach(a=>{a.children||(a.children=[]);let c=b.childrenById[a.id];c&&c.forEach(b=>{a.children.push(k[b])}),t(a.children,b)})},u=(a,b,c,d,e,g,h)=>{c.forEach(function(c){if(c)if(k[c.id].offset={posX:c.x+a,posY:c.y+b,x:a,y:b,depth:h,width:c.width,height:c.height},"group"===c.type){let d=e.insert("g").attr("class","subgraph");d.insert("rect").attr("class","subgraph subgraph-lvl-"+h%5+" node").attr("x",c.x+a).attr("y",c.y+b).attr("width",c.width).attr("height",c.height);let g=d.insert("g").attr("class","label"),i=(0,f.F)().flowchart.htmlLabels?c.labelData.width/2:0;g.attr("transform",`translate(${c.labels[0].x+a+c.x+i}, ${c.labels[0].y+b+c.y+3})`),g.node().appendChild(c.labelData.labelNode),f.l.info("Id (UGH)= ",c.type,c.labels)}else f.l.info("Id (UGH)= ",c.id),c.el.attr("transform",`translate(${c.x+a+c.width/2}, ${c.y+b+c.height/2})`)}),c.forEach(function(c){c&&"group"===c.type&&u(a+c.x,b+c.y,c.children,d,e,g,h+1)})},v={db:b.d,renderer:{getClasses:function(a,b){return f.l.info("Extracting classes"),b.db.getClasses()},draw:async function(a,b,d,g){var j;let m,n;g.db.clear(),k={},i={},g.db.setGen("gen-2"),g.parser.parse(a);let p=(0,c.W)("body").append("div").attr("style","height:400px").attr("id","cy"),r={id:"root",layoutOptions:{"elk.hierarchyHandling":"INCLUDE_CHILDREN","org.eclipse.elk.padding":"[top=100, left=100, bottom=110, right=110]","elk.layered.spacing.edgeNodeBetweenLayers":"30","elk.direction":"DOWN"},children:[],edges:[]};switch(f.l.info("Drawing flowchart using v3 renderer",h),g.db.getDirection()){case"BT":r.layoutOptions["elk.direction"]="UP";break;case"TB":r.layoutOptions["elk.direction"]="DOWN";break;case"LR":r.layoutOptions["elk.direction"]="RIGHT";break;case"RL":r.layoutOptions["elk.direction"]="LEFT"}let{securityLevel:v,flowchart:w}=(0,f.F)();"sandbox"===v&&(m=(0,c.W)("#i"+b));let x="sandbox"===v?(0,c.W)(m.nodes()[0].contentDocument.body):(0,c.W)("body"),y="sandbox"===v?m.nodes()[0].contentDocument:document,z=x.select(`[id="${b}"]`);(0,e.a)(z,["point","circle","cross"],g.type,b);let A=g.db.getVertices(),B=g.db.getSubGraphs();f.l.info("Subgraphs - ",B);for(let a=B.length-1;a>=0;a--)n=B[a],g.db.addVertex(n.id,{text:n.title,type:n.labelType},"group",void 0,n.classes,n.dir);let C=z.insert("g").attr("class","subgraphs"),D=q(g.db);r=await l(A,b,x,y,g,D,r);let E=z.insert("g").attr("class","edges edgePath");r=o(g.db.getEdges(),g,r,z),Object.keys(k).forEach(a=>{let b=k[a];b.parent||r.children.push(b),void 0!==D.childrenById[a]&&(b.labels=[{text:b.labelText,layoutOptions:{"nodeLabels.placement":"[H_CENTER, V_TOP, INSIDE]"},width:b.labelData.width,height:b.labelData.height}],delete b.x,delete b.y,delete b.width,delete b.height)}),t(r.children,D),f.l.info("after layout",JSON.stringify(r,null,2));let F=await h.layout(r);u(0,0,F.children,z,C,g,0),f.l.info("after layout",F),null==(j=F.edges)||j.map(a=>{s(E,a,a.edgeData,g,D,b)}),(0,f.o)({},z,w.diagramPadding,w.useMaxWidth),p.remove()}},parser:b.p,styles:a=>`.label {
    font-family: ${a.fontFamily};
    color: ${a.nodeTextColor||a.textColor};
  }
  .cluster-label text {
    fill: ${a.titleColor};
  }
  .cluster-label span {
    color: ${a.titleColor};
  }

  .label text,span {
    fill: ${a.nodeTextColor||a.textColor};
    color: ${a.nodeTextColor||a.textColor};
  }

  .node rect,
  .node circle,
  .node ellipse,
  .node polygon,
  .node path {
    fill: ${a.mainBkg};
    stroke: ${a.nodeBorder};
    stroke-width: 1px;
  }

  .node .label {
    text-align: center;
  }
  .node.clickable {
    cursor: pointer;
  }

  .arrowheadPath {
    fill: ${a.arrowheadColor};
  }

  .edgePath .path {
    stroke: ${a.lineColor};
    stroke-width: 2.0px;
  }

  .flowchart-link {
    stroke: ${a.lineColor};
    fill: none;
  }

  .edgeLabel {
    background-color: ${a.edgeLabelBackground};
    rect {
      opacity: 0.85;
      background-color: ${a.edgeLabelBackground};
      fill: ${a.edgeLabelBackground};
    }
    text-align: center;
  }

  .cluster rect {
    fill: ${a.clusterBkg};
    stroke: ${a.clusterBorder};
    stroke-width: 1px;
  }

  .cluster text {
    fill: ${a.titleColor};
  }

  .cluster span {
    color: ${a.titleColor};
  }
  /* .cluster div {
    color: ${a.titleColor};
  } */

  div.mermaidTooltip {
    position: absolute;
    text-align: center;
    max-width: 200px;
    padding: 2px;
    font-family: ${a.fontFamily};
    font-size: 12px;
    background: ${a.tertiaryColor};
    border: 1px solid ${a.border2};
    border-radius: 2px;
    pointer-events: none;
    z-index: 100;
  }

  .flowchartTitleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${a.textColor};
  }
  .subgraph {
    stroke-width:2;
    rx:3;
  }
  // .subgraph-lvl-1 {
  //   fill:#ccc;
  //   // stroke:black;
  // }

  .flowchart-label text {
    text-anchor: middle;
  }

  ${(a=>{let b="";for(let c=0;c<5;c++)b+=`
      .subgraph-lvl-${c} {
        fill: ${a[`surface${c}`]};
        stroke: ${a[`surfacePeer${c}`]};
      }
    `;return b})(a)}
`};a.s(["diagram",0,v])}]);