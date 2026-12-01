# Aqua Sign tree anatomy

`index.html` shows which Aqua trees and revisions make up a signing workflow:

- in **Aqua Sign** (aqua-suite);
- in **Aqua Fire's own store** (aquafier-rs);
- in **Aqua Fire on the shared aqua-node** (aquafier-rs, AS-REQ-0062).

Open `index.html` in a browser. It is a single file and needs no build.

## Where the diagrams come from

The Aqua Sign and Aqua Fire diagrams are generated from real exports of each product, revision by revision. Every box is a revision in those files:

| Export | Kept in | Produced by |
|---|---|---|
| Aqua Sign | aquafier-rs `crates/aquafier-workflows/tests/fixtures/aqua-suite/v1/bundle.zip` | aqua-suite `6307e5a4` |
| Aqua Fire | aqua-suite `crates/aqua-sign/tests/fixtures/aqua-fire/v1/bundle.zip` | aquafier-rs `cfa0df8` |

The shared-node diagram is a model taken from aquafier-rs `crates/aquafier-workflows/src/on_node.rs`, because no node export exists yet.

## Regenerate

Edit `template.html` (text) or `generate.py` (layout), then run, from a machine with both repos checked out:

```
python3 generate.py \
  --suite-bundle <aquafier-rs>/crates/aquafier-workflows/tests/fixtures/aqua-suite/v1/bundle.zip \
  --fire-bundle  <aqua-suite>/crates/aqua-sign/tests/fixtures/aqua-fire/v1/bundle.zip
```

The script uses the Python standard library only. When a product's tree shape changes, add a new export fixture (`v2`) beside the old one and point the script at it.

The same files are kept in aqua-docs, aqua-suite and aquafier-rs. Change all three together.
