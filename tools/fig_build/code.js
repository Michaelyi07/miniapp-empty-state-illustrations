/* Empty-State Illustrations Builder — idempotent Figma build.
   Flow (Q14 skeleton): report page -> cleanup -> COLOR variables (setValueForMode!)
   -> createNodeFromSvg per scene -> bind every solid paint hex to its variable
   (setBoundVariableForPaint helper) -> arrange frames -> report JSON to canvas + clipboard. */
const DATA = {"tokens":{"brand":{"600":"#3D5CD6","500":"#5B7FF2","100":"#DCE5FB","50":"#EEF3FE"},"teal":{"600":"#1F8A84","500":"#2FA8A0","100":"#DCF1EF"},"neutral":{"900":"#26303E","700":"#55617A","400":"#A9B4C7","200":"#D8DFE9","100":"#ECEFF4","0":"#FFFFFF"},"success":{"600":"#2E9E5B","100":"#DDF2E6"},"warning":{"600":"#E09E3C","100":"#FAEEDC"},"error":{"600":"#D9536A","100":"#FBE1E6"}},"scenes":[{"id":"no_activity","name_zh":"暂无活动","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" width=\"480\" height=\"360\"><!-- scene: no_activity --><g><defs><clipPath id=\"stage\"><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\"/></clipPath></defs><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\" fill=\"#ECEFF4\"/><g clip-path=\"url(#stage)\"><circle cx=\"438\" cy=\"44\" r=\"92\" fill=\"#EEF3FE\"/><circle cx=\"34\" cy=\"322\" r=\"40\" fill=\"#EEF3FE\"/></g><ellipse cx=\"240\" cy=\"298\" rx=\"106\" ry=\"12\" fill=\"#D8DFE9\"/><circle cx=\"58\" cy=\"296\" r=\"10\" fill=\"#D8DFE9\"/><circle cx=\"82\" cy=\"316\" r=\"6\" fill=\"#EEF3FE\"/><circle cx=\"428\" cy=\"306\" r=\"9\" fill=\"#D8DFE9\"/><rect x=\"160\" y=\"120\" width=\"170\" height=\"140\" rx=\"16\" fill=\"#FFFFFF\"/><rect x=\"160\" y=\"120\" width=\"170\" height=\"44\" rx=\"16\" fill=\"#5B7FF2\"/><rect x=\"160\" y=\"144\" width=\"170\" height=\"20\" rx=\"0\" fill=\"#5B7FF2\"/><line x1=\"200\" y1=\"110\" x2=\"200\" y2=\"126\" fill=\"none\" stroke=\"#55617A\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"110\" x2=\"290\" y2=\"126\" fill=\"none\" stroke=\"#55617A\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"192\" cy=\"182\" r=\"7\" fill=\"#D8DFE9\"/><circle cx=\"238\" cy=\"182\" r=\"7\" fill=\"#D8DFE9\"/><circle cx=\"284\" cy=\"182\" r=\"7\" fill=\"#DCE5FB\"/><circle cx=\"192\" cy=\"208\" r=\"7\" fill=\"#DCE5FB\"/><circle cx=\"238\" cy=\"208\" r=\"7\" fill=\"#D8DFE9\"/><circle cx=\"284\" cy=\"208\" r=\"7\" fill=\"#D8DFE9\"/><circle cx=\"192\" cy=\"234\" r=\"7\" fill=\"#D8DFE9\"/><circle cx=\"238\" cy=\"234\" r=\"7\" fill=\"#D8DFE9\"/><circle cx=\"284\" cy=\"234\" r=\"7\" fill=\"#D8DFE9\"/><line x1=\"346\" y1=\"96\" x2=\"346\" y2=\"172\" fill=\"none\" stroke=\"#55617A\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M346,96 L390,108 L346,120 Z\" fill=\"#E09E3C\"/><line x1=\"122\" y1=\"96\" x2=\"122\" y2=\"112\" fill=\"none\" stroke=\"#DCE5FB\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"114\" y1=\"104\" x2=\"130\" y2=\"104\" fill=\"none\" stroke=\"#DCE5FB\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"396\" cy=\"216\" r=\"8\" fill=\"#DCF1EF\"/></g></svg>"},{"id":"no_supply_demand","name_zh":"暂无供需","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" width=\"480\" height=\"360\"><!-- scene: no_supply_demand --><g><defs><clipPath id=\"stage\"><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\"/></clipPath></defs><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\" fill=\"#ECEFF4\"/><g clip-path=\"url(#stage)\"><circle cx=\"438\" cy=\"44\" r=\"92\" fill=\"#DCF1EF\"/><circle cx=\"34\" cy=\"322\" r=\"40\" fill=\"#DCF1EF\"/></g><ellipse cx=\"240\" cy=\"298\" rx=\"106\" ry=\"12\" fill=\"#D8DFE9\"/><circle cx=\"58\" cy=\"296\" r=\"10\" fill=\"#D8DFE9\"/><circle cx=\"82\" cy=\"316\" r=\"6\" fill=\"#DCF1EF\"/><circle cx=\"428\" cy=\"306\" r=\"9\" fill=\"#D8DFE9\"/><rect x=\"88\" y=\"132\" width=\"140\" height=\"124\" rx=\"16\" fill=\"#FFFFFF\"/><path d=\"M128,166 L160,152 L174,184 L142,198 Z\" fill=\"#2FA8A0\"/><circle cx=\"151\" cy=\"175\" r=\"6\" fill=\"#FFFFFF\"/><rect x=\"252\" y=\"132\" width=\"140\" height=\"124\" rx=\"16\" fill=\"#FFFFFF\"/><rect x=\"292\" y=\"178\" width=\"56\" height=\"44\" rx=\"8\" fill=\"#5B7FF2\"/><rect x=\"284\" y=\"166\" width=\"72\" height=\"16\" rx=\"6\" fill=\"#3D5CD6\"/><line x1=\"320\" y1=\"178\" x2=\"320\" y2=\"194\" fill=\"none\" stroke=\"#3D5CD6\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"194\" x2=\"250\" y2=\"194\" fill=\"none\" stroke=\"#A9B4C7\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-dasharray=\"7 8\"/><circle cx=\"230\" cy=\"194\" r=\"6\" fill=\"#2FA8A0\"/><circle cx=\"250\" cy=\"194\" r=\"6\" fill=\"#5B7FF2\"/><circle cx=\"206\" cy=\"282\" r=\"5\" fill=\"#D8DFE9\"/><circle cx=\"232\" cy=\"282\" r=\"5\" fill=\"#D8DFE9\"/><circle cx=\"258\" cy=\"282\" r=\"5\" fill=\"#D8DFE9\"/></g></svg>"},{"id":"search_empty","name_zh":"搜索无结果","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" width=\"480\" height=\"360\"><!-- scene: search_empty --><g><defs><clipPath id=\"stage\"><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\"/></clipPath></defs><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\" fill=\"#ECEFF4\"/><g clip-path=\"url(#stage)\"><circle cx=\"438\" cy=\"44\" r=\"92\" fill=\"#EEF3FE\"/><circle cx=\"34\" cy=\"322\" r=\"40\" fill=\"#EEF3FE\"/></g><ellipse cx=\"240\" cy=\"298\" rx=\"106\" ry=\"12\" fill=\"#D8DFE9\"/><circle cx=\"58\" cy=\"296\" r=\"10\" fill=\"#D8DFE9\"/><circle cx=\"82\" cy=\"316\" r=\"6\" fill=\"#EEF3FE\"/><circle cx=\"428\" cy=\"306\" r=\"9\" fill=\"#D8DFE9\"/><rect x=\"140\" y=\"108\" width=\"200\" height=\"152\" rx=\"16\" fill=\"#FFFFFF\"/><rect x=\"158\" y=\"138\" width=\"120\" height=\"12\" rx=\"6\" fill=\"#D8DFE9\"/><rect x=\"158\" y=\"166\" width=\"156\" height=\"12\" rx=\"6\" fill=\"#D8DFE9\"/><rect x=\"158\" y=\"194\" width=\"88\" height=\"12\" rx=\"6\" fill=\"#D8DFE9\"/><circle cx=\"254\" cy=\"174\" r=\"52\" fill=\"#EEF3FE\"/><circle cx=\"254\" cy=\"174\" r=\"52\" fill=\"none\" stroke=\"#5B7FF2\" stroke-width=\"10\"/><line x1=\"291\" y1=\"211\" x2=\"326\" y2=\"246\" fill=\"none\" stroke=\"#55617A\" stroke-width=\"12\" stroke-linecap=\"round\"/><circle cx=\"352\" cy=\"118\" r=\"7\" fill=\"#DCE5FB\"/><circle cx=\"118\" cy=\"240\" r=\"7\" fill=\"#DCF1EF\"/><circle cx=\"368\" cy=\"258\" r=\"6\" fill=\"#D8DFE9\"/></g></svg>"},{"id":"network_error","name_zh":"网络错误","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" width=\"480\" height=\"360\"><!-- scene: network_error --><g><defs><clipPath id=\"stage\"><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\"/></clipPath></defs><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\" fill=\"#ECEFF4\"/><g clip-path=\"url(#stage)\"><circle cx=\"438\" cy=\"44\" r=\"92\" fill=\"#FBE1E6\"/><circle cx=\"34\" cy=\"322\" r=\"40\" fill=\"#FBE1E6\"/></g><ellipse cx=\"240\" cy=\"298\" rx=\"106\" ry=\"12\" fill=\"#D8DFE9\"/><circle cx=\"58\" cy=\"296\" r=\"10\" fill=\"#D8DFE9\"/><circle cx=\"82\" cy=\"316\" r=\"6\" fill=\"#FBE1E6\"/><circle cx=\"428\" cy=\"306\" r=\"9\" fill=\"#D8DFE9\"/><circle cx=\"205\" cy=\"140\" r=\"32\" fill=\"#FFFFFF\"/><circle cx=\"240\" cy=\"124\" r=\"40\" fill=\"#FFFFFF\"/><circle cx=\"274\" cy=\"142\" r=\"28\" fill=\"#FFFFFF\"/><rect x=\"197\" y=\"146\" width=\"92\" height=\"32\" rx=\"16\" fill=\"#FFFFFF\"/><circle cx=\"240\" cy=\"258\" r=\"7\" fill=\"#D9536A\"/><path d=\"M214,242 A38 38 0 0 1 266,242\" fill=\"none\" stroke=\"#D9536A\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M196,228 A60 60 0 0 1 219,212\" fill=\"none\" stroke=\"#D9536A\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M261,212 A60 60 0 0 1 284,228\" fill=\"none\" stroke=\"#D9536A\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>"},{"id":"load_failed","name_zh":"加载失败","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" width=\"480\" height=\"360\"><!-- scene: load_failed --><g><defs><clipPath id=\"stage\"><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\"/></clipPath></defs><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\" fill=\"#ECEFF4\"/><g clip-path=\"url(#stage)\"><circle cx=\"438\" cy=\"44\" r=\"92\" fill=\"#FAEEDC\"/><circle cx=\"34\" cy=\"322\" r=\"40\" fill=\"#FAEEDC\"/></g><ellipse cx=\"240\" cy=\"298\" rx=\"106\" ry=\"12\" fill=\"#D8DFE9\"/><circle cx=\"58\" cy=\"296\" r=\"10\" fill=\"#D8DFE9\"/><circle cx=\"82\" cy=\"316\" r=\"6\" fill=\"#FAEEDC\"/><circle cx=\"428\" cy=\"306\" r=\"9\" fill=\"#D8DFE9\"/><rect x=\"160\" y=\"110\" width=\"160\" height=\"150\" rx=\"14\" fill=\"#FFFFFF\"/><rect x=\"180\" y=\"140\" width=\"100\" height=\"10\" rx=\"5\" fill=\"#D8DFE9\"/><rect x=\"180\" y=\"162\" width=\"120\" height=\"10\" rx=\"5\" fill=\"#D8DFE9\"/><rect x=\"180\" y=\"184\" width=\"70\" height=\"10\" rx=\"5\" fill=\"#D8DFE9\"/><path d=\"M240,145 A40 40 0 1 0 280,185\" fill=\"none\" stroke=\"#D9536A\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M280,185 L266,170 L290,174 Z\" fill=\"#D9536A\"/><circle cx=\"322\" cy=\"104\" r=\"26\" fill=\"#FFFFFF\"/><rect x=\"319\" y=\"90\" width=\"7\" height=\"18\" rx=\"3\" fill=\"#E09E3C\"/><circle cx=\"322.5\" cy=\"114\" r=\"4\" fill=\"#E09E3C\"/></g></svg>"},{"id":"under_review","name_zh":"审核中","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" width=\"480\" height=\"360\"><!-- scene: under_review --><g><defs><clipPath id=\"stage\"><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\"/></clipPath></defs><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\" fill=\"#ECEFF4\"/><g clip-path=\"url(#stage)\"><circle cx=\"438\" cy=\"44\" r=\"92\" fill=\"#EEF3FE\"/><circle cx=\"34\" cy=\"322\" r=\"40\" fill=\"#EEF3FE\"/></g><ellipse cx=\"240\" cy=\"298\" rx=\"106\" ry=\"12\" fill=\"#D8DFE9\"/><circle cx=\"58\" cy=\"296\" r=\"10\" fill=\"#D8DFE9\"/><circle cx=\"82\" cy=\"316\" r=\"6\" fill=\"#EEF3FE\"/><circle cx=\"428\" cy=\"306\" r=\"9\" fill=\"#D8DFE9\"/><rect x=\"130\" y=\"110\" width=\"170\" height=\"140\" rx=\"16\" fill=\"#FFFFFF\"/><rect x=\"150\" y=\"134\" width=\"24\" height=\"24\" rx=\"7\" fill=\"#2E9E5B\"/><path d=\"M155,146 L162,153 L175,139\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"186\" y=\"140\" width=\"90\" height=\"12\" rx=\"6\" fill=\"#D8DFE9\"/><rect x=\"150\" y=\"169\" width=\"24\" height=\"24\" rx=\"7\" fill=\"#2E9E5B\"/><path d=\"M155,181 L162,188 L175,174\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"186\" y=\"175\" width=\"110\" height=\"12\" rx=\"6\" fill=\"#D8DFE9\"/><rect x=\"150\" y=\"204\" width=\"24\" height=\"24\" rx=\"7\" fill=\"#D8DFE9\"/><rect x=\"186\" y=\"210\" width=\"80\" height=\"12\" rx=\"6\" fill=\"#D8DFE9\"/><rect x=\"302\" y=\"132\" width=\"56\" height=\"10\" rx=\"5\" fill=\"#3D5CD6\"/><rect x=\"302\" y=\"218\" width=\"56\" height=\"10\" rx=\"5\" fill=\"#3D5CD6\"/><path d=\"M312,142 L348,142 L334,180 L348,218 L312,218 L326,180 Z\" fill=\"#DCE5FB\"/><path d=\"M320,150 L340,150 L331,172 Z\" fill=\"#E09E3C\"/><path d=\"M322,210 L338,210 L330,190 Z\" fill=\"#E09E3C\"/></g></svg>"},{"id":"uncertified","name_zh":"未认证（引导认证）","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" width=\"480\" height=\"360\"><!-- scene: uncertified --><g><defs><clipPath id=\"stage\"><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\"/></clipPath></defs><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\" fill=\"#ECEFF4\"/><g clip-path=\"url(#stage)\"><circle cx=\"438\" cy=\"44\" r=\"92\" fill=\"#EEF3FE\"/><circle cx=\"34\" cy=\"322\" r=\"40\" fill=\"#EEF3FE\"/></g><ellipse cx=\"240\" cy=\"298\" rx=\"106\" ry=\"12\" fill=\"#D8DFE9\"/><circle cx=\"58\" cy=\"296\" r=\"10\" fill=\"#D8DFE9\"/><circle cx=\"82\" cy=\"316\" r=\"6\" fill=\"#EEF3FE\"/><circle cx=\"428\" cy=\"306\" r=\"9\" fill=\"#D8DFE9\"/><path d=\"M200,88 L258,106 L258,166 C258,202 232,224 200,234 C168,224 142,202 142,166 L142,106 Z\" fill=\"#DCE5FB\"/><circle cx=\"200\" cy=\"158\" r=\"34\" fill=\"none\" stroke=\"#A9B4C7\" stroke-width=\"6\" stroke-dasharray=\"10 9\"/><circle cx=\"188\" cy=\"158\" r=\"5\" fill=\"#A9B4C7\"/><circle cx=\"200\" cy=\"158\" r=\"5\" fill=\"#A9B4C7\"/><circle cx=\"212\" cy=\"158\" r=\"5\" fill=\"#A9B4C7\"/><rect x=\"288\" y=\"180\" width=\"116\" height=\"84\" rx=\"12\" fill=\"#FFFFFF\"/><rect x=\"302\" y=\"198\" width=\"70\" height=\"10\" rx=\"5\" fill=\"#D8DFE9\"/><rect x=\"302\" y=\"216\" width=\"50\" height=\"10\" rx=\"5\" fill=\"#DCF1EF\"/><circle cx=\"386\" cy=\"248\" r=\"14\" fill=\"#E09E3C\"/><circle cx=\"386\" cy=\"248\" r=\"6\" fill=\"#FFFFFF\"/><path d=\"M260,206 C270,206 274,208 280,212\" fill=\"none\" stroke=\"#2FA8A0\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"7 7\"/><path d=\"M290,218 L276,210 L280,224 Z\" fill=\"#2FA8A0\"/></g></svg>"},{"id":"no_messages","name_zh":"暂无消息","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" width=\"480\" height=\"360\"><!-- scene: no_messages --><g><defs><clipPath id=\"stage\"><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\"/></clipPath></defs><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\" fill=\"#ECEFF4\"/><g clip-path=\"url(#stage)\"><circle cx=\"438\" cy=\"44\" r=\"92\" fill=\"#EEF3FE\"/><circle cx=\"34\" cy=\"322\" r=\"40\" fill=\"#EEF3FE\"/></g><ellipse cx=\"240\" cy=\"298\" rx=\"106\" ry=\"12\" fill=\"#D8DFE9\"/><circle cx=\"58\" cy=\"296\" r=\"10\" fill=\"#D8DFE9\"/><circle cx=\"82\" cy=\"316\" r=\"6\" fill=\"#EEF3FE\"/><circle cx=\"428\" cy=\"306\" r=\"9\" fill=\"#D8DFE9\"/><circle cx=\"240\" cy=\"90\" r=\"8\" fill=\"#3D5CD6\"/><path d=\"M240,94 C210,94 194,116 192,144 L190,178 L290,178 L288,144 C286,116 270,94 240,94 Z\" fill=\"#5B7FF2\"/><rect x=\"184\" y=\"176\" width=\"112\" height=\"12\" rx=\"6\" fill=\"#3D5CD6\"/><circle cx=\"240\" cy=\"200\" r=\"10\" fill=\"#55617A\"/><path d=\"M168,122 A44 44 0 0 0 168,162\" fill=\"none\" stroke=\"#A9B4C7\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M312,122 A44 44 0 0 1 312,162\" fill=\"none\" stroke=\"#A9B4C7\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"160\" y=\"228\" width=\"160\" height=\"40\" rx=\"20\" fill=\"#FFFFFF\"/><circle cx=\"200\" cy=\"248\" r=\"6\" fill=\"#D8DFE9\"/><circle cx=\"240\" cy=\"248\" r=\"6\" fill=\"#D8DFE9\"/><circle cx=\"280\" cy=\"248\" r=\"6\" fill=\"#D8DFE9\"/><rect x=\"326\" y=\"256\" width=\"74\" height=\"28\" rx=\"14\" fill=\"#DCE5FB\"/></g></svg>"},{"id":"request_submitted","name_zh":"对接请求已提交","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" width=\"480\" height=\"360\"><!-- scene: request_submitted --><g><defs><clipPath id=\"stage\"><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\"/></clipPath></defs><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\" fill=\"#ECEFF4\"/><g clip-path=\"url(#stage)\"><circle cx=\"438\" cy=\"44\" r=\"92\" fill=\"#DDF2E6\"/><circle cx=\"34\" cy=\"322\" r=\"40\" fill=\"#DDF2E6\"/></g><ellipse cx=\"240\" cy=\"298\" rx=\"106\" ry=\"12\" fill=\"#D8DFE9\"/><circle cx=\"58\" cy=\"296\" r=\"10\" fill=\"#D8DFE9\"/><circle cx=\"82\" cy=\"316\" r=\"6\" fill=\"#DDF2E6\"/><circle cx=\"428\" cy=\"306\" r=\"9\" fill=\"#D8DFE9\"/><rect x=\"120\" y=\"190\" width=\"140\" height=\"96\" rx=\"12\" fill=\"#FFFFFF\"/><path d=\"M126,198 L190,244 L254,198\" fill=\"none\" stroke=\"#A9B4C7\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M260,238 C284,216 296,188 302,162\" fill=\"none\" stroke=\"#2FA8A0\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"8 8\"/><path d=\"M280,152 L350,112 L322,178 L306,154 Z\" fill=\"#2FA8A0\"/><path d=\"M280,152 L306,154 L350,112 Z\" fill=\"#1F8A84\"/><line x1=\"262\" y1=\"112\" x2=\"276\" y2=\"112\" fill=\"none\" stroke=\"#D8DFE9\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"248\" y1=\"130\" x2=\"262\" y2=\"130\" fill=\"none\" stroke=\"#D8DFE9\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"262\" y1=\"148\" x2=\"272\" y2=\"148\" fill=\"none\" stroke=\"#D8DFE9\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"352\" cy=\"86\" r=\"26\" fill=\"#FFFFFF\"/><path d=\"M340,86 L350,96 L366,76\" fill=\"none\" stroke=\"#2E9E5B\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>"},{"id":"signed_in_success","name_zh":"签到成功","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" width=\"480\" height=\"360\"><!-- scene: signed_in_success --><g><defs><clipPath id=\"stage\"><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\"/></clipPath></defs><rect x=\"16\" y=\"16\" width=\"448\" height=\"328\" rx=\"28\" fill=\"#ECEFF4\"/><g clip-path=\"url(#stage)\"><circle cx=\"438\" cy=\"44\" r=\"92\" fill=\"#DDF2E6\"/><circle cx=\"34\" cy=\"322\" r=\"40\" fill=\"#DDF2E6\"/></g><ellipse cx=\"240\" cy=\"298\" rx=\"106\" ry=\"12\" fill=\"#D8DFE9\"/><circle cx=\"58\" cy=\"296\" r=\"10\" fill=\"#D8DFE9\"/><circle cx=\"82\" cy=\"316\" r=\"6\" fill=\"#DDF2E6\"/><circle cx=\"428\" cy=\"306\" r=\"9\" fill=\"#D8DFE9\"/><rect x=\"150\" y=\"116\" width=\"180\" height=\"150\" rx=\"16\" fill=\"#FFFFFF\"/><rect x=\"150\" y=\"116\" width=\"180\" height=\"40\" rx=\"16\" fill=\"#5B7FF2\"/><rect x=\"150\" y=\"136\" width=\"180\" height=\"20\" rx=\"0\" fill=\"#5B7FF2\"/><line x1=\"190\" y1=\"106\" x2=\"190\" y2=\"122\" fill=\"none\" stroke=\"#55617A\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"106\" x2=\"290\" y2=\"122\" fill=\"none\" stroke=\"#55617A\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"240\" cy=\"204\" r=\"44\" fill=\"#DDF2E6\"/><path d=\"M218,204 L234,220 L262,188\" fill=\"none\" stroke=\"#2E9E5B\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"326\" y=\"88\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#E09E3C\" transform=\"rotate(22 331 93)\"/><circle cx=\"386\" cy=\"122\" r=\"7\" fill=\"#2FA8A0\"/><rect x=\"114\" y=\"98\" width=\"10\" height=\"10\" rx=\"2\" fill=\"#5B7FF2\" transform=\"rotate(-18 119 103)\"/><circle cx=\"136\" cy=\"142\" r=\"6\" fill=\"#1F8A84\"/><circle cx=\"356\" cy=\"210\" r=\"6\" fill=\"#DCE5FB\"/><path d=\"M352,116 L356,127 L367,131 L356,135 L352,146 L348,135 L337,131 L348,127 Z\" fill=\"#E09E3C\"/></g></svg>"}]};

