(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,569696,a=>{var b=a.i(895727),c=a.i(526290);a.s(["f",0,(a,d)=>b.f.lang.round(c.f.parse(a)[d])],569696)},889198,a=>{var b=a.i(318769),c=a.i(53620),d=a.i(449266);a.i(566661),a.i(461696),a.i(626643),a.i(822315),a.i(424154);let e={parser:b.p,db:b.f,renderer:c.f,styles:c.a,init:a=>{a.flowchart||(a.flowchart={}),a.flowchart.arrowMarkerAbsolute=a.arrowMarkerAbsolute,(0,d.p)({flowchart:{arrowMarkerAbsolute:a.arrowMarkerAbsolute}}),c.f.setConf(a.flowchart),b.f.clear(),b.f.setGen("gen-2")}};a.s(["diagram",0,e])},53620,626971,942734,a=>{var b=a.i(787198),c=a.i(419882),d=a.i(469219),d=d,e=a.i(621017),f=/:/g;function g(a){return a?String(a).replace(f,"\\:"):""}function h(a,b){b&&a.attr("style",b)}function i(a,b){var c=a.append("foreignObject").attr("width","100000"),d=c.append("xhtml:div");d.attr("xmlns","http://www.w3.org/1999/xhtml");var e=b.label;switch(typeof e){case"function":d.insert(e);break;case"object":d.insert(function(){return e});break;default:d.html(e)}h(d,b.labelStyle),d.style("display","inline-block"),d.style("white-space","nowrap");var f=d.node().getBoundingClientRect();return c.attr("width",f.width).attr("height",f.height),c}a.s(["O",0,function(a,b){return!!a.children(b).length},"R",0,function(a,b,c){b&&a.attr("class",b).attr("class",c+" "+a.attr("class"))},"i",0,function(a){return g(a.v)+":"+g(a.w)+":"+g(a.name)},"o",0,function(a,b){var c=b.graph();if(d.f(c)){var f=c.transition;if(e.f(f))return f(a)}return a},"r",0,h],626971),a.s(["f",0,i],942734),a.i(566661);var j=a.i(704642),k=a.i(842463),l=a.i(449266),m=a.i(569696),n=a.i(950241);let o={},p=async function(a,b,c,d,e,f){let g=d.select(`[id="${c}"]`);for(let c of Object.keys(a)){let d,h=a[c],j="default";h.classes.length>0&&(j=h.classes.join(" ")),j+=" flowchart-label";let k=(0,l.k)(h.styles),m=void 0!==h.text?h.text:h.id;if(l.l.info("vertex",h,h.labelType),"markdown"===h.labelType)l.l.info("vertex",h,h.labelType);else if((0,l.m)((0,l.c)().flowchart.htmlLabels))(d=i(g,{label:m}).node()).parentNode.removeChild(d);else{let a=e.createElementNS("http://www.w3.org/2000/svg","text");for(let b of(a.setAttribute("style",k.labelStyle.replace("color:","fill:")),m.split(l.e.lineBreakRegex))){let c=e.createElementNS("http://www.w3.org/2000/svg","tspan");c.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:space","preserve"),c.setAttribute("dy","1em"),c.setAttribute("x","1"),c.textContent=b,a.appendChild(c)}d=a}let n=0,o="";switch(h.type){case"round":n=5,o="rect";break;case"square":case"group":default:o="rect";break;case"diamond":o="question";break;case"hexagon":o="hexagon";break;case"odd":case"odd_right":o="rect_left_inv_arrow";break;case"lean_right":o="lean_right";break;case"lean_left":o="lean_left";break;case"trapezoid":o="trapezoid";break;case"inv_trapezoid":o="inv_trapezoid";break;case"circle":o="circle";break;case"ellipse":o="ellipse";break;case"stadium":o="stadium";break;case"subroutine":o="subroutine";break;case"cylinder":o="cylinder";break;case"doublecircle":o="doublecircle"}let p=await (0,l.r)(m,(0,l.c)());b.setNode(h.id,{labelStyle:k.labelStyle,shape:o,labelText:p,labelType:h.labelType,rx:n,ry:n,class:j,style:k.style,id:h.id,link:h.link,linkTarget:h.linkTarget,tooltip:f.db.getTooltip(h.id)||"",domId:f.db.lookUpDomId(h.id),haveCallback:h.haveCallback,width:"group"===h.type?500:void 0,dir:h.dir,type:h.type,props:h.props,padding:(0,l.c)().flowchart.padding}),l.l.info("setNode",{labelStyle:k.labelStyle,labelType:h.labelType,shape:o,labelText:p,rx:n,ry:n,class:j,style:k.style,id:h.id,domId:f.db.lookUpDomId(h.id),width:"group"===h.type?500:void 0,type:h.type,dir:h.dir,props:h.props,padding:(0,l.c)().flowchart.padding})}},q=async function(a,c,d){let e,f;l.l.info("abc78 edges = ",a);let g=0,h={};if(void 0!==a.defaultStyle){let b=(0,l.k)(a.defaultStyle);e=b.style,f=b.labelStyle}for(let d of a){g++;let i="L-"+d.start+"-"+d.end;void 0===h[i]?h[i]=0:h[i]++,l.l.info("abc78 new entry",i,h[i]);let j=i+"-"+h[i];l.l.info("abc78 new link id to be used is",i,j,h[i]);let k="LS-"+d.start,m="LE-"+d.end,n={style:"",labelStyle:""};switch(n.minlen=d.length||1,"arrow_open"===d.type?n.arrowhead="none":n.arrowhead="normal",n.arrowTypeStart="arrow_open",n.arrowTypeEnd="arrow_open",d.type){case"double_arrow_cross":n.arrowTypeStart="arrow_cross";case"arrow_cross":n.arrowTypeEnd="arrow_cross";break;case"double_arrow_point":n.arrowTypeStart="arrow_point";case"arrow_point":n.arrowTypeEnd="arrow_point";break;case"double_arrow_circle":n.arrowTypeStart="arrow_circle";case"arrow_circle":n.arrowTypeEnd="arrow_circle"}let p="",q="";switch(d.stroke){case"normal":p="fill:none;",void 0!==e&&(p=e),void 0!==f&&(q=f),n.thickness="normal",n.pattern="solid";break;case"dotted":n.thickness="normal",n.pattern="dotted",n.style="fill:none;stroke-width:2px;stroke-dasharray:3;";break;case"thick":n.thickness="thick",n.pattern="solid",n.style="stroke-width: 3.5px;fill:none;";break;case"invisible":n.thickness="invisible",n.pattern="solid",n.style="stroke-width: 0;fill:none;"}if(void 0!==d.style){let a=(0,l.k)(d.style);p=a.style,q=a.labelStyle}n.style=n.style+=p,n.labelStyle=n.labelStyle+=q,void 0!==d.interpolate?n.curve=(0,l.n)(d.interpolate,b.t):void 0!==a.defaultInterpolate?n.curve=(0,l.n)(a.defaultInterpolate,b.t):n.curve=(0,l.n)(o.curve,b.t),void 0===d.text?void 0!==d.style&&(n.arrowheadStyle="fill: #333"):(n.arrowheadStyle="fill: #333",n.labelpos="c"),n.labelType=d.labelType,n.label=await (0,l.r)(d.text.replace(l.e.lineBreakRegex,"\n"),(0,l.c)()),void 0===d.style&&(n.style=n.style||"stroke: #333; stroke-width: 1.5px;fill:none;"),n.labelStyle=n.labelStyle.replace("color:","fill:"),n.id=j,n.classes="flowchart-link "+k+" "+m,c.setEdge(d.start,d.end,n,g)}};a.s(["a",0,a=>{var b;let c,d,e,f;return`.label {
    font-family: ${a.fontFamily};
    color: ${a.nodeTextColor||a.textColor};
  }
  .cluster-label text {
    fill: ${a.titleColor};
  }
  .cluster-label span,p {
    color: ${a.titleColor};
  }

  .label text,span,p {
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
  .flowchart-label text {
    text-anchor: middle;
  }
  // .flowchart-label .text-outer-tspan {
  //   text-anchor: middle;
  // }
  // .flowchart-label .text-inner-tspan {
  //   text-anchor: start;
  // }

  .node .katex path {
    fill: #000;
    stroke: #000;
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
      opacity: 0.5;
      background-color: ${a.edgeLabelBackground};
      fill: ${a.edgeLabelBackground};
    }
    text-align: center;
  }

  /* For html labels only */
  .labelBkg {
    background-color: ${b=a.edgeLabelBackground,d=(c=m.f)(b,"r"),e=c(b,"g"),f=c(b,"b"),n.f(d,e,f,.5)};
    // background-color: 
  }

  .cluster rect {
    fill: ${a.clusterBkg};
    stroke: ${a.clusterBorder};
    stroke-width: 1px;
  }

  .cluster text {
    fill: ${a.titleColor};
  }

  .cluster span,p {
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
`},"f",0,{setConf:function(a){for(let b of Object.keys(a))o[b]=a[b]},addVertices:p,addEdges:q,getClasses:function(a,b){return b.db.getClasses()},draw:async function(a,b,d,e){let f,g;l.l.info("Drawing flowchart");let h=e.db.getDirection();void 0===h&&(h="TD");let{securityLevel:i,flowchart:m}=(0,l.c)(),n=m.nodeSpacing||50,o=m.rankSpacing||50;"sandbox"===i&&(f=(0,c.W)("#i"+b));let r="sandbox"===i?(0,c.W)(f.nodes()[0].contentDocument.body):(0,c.W)("body"),s="sandbox"===i?f.nodes()[0].contentDocument:document,t=new j.f({multigraph:!0,compound:!0}).setGraph({rankdir:h,nodesep:n,ranksep:o,marginx:0,marginy:0}).setDefaultEdgeLabel(function(){return{}}),u=e.db.getSubGraphs();l.l.info("Subgraphs - ",u);for(let a=u.length-1;a>=0;a--)g=u[a],l.l.info("Subgraph - ",g),e.db.addVertex(g.id,{text:g.title,type:g.labelType},"group",void 0,g.classes,g.dir);let v=e.db.getVertices(),w=e.db.getEdges();l.l.info("Edges",w);let x=0;for(x=u.length-1;x>=0;x--){g=u[x],(0,c.B)("cluster").append("text");for(let a=0;a<g.nodes.length;a++)l.l.info("Setting up subgraphs",g.nodes[a],g.id),t.setParent(g.nodes[a],g.id)}await p(v,t,b,r,s,e),await q(w,t);let y=r.select(`[id="${b}"]`),z=r.select("#"+b+" g");if(await (0,k.r)(z,t,["point","circle","cross"],"flowchart",b),l.u.insertTitle(y,"flowchartTitleText",m.titleTopMargin,e.db.getDiagramTitle()),(0,l.o)(t,y,m.diagramPadding,m.useMaxWidth),e.db.indexNodes("subGraph"+x),!m.htmlLabels)for(let a of s.querySelectorAll('[id="'+b+'"] .edgeLabel .label')){let b=a.getBBox(),c=s.createElementNS("http://www.w3.org/2000/svg","rect");c.setAttribute("rx",0),c.setAttribute("ry",0),c.setAttribute("width",b.width),c.setAttribute("height",b.height),a.insertBefore(c,a.firstChild)}Object.keys(v).forEach(function(a){let d=v[a];if(d.link){let e=(0,c.W)("#"+b+' [id="'+a+'"]');if(e){let a=s.createElementNS("http://www.w3.org/2000/svg","a");a.setAttributeNS("http://www.w3.org/2000/svg","class",d.classes.join(" ")),a.setAttributeNS("http://www.w3.org/2000/svg","href",d.link),a.setAttributeNS("http://www.w3.org/2000/svg","rel","noopener"),"sandbox"===i?a.setAttributeNS("http://www.w3.org/2000/svg","target","_top"):d.linkTarget&&a.setAttributeNS("http://www.w3.org/2000/svg","target",d.linkTarget);let b=e.insert(function(){return a},":first-child"),c=e.select(".label-container");c&&b.append(function(){return c.node()});let f=e.select(".label");f&&b.append(function(){return f.node()})}}})}}],53620)}]);})()