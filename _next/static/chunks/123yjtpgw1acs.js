(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,569696,a=>{var b=a.i(895727),c=a.i(526290);a.s(["f",0,(a,d)=>b.f.lang.round(c.f.parse(a)[d])],569696)},286866,a=>{var b=a.i(318769),c=a.i(419882),d=a.i(787198),e=a.i(161378);a.i(461696);a.i(915888),a.i(626971),a.i(942734);var f={},g={};function h(a){return Function("d","return {"+a.map(function(a,b){return JSON.stringify(a)+": d["+b+'] || ""'}).join(",")+"}")}function i(a){var b=Object.create(null),c=[];return a.forEach(function(a){for(var d in a)d in b||c.push(b[d]=d)}),c}function j(a,b){var c=a+"",d=c.length;return d<b?Array(b-d+1).join(0)+c:c}function k(a){var b=RegExp('["'+a+"\n\r]"),c=a.charCodeAt(0);function d(a,b){var d,e=[],h=a.length,i=0,j=0,k=h<=0,l=!1;function m(){if(k)return g;if(l)return l=!1,f;var b,d,e=i;if(34===a.charCodeAt(e)){for(;i++<h&&34!==a.charCodeAt(i)||34===a.charCodeAt(++i););return(b=i)>=h?k=!0:10===(d=a.charCodeAt(i++))?l=!0:13===d&&(l=!0,10===a.charCodeAt(i)&&++i),a.slice(e+1,b-1).replace(/""/g,'"')}for(;i<h;){if(10===(d=a.charCodeAt(b=i++)))l=!0;else if(13===d)l=!0,10===a.charCodeAt(i)&&++i;else if(d!==c)continue;return a.slice(e,b)}return k=!0,a.slice(e,h)}for(10===a.charCodeAt(h-1)&&--h,13===a.charCodeAt(h-1)&&--h;(d=m())!==g;){for(var n=[];d!==f&&d!==g;)n.push(d),d=m();b&&null==(n=b(n,j++))||e.push(n)}return e}function e(b,c){return b.map(function(b){return c.map(function(a){return l(b[a])}).join(a)})}function k(b){return b.map(l).join(a)}function l(a){var c,d,e,f,g,h;return null==a?"":a instanceof Date?(d=(c=a).getUTCHours(),e=c.getUTCMinutes(),f=c.getUTCSeconds(),g=c.getUTCMilliseconds(),isNaN(c)?"Invalid Date":((h=c.getUTCFullYear())<0?"-"+j(-h,6):h>9999?"+"+j(h,6):j(h,4))+"-"+j(c.getUTCMonth()+1,2)+"-"+j(c.getUTCDate(),2)+(g?"T"+j(d,2)+":"+j(e,2)+":"+j(f,2)+"."+j(g,3)+"Z":f?"T"+j(d,2)+":"+j(e,2)+":"+j(f,2)+"Z":e||d?"T"+j(d,2)+":"+j(e,2)+"Z":"")):b.test(a+="")?'"'+a.replace(/"/g,'""')+'"':a}return{parse:function(a,b){var c,e,f=d(a,function(a,d){var f;if(c)return c(a,d-1);e=a,c=b?(f=h(a),function(c,d){return b(f(c),d,a)}):h(a)});return f.columns=e||[],f},parseRows:d,format:function(b,c){return null==c&&(c=i(b)),[c.map(l).join(a)].concat(e(b,c)).join("\n")},formatBody:function(a,b){return null==b&&(b=i(a)),e(a,b).join("\n")},formatRows:function(a){return a.map(k).join("\n")},formatRow:k,formatValue:l}}var l=k(","),m=l.parse;l.parseRows,l.format,l.formatBody,l.formatRows,l.formatRow,l.formatValue;var n=k("	"),o=n.parse;function p(a){if(!a.ok)throw Error(a.status+" "+a.statusText);return a.text()}function q(a,b){return fetch(a,b).then(p)}function r(a){return function(b,c,d){return 2==arguments.length&&"function"==typeof c&&(d=c,c=void 0),q(b,c).then(function(b){return a(b,d)})}}function s(a){return(b,c)=>q(b,c).then(b=>(new DOMParser).parseFromString(b,a))}n.parseRows,n.format,n.formatBody,n.formatRows,n.formatRow,n.formatValue,new Date("2019-01-01T00:00").getHours()||new Date("2019-07-01T00:00").getHours(),r(m),r(o),s("application/xml"),s("text/html");s("image/svg+xml"),a.i(984199),a.i(151728);function t(a,b){return a.intersect(b)}a.s(["intersectNode",0,t],566785);a.i(829025);function u(a,b,c,d){var e=a.x,f=a.y,g=e-d.x,h=f-d.y,i=Math.sqrt(b*b*h*h+c*c*g*g),j=Math.abs(b*c*g/i);d.x<e&&(j=-j);var k=Math.abs(b*c*h/i);return d.y<f&&(k=-k),{x:e+j,y:f+k}}function v(a,b,c){return u(a,b,b,c)}a.s(["intersectEllipse",0,u],716153),a.s(["intersectCircle",0,v],637625);function w(a,b,c){var d=a.x,e=a.y,f=[],g=1/0,h=1/0;b.forEach(function(a){g=Math.min(g,a.x),h=Math.min(h,a.y)});for(var i=d-a.width/2-g,j=e-a.height/2-h,k=0;k<b.length;k++){var l=b[k],m=b[k<b.length-1?k+1:0],n=function(a,b,c,d){var e,f,g,h,i,j,k,l,m,n,o,p,q;if(e=b.y-a.y,g=a.x-b.x,i=b.x*a.y-a.x*b.y,m=e*c.x+g*c.y+i,n=e*d.x+g*d.y+i,0===m||0===n||!(m*n>0)){if((f=d.y-c.y,h=c.x-d.x,j=d.x*c.y-c.x*d.y,k=f*a.x+h*a.y+j,l=f*b.x+h*b.y+j,!(0!==k&&0!==l&&k*l>0))&&0!=(o=e*h-f*g))return p=Math.abs(o/2),{x:(q=g*j-h*i)<0?(q-p)/o:(q+p)/o,y:(q=f*i-e*j)<0?(q-p)/o:(q+p)/o}}}(a,c,{x:i+l.x,y:j+l.y},{x:i+m.x,y:j+m.y});n&&f.push(n)}return f.length?(f.length>1&&f.sort(function(a,b){var d=a.x-c.x,e=a.y-c.y,f=Math.sqrt(d*d+e*e),g=b.x-c.x,h=b.y-c.y,i=Math.sqrt(g*g+h*h);return f<i?-1:+(f!==i)}),f[0]):(console.log("NO INTERSECTION FOUND, RETURN NODE CENTER",a),a)}function x(a,b){var c,d,e=a.x,f=a.y,g=b.x-e,h=b.y-f,i=a.width/2,j=a.height/2;return Math.abs(h)*i>Math.abs(g)*j?(h<0&&(j=-j),c=0===h?0:j*g/h,d=j):(g<0&&(i=-i),c=i,d=0===g?0:i*h/g),{x:e+c,y:f+d}}a.s(["intersectPolygon",0,w],865277),a.s(["intersectRect",0,x],307625);d.t;var y=a.i(566661),z=a.i(704642);a.S([z,"Graph,f",0,y,"version,f"],596315),a.i(596315);var A=a.i(566785),B=a.i(637625),C=a.i(716153),D=a.i(865277),E=a.i(307625);a.s(["circle",0,B,"ellipse",0,C,"node",0,A,"polygon",0,D,"rect",0,E],23215),a.i(23215);var F=a.i(449266),G=a.i(53620);a.i(822315),a.i(424154),a.i(626643);let H={},I=function(a){for(let b of Object.keys(a))H[b]=a[b]},J={parser:b.p,db:b.f,renderer:G.f,styles:G.a,init:a=>{a.flowchart||(a.flowchart={}),a.flowchart.arrowMarkerAbsolute=a.arrowMarkerAbsolute,I(a.flowchart),b.f.clear(),b.f.setGen("gen-1")}};a.s(["diagram",0,J],286866)},53620,626971,942734,a=>{var b=a.i(787198),c=a.i(419882),d=a.i(469219),d=d,e=a.i(621017),f=/:/g;function g(a){return a?String(a).replace(f,"\\:"):""}function h(a,b){b&&a.attr("style",b)}function i(a,b){var c=a.append("foreignObject").attr("width","100000"),d=c.append("xhtml:div");d.attr("xmlns","http://www.w3.org/1999/xhtml");var e=b.label;switch(typeof e){case"function":d.insert(e);break;case"object":d.insert(function(){return e});break;default:d.html(e)}h(d,b.labelStyle),d.style("display","inline-block"),d.style("white-space","nowrap");var f=d.node().getBoundingClientRect();return c.attr("width",f.width).attr("height",f.height),c}a.s(["O",0,function(a,b){return!!a.children(b).length},"R",0,function(a,b,c){b&&a.attr("class",b).attr("class",c+" "+a.attr("class"))},"i",0,function(a){return g(a.v)+":"+g(a.w)+":"+g(a.name)},"o",0,function(a,b){var c=b.graph();if(d.f(c)){var f=c.transition;if(e.f(f))return f(a)}return a},"r",0,h],626971),a.s(["f",0,i],942734),a.i(566661);var j=a.i(704642),k=a.i(842463),l=a.i(449266),m=a.i(569696),n=a.i(950241);let o={},p=async function(a,b,c,d,e,f){let g=d.select(`[id="${c}"]`);for(let c of Object.keys(a)){let d,h=a[c],j="default";h.classes.length>0&&(j=h.classes.join(" ")),j+=" flowchart-label";let k=(0,l.k)(h.styles),m=void 0!==h.text?h.text:h.id;if(l.l.info("vertex",h,h.labelType),"markdown"===h.labelType)l.l.info("vertex",h,h.labelType);else if((0,l.m)((0,l.c)().flowchart.htmlLabels))(d=i(g,{label:m}).node()).parentNode.removeChild(d);else{let a=e.createElementNS("http://www.w3.org/2000/svg","text");for(let b of(a.setAttribute("style",k.labelStyle.replace("color:","fill:")),m.split(l.e.lineBreakRegex))){let c=e.createElementNS("http://www.w3.org/2000/svg","tspan");c.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:space","preserve"),c.setAttribute("dy","1em"),c.setAttribute("x","1"),c.textContent=b,a.appendChild(c)}d=a}let n=0,o="";switch(h.type){case"round":n=5,o="rect";break;case"square":case"group":default:o="rect";break;case"diamond":o="question";break;case"hexagon":o="hexagon";break;case"odd":case"odd_right":o="rect_left_inv_arrow";break;case"lean_right":o="lean_right";break;case"lean_left":o="lean_left";break;case"trapezoid":o="trapezoid";break;case"inv_trapezoid":o="inv_trapezoid";break;case"circle":o="circle";break;case"ellipse":o="ellipse";break;case"stadium":o="stadium";break;case"subroutine":o="subroutine";break;case"cylinder":o="cylinder";break;case"doublecircle":o="doublecircle"}let p=await (0,l.r)(m,(0,l.c)());b.setNode(h.id,{labelStyle:k.labelStyle,shape:o,labelText:p,labelType:h.labelType,rx:n,ry:n,class:j,style:k.style,id:h.id,link:h.link,linkTarget:h.linkTarget,tooltip:f.db.getTooltip(h.id)||"",domId:f.db.lookUpDomId(h.id),haveCallback:h.haveCallback,width:"group"===h.type?500:void 0,dir:h.dir,type:h.type,props:h.props,padding:(0,l.c)().flowchart.padding}),l.l.info("setNode",{labelStyle:k.labelStyle,labelType:h.labelType,shape:o,labelText:p,rx:n,ry:n,class:j,style:k.style,id:h.id,domId:f.db.lookUpDomId(h.id),width:"group"===h.type?500:void 0,type:h.type,dir:h.dir,props:h.props,padding:(0,l.c)().flowchart.padding})}},q=async function(a,c,d){let e,f;l.l.info("abc78 edges = ",a);let g=0,h={};if(void 0!==a.defaultStyle){let b=(0,l.k)(a.defaultStyle);e=b.style,f=b.labelStyle}for(let d of a){g++;let i="L-"+d.start+"-"+d.end;void 0===h[i]?h[i]=0:h[i]++,l.l.info("abc78 new entry",i,h[i]);let j=i+"-"+h[i];l.l.info("abc78 new link id to be used is",i,j,h[i]);let k="LS-"+d.start,m="LE-"+d.end,n={style:"",labelStyle:""};switch(n.minlen=d.length||1,"arrow_open"===d.type?n.arrowhead="none":n.arrowhead="normal",n.arrowTypeStart="arrow_open",n.arrowTypeEnd="arrow_open",d.type){case"double_arrow_cross":n.arrowTypeStart="arrow_cross";case"arrow_cross":n.arrowTypeEnd="arrow_cross";break;case"double_arrow_point":n.arrowTypeStart="arrow_point";case"arrow_point":n.arrowTypeEnd="arrow_point";break;case"double_arrow_circle":n.arrowTypeStart="arrow_circle";case"arrow_circle":n.arrowTypeEnd="arrow_circle"}let p="",q="";switch(d.stroke){case"normal":p="fill:none;",void 0!==e&&(p=e),void 0!==f&&(q=f),n.thickness="normal",n.pattern="solid";break;case"dotted":n.thickness="normal",n.pattern="dotted",n.style="fill:none;stroke-width:2px;stroke-dasharray:3;";break;case"thick":n.thickness="thick",n.pattern="solid",n.style="stroke-width: 3.5px;fill:none;";break;case"invisible":n.thickness="invisible",n.pattern="solid",n.style="stroke-width: 0;fill:none;"}if(void 0!==d.style){let a=(0,l.k)(d.style);p=a.style,q=a.labelStyle}n.style=n.style+=p,n.labelStyle=n.labelStyle+=q,void 0!==d.interpolate?n.curve=(0,l.n)(d.interpolate,b.t):void 0!==a.defaultInterpolate?n.curve=(0,l.n)(a.defaultInterpolate,b.t):n.curve=(0,l.n)(o.curve,b.t),void 0===d.text?void 0!==d.style&&(n.arrowheadStyle="fill: #333"):(n.arrowheadStyle="fill: #333",n.labelpos="c"),n.labelType=d.labelType,n.label=await (0,l.r)(d.text.replace(l.e.lineBreakRegex,"\n"),(0,l.c)()),void 0===d.style&&(n.style=n.style||"stroke: #333; stroke-width: 1.5px;fill:none;"),n.labelStyle=n.labelStyle.replace("color:","fill:"),n.id=j,n.classes="flowchart-link "+k+" "+m,c.setEdge(d.start,d.end,n,g)}};a.s(["a",0,a=>{var b;let c,d,e,f;return`.label {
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