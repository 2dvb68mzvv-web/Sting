"""Régénère les images du tutoriel (dossier tutorial/) à partir de l'appli.

Usage : python3 tools/tutorial-shots.py <dossier de l'appli> <dossier de sortie> [clé de stockage] [clé du tutoriel]
Crée des données d'exemple dans un navigateur neuf (programme, séance,
repas, pesées), puis capture les écrans clés en WebP (largeur 600 px).
Nécessite : playwright (chromium) et Pillow.
"""
import io, json, subprocess, sys, time, datetime as dt
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

root, out = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
key = sys.argv[3] if len(sys.argv) > 3 else 'sting_v1'
tuto_key = sys.argv[4] if len(sys.argv) > 4 else 'sting_tutorial_seen_v1'
out.mkdir(parents=True, exist_ok=True)
PORT = '8991'
W, H = 390, 844

spots = {}
def save(png, name, top=0, height=560, spot=None):
    if spot:
        bottom = min(H, top + height)
        spots[name] = {k: round(v, 4) for k, v in {'x': (spot['x'] - 6) / W, 'y': (spot['y'] - 6 - top) / (bottom - top), 'w': (spot['w'] + 12) / W, 'h': (spot['h'] + 12) / (bottom - top)}.items()}
    img = Image.open(io.BytesIO(png))
    s = img.width / W
    img = img.crop((0, int(top * s), img.width, int(min(img.height, (top + height) * s))))
    img = img.resize((600, round(img.height * 600 / img.width)), Image.LANCZOS)
    img.save(out / f'{name}.webp', 'WEBP', quality=80, method=6)
    print('écrit', name, img.size)

