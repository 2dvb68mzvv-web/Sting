import json, sys, copy, time
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8765/Sting/"
LAB = BASE.replace("/Sting/", "/sting-lab/")
results = []
def check(name, ok, info=""):
    results.append((name, bool(ok), info))
    print(("PASS " if ok else "FAIL ") + name + (" — " + str(info) if info else ""), flush=True)

PHOTO = "data:image/jpeg;base64," + "A" * 4000
OLD_DB = {
  "food": [
    {"id": "f1", "date": "2026-12-01", "name": "Petit-déj", "qty": "4 œufs", "kcal": 550, "protein": 35, "carbs": 40, "fat": 25, "waterMl": 0},
    {"id": "f2", "date": "2026-12-05", "name": "Déjeuner", "qty": "", "kcal": 800, "protein": 50, "carbs": 90, "fat": 20, "waterMl": 300},
    {"id": "f3", "date": "2026-12-08", "name": "Dîner", "qty": "", "kcal": 700, "protein": 45, "carbs": 70, "fat": 22, "waterMl": 0},
  ],
  "body": [
    {"id": "b1", "date": "2026-11-20", "weight": 72.4, "waist": 80, "arm": 34, "chest": 98, "photo": PHOTO},
    {"id": "b2", "date": "2026-12-04", "weight": 73.1},
  ],
  "training": [
    {"id": "t1", "date": "2026-11-28", "type": "Push", "kind": "program", "templateId": "tpl1",
     "exercises": [{"id": "developpe_couche_a_la_barre", "sets": [{"weight": 60, "reps": 8}, {"weight": 60, "reps": 7}]},
                   {"id": "custom_ex_1", "sets": [{"weight": 20, "reps": 12}]}], "notes": "ok"},
    {"id": "t2", "date": "2026-12-03", "type": "Push", "kind": "program", "templateId": "tpl1",
     "exercises": [{"id": "developpe_couche_a_la_barre", "sets": [{"weight": 62.5, "reps": 8}, {"weight": 60, "reps": 8}]}], "notes": ""},
    {"id": "k1", "date": "2026-11-01", "type": "Kiné", "kind": "kine"},
  ],
  "habits": {"2026-12-01": True, "2026-12-02": True, "2026-12-05": True},
  "water": {"2026-12-05": 1500},
  "goals": {"cal": 2400, "pro": 150},
  "reminders": {"enabled": True, "creatine": "20:00", "food": "21:00"},
  "templates": [{"id": "tpl1", "title": "Push", "icon": "🏋️", "groups": "Pectoraux, Triceps",
                 "exercises": [{"id": "developpe_couche_a_la_barre", "sets": 2}, {"id": "custom_ex_1", "sets": 1}]}],
  "customExercises": [{"id": "custom_ex_1", "name": "Mon exercice maison", "group": "Triceps"}],
  "favorites": [{"id": "fav1", "name": "Mon shaker", "kcal": 250, "protein": 30, "carbs": 10, "fat": 5}],
  "routines": [{"id": "r1", "name": "Étirements", "start": "2026-11-25", "days": 30, "checks": {"2026-12-01": True}}],
  "tracking": {"kcal": True, "protein": True, "creatine": True},
  "unknownFutureField": {"keep": "me"},
}
OLD_LS = {"sting_v1": json.dumps(OLD_DB), "sting_lastExportDate": "2026-12-01",
          "sting-barcode-v1:3017620422003": json.dumps({"product_name": "Test"})}
LAB_LS = {"sting_lab_v1": json.dumps({"food": [{"id": "LABONLY", "date": "2026-12-09", "kcal": 1}], "body": [], "training": [], "habits": {}})}

def contains_all(old, new, path="db"):
    """Every value of the old database must still exist, unchanged, in the new one."""
    if isinstance(old, dict):
        if not isinstance(new, dict): return [path]
        return [p for k, v in old.items() for p in (contains_all(v, new.get(k), path + "." + k) if k in new else [path + "." + k])]
    if isinstance(old, list):
        if not isinstance(new, list) or len(new) < len(old): return [path]
        out = []
        for i, item in enumerate(old):
            match = next((x for x in new if isinstance(x, dict) and isinstance(item, dict) and item.get("id") is not None and x.get("id") == item.get("id")), new[i] if i < len(new) else None)
            out += contains_all(item, match, f"{path}[{i}]")
        return out
    return [] if old == new else [path]

