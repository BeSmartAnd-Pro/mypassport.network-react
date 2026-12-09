# mypassport dla React

## Instalacja

Wymaga React 19 i Node.js 22.12 lub nowszego.

```sh
npm install @besmartandpro/mypassport.network-react
```

## Przycisk logowania

Skopiuj `mypassport-mark.png` z paczki do katalogu publicznego aplikacji. Ustaw `href` na trasę backendu, która rozpoczyna logowanie.

```tsx
import { SignInButton } from '@besmartandpro/mypassport.network-react';
import '@besmartandpro/mypassport.network-react/sign-in.css';

export function LoginButton() {
  return (
    <SignInButton
      href="/auth/mypassport"
      logoSrc="/mypassport-mark.png"
    />
  );
}
```

Przycisk domyślnie pokazuje logo i tekst. Ustaw `variant="icon"`, aby wyświetlić samo logo z etykietą dostępności. `dark` włącza ciemny wariant, a `fullWidth` rozciąga wariant z tekstem na szerokość kontenera.

## Język

Domyślny język to polski. Zmień go przez `locale`, np. `locale="en-US"`, albo ustaw własny tekst przez `label`. Dla nieobsługiwanego języka komponent używa angielskiego.
