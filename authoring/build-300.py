# -*- coding: utf-8 -*-
"""Append chapters 101-300 (bilingual) into data/story.zh.js and data/story.en.js."""
import glob
import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ZH = ROOT / "data" / "story.zh.js"
EN = ROOT / "data" / "story.en.js"
KINDS = {"cmd", "out", "ok", "err", "warn", "dim", "bar"}
CJK = re.compile(r"[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]")
BADGES = {
    "cmd": "CMD", "vscode": "CODE", "log": "LOG", "bash": "SH", "browser": "WEB",
    "taskmgr": "TASK", "explorer": "FILES", "desktop": "OS", "dialog": "DLG",
}

COMPLETE = {
    "zh": ("过关：{t}", "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"),
    "en": ("Cleared: {t}", "Trap dodged and the service keeps running.\nNext chapter, a new trap is already on its way."),
}
INTRO_SUFFIX = {"zh": "\n问题就摆在眼前。", "en": "\nThe problem is right in front of you."}
SETUP = {"zh": "这一章的目标很简单：{g}", "en": "The goal of this chapter is simple: {g}"}
YOU = {"zh": "“这次又是哪里不对？”", "en": "\"What's wrong this time?\""}
END = {
    "zh": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
    "en": "The problem is contained for now.\nNext chapter, another trap is waiting.",
}
LOG = {"zh": "你选了：{t}", "en": "You picked: {t}"}
BRANCH_OK = {"zh": "你选了：{t}。\n这一步稳住了。", "en": "You pick: {t}.\nThis holds."}
BRANCH_BAD = {
    "zh": "你选了：{t}。\n当时看着挺合理，代价很快就来了。",
    "en": "You pick: {t}.\nIt looked reasonable at the time; the bill arrives soon.",
}


def atomic_write(path: Path, text: str):
    tmp = path.with_name(path.name + ".tmp")
    with open(tmp, "w", encoding="utf-8", newline="") as f:
        f.write(text)
        f.flush()
        os.fsync(f.fileno())
    os.replace(tmp, path)


def load_data(path: Path):
    raw = path.read_text(encoding="utf-8")
    i = raw.index("{")
    head = raw[:i]
    payload = json.loads(raw[i:].rstrip().rstrip(";"))
    return head, payload


def dump_data(head: str, payload) -> str:
    return head + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n"


def pair(v, where, errors):
    if not isinstance(v, list) or len(v) != 2 or not all(isinstance(x, str) and x.strip() for x in v):
        errors.append(f"{where}: expected [zh, en]")
        return
    if CJK.search(v[1]):
        errors.append(f"{where}: English contains CJK: {v[1][:60]}")


def layout(nsteps, cid):
    choices = []
    num = 4
    for _ in range(nsteps):
        choices.append((f"{cid}-{num:03d}", num + 1))
        num += 3
    final_id = f"{cid}-{num:03d}"
    return choices, final_id, f"{cid}-end"


def path_minutes(nsteps):
    return 30 + nsteps * 30 + 20


def build_chapter(spec, lang, errors):
    cid = spec["id"]
    lk = "zh" if lang == 0 else "en"
    title = spec["title"][lang]
    steps = spec["steps"]
    choices, final_id, end_id = layout(len(steps), cid)
    nodes = {}

    def plain(nid, speaker, text, nxt):
        nodes[nid] = {"speaker": speaker, "text": text, "next": nxt, "effects": {"time": 10}}

    plain(f"{cid}-001", "narrator", spec["tagline"][lang] + INTRO_SUFFIX[lk], f"{cid}-002")
    plain(f"{cid}-002", "narrator", SETUP[lk].format(g=spec["goal"][lang]), f"{cid}-003")
    plain(f"{cid}-003", "you", YOU[lk], choices[0][0])
    for k, st in enumerate(steps):
        cnode, bbase = choices[k]
        nxt = choices[k + 1][0] if k + 1 < len(steps) else final_id
        opts = []
        allopts = [st["correct"]] + list(st["wrong"])
        for oi, o in enumerate(allopts):
            target = f"{cid}-{bbase:03d}{'abc'[oi]}"
            correct = oi == 0
            opts.append({
                "text": o["text"][lang],
                "next": target,
                "correct": correct,
                "effects": {"sanity": 2 if correct else (-5 if oi == 1 else -6), "time": 10},
                "log": LOG[lk].format(t=o["text"][lang]),
                "why": o["why"][lang],
            })
            plain(target, "narrator",
                  (BRANCH_OK if correct else BRANCH_BAD)[lk].format(t=o["text"][lang]), nxt)
        nodes[cnode] = {"speaker": "narrator", "text": st["prompt"][lang], "choices": opts, "effects": {"time": 10}}
    plain(final_id, "narrator", END[lk], end_id)
    nodes[end_id] = {"type": "chapterEnd", "effects": {"time": 10}}

    screens = {}
    targets = ["001", f"{int(choices[0][0].split('-')[1]):03d}"]
    targets.append(f"{int(choices[-1][0].split('-')[1]):03d}")
    for i, sc in enumerate(spec["screens"]):
        sid = f"{cid}-{targets[i]}"
        app = sc["app"]
        screens[sid] = {
            "app": app,
            "badge": BADGES.get(app, app.upper()),
            "title": title,
            "lines": [[ln[0], ln[1 + lang]] for ln in sc["lines"]],
        }
    complete = spec.get("complete")
    if complete:
        ctitle, ctext = complete[lang][0], complete[lang][1]
    else:
        ctitle = COMPLETE[lk][0].format(t=title)
        ctext = COMPLETE[lk][1]
    return {
        "id": cid,
        "number": str(int(spec["num"])),
        "title": title,
        "tagline": spec["tagline"][lang],
        "goal": spec["goal"][lang],
        "status": "ready",
        "minutes": path_minutes(len(steps)),
        "start": f"{cid}-001",
        "complete": {"title": ctitle, "text": ctext},
        "screens": screens,
        "nodes": nodes,
    }


