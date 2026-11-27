/* Empty-State Illustrations Builder — idempotent Figma build.
   Flow (Q14 skeleton): report page -> cleanup -> COLOR variables (setValueForMode!)
   -> createNodeFromSvg per scene -> bind every solid paint hex to its variable
   (setBoundVariableForPaint helper) -> arrange frames -> report JSON to canvas + clipboard. */
const DATA = /*__DATA__*/;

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
