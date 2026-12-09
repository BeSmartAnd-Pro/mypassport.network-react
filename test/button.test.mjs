import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {SignInButton} from '../dist/index.js';
test('React renders an accessible logo-only button',()=>{
 const html=renderToStaticMarkup(createElement(SignInButton,{href:'/login',logoSrc:'/logo.png',variant:'icon',dark:true}));
 assert.match(html,/mypassport-signin--icon/);assert.match(html,/mypassport-signin--dark/);assert.match(html,/aria-label="Zaloguj się przez mypassport.network"/);assert.doesNotMatch(html,/<span/);
});
test('React renders a labelled button and escapes its attributes',()=>{
 const html=renderToStaticMarkup(createElement(SignInButton,{href:'/login?x="',logoSrc:'/logo.png'}));assert.match(html,/<span>Zaloguj się przez mypassport.network<\/span>/);assert.match(html,/&quot;/);
});

test("React localizes the accessible logo-only label",()=>{const html=renderToStaticMarkup(createElement(SignInButton,{href:"/login",logoSrc:"/logo.png",variant:"icon",locale:"en-US"}));assert.doesNotMatch(html,/Zaloguj/);assert.match(html,/aria-label="[^"]+mypassport.network/);});
