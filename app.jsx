/* Sundskóli Marínar — direction switcher + content tweaks.
   The landing page is plain HTML; this just drives [data-theme],
   the accent colour, the headline, and the outbound links. */

const REVIEW_THEMES = new Set(["watercolor", "minimal", "editorial"]);
const REVIEW_PARAMS = new URLSearchParams(window.location.search);
const REVIEW_THEME = REVIEW_THEMES.has(REVIEW_PARAMS.get("theme")) ? REVIEW_PARAMS.get("theme") : "watercolor";

const TW_DEFAULTS = /*EDITMODE-BEGIN*/{
  "direction": REVIEW_THEME,
  "accent": "#2f7e91",
  "headline": "Fyrstu sundtökin í öruggum og hlýjum höndum",
  "signupUrl": "https://forms.gle/",
  "facebookUrl": "https://facebook.com/",
  "instagramUrl": "https://instagram.com/"
}/*EDITMODE-END*/;

function setAttrAll(sel, attr, val){
  document.querySelectorAll(sel).forEach(function(el){ el.setAttribute(attr, val); });
}

function App(){
  const [t, setTweak] = useTweaks(TW_DEFAULTS);

  // direction → theme
  React.useEffect(function(){
    document.documentElement.setAttribute('data-theme', t.direction);
    document.querySelectorAll('[data-theme-link]').forEach(function(a){
      a.classList.toggle('is-active', a.getAttribute('data-theme-link') === t.direction);
    });
    if (REVIEW_THEMES.has(t.direction)) {
      const url = new URL(window.location.href);
      url.searchParams.set('theme', t.direction);
      window.history.replaceState(null, '', url);
    }
  }, [t.direction]);

  // accent colour override
  React.useEffect(function(){
    if (t.accent) document.documentElement.style.setProperty('--accent', t.accent);
    else document.documentElement.style.removeProperty('--accent');
  }, [t.accent]);

  // headline text
  React.useEffect(function(){
    const h = document.querySelector('[data-tw="headline"]');
    if (h) h.textContent = t.headline;
  }, [t.headline]);

  // outbound links
  React.useEffect(function(){ setAttrAll('[data-signup]', 'href', t.signupUrl); }, [t.signupUrl]);
  React.useEffect(function(){ setAttrAll('[data-facebook]', 'href', t.facebookUrl); }, [t.facebookUrl]);
  React.useEffect(function(){ setAttrAll('[data-instagram]', 'href', t.instagramUrl); }, [t.instagramUrl]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Útlit" />
      <TweakRadio
        label="Stíll"
        value={t.direction}
        options={[
          { value: "watercolor", label: "Vatnslitir" },
          { value: "minimal",    label: "Mínímal" },
          { value: "editorial",  label: "Ritstíll" }
        ]}
        onChange={function(v){ setTweak('direction', v); }} />
      <TweakColor
        label="Aðallitur"
        value={t.accent}
        options={["#2f7e91", "#18566b", "#5f9d86", "#6f9fc7"]}
        onChange={function(v){ setTweak('accent', v); }} />

      <TweakSection label="Texti" />
      <TweakText
        label="Fyrirsögn"
        value={t.headline}
        onChange={function(v){ setTweak('headline', v); }} />

      <TweakSection label="Tenglar" />
      <TweakText
        label="Skráning (Google Form)"
        value={t.signupUrl}
        placeholder="https://forms.gle/…"
        onChange={function(v){ setTweak('signupUrl', v); }} />
      <TweakText
        label="Facebook"
        value={t.facebookUrl}
        onChange={function(v){ setTweak('facebookUrl', v); }} />
      <TweakText
        label="Instagram"
        value={t.instagramUrl}
        onChange={function(v){ setTweak('instagramUrl', v); }} />
    </TweaksPanel>
  );
}

const mount = document.createElement('div');
document.body.appendChild(mount);
ReactDOM.createRoot(mount).render(<App />);
