import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "路线规划";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "route_plan",
    description: "路线规划：按参数返回徒步登山方案。",
    parameters: {"level":{"type":"string","description":"水平（新手/初级/中级/高级/亲子），默认新手"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const level = a.level || "新手";
  const rows = {
    "新手": { route: "往返5-8km，爬升<500m", check: "查天气/轨迹/下撤点", tip: "新手先短后长，结伴而行" },
    "初级": { route: "8-12km，爬升500-800m", check: "下载离线地图/记录起点", tip: "手机电量充足，告知家人行程" },
    "中级": { route: "12-18km，爬升800-1200m", check: "备头灯（防天黑）", tip: "计算天黑时间，预留2小时富余" },
    "高级": { route: "18-25km+，爬升1200m+", check: "专业装备+体能评估", tip: "高难路线需经验，勿逞强" },
    "亲子": { route: "3-5km，爬升<300m", check: "儿童休息点/补给站", tip: "亲子路线短而有趣" },
  };
  const r = rows[level] || rows["新手"];
  return { output: { level, route: r.route, check: r.check, tip: r.tip, note: "路线规划：查天气（雷雨勿上山）、下载离线轨迹、评估天黑时间、告知家人。" } };
})(args),
  }));
}

export { apply, inject, name };
