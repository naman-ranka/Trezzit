/* /split-grocery-receipt: the grocery run from home and /roommates, on its own, with the same sums worked by hand below it. */
import { initPage } from './page.js';
import { mountGrid } from './grid-demo.js';

initPage();
mountGrid(document.getElementById('rm-grid'), { sampleId: 'green-basket', summary: true, taxHint: false });
