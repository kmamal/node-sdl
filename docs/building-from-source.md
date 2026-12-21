# Building from source

`@kmamal/sdl` ships its prebuilt binaries in a separate package for each supported platform (`@kmamal/sdl-linux-x64`, `@kmamal/sdl-darwin-arm64`, `@kmamal/sdl-win32-x64`, ...).
Nothing runs at install time, so on a platform without prebuilt binaries, or if you want your own build, you have to build the package yourself.
There are two ways to do that, described below.

At runtime, the package looks for the binaries in this order:

1. The folder in `NODE_SDL_DIST`, if that variable is set.
2. The package's own `dist/` folder, where an in-place build puts them.
3. The prebuilt package for the current platform.

## Prerequisites

You need [node-gyp](https://github.com/nodejs/node-gyp#installation) with all its dependencies.

On Mac, you also need `xquartz` so that SDL can find the X11 headers it needs.
Install it via homebrew with `brew install xquartz`.

You don't need to install any SDL libraries or headers.
The build downloads them from [@kmamal/build-sdl](https://github.com/kmamal/build-sdl).
If `@kmamal/build-sdl` has no prebuilt library for your platform, the build tries to compile one on the spot, which requires `cmake`.

## Building in place

Add the packages that the build needs to your own project:

```bash
npm install node-addon-api modern-tar
```

Then run the build inside the installed package:

```bash
npm explore @kmamal/sdl -- npm run build-from-source
```

The binaries land in `node_modules/@kmamal/sdl/dist/`, and take precedence over the prebuilt package.
Reinstalling the package (for example with `npm ci`) deletes them, so you have to run the build again afterwards.

## Building in a clone

Clone the repository and build it there:

```bash
git clone https://github.com/kmamal/node-sdl.git
cd node-sdl
npm install
npm run build-from-source
```

Then point your project at the result by setting `NODE_SDL_DIST` to the clone's `dist/` folder when you run it:

```bash
NODE_SDL_DIST=/path/to/node-sdl/dist node app.js
```

This works however deep `@kmamal/sdl` is nested in your dependencies, and survives reinstalls.
You can also copy `dist/` anywhere you like (for example next to a packaged app) and point `NODE_SDL_DIST` at the copy.

## Using the system SDL

To build against an SDL that your system already has installed (or that a cross-compilation sysroot provides), set `NODE_SDL_SYSTEM=1` while building, in either of the two ways above:

```bash
NODE_SDL_SYSTEM=1 npm explore @kmamal/sdl -- npm run build-from-source
```

The build then skips the SDL download, asks `pkg-config` where the `sdl3` package's headers and libraries live, and compiles against those.
In this case you only need `node-addon-api`, not `modern-tar`.
Nothing gets bundled: the resulting addon links to your SDL at runtime, so the dynamic loader must be able to find the library.
It can if `pkg-config` found the library in a standard location.
Otherwise, use `LD_LIBRARY_PATH` or the equivalent for your platform.
`pkg-config` must be installed and able to find `sdl3`.
The build honors the standard `pkg-config` environment variables (`PKG_CONFIG`, `PKG_CONFIG_PATH`, `PKG_CONFIG_SYSROOT_DIR`, ...), so you can use them to point it at a sysroot when cross-compiling.

If `pkg-config` can't find your SDL, or you want to use a specific one, set `SDL_INC` to the directory that holds the `SDL3/` headers and `SDL_LIB` to the directory that holds the library.
Each variable overrides the corresponding `pkg-config` answer, and the build ignores both unless you also set `NODE_SDL_SYSTEM=1`:

```bash
NODE_SDL_SYSTEM=1 SDL_INC=/opt/sdl3/include SDL_LIB=/opt/sdl3/lib npm run build-from-source
```

## Contributing

If you want to contribute to this package, these npm scripts in `package.json` can help you:

- `npm run clean` deletes all folders that the build creates, as well as `node_modules`.
- `npm run download-sdl` downloads the SDL headers and libraries from `@kmamal/build-sdl` so you can compile against them.
- `npm run build` calls `node-gyp` to build the package and collects the binaries into `dist/`.
  Set `NODE_SDL_WERROR=1` to turn warnings into errors; the release build does this.
- `npm run build-from-source` runs `download-sdl` (falling back to compiling SDL if the download fails), and then `build`.
  With `NODE_SDL_SYSTEM=1` it skips the download and builds against the system SDL, as described above.
- `NODE_SDL_FROM_SOURCE=1 npm test` runs `build-from-source` before the tests.

The scripts download the SDL headers and libs to `sdl/`, build in `src/native/build/`, and collect the final binaries into `dist/`.

I normally run `npm run clean` to start fresh, run `npm i` and `npm run build-from-source` once to prepare everything, and then run `npm run build` to rebuild the package as I make changes.

Have fun!
