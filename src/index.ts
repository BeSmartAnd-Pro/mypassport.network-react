import {createElement, type AnchorHTMLAttributes} from 'react';
import {signInClass, signInLabelFor, type SignInOptions} from '@besmartandpro/mypassport.network-ui';
export type SignInButtonProps = SignInOptions & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'href'> & {href: string; logoSrc: string; locale?: string; label?: string};
export function SignInButton({href, logoSrc, variant = 'full', dark, fullWidth, className, locale = 'pl', label = signInLabelFor(locale), ...props}: SignInButtonProps) {
  return createElement('a', {...props, href, className: [signInClass({variant, dark, fullWidth}), className].filter(Boolean).join(' '), 'aria-label': variant === 'icon' ? label : undefined, title: variant === 'icon' ? label : undefined},
    createElement('img', {className:'mypassport-signin__logo', src:logoSrc, width:26, height:26, alt:''}),
    variant === 'icon' ? null : createElement('span', null, label));
}
