import type { Component } from 'solid-js';

import { Button } from './components/Button/Button';

import styles from "./App.module.css"
import { Numbering } from './components/Numbering/Numbering';
import { Divider } from './components/Divider/Divider';
import { Example } from './components/Example/Example';

const App: Component = () => {
  return (
    <main class={styles.main}>

      <header class={styles.header}>
        <div>
          <h1 class={styles.title}>SINFORGE <span class={styles.slash}>//</span> COMPONENT PRODUCTION</h1>
          <p class={styles.subTitle}>v0.2 · SEVEN PRIMITIES · DARK SURFACE</p>
        </div>
        <div>
          <p class={styles.releaseInfo}>Build <span>0001.A</span></p>
          <p class={styles.releaseInfo}>Status <span>DRAFT</span></p>
          <p class={styles.releaseInfo}>Date <span>2026.06.16</span></p>
        </div>
      </header>

      <hr class={styles.divider} />

      <section class={styles.section}>
        <h2 class={styles.sectionTitle}><Numbering>01</Numbering> <span>BUTTON</span> <Divider /><p class={styles.variants}>primary / ghost / danger / disabled / icon</p></h2>        
        <Example>
          <Example.Item id="01.A" variant='PRIMARY'>
            <Button>Deploy</Button>
          </Example.Item>
          <Example.Item id="01.B" variant='SECONDARY'>
            <Button variant="secondary">Configure</Button>
          </Example.Item>
          <Example.Item id="01.C" variant='GHOST'>
            <Button variant="ghost">Cancel</Button>
          </Example.Item>
          <Example.Item id="01.D" variant='ERROR'>
            <Button variant="error">Terminate</Button>
          </Example.Item>
          <Example.Item id="01.E" variant='DISABLED'>
            <Button disabled>LOCKED</Button>
          </Example.Item>
          <Example.Item id="01.D" variant='ICONS + SMALL'>
            <Button hideSecondDecoration>Go</Button>
            <Button variant='secondary' hideSecondDecoration>Apply</Button>
            <Button variant="secondary" hideSecondDecoration icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-badge-check-icon lucide-badge-check"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>
            }></Button>
          </Example.Item>
        </Example>
      </section>
    </main>
  );
};

export default App;
