import {initMenu} from './menu.js';
import {initTheme} from './theme.js';
import {initLoadMore} from './load-more.js';
import {initToc} from './toc.js';
import {initGallery} from './gallery.js';
import {initCode} from './code.js';

// The script is loaded at the end of <body>, so the page markup is already there.
initMenu();
initTheme();
initLoadMore();
initToc();
initGallery();
initCode();
