import{F as e,J as t,X as n,a as r,d as i,et as a,ht as o,i as s,mt as c,n as l,s as u,st as d,yt as f}from"./exports-C51egEQH.js";import{Hi as p}from"./verifyHash-Dv-4ncXX.js";import{c as m,l as h,o as g}from"./wui-text-DeFXm5Q8.js";function _(){try{return c.returnOpenHref(`${p.SECURE_SITE_SDK_ORIGIN}/loading`,`popupWindow`,`width=600,height=800,scrollbars=yes`)}catch{throw Error(`Could not open social popup`)}}async function v(){n.push(`ConnectingFarcaster`);let r=t.getAuthConnector();if(r&&!e.getAccountData()?.farcasterUrl)try{let{url:t}=await r.provider.getFarcasterUri();e.setAccountProp(`farcasterUrl`,t,e.state.activeChain)}catch(e){n.goBack(),d.showError(e)}}async function y(r){n.push(`ConnectingSocial`);let i=t.getAuthConnector(),s=null;try{let t=setTimeout(()=>{throw Error(`Social login timed out. Please try again.`)},45e3);if(i&&r){if(c.isTelegram()||(s=_()),s)e.setAccountProp(`socialWindow`,f(s),e.state.activeChain);else if(!c.isTelegram())throw Error(`Could not create social popup`);let{uri:n}=await i.provider.getSocialRedirectUri({provider:r});if(!n)throw s?.close(),Error(`Could not fetch the social redirect uri`);if(s&&(s.location.href=n),c.isTelegram()){o.setTelegramSocialProvider(r);let e=c.formatTelegramSocialLoginUrl(n);c.openHref(e,`_top`)}clearTimeout(t)}}catch(e){s?.close();let t=c.parseError(e);d.showError(t),a.sendEvent({type:`track`,event:`SOCIAL_LOGIN_ERROR`,properties:{provider:r,message:t}})}}async function b(t){e.setAccountProp(`socialProvider`,t,e.state.activeChain),a.sendEvent({type:`track`,event:`SOCIAL_LOGIN_STARTED`,properties:{provider:t}}),t===`farcaster`?await v():await y(t)}var x=r`
  :host {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 40px;
    height: 40px;
    border-radius: ${({borderRadius:e})=>e[20]};
    overflow: hidden;
  }

  wui-icon {
    width: 100%;
    height: 100%;
  }
`,S=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},C=class extends u{constructor(){super(...arguments),this.logo=`google`}render(){return i`<wui-icon color="inherit" size="inherit" name=${this.logo}></wui-icon> `}};C.styles=[s,x],S([m()],C.prototype,`logo`,void 0),C=S([h(`wui-logo`)],C);var w=r`
  :host {
    width: 100%;
  }

  button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: ${({spacing:e})=>e[3]};
    width: 100%;
    background-color: transparent;
    border-radius: ${({borderRadius:e})=>e[4]};
  }

  wui-text {
    text-transform: capitalize;
  }

  @media (hover: hover) {
    button:hover:enabled {
      background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    }
  }

  button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,T=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},E=class extends u{constructor(){super(...arguments),this.logo=`google`,this.name=`Continue with google`,this.disabled=!1}render(){return i`
      <button ?disabled=${this.disabled} tabindex=${g(this.tabIdx)}>
        <wui-flex gap="2" alignItems="center">
          <wui-image ?boxed=${!0} logo=${this.logo}></wui-image>
          <wui-text variant="lg-regular" color="primary">${this.name}</wui-text>
        </wui-flex>
        <wui-icon name="chevronRight" size="lg" color="default"></wui-icon>
      </button>
    `}};E.styles=[s,l,w],T([m()],E.prototype,`logo`,void 0),T([m()],E.prototype,`name`,void 0),T([m()],E.prototype,`tabIdx`,void 0),T([m({type:Boolean})],E.prototype,`disabled`,void 0),E=T([h(`wui-list-social`)],E);export{b as t};