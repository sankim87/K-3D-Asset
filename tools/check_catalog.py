"""Verify the portal against the generated Three.js assets, not another copy of their counts."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]


class LocalFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# Load each set's own vendored Three.js (without starting the animated gallery).
CHECK_SET = """
async ({slug, folder, cards, total}) => {
  const items = folder === 'props' ? ASSETS : VILLAGE_ASSETS;
  const base = './sets/' + slug;
  const map = document.createElement('script');
  map.type = 'importmap';
  map.textContent = JSON.stringify({ imports: { three: base + '/vendor/three.module.min.js' } });
  document.head.append(map);
  const {catalog} = await import(base + '/catalog.js');
  const nodes = [...document.querySelectorAll(cards)];
  const ids = new Set(items.map(item => item.id));
  if (ids.size !== items.length || catalog.length !== ids.size || nodes.length !== ids.size ||
      catalog.some(model => !ids.delete(model.id))) throw Error(slug + ': duplicate or missing card');

  let sum = 0;
  for (const [index, {id, name, fn, tris}] of items.entries()) {
    const card = nodes[index];
    const model = catalog.find(entry => entry.id === id);
    const dir = base + '/' + folder + '/' + id;
    const mod = await import(dir + '/' + id + '.js');
    if (typeof mod[fn] !== 'function' || model.name !== name || !card.textContent.includes(name)) {
      throw Error(id + ': name or factory mismatch');
    }
    const asset = model.create();
    const n = asset.triangles;
    asset.dispose?.();
    const spec = n.toLocaleString('en-US') + ' / ' + model.budget.toLocaleString('en-US') + ' △';
    if (tris !== spec || !card.textContent.includes(spec)) throw Error(id + ': expected ' + spec);
    sum += n;
    const preview = card.querySelector('a[href$=".preview.html"]');
    if (preview?.getAttribute('href') !== dir + '/' + id + '.preview.html') throw Error(id + ': preview');
    for (const url of [preview.href, dir + '/README.md']) {
      if (!(await fetch(url, { method: 'HEAD' })).ok) throw Error(url);
    }
    const img = card.querySelector('img');
    img.loading = 'eager';
    await img.decode();
  }
  if (!document.querySelector(total).textContent.includes(sum.toLocaleString('en-US') + ' △')) {
    throw Error(slug + ': expected total ' + sum);
  }
  return [items.length, sum];
}
"""


def check(browser, url):
    for slug, folder, cards, total, toggle in [
        ('country-yard', 'props', '#asset-grid article', '.metrics-bar', '#show-ref'),
        ('village-market', 'buildings', '#village-grid article', '.set02-metrics', '#v-show-action'),
    ]:
        page = browser.new_page()
        page.goto(url)
        count, triangles = page.evaluate(CHECK_SET, dict(slug=slug, folder=folder, cards=cards, total=total))
        page.locator(toggle).click()
        page.locator(cards + ' img').evaluate_all('imgs => Promise.all(imgs.map(img => img.decode()))')
        print(f'{slug}: {count} cards, {triangles:,} triangles, both image modes OK')
        page.close()


if __name__ == '__main__':
    handler = partial(LocalFiles, directory=str(ROOT))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as p:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
            check(browser, f'http://127.0.0.1:{server.server_port}/')
            browser.close()
        finally:
            server.shutdown()
