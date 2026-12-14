#!/usr/bin/env node
// Run: node tools/test-heavens-loading.mjs
// Exercises the real gallery loader with a controlled observer and image loader.
// Byte counts come from installed files; this is not a browser or mobile speed benchmark.
import assert from 'node:assert/strict';
import {readFileSync, statSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = readFileSync(path.join(repo, 'js/app.js'), 'utf8');
const data = readFileSync(path.join(repo, 'js/data-heavens.js'), 'utf8');
const helperStart = app.indexOf('  const STAR_COL =');
const helperEnd = app.indexOf('\n  function viewHeavens()', helperStart);
const routeStart = app.indexOf('  function route() {');
const routeEnd = app.indexOf('\n  window.addEventListener("hashchange", route)', routeStart);
assert(helperStart >= 0 && helperEnd > helperStart, 'Find the actual Heavens helper code');
assert(routeStart >= 0 && routeEnd > routeStart, 'Find the actual route function');

function fixture({observerSupported = true} = {}) {
  const requests = [], observers = [];
  const root = {
    tiles: [],
    querySelectorAll(selector) { return selector === '.con-tile[data-id]' ? this.tiles : []; },
    contains(tile) { return this.tiles.includes(tile); }
  };
  class ImageProbe {
    constructor() { this.onload = this.onerror = null; }
    set src(src) { this.url = src; requests.push(this); }
  }
  class Observer {
    constructor(callback, options) {
      this.callback = callback; this.options = options; this.observed = new Set();
      this.disconnects = 0; this.clearedRecords = 0; observers.push(this);
    }
    observe(tile) { this.observed.add(tile); }
    unobserve(tile) { this.observed.delete(tile); }
    disconnect() { this.observed.clear(); this.disconnects++; }
    takeRecords() { this.clearedRecords++; return []; }
    enter(tiles) { this.callback(tiles.map(target => ({target, isIntersecting: true}))); }
    leave(tiles) { this.callback(tiles.map(target => ({target, isIntersecting: false}))); }
  }
  const context = vm.createContext({
    Image: ImageProbe,
    IntersectionObserver: observerSupported ? Observer : undefined,
    document: {
      createElementNS(namespace, tag) {
        assert.equal(namespace, 'http://www.w3.org/2000/svg'); assert.equal(tag, 'image');
        return {attributes: {}, setAttribute(name, value) { this.attributes[name] = value; }};
      },
      querySelectorAll() { return []; }, querySelector() { return {}; },
      body: {classList: {remove() {}, contains() { return false; }}}
    },
    window: {scrollTo() {}}, location: {hash: '#/texts'},
    $view: root, viewTexts() {}
  });
  vm.runInContext(data + '\n' + app.slice(helperStart, helperEnd), context);
  const ids = Array.from(vm.runInContext('SKY_GROUPS.flatMap(g => g.list()).map(c => c.id)', context));
  root.tiles = ids.map(id => {
    const lines = {}, drawing = [];
    const svg = {
      querySelector(selector) { return selector === '.lines' ? lines : selector === '.drawing' ? drawing[0] : null; },
      insertBefore(image, reference) { assert.equal(reference, lines); drawing.push(image); }
    };
    return {dataset: {id}, drawing, querySelector(selector) { return selector === 'svg.sky' ? svg : null; }};
  });
  context.testRoot = root;
  const loader = vm.runInContext('createHeavensDrawingLoader(testRoot)', context);
  return {loader, context, root, tiles: root.tiles, requests, observer: observers[0]};
}

function complete(probe) {
  assert.equal(typeof probe.onload, 'function', 'A pending image has a load callback');
  probe.onload();
}

const tests = [
  ['only approaching cards request drawings, once each', () => {
    const f = fixture();
    f.loader.setVisible(true);
    assert.equal(f.tiles.length, 88);
    assert.equal(f.observer.observed.size, 88);
    assert.equal(f.observer.options.rootMargin, '320px 0px');
    assert.equal(f.requests.length, 0, 'Observe first; do not fetch the whole gallery');
    f.observer.leave(f.tiles);
    assert.equal(f.requests.length, 0);
    f.observer.enter(f.tiles.slice(0, 2));
    f.observer.enter(f.tiles.slice(0, 2));
    assert.equal(f.requests.length, 2, 'Repeated observer entries must not duplicate requests');
    f.requests.forEach(complete);
    assert.equal(f.tiles.filter(t => t.drawing.length).length, 2);
    assert.deepEqual(f.tiles[0].drawing[0].attributes, {
      class: 'drawing', href: f.requests[0].url,
      x: '0', y: '0', width: '100', height: '100', preserveAspectRatio: 'xMidYMid meet'
    }, 'Retain the exact full-canvas star-chart alignment');
  }],
  ['hidden galleries start no requests and resume without duplicates', () => {
    const f = fixture();
    f.loader.setVisible(false);
    assert.equal(f.observer.observed.size, 0);
    f.observer.enter(f.tiles);
    assert.equal(f.requests.length, 0, 'Even queued entries cannot load a hidden gallery');
    f.loader.setVisible(true);
    f.observer.enter([f.tiles[0]]);
    f.loader.setVisible(false);
    f.observer.enter([f.tiles[1]]);
    assert.equal(f.requests.length, 1);
    complete(f.requests[0]);
    assert.equal(f.tiles[0].drawing.length, 1, 'An already requested drawing can finish while hidden');
    f.loader.setVisible(true);
    assert(!f.observer.observed.has(f.tiles[0]));
    f.observer.enter([f.tiles[0], f.tiles[1]]);
    assert.equal(f.requests.length, 2);
  }],
  ['scrolling the entire gallery still makes every drawing available', () => {
    const f = fixture();
    f.loader.setVisible(true);
    for (let i = 0; i < f.tiles.length; i += 6) f.observer.enter(f.tiles.slice(i, i + 6));
    assert.equal(f.requests.length, 88);
    assert.equal(new Set(f.requests.map(p => p.url)).size, 88);
    f.requests.forEach(complete);
    assert(f.tiles.every(t => t.drawing.length === 1));
    assert.equal(f.observer.observed.size, 0);
  }],
  ['route changes disconnect observation and ignore stale image callbacks', () => {
    const f = fixture();
    f.loader.setVisible(true);
    f.observer.enter([f.tiles[0]]);
    const staleLoad = f.requests[0].onload;
    f.context.testLoader = f.loader;
    vm.runInContext(app.slice(routeStart, routeEnd) + '\n' +
      'disposeHeavensDrawings = () => testLoader.dispose(); route();', f.context);
    assert.equal(f.observer.observed.size, 0);
    assert.equal(f.requests[0].onload, null);
    assert.equal(f.requests[0].onerror, null);
    staleLoad();
    f.observer.enter(f.tiles);
    f.loader.setVisible(true);
    assert.equal(f.requests.length, 1);
    assert.equal(f.tiles[0].drawing.length, 0, 'An old route must not receive late DOM writes');
    assert.equal(vm.runInContext('disposeHeavensDrawings', f.context), null);
  }],
  ['detached cards cannot start or finish image insertion', () => {
    const f = fixture();
    f.loader.setVisible(true);
    f.observer.enter([f.tiles[0]]);
    f.root.tiles = [];
    complete(f.requests[0]);
    f.observer.enter(f.tiles);
    assert.equal(f.requests.length, 1);
    assert.equal(f.tiles[0].drawing.length, 0);
  }],
  ['one failed image does not block other drawings', () => {
    const f = fixture();
    f.loader.setVisible(true);
    f.observer.enter(f.tiles.slice(0, 2));
    f.requests[0].onerror();
    complete(f.requests[1]);
    assert.equal(f.tiles[0].drawing.length, 0);
    assert.equal(f.tiles[1].drawing.length, 1);
    assert.equal(f.requests[0].onerror, null);
  }],
  ['browsers without IntersectionObserver retain all 88 drawings', () => {
    const f = fixture({observerSupported: false});
    f.loader.setVisible(false);
    assert.equal(f.requests.length, 0);
    f.loader.setVisible(true);
    assert.equal(f.requests.length, 88);
    f.requests.forEach(complete);
    f.loader.setVisible(false); f.loader.setVisible(true);
    assert.equal(f.requests.length, 88);
    assert(f.tiles.every(t => t.drawing.length === 1));
  }]
];

for (const [name, run] of tests) { run(); console.log('PASS ' + name); }

const f = fixture();
const urls = Array.from(vm.runInContext('SKY_GROUPS.flatMap(g => g.list()).map(drawingFor)', f.context));
const bytes = paths => paths.reduce((sum, name) => sum + statSync(path.join(repo, name)).size, 0);
const baselineBytes = bytes(urls);
f.loader.setVisible(true); f.observer.enter(f.tiles.slice(0, 6));
const initialBytes = bytes(f.requests.map(p => p.url));
console.log(JSON.stringify({
  measurement: 'Controlled six-card observer scenario; actual installed WebP bytes, no browser timing',
  eager_baseline: {requests: urls.length, asset_bytes: baselineBytes},
  six_approaching_cards: {requests: f.requests.length, asset_bytes: initialBytes},
  deferred: {requests: urls.length - f.requests.length, asset_bytes: baselineBytes - initialBytes,
    percent_of_asset_bytes: Number((100 * (1 - initialBytes / baselineBytes)).toFixed(2))},
  tests_passed: tests.length
}, null, 2));
