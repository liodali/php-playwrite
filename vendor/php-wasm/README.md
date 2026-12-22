# PHP 8.3 wasm with Fiber support

Upstream `@php-wasm/web-8-3` (3.1.71) builds PHP with `--disable-fiber-asm`, so Zend falls back to
`getcontext/makecontext/swapcontext`, which Emscripten doesn't implement (`Aborted(missing function)`).
`php8.3-zz-emscripten-fibers.patch` implements those three calls on `emscripten_fiber_*` (Asyncify) inside
`Zend/zend_fibers.c`, behind `#ifdef __EMSCRIPTEN__`. Each fiber context carries an `emscripten_fiber_t` and a
512 KB Asyncify buffer (emalloc'd, freed with the fiber stack).

Rebuild (≈25 min, Podman VM needs ~10 GB RAM):

    git clone https://github.com/WordPress/wordpress-playground && cd wordpress-playground && git checkout v3.1.71
    cp <this dir>/php8.3-zz-emscripten-fibers.patch packages/php-wasm/compile/php/
    # add to the ASYNCIFY_ONLY list in packages/php-wasm/compile/php/Dockerfile, after "zend_fiber_trampoline":
    #   zend_em_fiber_entry zend_fiber_execute zend_fiber_switch_to zend_fiber_resume zend_fiber_suspend
    #   zend_fiber_object_destroy zend_fiber_delegate_transfer_result zim_Fiber_start zim_Fiber_resume
    #   zim_Fiber_suspend zim_Fiber_throw ZEND_DO_UCALL_SPEC_{RETVAL_UNUSED,RETVAL_USED,OBSERVER}_HANDLER
    # Podman only: escape '${@}' as '\${@}' in ENV TIMER lines, and export BUILDAH_FORMAT=docker
    cd packages/php-wasm/compile && make base-image && node build.js --PLATFORM=web --PHP_VERSION=8.3
    # copy /root/output/{php_8_3.js,8_3_*/} from the php-wasm image into vendor/php-wasm/asyncify/

`build.ts` uses `vendor/php-wasm/asyncify` automatically when present, else the npm binary.
The worker sets `fiber.stack_size=256K` (fiber C stacks count against memory_limit in wasm).
