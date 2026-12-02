#!/usr/bin/env python3
"""Build the Aqua Sign tree anatomy page (index.html) from real exports.

    python3 generate.py --suite-bundle <Aqua Sign export ZIP> --fire-bundle <Aqua Fire export ZIP>

The two ZIPs are the export fixtures the products already keep:

- Aqua Sign:  aquafier-rs  crates/aquafier-workflows/tests/fixtures/aqua-suite/v1/bundle.zip
- Aqua Fire:  aqua-suite   crates/aqua-sign/tests/fixtures/aqua-fire/v1/bundle.zip

The Aqua Sign and Aqua Fire (own store) figures are drawn from the trees in
those ZIPs, revision by revision. The shared-node figure is a model taken from
aquafier-rs `on_node.rs`, since no node export exists yet. Standard library
only; writes index.html beside this script from template.html.
"""
import argparse, json, os, collections, html, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
_ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
_ap.add_argument("--suite-bundle", required=True)
_ap.add_argument("--fire-bundle", required=True)
_ap.add_argument("--out", default=os.path.join(HERE, "index.html"))
ARGS = _ap.parse_args()
BUNDLES = {"suite": zipfile.ZipFile(ARGS.suite_bundle), "fire": zipfile.ZipFile(ARGS.fire_bundle)}

MODULE = "229B75e3cc"  # Aqua Sign module key (signs every suite revision)
NAMES = {  # last 10 chars of a signer DID -> who, from the payload
    "229B75e3cc": "Sign module",
    "xzDvYKHq17": "sender (passkey)",
    "B1fd372Fd6": "phone signer's wallet",
    "5b617D94E2": "wallet signer",
    "4Ee6Fde6F7": "signer A (wallet)",
    "b2FA572667": "signer B (wallet)",
}


def kind(r):
    if "signature" in r and "signer" in r:
        return "signature"
    if "structural_links" in r or "compositional_links" in r:
        return "anchor"
    p = r.get("payloads") or {}
    if p.get("type") == "timestamp":
        return "timestamp"
    if "payloads" in r:
        return "object"
    return "template"


def load(side, name):
    z = BUNDLES[side]
    member = next(n for n in z.namelist() if n.rsplit("/", 1)[-1] == name)
    return json.loads(z.read(member))


def chain(tree):
    """Main chain (anchor/object revisions, oldest first) with leaves per row."""
    revs = tree["revisions"]
    kids = collections.defaultdict(list)
    root = None
    for h, r in revs.items():
        p = r.get("previous_revision")
        if p:
            kids[p].append(h)
        else:
            root = h
    rows = []
    h = root
    while h:
        r = revs[h]
        leaves, nxt = [], None
        for c in sorted(kids[h], key=lambda x: revs[x].get("local_timestamp", 0)):
            k = kind(revs[c])
            if k in ("signature", "timestamp"):
                leaves.append((c, revs[c]))
            else:
                nxt = c
        rows.append((h, r, leaves))
        h = nxt
    return rows


def leaf_pills(leaves):
    out = []
    for _, r in leaves:
        k = kind(r)
        if k == "signature":
            who = NAMES.get(r["signer"][-10:], r["signer"][-10:])
            t = r["signature"].get("signature_type", "")
            t = "passkey" if "webauthn" in t else "wallet" if "eip-191" in t else t
            out.append(("sig", f"{who}"))
        else:
            out.append(("tsa", "TSA timestamp"))
    return out


# ---------- figure model ----------
# tree = dict(title, col, rows=[dict(kind, head, sub, leaves=[(cls,label)])])
# edge = dict(a=(tree, row), b=(tree, row), label, style)


def suite_model():
    wf = load("suite", "workflow.aqua.json")
    fl = load("suite", "fixture.pdf.aqua.json")
    rows = chain(wf)
    labels = ["genesis", "draft", "send", "signature 1", "signature 2", "signature 3"]
    wrows = []
    for i, (h, r, leaves) in enumerate(rows):
        k = kind(r)
        if k == "anchor":
            wrows.append(dict(kind="anchor", head="anchor · genesis", sub="structural link → AquaSign template", leaves=[]))
            continue
        p = r["payloads"]
        n = len(p.get("placed_signatures", []))
        label = labels[i] if i < len(labels) else f"revision {i}"
        sub = {"draft": "status draft · no placements"}.get(p.get("status"), f"status {p.get('status')} · {n} placement{'s' if n != 1 else ''}")
        if p.get("status") == "completed":
            sub = f"completed · {n} placements incl. 1 comment"
        wrows.append(dict(kind="object", head=f"object · AquaSign · {label}", sub=sub, leaves=leaf_pills(leaves)))
    frows = []
    for h, r, leaves in chain(fl):
        k = kind(r)
        if k == "anchor":
            frows.append(dict(kind="anchor", head="anchor · genesis", sub="structural link → file template", leaves=[]))
        else:
            frows.append(dict(kind="object", head="object · file", sub="hash of the PDF bytes", leaves=leaf_pills(leaves)))
    trees = [
        dict(title="File tree · fixture.pdf", col=0, rows=frows),
        dict(title="Workflow tree · AquaSign (19 revisions)", col=1, rows=wrows),
        dict(title="Signer claim (phone)", col=2, rows=[
            dict(kind="object", head="claim tree", sub="+44… proved by texted code", leaves=[]),
        ], top=4),
    ]
    edges = [
        dict(a=(1, 1), b=(0, 1), label="pdf_tip", style="ref"),
        dict(a=(1, 4), b=(2, 0), label="email_signer_map", style="ref"),
    ]
    return trees, edges


