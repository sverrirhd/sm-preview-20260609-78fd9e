/* Sundskóli Marínar — direction switcher + content tweaks.
   The landing page is plain HTML; this just drives [data-theme],
   the accent colour, the headline, and the outbound links. */

const TW_DEFAULTS = /*EDITMODE-BEGIN*/{
  "direction": "minimal",
  "accent": "#6f9fc7",
  "nav": "inline"
}/*EDITMODE-END*/;

function App(){
  const [t, setTweak] = useTweaks(TW_DEFAULTS);

  // direction → theme
  React.useEffect(function(){
    document.documentElement.setAttribute('data-theme', t.direction);
  }, [t.direction]);

  // accent colour override
  React.useEffect(function(){
    if (t.accent) document.documentElement.style.setProperty('--accent', t.accent);
    else document.documentElement.style.removeProperty('--accent');
  }, [t.accent]);

  // nav variant
  React.useEffect(function(){
    document.documentElement.setAttribute('data-nav', t.nav);
  }, [t.nav]);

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
      <TweakRadio
        label="Valmynd"
        value={t.nav}
        options={[
          { value: "inline", label: "Einföld" },
          { value: "pill",   label: "Pilla" },
          { value: "caps",   label: "Hástafir" }
        ]}
        onChange={function(v){ setTweak('nav', v); }} />
      <TweakColor
        label="Aðallitur"
        value={t.accent}
        options={["#2f7e91", "#18566b", "#5f9d86", "#6f9fc7"]}
        onChange={function(v){ setTweak('accent', v); }} />
    </TweaksPanel>
  );
}

const mount = document.createElement('div');
document.body.appendChild(mount);
ReactDOM.createRoot(mount).render(<App />);
