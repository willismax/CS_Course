"""把 HackMD 題解（hackmd-note.txt）與 meta.py 合成網站用的 problems.js，並驗證每個題解。

用法：python tools/build.py
  - 讀 tools/hackmd-note.txt（HackMD 下載的原文）與 tools/meta.py
  - 每個寫法都對每筆測資實際執行一次，和參考題解比對
  - 產生 ../problems.js，並在終端機列出執行錯誤或輸出不同的寫法
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from meta import META  # noqa: E402

SOURCE_URL = "https://hackmd.io/@wiimax/tqc-python"


def parse(note: str):
    """回傳 [(類別名稱, [(題號, [程式碼, ...]), ...]), ...]。"""
    cats, cur_cat, cur_prob, in_code, buf = [], None, None, False, []
    for line in note.splitlines():
        if in_code:
            if line.strip() == "```":
                cur_prob[1].append("\n".join(buf).rstrip() + "\n")
                in_code, buf = False, []
            else:
                buf.append(line.rstrip())
            continue
        if m := re.match(r"^## (.+)", line):
            cur_cat = (m.group(1).strip(), [])
            cats.append(cur_cat)
            cur_prob = None
        elif m := re.match(r"^### (\d{3})\s*$", line):
            cur_prob = (m.group(1), [])
            cur_cat[1].append(cur_prob)
        elif re.match(r"^```(py|python)=?\s*$", line) and cur_prob is not None:
            in_code = True
    return cats


def normalize(s: str) -> str:
    return "\n".join(l.rstrip() for l in s.replace("\r\n", "\n").split("\n")).rstrip()


def run(code: str, stdin: str, files: dict):
    """回傳 (輸出, 錯誤訊息或 None)。"""
    with tempfile.TemporaryDirectory() as d:
        for name, text in files.items():
            Path(d, name).write_text(text, encoding="utf-8", newline="")
        Path(d, "main.py").write_text(code, encoding="utf-8")
        try:
            p = subprocess.run(
                [sys.executable, "-X", "utf8", "main.py"], cwd=d, input=stdin,
                capture_output=True, text=True, encoding="utf-8", timeout=15,
            )
        except subprocess.TimeoutExpired:
            return "", "執行逾時"
        if p.returncode != 0:
            last = p.stderr.strip().splitlines()[-1] if p.stderr.strip() else "未知錯誤"
            return p.stdout, last
        return p.stdout, None


def main():
    note = (HERE / "hackmd-note.txt").read_text(encoding="utf-8")
    cats_out, report, total = [], [], 0
    for ci, (cat_name, probs) in enumerate(parse(note), 1):
        items = []
        for pid, codes in probs:
            if pid not in META:
                sys.exit(f"meta.py 缺少 {pid}")
            if not codes:
                sys.exit(f"{pid} 沒有題解程式碼")
            m = META[pid]
            base_files = m.get("files", {})
            tests = [t if isinstance(t, dict) else {"input": t} for t in m["tests"]]
            ref = m.get("ref", 0)
            expected = []
            for t in tests:
                out, err = run(codes[ref], t["input"], {**base_files, **t.get("files", {})})
                if err:
                    sys.exit(f"{pid} 參考題解（寫法 {ref + 1}）執行失敗：{err}\n輸入：{t['input']!r}")
                expected.append(out)
            solutions = []
            for si, code in enumerate(codes):
                status, note_text = "ok", ""
                if si != ref:
                    for ti, t in enumerate(tests):
                        out, err = run(code, t["input"], {**base_files, **t.get("files", {})})
                        if err:
                            status, note_text = "error", err
                            break
                        if normalize(out) != normalize(expected[ti]):
                            status, note_text = "differs", f"測資 {ti + 1}"
                            break
                    if status != "ok":
                        report.append(f"{pid} 寫法 {si + 1}：{status}　{note_text}")
                solutions.append({"code": code, "status": status, "note": note_text})
            items.append({
                "id": pid, "title": m["title"], "desc": m["desc"], "ref": ref,
                "solutions": solutions, "tests": tests, "files": base_files,
            })
            total += 1
        cats_out.append({"id": ci, "name": cat_name, "problems": items})

    extra = set(META) - {p["id"] for c in cats_out for p in c["problems"]}
    if extra:
        sys.exit(f"meta.py 有 hackmd-note.txt 沒有的題號：{sorted(extra)}")

    data = {"source": SOURCE_URL, "categories": cats_out}
    js = "window.TQC = " + json.dumps(data, ensure_ascii=False, indent=1).replace("</", "<\\/") + ";\n"
    (HERE.parent / "problems.js").write_text(js, encoding="utf-8", newline="\n")
    print(f"已產生 problems.js：{total} 題，{sum(len(p['solutions']) for c in cats_out for p in c['problems'])} 個寫法")
    print("需要留意的寫法：" if report else "所有寫法都和參考題解一致。")
    for r in report:
        print("  " + r)


if __name__ == "__main__":
    main()