srv = subprocess.Popen([sys.executable, '-m', 'http.server', PORT, '-d', str(root)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=2)
        pg.on('dialog', lambda d: d.accept())
        js = lambda code: pg.evaluate(code)
        close = lambda: js("document.querySelectorAll('dialog[open]:not(.tb-screen):not(.focus-screen)').forEach(d=>d.close())")
        def page(name):
            close(); js(f"document.querySelector('.tab-bar [data-page={name}]').click()"); pg.wait_for_timeout(350); js("window.scrollTo({top:0,behavior:'instant'})")
        def rect(expr):
            return js(f"(()=>{{const e={expr};const r=e.getBoundingClientRect();return {{x:r.left,y:r.top,w:r.width,h:r.height}}}})()")
        def brand():
            # Les images servent aussi à STING : on retire toute mention « LAB ».
            js(r"""(()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/STING LAB/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/STING LAB/g,'STING');if(/^\s*LAB\s*·\s*TEST\s*$/.test(n.nodeValue))n.parentElement.style.visibility='hidden'}})()""")
        def snap(name, top=0, height=560, spot=None):
            brand()
            r = rect(spot) if spot else None
            save(pg.screenshot(), name, top, height, r)
        def shot_el(selector, name, offset=-12, height=560, spot=None):
            js(f"(()=>{{const e=document.querySelector('{selector}');window.scrollTo({{top:e.getBoundingClientRect().top+scrollY+({offset}),behavior:'instant'}})}})()"); pg.wait_for_timeout(250)
            snap(name, 0, height, spot)

        pg.clock.install()  # le temps s'écoule normalement ; avancé seulement pour la course HYROX
        pg.goto(f'http://localhost:{PORT}/index.html'); pg.wait_for_timeout(700)
        js(f"localStorage.setItem('{tuto_key}','1')")
        T = dt.date.today()
        body = []
        for k in range(42, -1, -1):
            if k % 3 == 1: continue
            w = round(78.4 - (42 - k) * 0.06 + (0.35 if k % 4 == 0 else -0.2 if k % 5 == 0 else 0), 1)
            body.append({'id': f'demo{k}', 'date': (T - dt.timedelta(days=k)).isoformat(), 'weight': w, 'waist': 86 if k == 42 else 84.5 if k == 0 else None, 'arm': None, 'chest': None, 'photo': ''})
        seed = {'body': body, 'food': [], 'training': [], 'habits': {}, 'goals': {'cal': 2200, 'pro': 150, 'carbs': 240, 'fat': 70, 'profile': {'height': 178}},
                'weightGoal': {'mode': 'loss', 'start': 78.4, 'target': 74, 'date': body[0]['date']}, 'weeklySeen': '9999-12-31'}
        js(f"localStorage.setItem('{key}',{json.dumps(json.dumps(seed))})"); pg.reload(); pg.wait_for_timeout(800); close()

        # Programme : création en 3 étapes.
        page('training'); js("document.querySelector('#newTemplate').click()"); pg.wait_for_timeout(400)
        for g in ('Pectoraux', 'Épaules', 'Triceps'): pg.click(f'[data-group="{g}"]')
        snap('programme-groupes', 0, 600, "document.querySelector('[data-group=Pectoraux]')")
        pg.click('.tb-foot [data-act=next]'); pg.wait_for_timeout(400)
        for i in (0, 3, 6): pg.locator('[data-act=pick]').nth(i).click()
        snap('programme-exercices', 40, 600, "[...document.querySelectorAll('[data-act=pick]')].find(b=>b.getBoundingClientRect().top>200&&b.getAttribute('aria-pressed')!=='true')")
        pg.click('.tb-foot [data-act=next]'); pg.wait_for_timeout(400); pg.fill('[data-name]', 'Push')
        items = pg.locator('.tb-screen [data-item]')
        for i, (w, r) in enumerate([('60', '10'), ('14', '12'), ('25', '12')]):
            items.nth(i).locator('[data-field=reps]').fill(r); items.nth(i).locator('[data-field=weight]').fill(w)
        js("document.querySelector('.tb-screen [data-item]').scrollIntoView({block:'start'})"); js("document.querySelector('.tb-screen').scrollBy(0,-90)"); pg.wait_for_timeout(250)
        snap('programme-reglages', 0, 600, "document.querySelector('.tb-screen [data-item] .form-row')")
        items.nth(0).locator('[data-act=link]').click(); pg.wait_for_timeout(250)
        js("document.querySelector('.tb-link-bar').scrollIntoView({block:'center'})"); pg.wait_for_timeout(250)
        snap('programme-superset', 120, 600, "document.querySelector('.tb-link-bar')")
        pg.click('[data-act=save]'); pg.wait_for_timeout(500)

        # Lancer : choix du mode, focus, libre.
        page('training'); shot_el('#templateGrid', 'seance-lancer', -70, 420, "document.querySelector('[data-open-workout]')")
        js("document.querySelector('[data-open-workout]').click()"); pg.wait_for_timeout(500)
        snap('seance-mode', 120, 560, "document.querySelector('.mode-options')")
        pg.click('[data-mode=focus]'); pg.wait_for_timeout(400)
        pg.fill('[data-fs-weight]', '60'); pg.fill('[data-fs-reps]', '10'); pg.click('[data-fs=done]'); pg.wait_for_timeout(2300)
        snap('seance-focus', 0, 640, "document.querySelector('[data-fs=done]')")
        pg.click('[data-fs=free]'); pg.wait_for_timeout(300)
        js("document.querySelector('.tab-bar [data-page=food]').click()"); pg.wait_for_timeout(500)
        snap('seance-libre', H - 380, 380, "document.querySelector('#sessionBar')")
        js("document.querySelector('#sessionBar').click()"); pg.wait_for_timeout(400)
        js("document.querySelector('#enterFocus, #workoutEditor .actions .btn.sm')?.click()"); pg.wait_for_timeout(300)
        js("document.querySelector('.fs-foot [data-fs=finish]')?.click()"); pg.wait_for_timeout(800); close()

        # Mode libre : valeurs prévues et validation ✓, puis « Refaire » dans l'historique.
        page('training'); js("document.querySelector('[data-open-workout]').click()"); pg.wait_for_timeout(500)
        pg.click('[data-mode=free]'); pg.wait_for_timeout(400)
        pg.locator('#workoutExercises .exercise').nth(0).locator('[data-fill-set]').nth(0).click(); pg.wait_for_timeout(200)
        shot_el('#workoutExercises .exercise', 'seance-valider', -20, 560, "document.querySelectorAll('#workoutExercises .exercise [data-fill-set]')[1]")
        js("document.querySelector('#workoutBack').click()"); pg.wait_for_timeout(300)
        js("Object.keys(localStorage).filter(k=>k.includes('workout_draft')).forEach(k=>localStorage.removeItem(k))"); pg.reload(); pg.wait_for_timeout(800); close()
        page('training'); shot_el('#trainingList', 'seance-refaire', -120, 460, "document.querySelector('[data-copy-training]')")

        # Repas.
        page('food')
        pg.fill('#catalogSearch', 'poulet filet sans peau grille'); pg.wait_for_timeout(300); pg.locator('#foodMatches [data-pick]').first.click()
        pg.locator('.qty-chip', has_text='150 g').first.click()
        pg.fill('#catalogSearch', 'riz blanc cuit'); pg.wait_for_timeout(300)
        if pg.locator('#foodMatches [data-pick]').count(): pg.locator('#foodMatches [data-pick]').first.click()
        pg.fill('#catalogSearch', ''); js("document.querySelector('#catalogSearch').dispatchEvent(new Event('input',{bubbles:true}))")
        shot_el('#foodRemaining', 'repas-reste', -12, 480, "document.querySelector('#foodRemaining .rem-grid')")
        shot_el('#mealIngredients', 'repas-composer', -150, 560, "document.querySelector('.qty-chips')")
        pg.click('#catalogSave'); pg.wait_for_timeout(2800)

        # Corps, Bilans, Accueil, Réglages.
        page('body'); snap('corps', 190, 600, "document.querySelector('[data-recap=weigh]')")
        pg.click('[data-body-range="3"]'); pg.wait_for_timeout(200); shot_el('#bodyRange', 'corps-courbe', -110, 520, "document.querySelector('#bodyRange')")
        page('stats'); snap('bilans', 0, 640, "document.querySelector('#stats .card')")
        shot_el('#exportBtn', 'sauvegarde', -150, 330, "document.querySelector('#exportBtn')")
        page('home'); snap('accueil', 0, 640, "document.querySelector('#home .grid-2')")
        close(); js("document.querySelector('#openAppSettings').click()"); pg.wait_for_timeout(400); js("window.scrollTo({top:0,behavior:'instant'})")
        shot_el('#appTheme', 'reglages', -120, 520, "document.querySelector('#appSessionMode')")

        # Mode HYROX : activé dans Réglages, écran de course.
        pg.check('#hyroxEnabled'); pg.wait_for_timeout(300); close()
        page('training'); pg.click('#hyroxCard [data-format=full]'); pg.wait_for_timeout(300); pg.click('[data-hxr=go]')
        for ms in (291000, 247000, 312000):
            pg.clock.fast_forward(ms); pg.wait_for_timeout(150); pg.click('[data-hxr=next]')
        pg.clock.fast_forward(97400); pg.wait_for_timeout(600)
        snap('hyrox', 0, 640, "document.querySelector('[data-hxr=next]')")
        js("document.querySelector('[data-hxr=abandon]').click()"); pg.wait_for_timeout(300)
    (out / 'spots.json').write_text(json.dumps(spots, indent=1))
    print('écrit spots.json', len(spots))
finally:
    srv.terminate()
