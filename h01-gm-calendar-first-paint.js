(function(){
var seen=new WeakSet(),firstBanner=false;
/* GM-WHITE-REAL-BANNERS-2026 */
var gmBannerMap={"viva_fas_atlas_ruyasi_555x405_opt.jpg":"/ekstra/r/gm-isil-01_opt.jpg?v=20261027b","prag_turu_gezimod_555x405_opt.jpg":"/ekstra/r/gm-isil-02_opt.jpg?v=20261027b","balkan_turu_555x405_opt.jpg":"/ekstra/r/gm-isil-03_opt.jpg?v=20261027b","asyanin_gunesi_japonya_turu_555x405_opt.jpg":"/ekstra/r/gm-isil-04_opt.jpg?v=20261027b","adana_cikisli_viva_fas_555x405_opt.jpg":"/ekstra/r/gm-isil-05_opt.jpg?v=20261027b","anabanner2_opt.jpg":"/ekstra/r/gm-alt-logo-06_opt.jpg?v=logo7","56_kategori.jpg":"/ekstra/r/gm-isil-07_opt.jpg?v=20261027b","84_kategori.jpg":"/ekstra/r/gm-isil-08_opt.jpg?v=20261027b","2_kategori.jpg":"/ekstra/r/gm-isil-09_opt.jpg?v=20261027b","liste_57_957954.jpg":"/ekstra/r/gm-isil-10_opt.jpg?v=20261027b","liste_54_356568.jpg":"/ekstra/r/gm-isil-11_opt.jpg?v=20261027b","liste_53_351460.jpg":"/ekstra/r/gm-isil-12_opt.jpg?v=20261027b","liste_52_644587.jpg":"/ekstra/r/gm-isil-13_opt.jpg?v=20261027b","liste_51_986887.jpg":"/ekstra/r/gm-isil-14_opt.jpg?v=20261027b","liste_50_580420.jpg":"/ekstra/r/gm-isil-15_opt.jpg?v=20261027b","liste_48_112416.jpg":"/ekstra/r/gm-isil-16_opt.jpg?v=20261027b","liste_56_970117.jpg":"/ekstra/r/gm-isil-17_opt.jpg?v=20261027b","liste_49_556369.jpg":"/ekstra/r/gm-isil-18_opt.jpg?v=20261027b","balkanincileritur.png":"/ekstra/r/gm-isil-19_opt.jpg?v=20261027b","liste_19_701293.jpg":"/ekstra/r/gm-isil-20_opt.jpg?v=20261027b","jjaponya_turlari_1111aa_opt.jpg":"/ekstra/r/gm-alt-logo-21_opt.jpg?v=logo7"};
function gmRemapBanner(img){if(location.pathname!=="/"&&location.pathname!=="/index.php")return;var original=img.getAttribute("data-original")||img.getAttribute("src")||"";var file=original.split("/").pop().split("?")[0];var target=gmBannerMap[file];if(!target)return;img.setAttribute("data-original",target);img.setAttribute("data-gm-banner-source",original);}

// Replace only legacy GM-A2-IMAGE-LOADER show(). No unrelated banner mapping changes.
function show(img) {
  var src = img.getAttribute('data-original');
  if (!src) return;
  var box = img.closest('.cat-box');
  function loaded() {
    if (!img.naturalWidth) return;
    if (box) {
      box.style.backgroundImage = 'url(' + JSON.stringify(img.currentSrc || img.src) + ')';
      box.style.backgroundSize = 'cover';
      box.style.backgroundPosition = 'center';
      box.style.backgroundRepeat = 'no-repeat';
      img.style.display = 'none';
    }
    img.classList.remove('lazyload');
    img.setAttribute('data-gm-image-loaded', '1');
    img.removeAttribute('data-gm-image-error');
  }
  img.addEventListener('load', loaded, { once: true });
  img.addEventListener('error', function () {
    img.setAttribute('data-gm-image-error', '1');
    // No guessed .webp path; retain the original source for diagnosis.
  }, { once: true });
  img.src = src;
  if (img.complete&&img.naturalWidth) loaded();
}

// Replaces the observer/image/scan tail inside GM-A2-IMAGE-LOADER.
// gmRemapBanner() and show() are defined by the surrounding loader.
var gmImageSources = new WeakMap(), gmImageTargets = new WeakMap();
var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (!entry.isIntersecting) return;
    var images = gmImageTargets.get(entry.target);
    if (images) {
      images.forEach(function(img) { if (img.isConnected) show(img); });
      images.clear();
    }
    io.unobserve(entry.target);
  });
}, {rootMargin:'300px 0px'}) : null;
function image(img) {
  gmRemapBanner(img);
  var source = img.getAttribute('data-original');
  if (!source || gmImageSources.get(img) === source) return;
  gmImageSources.set(img, source);
  img.decoding = 'async';
  if (img.closest('.main-banner')&&!firstBanner) {
    firstBanner = true; img.loading = 'eager'; img.setAttribute('fetchpriority','high'); show(img); return;
  }
  img.setAttribute('fetchpriority','low');
  if (!io) { show(img); return; }
  // Native category CSS hides the IMG; its box has the intersection geometry.
  var target = img.closest('.cat-box') || img;
  var images = gmImageTargets.get(target);
  if (!images) { images = new Set(); gmImageTargets.set(target, images); }
  images.add(img);
  io.observe(target);
}
function scan(node) {
  if (node.nodeType !== 1) return;
  if (node.matches('img[data-original]')) image(node);
  node.querySelectorAll('img[data-original]').forEach(image);
}
new MutationObserver(function(records) {
  records.forEach(function(record) {
    if (record.type === 'attributes') { image(record.target); return; }
    record.addedNodes.forEach(scan);
  });
}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-original']});
document.querySelectorAll('img[data-original]').forEach(image);

})();