def fire_model():
    wf = load("fire", "aqua_sign_for_dummy.pdf.aqua.json")
    ms = load("fire", "signers_for_dummy.pdf.aqua.json")
    fl = load("fire", "dummy.pdf.aqua.json")

    def simple(tree, objhead, objsub, tmpl):
        out = []
        for h, r, leaves in chain(tree):
            k = kind(r)
            if k == "anchor" and r.get("previous_revision") is None:
                out.append(dict(kind="anchor", head="anchor · genesis", sub=f"structural link → {tmpl} template", leaves=[]))
            elif k == "anchor":
                n = len(r.get("compositional_links") or [])
                out.append(dict(kind="anchor", head="anchor · links", sub=f"{n} compositional links", leaves=[]))
            else:
                out.append(dict(kind="object", head=objhead, sub=objsub, leaves=leaf_pills(leaves)))
        return out

    trees = [
        dict(title="File tree · dummy.pdf", col=0, rows=simple(fl, "object · file", "hash of the PDF bytes", "file")),
        dict(title="Workflow tree · AquaSign", col=1, rows=simple(wf, "object · AquaSign", "pdf_tip, multi_signer_tip, signers", "AquaSign")),
        dict(title="Signers tree · MultiSigner", col=2, rows=simple(ms, "object · MultiSigner", "authorized_signers, required", "MultiSigner")),
    ]
    edges = [
        dict(a=(1, 2), b=(0, 1), label="composition link", style="link"),
        dict(a=(1, 2), b=(2, 1), label="composition link", style="link"),
    ]
    return trees, edges


def node_model():
    trees = [
        dict(title="File tree · the PDF", col=0, rows=[
            dict(kind="anchor", head="anchor · genesis", sub="structural link → file template", leaves=[]),
            dict(kind="object", head="object · file", sub="hash of the PDF bytes", leaves=[]),
        ]),
        dict(title="Workflow tree · AquaSign", col=1, rows=[
            dict(kind="anchor", head="anchor · genesis", sub="structural link → AquaSign template", leaves=[]),
            dict(kind="object", head="object · AquaSign · created", sub="pdf_tip, multi_signer_tip, signers", leaves=[]),
            dict(kind="object", head="object · appended · Alice", sub="+ Alice's placements (mark_tip)", leaves=[]),
            dict(kind="object", head="object · appended · Bob", sub="+ Bob's placements", leaves=[]),
        ]),
        dict(title="Signers tree · MultiSigner", col=3, rows=[
            dict(kind="anchor", head="anchor · genesis", sub="structural link → MultiSigner template", leaves=[]),
            dict(kind="object", head="object · MultiSigner", sub="authorized: wallet signers", leaves=[("sig", "creator"), ("sig", "Alice")]),
            dict(kind="object", head="object · appended", sub="+ Bob's DID (e-mail signer)", leaves=[("sig", "Bob")]),
        ]),
        dict(title="Mark object · stamp", col=2, rows=[
            dict(kind="anchor", head="anchor · genesis", sub="structural link → stamp template", leaves=[]),
            dict(kind="object", head="object · stamp mark", sub="+ template revision embedded", leaves=[("sig", "server")]),
        ], top=2),
    ]
    edges = [
        dict(a=(1, 1), b=(0, 1), label="pdf_tip", style="ref"),
        dict(a=(1, 1), b=(2, 1), label="multi_signer_tip", style="ref"),
        dict(a=(1, 2), b=(3, 1), label="mark_tip", style="ref"),
    ]
    return trees, edges


# ---------- renderer ----------
CW, BW, BH, RH, TOP, LEFT = 360, 236, 48, 112, 64, 16
PILL_H = 20


def esc(s):
    return html.escape(s, quote=True)


