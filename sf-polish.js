
(() => {
    'use strict';

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');

    const bar = document.createElement('div');
    bar.className = 'sf-page-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.append(bar);

    const finish = () => {
        bar.classList.remove('is-loading');
        bar.classList.add('is-complete');

        setTimeout(() => {
            bar.style.opacity = '0';

            setTimeout(() => {
                bar.classList.remove('is-complete');
                bar.style.opacity = '';
            }, 240);
        }, 220);
    };

    if (document.readyState === 'complete') {
        finish();
    } else {
        window.addEventListener('load', finish, {
            once: true
        });
    }

    document.addEventListener('click', e => {
        const a = e.target.closest('a[href]');

        if (
            !a ||
            e.defaultPrevented ||
            e.button !== 0 ||
            e.metaKey ||
            e.ctrlKey ||
            e.shiftKey ||
            e.altKey ||
            (a.target && a.target !== '_self') ||
            a.hasAttribute('download')
        ) {
            return;
        }

        const u = new URL(a.href, location.href);

        if (
            u.origin !== location.origin ||
            (
                u.pathname === location.pathname &&
                u.search === location.search
            )
        ) {
            return;
        }

        bar.classList.remove('is-complete');
        bar.classList.add('is-loading');
    }, true);

    window.addEventListener('pageshow', () => {
        if (bar.classList.contains('is-loading')) {
            finish();
        }
    });

    const nav =
        document.querySelector('.nav-links') ||
        document.querySelector('.navbar .nav-menu') ||
        document.querySelector('nav[aria-label]');

    if (nav) {
        nav.classList.add('sf-nav-host');

        const line = document.createElement('span');
        line.className = 'sf-nav-line';
        nav.append(line);

        const links = [
            ...nav.querySelectorAll(
                ':scope > a, ' +
                ':scope > .dropdown > button, ' +
                ':scope > .nav-link, ' +
                ':scope > button'
            )
        ].filter(el => el !== line);

        const active = () => {
            return (
                links.find(a =>
                    a.matches('[aria-current="page"], .active, .is-active')
                ) ||
                links.find(a =>
                    a.tagName === 'A' &&
                    new URL(a.href, location.href).pathname === location.pathname
                ) ||
                null
            );
        };

        const move = el => {
            if (!el || getComputedStyle(nav).display === 'none') {
                line.style.opacity = '0';
                return;
            }

            const n = nav.getBoundingClientRect();
            const r = el.getBoundingClientRect();

            line.style.width = r.width + 'px';
            line.style.transform = `translateX(${r.left - n.left + nav.scrollLeft}px)`;
            line.style.opacity = '.8';
        };

        const base = active();

        if (base) {
            requestAnimationFrame(() => move(base));
        }

        nav.addEventListener('pointerover', e => {
            const item = e.target.closest('a,button');

            if (item && links.includes(item)) {
                move(item);
            }
        });

        nav.addEventListener('pointerleave', () => {
            move(active());
        });

        nav.addEventListener('focusin', e => {
            const item = e.target.closest('a,button');

            if (item && links.includes(item)) {
                move(item);
            }
        });

        nav.addEventListener('focusout', () => {
            setTimeout(() => {
                if (!nav.contains(document.activeElement)) {
                    move(active());
                }
            }, 0);
        });

        window.addEventListener('resize', () => {
            move(active());
        });
    }

    const hero =
        document.querySelector('.hero') ||
        document.querySelector('.page-hero') ||
        document.querySelector('[class*="hero-section"]');

    if (hero) {
        hero.classList.add('sf-cloud-parent');

        const layer = document.createElement('div');
        layer.className = 'sf-cloud-layer';
        layer.setAttribute('aria-hidden', 'true');

        layer.innerHTML =
            '<span class="sf-cloud sf-cloud--one"></span>' +
            '<span class="sf-cloud sf-cloud--two"></span>';

        hero.prepend(layer);
    }
})();