def validate_spec(spec, errors):
    where = f"{spec.get('_file','?')}/{spec.get('id','?')}"
    if not re.fullmatch(r"ch\d+", str(spec.get("id"))):
        errors.append(f"{where}: bad id")
    for k in ("title", "tagline", "goal"):
        pair(spec.get(k), f"{where}.{k}", errors)
    steps = spec.get("steps")
    if not isinstance(steps, list) or len(steps) not in (2, 3):
        errors.append(f"{where}: steps must have 2 or 3")
        return
    for si, st in enumerate(steps):
        sw = f"{where}.steps[{si}]"
        pair(st.get("prompt"), f"{sw}.prompt", errors)
        pair(st.get("correct", {}).get("text"), f"{sw}.correct.text", errors)
        pair(st.get("correct", {}).get("why"), f"{sw}.correct.why", errors)
        wrong = st.get("wrong")
        if not isinstance(wrong, list) or len(wrong) != 2:
            errors.append(f"{sw}: wrong must have 2")
        else:
            for wi, w in enumerate(wrong):
                pair(w.get("text"), f"{sw}.wrong[{wi}].text", errors)
                pair(w.get("why"), f"{sw}.wrong[{wi}].why", errors)
    scr = spec.get("screens")
    if not isinstance(scr, list) or len(scr) != 3:
        errors.append(f"{where}: screens must have 3")
        return
    for si, sc in enumerate(scr):
        sw = f"{where}.screens[{si}]"
        if not isinstance(sc.get("app"), str) or not sc.get("app"):
            errors.append(f"{sw}.app missing")
        lines = sc.get("lines")
        if not isinstance(lines, list) or not (2 <= len(lines) <= 6):
            errors.append(f"{sw}.lines must have 2-6")
            continue
        for li, ln in enumerate(lines):
            if not isinstance(ln, list) or len(ln) != 3:
                errors.append(f"{sw}.lines[{li}]: expected [kind, zh, en]")
                continue
            if ln[0] not in KINDS:
                errors.append(f"{sw}.lines[{li}]: bad kind {ln[0]}")
            pair([ln[1], ln[2]], f"{sw}.lines[{li}]", errors)


