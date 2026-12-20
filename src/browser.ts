/**
 * The drop-in browser build (dist/festive-icons.js): one file, no bundler.
 *
 *   <script type="module" src="/festive-icons.js"></script>
 *
 * Registers <festive-icon> and <festive-swap>, starts auto-swapping the page's
 * own icon library, and exports the whole API for inline module scripts.
 */
import './adapters/web-component.js';
import './auto.js';

export * from './index.js';