def new_page(browser, storage=None, mobile=False, offline_sw=False):
    opts = dict(viewport={"width": 430, "height": 932}, device_scale_factor=3, is_mobile=True, has_touch=True,
                user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1") if mobile else dict(viewport={"width": 430, "height": 932})
    ctx = browser.new_context(**opts, service_workers="allow")
    errors = []
    if storage:
        ctx.add_init_script("(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');const d=%s;for(const k in d)localStorage.setItem(k,d[k]);})()" % json.dumps(storage))
    page = ctx.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append("console: " + m.text) if m.type == "error" else None)
    page.on("dialog", lambda d: d.accept())
    return ctx, page, errors

def pick_free(page):
    """Répond « Mode libre » à la question posée au lancement d’une séance."""
    if page.locator("dialog.mode-dialog[open]").count(): page.click("dialog.mode-dialog [data-mode=free]"); page.wait_for_timeout(150)

def close_reports(page):
    for _ in range(3):
        if page.locator("#evoReport[open]").count():
            page.locator("#evoReport [data-report-done]").first.click(); page.wait_for_timeout(200)

def ls(page, key):
    return page.evaluate("k=>localStorage.getItem(k)", key)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])

    # 1. Nouvel utilisateur
    ctx, page, errors = new_page(browser)
    page.goto(BASE); page.wait_for_timeout(1200)
    check("Nouvel utilisateur : titre STING", page.title() == "STING", page.title())
    check("Nouvel utilisateur : aucune mention LAB visible", "LAB" not in page.inner_text("body"))
    check("Nouvel utilisateur : plus de badge BÊTA", page.locator(".pill", has_text="BÊTA").count() == 0)
    check("Nouvel utilisateur : écran Bienvenue", page.locator("dialog.welcome-screen[open]").count() == 1)
    page.click("[data-welcome-skip]"); page.wait_for_timeout(300); page.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
    check("Nouvel utilisateur : aucun rapport hebdo sans données", page.locator("#evoReport[open]").count() == 0)
    for tab in ["food", "body", "training", "stats", "home"]:
        page.click(f".tab-bar [data-page={tab}]"); page.wait_for_timeout(150)
        check(f"Onglet {tab} affiché", page.locator(f"#{tab}.page.active").count() == 1)
    # Paramètres
    page.click("#openAppSettings"); page.wait_for_timeout(200)
    check("Page Paramètres ouverte", page.locator("#appSettings.page.active").count() == 1)
    page.fill("#appFirstName", "Léa")
    page.select_option("#appTheme", "ocean"); page.wait_for_timeout(100)
    check("Thème océan appliqué", page.evaluate("document.documentElement.dataset.theme") == "ocean")
    prefs = json.loads(ls(page, "sting_preferences_v1") or "{}")
    check("Préférences sous clé de production", prefs.get("theme") == "ocean" and prefs.get("firstName") == "Léa", prefs)
    page.click("#backFromAppSettings"); page.wait_for_timeout(200)
    check("Prénom affiché dans Accueil", "SALUT LÉA" in page.inner_text("#homeGreeting"))
    # Masquer l'onglet Corps
    page.click("#openAppSettings"); page.wait_for_timeout(150)
    page.click("button.visibility-switch[aria-labelledby=app-label-body]"); page.wait_for_timeout(100)
    page.click("#backFromAppSettings")
    check("Onglet Corps masqué", not page.locator(".tab-bar [data-page=body]").is_visible())
    page.click("#openAppSettings"); page.click("button.visibility-switch[aria-labelledby=app-label-body]"); page.click("#backFromAppSettings")
    # Création de séance en 3 étapes
    page.click(".tab-bar [data-page=training]"); page.wait_for_timeout(150)
    page.click("#newTemplate"); page.wait_for_timeout(300)
    check("Builder étape 1 plein écran", page.locator("dialog.tb-screen[open]").count() == 1 and "Étape 1 sur 3" in page.inner_text("dialog.tb-screen"))
    portraits = page.locator("dialog.tb-screen [data-portrait] [data-region]").count()
    check("Illustrations anatomiques des groupes", portraits > 50, portraits)
    page.click("dialog.tb-screen [data-group=Pectoraux]"); page.click("dialog.tb-screen [data-act=next]"); page.wait_for_timeout(200)
    imgs = page.locator("dialog.tb-screen [data-list] img").count()
    check("Catalogue illustré (étape 2)", imgs > 5, imgs)
    page.fill("dialog.tb-screen [data-query]", "couché à la barre"); page.wait_for_timeout(150)
    page.locator("dialog.tb-screen [data-act=pick]").first.click()
    page.fill("dialog.tb-screen [data-query]", ""); page.wait_for_timeout(150)
    page.locator("dialog.tb-screen [data-act=pick][aria-pressed=false]").first.click()
    page.click("dialog.tb-screen [data-act=next]"); page.wait_for_timeout(200)
    page.fill("dialog.tb-screen [data-name]", "Push test")
    check("Prévisualisation musculaire (étape 3)", page.locator("dialog.tb-screen [data-preview] [data-region]").count() > 20)
    page.click("dialog.tb-screen [data-act=save]"); page.wait_for_timeout(300)
    check("Builder fermé après enregistrement", page.locator("dialog.tb-screen[open]").count() == 0)
    db = json.loads(ls(page, "sting_v1"))
    check("Programme enregistré dans sting_v1", len(db["templates"]) == 1 and len(db["templates"][0]["exercises"]) == 2)
    # Fiche exercice
    page.click("#newTemplate"); page.wait_for_timeout(200)
    page.click("dialog.tb-screen [data-act=all]"); page.click("dialog.tb-screen [data-act=next]"); page.wait_for_timeout(200)
    page.locator("dialog.tb-screen [data-detail]").first.click(); page.wait_for_timeout(200)
    txt = page.inner_text("dialog.tb-screen")
    check("Fiche exercice complète", all(s in txt for s in ["Muscles principaux", "Muscles secondaires", "Exécution", "À éviter"]))
    page.keyboard.press("Escape"); page.wait_for_timeout(100); page.keyboard.press("Escape"); page.wait_for_timeout(100); page.keyboard.press("Escape"); page.wait_for_timeout(200)
    if page.locator("dialog.tb-screen[open]").count(): page.evaluate("document.querySelectorAll('dialog.tb-screen').forEach(d=>d.close())")
    # Séance + résumé
    page.click("[data-open-workout]"); page.wait_for_timeout(300)
    check("Choix du mode de séance proposé", page.locator("dialog.mode-dialog[open]").count() == 1)
    pick_free(page)
    check("Chronomètre de séance démarré", "Durée de séance" in page.inner_text("#sessionElapsed"))
    w = page.locator("#workoutExercises .set-weight"); r = page.locator("#workoutExercises .set-reps")
    w.nth(0).fill("50"); r.nth(0).fill("10")
    page.click("#workoutSubmit"); page.wait_for_timeout(400)
    check("Résumé SÉANCE TERMINÉE affiché", "SÉANCE TERMINÉE" in (page.inner_text("#evoReport") if page.locator("#evoReport[open]").count() else ""))
    close_reports(page)
    check("Retour dans Sport après Terminer", page.locator("#training.page.active").count() == 1 and page.locator("#evoReport[open]").count() == 0)
    db = json.loads(ls(page, "sting_v1"))
    check("Séance enregistrée avec durée", len(db["training"]) == 1 and db["training"][0].get("durationSeconds", 0) >= 1, db["training"][0].get("durationSeconds"))
    check("Brouillon nettoyé après enregistrement", ls(page, "sting_workout_draft_v2") is None)
    # Objectif de poids
    page.click(".tab-bar [data-page=body]"); page.wait_for_timeout(150)
    page.evaluate("document.querySelector('#weightGoalCreate').click()"); page.wait_for_timeout(150)  # bouton masqué depuis la 1.6 : l’objectif se règle depuis le récapitulatif
    page.select_option("#stingDialog select[name=mode]", "gain"); page.fill("#stingDialog [name=start]", "70"); page.fill("#stingDialog [name=target]", "75")
    page.locator("#stingDialog form button[type=submit], #stingDialog form .actions button:not([type=button])").last.click(); page.wait_for_timeout(250)
    db = json.loads(ls(page, "sting_v1"))
    check("Objectif de poids créé", db.get("weightGoal", {}).get("target") == 75, db.get("weightGoal"))
    # Repas : navigation date
    page.click(".tab-bar [data-page=food]"); page.click("#foodDayPrev"); page.wait_for_timeout(100)
    check("Repas : jour précédent", page.input_value("#foodGlobalDate") < time.strftime("%Y-%m-%d") and page.locator("#foodToday").is_visible())
    page.click("#foodToday"); check("Repas : retour à aujourd’hui", not page.locator("#foodToday").is_visible())
    # Carte musculaire Bilans
    page.click(".tab-bar [data-page=stats]"); page.wait_for_timeout(200)
    check("Carte musculaire dans Bilans", page.locator("#stats [data-region]").count() >= 19)
    check("Nouvel utilisateur : aucune erreur JS", not errors, errors[:5])
    ctx.close()

    # 2. Utilisateur existant (données ancienne version) + données LAB sur le même domaine
    ctx, page, errors = new_page(browser, {**OLD_LS, **LAB_LS})
    page.goto(BASE); page.wait_for_timeout(1500)
    weekly_open = page.locator("#evoReport[open]").count() == 1
    check("Utilisateur existant : rapport hebdo affiché automatiquement", weekly_open and "STING WEEKLY" in page.inner_text("#evoReport"))
    close_reports(page)
    db = json.loads(ls(page, "sting_v1"))
    missing = contains_all(OLD_DB, db)
    check("Migration : 100 % des anciennes données conservées", not missing, missing[:5])
    check("Migration : photo de progression intacte", db["body"][0].get("photo") == PHOTO)
    check("Migration : date d’export conservée", ls(page, "sting_lastExportDate") == "2026-12-01")
    check("Migration : cache code-barres conservé", ls(page, "sting-barcode-v1:3017620422003") is not None)
    check("Aucune donnée LAB importée", "LABONLY" not in ls(page, "sting_v1") and ls(page, "sting_lab_v1") is not None)
    page.click(".tab-bar [data-page=training]"); page.wait_for_timeout(150)
    check("Historique affiché (2 séances muscu)", "2 séances" in page.inner_text("#workoutCount"), page.inner_text("#workoutCount"))
    # Records avec l'historique existant
    page.click("[data-open-workout=tpl1]"); page.wait_for_timeout(300)
    pick_free(page)
    w = page.locator("#workoutExercises .set-weight"); r = page.locator("#workoutExercises .set-reps")
    w.nth(0).fill("65"); r.nth(0).fill("8")
    # 3. Séance en cours + rechargement
    page.wait_for_timeout(300)
    draft = json.loads(ls(page, "sting_workout_draft_v2") or "null")
    check("Brouillon sauvegardé automatiquement", draft and draft["exercises"][0]["sets"][0]["weight"] == "65")
    page.reload(); page.wait_for_timeout(1200); close_reports(page)
    page.click(".tab-bar [data-page=training]"); page.wait_for_timeout(150)
    check("Séance en cours proposée après fermeture", page.locator("#sessionDraftNotice:not([hidden]) #resumeDraft").count() == 1)
    page.click("#resumeDraft"); page.wait_for_timeout(300)
    pick_free(page)
    check("Reprise : charge restaurée", page.locator("#workoutExercises .set-weight").nth(0).input_value() == "65")
    page.click("#workoutSubmit"); page.wait_for_timeout(400)
    rep = page.inner_text("#evoReport") if page.locator("#evoReport[open]").count() else ""
    check("Record de charge détecté vs historique (62,5 → 65)", "62,5" in rep and "65" in rep and "record" in rep.lower(), rep[:300].replace("\n", " | "))
    check("Comparaison avec la séance précédente", "Comparaison précédente" in rep)
    close_reports(page)
    page.evaluate("document.querySelector('#workoutSubmit')?.click()"); page.wait_for_timeout(200)
    page.reload(); page.wait_for_timeout(1000); close_reports(page)
    db = json.loads(ls(page, "sting_v1"))
    progs = [t for t in db["training"] if t.get("kind") == "program"]
    check("Pas de double enregistrement", len(progs) == 3, len(progs))
    check("Anciennes données toujours intactes après écriture", not contains_all(OLD_DB, db))
    check("Résumé rouvrable depuis l’historique", page.locator("[data-session-report]").count() >= 1)
    # Carte musculaire : exercice personnalisé sans muscles (ancien format)
    page.click(".tab-bar [data-page=stats]"); page.wait_for_timeout(200)
    check("Utilisateur existant : aucune erreur JS", not errors, errors[:5])
    ctx.close()

    # 4. Thèmes
    ctx, page, errors = new_page(browser)
    page.goto(BASE); page.wait_for_timeout(800)
    for theme, hue in [("gold", 46), ("original", 89), ("ocean", 213), ("red", 0)]:
        page.click("#openAppSettings"); page.select_option("#appTheme", theme); page.click("#backFromAppSettings"); page.wait_for_timeout(100)
        got = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--hue').trim()")
        check(f"Thème {theme} cohérent", got == str(hue), got)
        page.screenshot(path=f"/home/claude/tests_sting/theme-{theme}.png")
    ctx.close()

    # 5. iPhone (430×932, @3x) : zones tactiles et bouton retour des paramètres
    ctx, page, errors = new_page(browser, mobile=True)
    page.add_init_script("")
    page.goto(BASE); page.wait_for_timeout(800)
    page.add_style_tag(content=":root{--screen-top:calc(59px + 14px)!important;--screen-bottom:calc(34px + 14px)!important}")  # simulation Dynamic Island
    page.click("#openAppSettings"); page.wait_for_timeout(200)
    box = page.locator("#backFromAppSettings").bounding_box()
    check("iPhone : flèche retour sous la Dynamic Island", box and box["y"] >= 59 and box["height"] >= 44 and box["width"] >= 44, box)
    page.screenshot(path="/home/claude/tests_sting/iphone-settings.png")
    page.mouse.wheel(0, 2000); page.wait_for_timeout(200)
    box2 = page.locator("#backFromAppSettings").bounding_box()
    check("iPhone : flèche retour toujours accessible après défilement", box2 and box2["y"] >= 59, box2)
    page.click("#backFromAppSettings"); page.wait_for_timeout(100)
    page.click(".tab-bar [data-page=training]"); page.click("#newTemplate"); page.wait_for_timeout(300)
    hb = page.locator("dialog.tb-screen [data-act=back]").bounding_box()
    check("iPhone : retour du builder sous la Dynamic Island", hb and hb["y"] >= 59 and hb["height"] >= 44 and hb["width"] >= 44, hb)
    page.screenshot(path="/home/claude/tests_sting/iphone-builder.png")
    check("iPhone : aucune erreur JS", not errors, errors[:5])
    ctx.close()

    # 6. Hors connexion + isolation des caches LAB
    ctx, page, errors = new_page(browser, OLD_LS)
    page.goto(LAB); page.wait_for_timeout(2500)
    page.goto(BASE); page.wait_for_timeout(1000)
    page.evaluate("navigator.serviceWorker.ready.then(()=>1)")
    page.wait_for_timeout(5000)
    caches = page.evaluate("caches.keys()")
    check("Cache de production isolé", any(c.startswith("sting-app-") for c in caches) and any(c.startswith("sting-lab-") for c in caches), caches)
    page.reload(); page.wait_for_timeout(800)
    ctx.set_offline(True)
    page.reload(); page.wait_for_timeout(1500); close_reports(page)
    check("Hors ligne : application chargée", page.title() == "STING" and page.locator("#home.page").count() == 1)
    db = json.loads(ls(page, "sting_v1"))
    check("Hors ligne : données présentes", len(db["food"]) == 3)
    page.click(".tab-bar [data-page=training]"); page.click("#newTemplate"); page.wait_for_timeout(300)
    page.click("dialog.tb-screen [data-act=all]"); page.click("dialog.tb-screen [data-act=next]"); page.wait_for_timeout(800)
    loaded = page.evaluate("[...document.querySelectorAll('dialog.tb-screen img')].slice(0,12).every(i=>i.complete&&i.naturalWidth>0)")
    check("Hors ligne : illustrations chargées", loaded)
    real = [e for e in errors if "Failed to load resource" not in e and "ERR_INTERNET_DISCONNECTED" not in e]
    check("Hors ligne : aucune erreur JS", not real, real[:5])
    ctx.set_offline(False)
    ctx.close()

    # 7. Ancienne sauvegarde JSON (export de la version actuelle)
    ctx, page, errors = new_page(browser)
    page.goto(BASE); page.wait_for_timeout(800)
    with open("/tmp/old-backup.json", "w") as f: json.dump(OLD_DB, f)
    page.click("#openAppSettings") if page.locator("#importFile").count() == 0 else None
    page.set_input_files("input[type=file][accept*=json], #importFile", "/tmp/old-backup.json"); page.wait_for_timeout(800)
    db = json.loads(ls(page, "sting_v1") or "{}")
    check("Import d’une ancienne sauvegarde JSON", not contains_all(OLD_DB, db), contains_all(OLD_DB, db)[:3])
    ctx.close()

    browser.close()

fails = [r for r in results if not r[1]]
print(f"\n{len(results) - len(fails)}/{len(results)} tests réussis")
json.dump(results, open("/home/claude/tests_sting/results.json", "w"), ensure_ascii=False, indent=1)
