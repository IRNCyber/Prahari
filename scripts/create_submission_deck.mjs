import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "file:///C:/Users/rohan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs";

const root = "C:/Users/rohan/PycharmProjects/Prahari";
const outDir = path.join(root, "artifacts", "submission");
await fs.mkdir(outDir, { recursive: true });

const presentation = Presentation.create({ slideSize: { width: 1280, height: 720 } });
const colors = {
  ink: "#E8EEF6",
  muted: "#9AAFC4",
  bg: "#070B12",
  panel: "#101820",
  line: "#243140",
  teal: "#2DD4BF",
  tealDark: "#0F766E",
  amber: "#FDE68A",
  red: "#FCA5A5",
  white: "#FFFFFF",
};
const font = "Arial";

function box(slide, left, top, width, height, fill = "none", line = "none", radius = "rounded") {
  return slide.shapes.add({
    geometry: radius === "square" ? "rect" : "roundRect",
    position: { left, top, width, height },
    fill,
    line: { style: "solid", fill: line, width: line === "none" ? 0 : 1 },
  });
}

function text(slide, value, left, top, width, height, style = {}) {
  const shape = slide.shapes.add({
    geometry: "textbox",
    position: { left, top, width, height },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  shape.text = value;
  shape.text.style = { fontFamily: font, color: colors.ink, fontSize: "18pt", ...style };
  return shape;
}

function footer(slide, number) {
  text(slide, "PRAHARI  /  AI ON-CALL ENGINEER", 64, 681, 420, 18, { fontSize: "9pt", color: colors.muted, bold: true });
  text(slide, String(number).padStart(2, "0"), 1180, 681, 36, 18, { fontSize: "9pt", color: colors.muted, bold: true, align: "right" });
}

function title(slide, kicker, heading, subtitle, number) {
  text(slide, kicker.toUpperCase(), 64, 46, 420, 22, { fontSize: "10pt", color: colors.teal, bold: true, letterSpacing: 1.2 });
  text(slide, heading, 64, 80, 1080, 104, { fontSize: "30pt", bold: true, color: colors.white });
  text(slide, subtitle, 64, 180, 1030, 52, { fontSize: "15pt", color: colors.muted });
  footer(slide, number);
}

function pill(slide, label, left, top, width, fill, color = colors.ink) {
  box(slide, left, top, width, 34, fill, fill);
  text(slide, label, left + 12, top + 7, width - 24, 18, { fontSize: "11pt", color, bold: true, align: "center" });
}

// Cover
{
  const slide = presentation.slides.add();
  slide.background.fill = colors.bg;
  box(slide, 796, 0, 484, 720, colors.tealDark, colors.tealDark, "square");
  box(slide, 860, 125, 300, 300, "#102824", colors.teal, "rounded");
  box(slide, 925, 190, 170, 170, colors.bg, colors.teal, "rounded");
  text(slide, "P", 973, 218, 74, 90, { fontSize: "54pt", bold: true, color: colors.teal, align: "center" });
  text(slide, "AI ON-CALL ENGINEER", 64, 72, 560, 26, { fontSize: "12pt", color: colors.teal, bold: true, letterSpacing: 1.2 });
  text(slide, "Prahari", 64, 142, 640, 86, { fontSize: "54pt", color: colors.white, bold: true });
  text(slide, "Evidence-backed incident response with human-controlled remediation", 68, 254, 590, 94, { fontSize: "24pt", color: colors.muted });
  text(slide, "Hackathon project  |  IRNCyber", 68, 580, 420, 24, { fontSize: "13pt", color: colors.muted });
  text(slide, "A practical on-call workflow for safer, faster recovery", 68, 616, 570, 26, { fontSize: "13pt", color: colors.ink, bold: true });
}

// Problem
{
  const slide = presentation.slides.add();
  slide.background.fill = colors.bg;
  title(slide, "The problem", "Incident response loses time before anyone changes code", "Operators must connect fragmented evidence while pressure is highest.", 2);
  const cards = [
    ["Signal overload", "Metrics, logs, deploys, dependencies, and alerts live in different places.", colors.red],
    ["Unsafe urgency", "A quick fix can hide the cause or change production before verification.", colors.amber],
    ["Weak handoff", "Teams lose the reasoning, evidence, and approval trail after recovery.", colors.teal],
  ];
  cards.forEach(([head, body, accent], index) => {
    const left = 64 + index * 386;
    box(slide, left, 258, 350, 244, colors.panel, colors.line);
    box(slide, left, 258, 350, 7, accent, accent, "square");
    text(slide, head, left + 24, 292, 300, 36, { fontSize: "20pt", bold: true, color: colors.white });
    text(slide, body, left + 24, 354, 296, 100, { fontSize: "16pt", color: colors.muted });
  });
  text(slide, "The missing layer is a trusted path from first signal to verified decision.", 64, 560, 1000, 36, { fontSize: "19pt", color: colors.teal, bold: true });
}

// Solution architecture
{
  const slide = presentation.slides.add();
  slide.background.fill = colors.bg;
  title(slide, "The solution", "Prahari turns scattered signals into an auditable response", "The system gathers evidence, proposes a branch-only change, and keeps risky actions behind policy gates.", 3);
  const nodes = [
    ["Target service", "health · metrics · logs", 64, 280, colors.tealDark],
    ["Evidence layer", "alerts · deploys · dependencies", 330, 280, "#18324A"],
    ["AI investigation", "diagnosis · incident memory", 596, 280, "#2A2110"],
    ["Verifier", "tests · regression · replay", 862, 280, "#2A1214"],
  ];
  nodes.forEach(([head, body, left, top, fill]) => {
    box(slide, left, top, 220, 130, fill, colors.line);
    text(slide, head, left + 18, top + 24, 184, 28, { fontSize: "16pt", bold: true, color: colors.white, align: "center" });
    text(slide, body, left + 18, top + 66, 184, 40, { fontSize: "12pt", color: colors.muted, align: "center" });
  });
  [284, 550, 816].forEach(left => {
    box(slide, left, 332, 34, 5, colors.teal, colors.teal, "square");
  });
  box(slide, 330, 486, 620, 82, colors.panel, colors.teal);
  text(slide, "Human approval", 358, 505, 220, 28, { fontSize: "17pt", bold: true, color: colors.teal });
  text(slide, "Policy decides what can be recorded, escalated, or deployed.", 580, 505, 330, 28, { fontSize: "14pt", color: colors.muted });
}

// Workflow
{
  const slide = presentation.slides.add();
  slide.background.fill = colors.bg;
  title(slide, "The workflow", "Every incident follows a visible, reviewable path", "The dashboard makes the next safe action obvious and keeps the operator in control.", 4);
  const steps = [
    ["1", "Detect", "Alert or demo fault"],
    ["2", "Investigate", "Collect evidence"],
    ["3", "Verify", "Run gates and replay"],
    ["4", "Approve", "Record human decision"],
  ];
  steps.forEach(([number, head, body], index) => {
    const left = 78 + index * 286;
    box(slide, left, 292, 220, 176, colors.panel, colors.line);
    box(slide, left + 20, 316, 48, 48, index === 3 ? "#2A2110" : colors.tealDark, index === 3 ? colors.amber : colors.teal);
    text(slide, number, left + 20, 326, 48, 30, { fontSize: "18pt", bold: true, align: "center", color: index === 3 ? colors.amber : colors.white });
    text(slide, head, left + 20, 392, 180, 28, { fontSize: "17pt", bold: true, color: colors.white });
    text(slide, body, left + 20, 430, 180, 24, { fontSize: "12pt", color: colors.muted });
    if (index < 3) box(slide, left + 228, 338, 42, 4, colors.teal, colors.teal, "square");
  });
  pill(slide, "No automatic production deploy", 448, 536, 384, "#2A1214", colors.red);
}

// Automation and safety
{
  const slide = presentation.slides.add();
  slide.background.fill = colors.bg;
  title(slide, "Automation with boundaries", "Safe automation handles the routine work", "Read-only automation can investigate and verify. Healing, approval, and deployment remain explicit operator actions.", 5);
  box(slide, 64, 270, 500, 270, colors.panel, colors.line);
  text(slide, "Safe to automate", 94, 302, 400, 32, { fontSize: "20pt", bold: true, color: colors.teal });
  ["Refresh incident state", "Collect metrics, logs, and deploy evidence", "Run tests and traffic replay", "Update the audit timeline"].forEach((item, index) => {
    box(slide, 96, 360 + index * 38, 10, 10, colors.teal, colors.teal);
    text(slide, item, 122, 352 + index * 38, 386, 26, { fontSize: "14pt", color: colors.ink });
  });
  box(slide, 634, 270, 582, 270, "#1A160C", colors.amber);
  text(slide, "Requires a human", 664, 302, 480, 32, { fontSize: "20pt", bold: true, color: colors.amber });
  ["Heal or alter service state", "Approve a proposed remediation", "Create a change record", "Deploy to a hosting provider"].forEach((item, index) => {
    box(slide, 666, 360 + index * 38, 10, 10, colors.amber, colors.amber);
    text(slide, item, 692, 352 + index * 38, 460, 26, { fontSize: "14pt", color: colors.ink });
  });
}

// Demo / close
{
  const slide = presentation.slides.add();
  slide.background.fill = colors.bg;
  title(slide, "The demo", "A realistic incident, from failure to verified recovery", "Prahari ships as a local Docker demo with a responsive dashboard and production integration contracts.", 6);
  const left = 64;
  const rows = [
    ["Trigger", "Inject a bad deployment or provider outage"],
    ["Investigate", "See metrics, logs, deploy history, and diagnosis"],
    ["Verify", "Confirm suite, regression, and replay gates"],
    ["Decide", "Approve, escalate, or heal with an audit trail"],
  ];
  rows.forEach(([head, body], index) => {
    const top = 264 + index * 66;
    text(slide, head, left, top, 160, 28, { fontSize: "16pt", bold: true, color: colors.teal });
    text(slide, body, left + 190, top, 600, 28, { fontSize: "16pt", color: colors.ink });
    box(slide, left, top + 42, 820, 1, colors.line, colors.line, "square");
  });
  box(slide, 940, 274, 250, 160, colors.tealDark, colors.teal);
  text(slide, "Prahari", 970, 304, 190, 38, { fontSize: "24pt", bold: true, color: colors.white, align: "center" });
  text(slide, "Make the next safe action clear.", 968, 362, 194, 52, { fontSize: "14pt", color: colors.ink, align: "center" });
  text(slide, "github.com/IRNCyber/Prahari", 64, 592, 430, 24, { fontSize: "13pt", color: colors.muted });
}

for (const [index, slide] of presentation.slides.items.entries()) {
  const png = await presentation.export({ slide, format: "png", scale: 1 });
  await fs.writeFile(path.join(outDir, `slide-${String(index + 1).padStart(2, "0")}.png`), new Uint8Array(await png.arrayBuffer()));
}
const pptx = await PresentationFile.exportPptx(presentation);
await pptx.save(path.join(outDir, "Prahari_Pitch_Deck.pptx"));
