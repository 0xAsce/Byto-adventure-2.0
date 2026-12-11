// Read each platform's preference before the shared menu and equipment initialize.
self.BYTO_ADVENTURE = {
  ...self.BYTO_ADVENTURE,
  nativeWindow: true,
  renderer: 'Apple Metal',
  autoQualityKey: self.BYTO_ADVENTURE?.spatial ? 'cs.q.vision' : 'cs.q.wk.metal.gpu',
  advancedMenuKey: self.BYTO_ADVENTURE?.spatial ? 'cs.vision.advancedMenu' : 'cs.ios.advancedMenu',
  dev: false
};
try {
  self.BYTO_ADVENTURE.dev = localStorage.getItem(self.BYTO_ADVENTURE.advancedMenuKey) === 'on';
} catch {}