def render(trees, edges, aria, uid):
    ncols = max(t["col"] for t in trees) + 1
    nrows = max(t.get("top", 0) + len(t["rows"]) for t in trees)
    W = LEFT * 2 + (ncols - 1) * CW + 340
    H = TOP + nrows * RH + 8
    pos = {}
    o = [f'<svg viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{esc(aria)}">']
    o.append(
        f'<defs><marker id="m{uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
        f'<path d="M0 0L10 5L0 10z" fill="currentColor"/></marker>'
        f'<marker id="g{uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
        f'<path d="M0 0L10 5L0 10z" fill="var(--anchor)"/></marker></defs>'
    )
    for ti, t in enumerate(trees):
        x = LEFT + t["col"] * CW
        o.append(f'<text x="{x}" y="30" font-size="12.5" font-weight="600" fill="currentColor">{esc(t["title"])}</text>')
        for ri, row in enumerate(t["rows"]):
            y = TOP + (t.get("top", 0) + ri) * RH
            pos[(ti, ri)] = (x, y)
            stroke = {"anchor": "var(--anchor)", "object": "currentColor"}.get(row["kind"], "currentColor")
            o.append(f'<rect x="{x}" y="{y}" width="{BW}" height="{BH}" rx="7" fill="var(--surface)" stroke="{stroke}" stroke-width="{2 if row["kind"]=="anchor" else 1.5}"/>')
            o.append(f'<text x="{x+12}" y="{y+18}" class="mono" font-size="10.5" fill="{"var(--anchor)" if row["kind"]=="anchor" else "var(--muted)"}">{esc(row["head"])}</text>')
            o.append(f'<text x="{x+12}" y="{y+36}" font-size="12" fill="currentColor">{esc(row["sub"])}</text>')
            # leaves under the box
            lx = x + 30
            for cls, label in row["leaves"]:
                wpx = 14 + 6.4 * len(label)
                col = "var(--sig)" if cls == "sig" else "var(--tsa)"
                ly = y + BH + 10
                o.append(f'<line x1="{lx+10}" y1="{y+BH}" x2="{lx+10}" y2="{ly}" stroke="{col}" stroke-width="1.4"/>')
                o.append(f'<rect x="{lx}" y="{ly}" width="{wpx:.0f}" height="{PILL_H}" rx="10" fill="var(--surface)" stroke="{col}" stroke-width="1.6"/>')
                o.append(f'<text x="{lx+wpx/2:.0f}" y="{ly+14}" font-size="10.5" text-anchor="middle" fill="{col}">{esc(label)}</text>')
                lx += wpx + 6
            # chain arrow to next row
            if ri + 1 < len(t["rows"]):
                ax = x + 14
                o.append(f'<line x1="{ax}" y1="{y+BH}" x2="{ax}" y2="{y+RH-2}" stroke="currentColor" stroke-width="1.4" marker-end="url(#m{uid})"/>')
    for e in edges:
        (ax, ay), (bx, by) = pos[e["a"]], pos[e["b"]]
        y1, y2 = ay + BH / 2, by + BH / 2
        if bx < ax:
            x1, x2 = ax, bx + BW
        else:
            x1, x2 = ax + BW, bx
        link = e["style"] == "link"
        dash = "" if link else ' stroke-dasharray="5 4"'
        col = "var(--anchor)" if link else "currentColor"
        mk = f"g{uid}" if link else f"m{uid}"
        o.append(f'<path d="M{x1} {y1} L{x2} {y2}" fill="none" stroke="{col}" stroke-width="{2 if link else 1.3}"{dash} marker-end="url(#{mk})"/>')
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2 - 7
        o.append(f'<text x="{mx:.0f}" y="{my:.0f}" font-size="10.5" text-anchor="middle" fill="var(--muted)" paint-order="stroke" stroke="var(--surface)" stroke-width="4">{esc(e["label"])}</text>')
    o.append("</svg>")
    return "\n".join(o)


def generic():
    trees = [dict(title="Any Aqua tree", col=0, rows=[
        dict(kind="anchor", head="anchor · genesis", sub="structural link → its template", leaves=[]),
        dict(kind="object", head="object · revision 1", sub="payload, checked by the template", leaves=[("sig", "signature"), ("tsa", "timestamp")]),
        dict(kind="object", head="object · revision 2", sub="next payload (previous_revision)", leaves=[("sig", "signature")]),
        dict(kind="anchor", head="anchor · links (optional)", sub="links to other trees", leaves=[]),
    ]),
        dict(title="Another tree", col=1, rows=[dict(kind="object", head="its tip", sub="any revision of it", leaves=[])], top=3),
    ]
    edges = [dict(a=(0, 3), b=(1, 0), label="compositional link", style="link")]
    return trees, edges


PAGE = open(os.path.join(HERE, "template.html")).read()
figs = {
    "GENERIC": render(*generic(), "Every Aqua tree starts with an anchor genesis that links its template, then object revisions; signatures and timestamps hang off a revision as leaves; an optional anchor links other trees.", "0"),
    "SUITE": render(*suite_model(), "Aqua Sign export: the file tree and one workflow tree of an anchor genesis and five AquaSign object revisions, each signed by the Sign module and the signer, four with a TSA timestamp.", "1"),
    "FIRE": render(*fire_model(), "Aqua Fire export: file tree, workflow tree of anchor, object and a link anchor pointing at the file and the signers tree, and the MultiSigner tree carrying the signers' signatures.", "2"),
    "NODE": render(*node_model(), "Aqua Fire on the shared node: the workflow tree and the MultiSigner tree only grow by appended object revisions; marks are their own trees with an embedded template and a server signature.", "3"),
}
for k, v in figs.items():
    PAGE = PAGE.replace("{{" + k + "}}", v)
open(ARGS.out, "w").write(PAGE)
print("wrote", ARGS.out)
