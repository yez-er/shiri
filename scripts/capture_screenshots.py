"""Render Shiri's real UI in a disposable Chromium browser profile, using built-in demo data."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "screenshots"
VIEWS = [(0, "01-today"), (1, "02-cycle"), (2, "03-habits"), (4, "04-map"), (6, "05-recap")]
MARKER = "> **图片说明**：以下为依据现有界面布局制作的示意图，使用虚构演示数据。实际浏览器截图可通过随附脚本生成。"
ACTUAL = "> **图片说明**：以下为从实际运行的拾日工作台捕获的浏览器截图，使用内置演示数据，不包含个人记录。"

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    source = ROOT / "dist" / "index.html"
    if not source.exists():
        raise SystemExit("请将展示包合并到拾日的源码仓库根目录。")
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context(viewport={"width": 1440, "height": 1000}, device_scale_factor=1.5, locale="zh-CN", timezone_id="Asia/Shanghai")
        page = context.new_page()
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.goto(source.as_uri(), wait_until="load")
        page.get_by_role("button", name="体验示例", exact=True).click()
        for index, filename in VIEWS:
            page.locator(f'#side button[data-a="go"][data-id="{index}"]').click()
            page.locator("main h1").wait_for()
            page.evaluate("document.fonts.ready")
            page.screenshot(path=str(OUT / (filename + ".png")), full_page=True, animations="disabled")
            print(f"Captured {filename}.png")
        if errors:
            raise RuntimeError("\n".join(errors))
        context.close()
        browser.close()
    readme = ROOT / "README.md"
    text = readme.read_text(encoding="utf-8")
    if MARKER in text:
        text = text.replace(MARKER, ACTUAL).replace("docs/previews/", "docs/screenshots/")
        readme.write_text(text, encoding="utf-8")
        print("README.md has been switched to real screenshots.")
    elif ACTUAL in text:
        print("README.md already links to real screenshots.")
    else:
        print("README.md has been customized; update screenshot links manually.")

if __name__ == "__main__":
    main()
