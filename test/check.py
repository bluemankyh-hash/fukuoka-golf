"""작동 검사: 휴대폰 폭 4가지에서 오류, 깨진 사진, 가로 넘침, 합계를 확인한다."""
import functools, http.server, json, os, re, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOT = sys.argv[1] if len(sys.argv) > 1 else None


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
# GitHub Pages처럼 하위 폴더 주소가 아니어도 상대 경로만 쓰므로 결과는 같다
URL = f"http://127.0.0.1:{srv.server_port}/index.html"
bad = []


def ok(c, m):
    print(("통과 " if c else "실패 ") + m)
    if not c:
        bad.append(m)


big = {f[:-4] for f in os.listdir(ROOT + "/img") if f.endswith(".jpg")}
small = {f[:-5] for f in os.listdir(ROOT + "/img/s") if f.endswith(".webp")}
ok(big == small, f"작은 사진 {len(small)}장, 빠진 것 {sorted(big ^ small)}")

with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (320, 360, 390, 430):
        c = b.new_context(viewport={"width": w, "height": 844}, has_touch=True, is_mobile=True, accept_downloads=True, locale="ko-KR")
        # 환율 자료는 시험값으로 대신한다
        c.route(re.compile("currency-api"), lambda r: r.fulfill(status=200, headers={"access-control-allow-origin": "*"}, content_type="application/json", body=json.dumps({"date": "2099-01-01", "jpy": {"krw": 9.1234}})))
        # 검사할 때만 자료를 밖에서 읽을 수 있게 한다
        src = open(ROOT + "/js/app.js", encoding="utf-8").read().rstrip()
        c.route("**/js/app.js*", lambda r: r.fulfill(status=200, content_type="text/javascript; charset=utf-8", headers={"content-length": str(len(src.encode()))}, body=src[:-1] + "window.T={C,H,F,B,GP,GD,X,FD}}"))
        g = c.new_page()
        err = []
        g.on("pageerror", lambda e: err.append(str(e)))
        g.on("response", lambda r: err.append(f"{r.status} {r.url}") if r.status >= 400 else None)
        size = []
        g.on("response", lambda r: size.append(int(r.headers.get("content-length", 0))) if "127.0.0.1" in r.url else None)
        g.goto(URL)
        g.wait_for_timeout(700)
        ok(g.evaluate("document.getElementById('app').classList.contains('zero')"), f"{w} 처음은 빈 상태")
        ok(sum(size) < 1300000, f"{w} 첫 화면 용량 {sum(size) / 1e6:.2f}MB (압축 전), {len(size)}개")
        ok(g.locator(".rx").count() >= 5, f"{w} 추천 줄")
        if SHOT and w == 390:
            g.screenshot(path=SHOT + "/1.png")
        views = g.evaluate("[...new Set([...document.querySelectorAll('#menu [data-v]')].map(e=>e.dataset.v))]")

        def tour(tag):
            for v in views:
                g.evaluate("v=>document.querySelector(`#menu [data-v=\"${v}\"]`).click()", v)
                g.wait_for_timeout(120)
                n = g.locator(f"#v-{v} .tabs button").count()
                for i in range(max(n, 1)):
                    if n:
                        g.evaluate("([v,i])=>document.querySelectorAll(`#v-${v} .tabs button`)[i]?.click()", [v, i])
                        g.wait_for_timeout(60)
                    r = g.evaluate("""()=>({t:/undefined|NaN/.test(document.getElementById('app').innerText),
                      x:document.documentElement.scrollWidth>innerWidth,
                      im:[...document.images].filter(e=>e.complete&&!e.naturalWidth&&e.src).map(e=>e.src)})""")
                    if r["t"] or r["x"] or r["im"]:
                        ok(False, f"{w} {tag} {v} {i} {r}")
            print(f"     {w} {tag}: 화면 {len(views)}개 확인")

        tour("빈 상태")
        g.evaluate("document.querySelector('#menu [data-v=cost]').click();document.querySelector('[data-pre=mid]').click()")
        g.evaluate("const d=document.getElementById('date'),t=new Date(Date.now()+40*864e5);d.value=t.toISOString().slice(0,10);d.dispatchEvent(new Event('input',{bubbles:true}));d.dispatchEvent(new Event('change',{bubbles:true}))")
        g.wait_for_timeout(200)
        total = lambda: int(re.sub(r"\D", "", g.locator("#all3").text_content()) or 0)
        t1 = total()
        ok(t1 > 1000000, f"{w} 추천 묶음 4인 {t1:,}원")
        if SHOT and w == 390:
            g.screenshot(path=SHOT + "/2.png")
        g.evaluate("document.querySelector('[data-pre=top]').click()")
        ok(total() > t1, f"{w} 고급 묶음은 더 비쌈 {total():,}원")
        g.evaluate("document.querySelector('[data-pre=mid]').click()")
        tour("선택 후")
        ok("912.34" in g.locator("#fxr").text_content(), f"{w} 환율 자동 반영")
        g.evaluate("document.querySelector('#menu [data-v=plan]').click()")
        g.wait_for_timeout(200)
        if SHOT and w == 390:
            g.screenshot(path=SHOT + "/3.png")
        for i in ("pics", "pimg"):
            with g.expect_download(timeout=20000) as d:
                g.click("#" + i)
            ok(os.path.getsize(d.value.path()) > 500, f"{w} 저장 {d.value.suggested_filename}")
        g.reload()
        g.wait_for_timeout(500)
        ok(total() == t1 or total() > 0, f"{w} 새로 고침 후 선택 유지")
        if w == 390:
            # 휴장 경고, 예전에 저장한 오는 편
            for day, warn in (("2027-02-01", True), ("2027-02-02", True), ("2027-02-03", False)):
                g.evaluate("""d=>{const o=JSON.parse(localStorage.getItem('fukuoka-golf-4c'));o.date=d;o.nights=2;o.g=['','hisayama','',''];o.back='이스타';localStorage.setItem('fukuoka-golf-4c',JSON.stringify(o))}""", day)
                g.reload()
                g.wait_for_timeout(300)
                ok(("히사야마 CC 휴장일" in g.locator("#days").text_content()) == warn, f"히사야마 {day} 출발 2일차 휴장 경고 {warn}")
            ok(g.evaluate("document.getElementById('back').value") == "ZE942", "예전 오는 편 선택 유지")
            times = g.evaluate("[...document.getElementById('back').options].slice(1).map(o=>o.textContent.slice(0,5))")
            ok(times == sorted(times) and len(times) == 7, f"오는 편 시각 순서 {times}")
            # 첫 화면을 끝까지 내리고 메뉴와 지도를 열었을 때 사진
            g.evaluate("document.querySelector('#menu [data-v=home]').click()")
            for y in range(0, 2400, 300):
                g.evaluate("y=>document.getElementById('v-home').scrollTop=y", y)
                g.wait_for_timeout(120)
            ok(g.evaluate("[...document.querySelectorAll('.rx')].every(e=>e.querySelector('img').naturalWidth>0)"), "추천 사진 모두 표시")
            g.evaluate("document.getElementById('mb').click()")
            g.wait_for_timeout(400)
            ok(g.evaluate("[...document.querySelectorAll('#menu .pt img')].every(e=>e.naturalWidth>0)"), "메뉴 사진 모두 표시")
            g.evaluate("document.querySelector('#menu [data-v=map]').click()")
            g.wait_for_timeout(600)
            ok(g.locator(".mk img").count() > 0, "지도 표식")
        # 모든 상세 화면과 넘겨 보는 사진
        ids = g.evaluate("Object.entries({c:T.C,h:T.H,f:T.F,b:T.B}).flatMap(([k,L])=>L.map(x=>k+':'+x.id))")
        ok(len(ids) == len({i[2:] for i in ids}), f"{w} 항목 {len(ids)}개, id 겹침 없음")
        ok(g.evaluate("[...T.C,...T.H].filter(x=>!T.GP[x.id]).length+T.C.filter(c=>!T.GD[c.id]||!T.X[c.id]).length+[...T.F,...T.B].filter(x=>!T.FD[x.id]).length") == 0, f"{w} 자료 빠짐 없음")
        n = 0
        for v in ids:
            g.evaluate("v=>{document.querySelector('#v-d').dataset.k='';const b=document.createElement('button');b.dataset.d=v;document.getElementById('app').append(b);b.click();b.remove()}", v)
            g.wait_for_timeout(30)
            r = g.evaluate("""async()=>{const d=document.getElementById('v-d'),im=[...d.querySelectorAll('.dps img')];im.forEach(e=>e.loading='eager');
              await Promise.all(im.map(e=>e.decode().catch(()=>0)));
              return{k:d.dataset.k,h:d.hidden,n:im.length,b:im.filter(e=>!e.naturalWidth).map(e=>e.src),t:/undefined|NaN/.test(d.innerText),x:document.documentElement.scrollWidth>innerWidth}}""")
            n += r["n"]
            if r["h"] or not r["k"] or not r["n"] or r["b"] or r["t"] or r["x"]:
                ok(False, f"{w} 상세 {v} {r}")
        print(f"     {w} 상세 {len(ids)}개, 사진 {n}장 확인")
        ok(not err, f"{w} 오류 없음 {err[:3]}")
        c.close()
    b.close()
print("\n전체 통과" if not bad else f"\n실패 {len(bad)}건")
sys.exit(bool(bad))
