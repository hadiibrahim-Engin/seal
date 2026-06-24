import React from 'react';
import { Icon } from './Icon.jsx';

let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-btn{--_h:var(--control-h);display:inline-flex;align-items:center;justify-content:center;gap:10px;
    height:var(--_h);padding:0 26px;border:1px solid transparent;border-radius:var(--radius-pill);
    font-family:var(--font-body);font-weight:600;font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;
    text-decoration:none;cursor:pointer;white-space:nowrap;position:relative;overflow:hidden;
    transition:transform var(--dur-fast) var(--ease-soft),box-shadow var(--dur-base) var(--ease-soft),
      background var(--dur-base) var(--ease-soft),color var(--dur-base) var(--ease-soft),border-color var(--dur-base) var(--ease-soft);}
  .wf-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--wf-ink),0 0 0 4px var(--wf-gold);}
  .wf-btn:active{transform:translateY(1px) scale(.99);}
  .wf-btn[disabled],.wf-btn[aria-disabled="true"]{opacity:.45;pointer-events:none;}
  .wf-btn--sm{--_h:var(--control-h-sm);padding:0 18px;font-size:11px;letter-spacing:.14em;}
  .wf-btn--lg{--_h:var(--control-h-lg);padding:0 34px;font-size:13px;}
  .wf-btn--block{display:flex;width:100%;}
  /* primary: metallic gold */
  .wf-btn--primary{background:var(--grad-gold);color:var(--wf-ink);box-shadow:var(--shadow-sm);}
  .wf-btn--primary:hover{box-shadow:var(--glow-gold);transform:translateY(-1px);}
  /* secondary: gold outline */
  .wf-btn--secondary{background:transparent;color:var(--wf-gold);border-color:var(--border-gold);}
  .wf-btn--secondary:hover{background:rgba(198,161,91,.12);border-color:var(--wf-gold-light);color:var(--wf-gold-light);}
  /* on dark imagery: glass outline */
  .wf-btn--glass{background:var(--surface-glass);color:#f7f1e2;border-color:var(--border-on-dark);
    -webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);}
  .wf-btn--glass:hover{background:rgba(255,255,255,.18);border-color:var(--wf-gold-light);}
  /* ghost: text link */
  .wf-btn--ghost{background:transparent;color:var(--wf-gold);padding-left:8px;padding-right:8px;}
  .wf-btn--ghost:hover{color:var(--wf-gold-light);gap:14px;}
  /* dark fill */
  .wf-btn--dark{background:var(--wf-espresso);color:var(--wf-gold-light);}
  .wf-btn--dark:hover{background:var(--wf-ink);box-shadow:var(--glow-gold-soft);transform:translateY(-1px);}
  /* whatsapp */
  .wf-btn--whatsapp{background:var(--wf-whatsapp);color:#06371b;}
  .wf-btn--whatsapp:hover{filter:brightness(1.06);box-shadow:0 8px 24px -10px rgba(37,211,102,.7);transform:translateY(-1px);}
  `;
  const el = document.createElement('style');
  el.id = 'wf-btn-styles';
  el.textContent = css;
  document.head.appendChild(el);
}

export function Button({
  children, variant = 'primary', size = 'md', icon, iconRight, block = false,
  href, as, type = 'button', disabled = false, className = '', ...rest
}) {
  inject();
  const Tag = as || (href ? 'a' : 'button');
  const cls = [
    'wf-btn', `wf-btn--${variant}`,
    size !== 'md' && `wf-btn--${size}`,
    block && 'wf-btn--block', className,
  ].filter(Boolean).join(' ');
  const isStr = (v) => typeof v === 'string';
  const tagProps = Tag === 'a'
    ? { href: disabled ? undefined : href, 'aria-disabled': disabled || undefined }
    : { type, disabled };
  return (
    <Tag className={cls} {...tagProps} {...rest}>
      {icon ? (isStr(icon) ? <Icon name={icon} size={size === 'sm' ? 16 : 18} /> : icon) : null}
      {children ? <span>{children}</span> : null}
      {iconRight ? (isStr(iconRight) ? <Icon name={iconRight} size={size === 'sm' ? 16 : 18} /> : iconRight) : null}
    </Tag>
  );
}