def check_data(data, lang, errors):
    chapters = data["chapters"]
    if len(chapters) != 300 and os.environ.get("ALLOW_PARTIAL") != "1":
        errors.append(f"{lang}: expected 300 chapters, got {len(chapters)}")
    seen = set()
    for ch in chapters:
        cid = ch["id"]
        if cid in seen:
            errors.append(f"{lang}: duplicate {cid}")
        seen.add(cid)
        nodes = ch["nodes"]
        start = ch["start"]
        # choice structure
        for nid, nd in nodes.items():
            if nd.get("choices"):
                cflags = [c.get("correct") is True for c in nd["choices"]]
                if cflags.count(True) != 1:
                    errors.append(f"{lang}/{cid}/{nid}: must have exactly one correct")
                if not cflags[0]:
                    errors.append(f"{lang}/{cid}/{nid}: correct option must be first")
            elif nd.get("type") != "chapterEnd" and "next" not in nd:
                errors.append(f"{lang}/{cid}/{nid}: no next/choices/end")
        # path times on every route (memoized per node)
        times = {}
        def walk_time(nid):
            if nid in times:
                return times[nid]
            if nid not in nodes:
                errors.append(f"{lang}/{cid}: missing node {nid}")
                return 0
            nd = nodes[nid]
            own = nd.get("effects", {}).get("time", 0)
            if nd.get("choices"):
                vals = set()
                for c in nd["choices"]:
                    vals.add(own + c.get("effects", {}).get("time", 0) + walk_time(c["next"]))
                if len(vals) != 1:
                    errors.append(f"{lang}/{cid}/{nid}: option path times differ {sorted(vals)}")
                times[nid] = vals.pop()
            elif nd.get("type") == "chapterEnd":
                times[nid] = own
            else:
                times[nid] = own + walk_time(nd["next"])
            return times[nid]
        pt = walk_time(start)
        if pt != ch["minutes"]:
            errors.append(f"{lang}/{cid}: minutes {ch['minutes']} != path {pt}")
        # reachability
        reach = set()
        stack = [start]
        while stack:
            nid = stack.pop()
            if nid in reach or nid not in nodes:
                continue
            reach.add(nid)
            nd = nodes[nid]
            if nd.get("choices"):
                stack.extend(c["next"] for c in nd["choices"])
            elif "next" in nd:
                stack.append(nd["next"])
        if reach != set(nodes):
            errors.append(f"{lang}/{cid}: unreachable nodes {sorted(set(nodes) - reach)[:5]}")
        # screens
        scr = ch.get("screens", {})
        if len(scr) < 3:
            errors.append(f"{lang}/{cid}: <3 screens")
        for sid in scr:
            if sid not in nodes:
                errors.append(f"{lang}/{cid}: screen on unknown node {sid}")
        first_idx = min((int(re.search(r"-(\d+)", sid).group(1)) for sid in scr), default=999)
        if first_idx > 4:
            errors.append(f"{lang}/{cid}: first screen index {first_idx} > 4")
        for sid, sc in scr.items():
            for ln in sc.get("lines", []):
                if ln[0] not in KINDS:
                    errors.append(f"{lang}/{cid}/{sid}: bad kind {ln[0]}")
                if lang == 1 and CJK.search(ln[1]):
                    errors.append(f"{lang}/{cid}/{sid}: CJK in en screen")


def main():
    specs = []
    errors = []
    for f in sorted(glob.glob(str(Path(__file__).resolve().parent / "chapters-*.json"))):
        try:
            raw = json.loads(Path(f).read_text(encoding="utf-8"))
        except Exception as e:
            errors.append(f"{f}: invalid JSON: {e}")
            continue
        items = raw.get("chapters", raw) if isinstance(raw, dict) else raw
        for it in items:
            it["_file"] = Path(f).name
            specs.append(it)
            validate_spec(it, errors)
    if errors:
        print(f"{len(errors)} spec errors:")
        for e in errors[:80]:
            print(" -", e)
        sys.exit(1)
    specs.sort(key=lambda s: int(s["num"]))
    nums = [int(s["num"]) for s in specs]
    dup = sorted({n for n in nums if nums.count(n) > 1})
    if dup:
        print("duplicate chapter numbers:", dup)
        sys.exit(1)
    print(f"specs OK: {len(specs)} chapters ({min(nums)}..{max(nums)})")

    heads = []
    payloads = []
    for path, lang in ((ZH, 0), (EN, 1)):
        head, data = load_data(path)
        data["chapters"] = [c for c in data["chapters"] if int(c["number"]) < 101]
        for s in specs:
            data["chapters"].append(build_chapter(s, lang, errors))
        data["chapters"].sort(key=lambda c: int(c["number"]))
        # text updates for 300 chapters
        if lang == 0:
            data["meta"]["version"] = "3.0.0"
            data["ui"]["selectSub"] = "选错会失败，但失败也会解锁下一章。三百章全部通关，游戏才算通关。"
            data["endings"]["good"]["body"] = (
                "三百章全部通关。从装 Git 到用 Rust 重写自己的 Web 后端，再到把 Minecraft Mod 也折腾一遍，它真的上线了。\n"
                "总耗时：{hours}。你决定明天再写文档。"
            )
        else:
            data["meta"]["version"] = "3.0.0"
            data["ui"]["selectSub"] = "A wrong choice fails the chapter, but a failed chapter still unlocks the next one. Clear all three hundred chapters to clear the game."
            data["endings"]["good"]["body"] = (
                "All three hundred chapters cleared. From installing Git to rewriting your web backend in Rust, "
                "and even dragging a Minecraft mod through it, it's actually live.\n"
                "Total time: {hours}. You decide to write the docs tomorrow."
            )
        check_data(data, lang, errors)
        heads.append(head)
        payloads.append(data)

    if errors:
        print(f"{len(errors)} data errors:")
        for e in errors[:80]:
            print(" -", e)
        sys.exit(1)
    atomic_write(ZH, dump_data(heads[0], payloads[0]))
    atomic_write(EN, dump_data(heads[1], payloads[1]))
    total = sum(c["minutes"] for c in payloads[0]["chapters"])
    print(f"wrote 300 chapters, total {total} minutes = {total//60}h {total%60}m")
    print(f"screens: {sum(len(c['screens']) for c in payloads[0]['chapters'])}")


if __name__ == "__main__":
    main()
