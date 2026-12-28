// Where a visitor is standing, decided before the first paint.
//
// TikTok, Instagram, Threads and Facebook open links in a browser of their own, and on an
// iPhone those browsers refuse every way into the App Store, by redirect or by tap. There is
// no way around that from a page: the person has to open it in a real browser themselves.
// On Android the same apps let the Play Store through, so nobody is held up there.
//
// ⚠️ A desktop browser wearing a TikTok user agent only proves this switch, never the in-app
// browser itself. The block lives in the native app; check changes on a real iPhone.

export const APP_STORE_URL = "https://apps.apple.com/app/id6762440839";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.basalt.app";

/** Runs inline in <head>, so the overlay is there on the first frame instead of popping in
 *  after hydration. Sets data-os (ios | android | other) and, only where the App Store is
 *  blocked, data-trapped (tiktok | meta) on <html>. globals.css does the rest. */
export const VISITOR_SCRIPT = `(function(){
var n=navigator,u=n.userAgent,d=document.documentElement.dataset;
var ios=/iPhone|iPad|iPod/i.test(u)||(/Macintosh/.test(u)&&n.maxTouchPoints>1);
d.os=ios?"ios":/Android/i.test(u)?"android":"other";
if(!ios)return;
if(/musical_ly|bytedancewebview|trill_|aweme|tiktok/i.test(u))d.trapped="tiktok";
else if(/Instagram|Barcelona|FBAN|FBAV|FB_IAB/i.test(u))d.trapped="meta";
})();`;