const HEXES = {};
Object.keys(DATA.tokens).forEach(group => {
  Object.keys(DATA.tokens[group]).forEach(shade => {
    // build script embeds flat "GROUP/shade" -> "#RRGGBB" strings (already uppercase)
    HEXES[group + "/" + shade] = String(DATA.tokens[group][shade]).toUpperCase();
  });
});
const VAR_BY_HEX = {};
Object.keys(HEXES).forEach(k => { VAR_BY_HEX[HEXES[k]] = k; });

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}
function rgbToHex(c) {
  const h = v => ("0" + Math.round(v * 255).toString(16)).slice(-2).toUpperCase();
  return ("#" + h(c.r) + h(c.g) + h(c.b)).toUpperCase();
}
function log(msg) { try { figma.ui.postMessage({ type: "log", msg }); } catch (e) {} }

async function main() {
  const buildErrors = [];
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });

  // 1) live report page first (crash forensics)
  const reportPage = figma.createPage();
  reportPage.name = "Build Report";
  const rep = figma.createText();
  rep.characters = "started";
  reportPage.appendChild(rep);
  const lines = ["started " + new Date().toISOString()];
  const updateRep = stage => {
    try {
      lines.push(stage);
      rep.characters = lines.slice(-40).join("\n");
    } catch (e) {}
  };
  updateRep("report-page ok, fileKey=" + (figma.fileKey || "n/a"));

  // 2) idempotent cleanup: variables, styles, extra pages, page1 children
  try {
    figma.currentPage = figma.root.children[0];
    const keep = figma.currentPage;
    for (const c of figma.variables.getLocalVariableCollections()) c.remove();
    for (const child of [...keep.children]) child.remove();
    for (const p of [...figma.root.children]) {
      if (p.id !== keep.id && p.id !== reportPage.id) p.remove();
    }
    keep.name = "Empty States";
    updateRep("cleanup ok");
  } catch (e) { buildErrors.push("cleanup: " + e); }

  // 3) variables — setValueForMode (direct valuesForMode assignment silently fails, Q9)
  const varMap = {};
  try {
    const col = figma.variables.createVariableCollection("Design Tokens");
    const mode = col.modes[0].modeId;
    for (const name of Object.keys(HEXES)) {
      const v = figma.variables.createVariable("color/" + name, col, "COLOR");
      v.setValueForMode(mode, hexToRgb(HEXES[name]));
      varMap[HEXES[name]] = v;
    }
    updateRep("variables ok: " + Object.keys(varMap).length);
  } catch (e) { buildErrors.push("variables: " + e); }

  // 4) import SVG masters + bind every solid paint hex to its variable
  const frames = [];
  let boundCount = 0, unboundCount = 0, removedBlack = 0;
  const unboundHexes = {};
  let x = 0;
  for (const scene of DATA.scenes) {
    try {
      const node = figma.createNodeFromSvg(scene.svg);
      node.name = "illustration/" + scene.id;
      node.x = x; node.y = 0; x += 520;
      const targets = [node, ...node.findAll()];
      for (const n of targets) {
        if ("fills" in n && Array.isArray(n.fills)) {
          const fills = [...n.fills];
          let changed = false;
          const outFills = [];
          for (let i = 0; i < fills.length; i++) {
            const p = fills[i];
            if (p && p.type === "SOLID") {
              const hex = rgbToHex(p.color);
              const v = varMap[hex];
              if (v) {
                outFills.push(figma.variables.setBoundVariableForPaint(p, "color", v));
                boundCount++; changed = true;
              } else if (hex === "#000000") {
                // authored SVGs contain zero #000000 (gates-enforced), so any black
                // paint is an importer default (SVG fill=black on non-fillable
                // elements); remove it and account for it
                removedBlack++; changed = true;
              } else { unboundCount++; unboundHexes[hex] = (unboundHexes[hex] || 0) + 1;
                       outFills.push(p); }
            } else outFills.push(p);
          }
          if (changed) n.fills = outFills;
        }
        if ("strokes" in n && Array.isArray(n.strokes)) {
          const strokes = [...n.strokes];
          let changed = false;
          for (let i = 0; i < strokes.length; i++) {
            const p = strokes[i];
            if (p && p.type === "SOLID") {
              const hex = rgbToHex(p.color);
              const v = varMap[hex];
              if (v) {
                strokes[i] = figma.variables.setBoundVariableForPaint(p, "color", v);
                boundCount++; changed = true;
              } else { unboundCount++; unboundHexes[hex] = (unboundHexes[hex] || 0) + 1; }
            }
          }
          if (changed) n.strokes = strokes;
        }
      }
      frames.push({ id: scene.id, name_zh: scene.name_zh, nodeId: node.id,
                    w: node.width, h: node.height });
      updateRep("scene " + scene.id + " ok");
    } catch (e) { buildErrors.push("scene " + scene.id + ": " + e); }
  }
  if (unboundCount > 0) buildErrors.push("unbound paints: " + JSON.stringify(unboundHexes));

  figma.viewport.scrollAndZoomIntoView(frames.map(f => figma.getNodeById(f.nodeId)).filter(Boolean));

  // 5) final report: canvas page + clipboard (dual channel)
  const report = {
    fileKey: figma.fileKey || null,
    rootName: figma.root.name,
    frames: frames,
    variables: Object.keys(varMap).length,
    boundPaints: boundCount,
    unboundPaints: unboundCount,
    removedBlackPaints: removedBlack,
    buildErrors: buildErrors,
  };
  updateRep("FINAL " + JSON.stringify(report));
  const rep2 = figma.createText();
  rep2.characters = JSON.stringify(report, null, 2);
  reportPage.appendChild(rep2);
  rep2.x = 0; rep2.y = 400;
  try { figma.ui.postMessage({ type: "report", text: JSON.stringify(report) }); } catch (e) {}
  try { figma.ui.postMessage({ type: "done", payload: report }); } catch (e) {}
  try { figma.closePlugin(); } catch (e) {}   // release the running toast
}

main().catch(e => {
  try { figma.ui.postMessage({ type: "fail", msg: String(e) }); } catch (e2) {}
  try { figma.closePlugin(); } catch (e3) {}
});
