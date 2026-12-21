{
    'variables': {
        'werror%': 0,
    },
    'targets': [
        {
            'target_name':
            'sdl',
            'sources': [
                'module.cpp',
                'enums.cpp',
                'global.cpp',
                'events.cpp',
                'video.cpp',
                'window.cpp',
                'keyboard.cpp',
                'mouse.cpp',
                'touch.cpp',
                'joystick.cpp',
                'gamepad.cpp',
                'sensor.cpp',
                'audio.cpp',
                'clipboard.cpp',
                'power.cpp',
                'threads.cpp',
                'packed.cpp',
                'testing.cpp',
            ],
            'include_dirs': [
                "<!(node -p \"require('node-addon-api').include_dir\")",
            ],
            'defines': [
                # Node-API 9, which every supported Node.js (v22.16.0 and later) has
                'NAPI_VERSION=9',
                'NODE_ADDON_API_DISABLE_DEPRECATED',
                'NODE_API_SWALLOW_UNTHROWABLE_EXCEPTIONS',
                'NAPI_CPP_EXCEPTIONS',
            ],
            'cflags': ['-Wall', '-Wextra'],
            'cflags!': ['-fno-exceptions'],
            'cflags_cc!': ['-fno-exceptions'],
            'conditions': [
                [
                    'werror == 1', {
                        'cflags': ['-Werror'],
                        'xcode_settings': {
                            'GCC_TREAT_WARNINGS_AS_ERRORS': 'YES',
                        },
                        'msvs_settings': {
                            'VCCLCompilerTool': {
                                'WarnAsError': 'true',
                            },
                        },
                    }
                ],
                [
                    'OS == "linux" or OS == "freebsd" or OS == "openbsd" or OS == "netbsd"', {
                        'cflags': ['-D_REENTRANT'],
                        'cflags_cc': ['-std=c++17'],
                        'include_dirs': ['$(SDL_INC)'],
                        'libraries': ['-L$(SDL_LIB)', '-lSDL3'],
                        'link_settings': {
                            'libraries': ["-Wl,-rpath,'$$ORIGIN'"],
                        },
                    }
                ],
                [
                    'OS == "mac"', {
                        'sources': [
                            'cocoa-global.mm',
                            'cocoa-window.mm',
                        ],
                        'defines': ['_THREAD_SAFE'],
                        'xcode_settings': {
                            'OTHER_CFLAGS': ['-std=c++17'],
                            'WARNING_CFLAGS': ['-Wall', '-Wextra'],
                            'GCC_SYMBOLS_PRIVATE_EXTERN': 'YES',
                            'GCC_ENABLE_CPP_EXCEPTIONS': 'YES',
                            'MACOSX_DEPLOYMENT_TARGET': '10.7',
                        },
                        'include_dirs': [
                            '$(SDL_INC)',
                            '/opt/X11/include',
                        ],
                        'libraries': ['-L$(SDL_LIB)', '-lSDL3'],
                        'link_settings': {
                            'libraries': ['-Wl,-rpath,@loader_path'],
                        },
                    }
                ],
                [
                    'OS == "win"', {
                        'defines': ['_REENTRANT', '_HAS_EXCEPTIONS=1'],
                        'msvs_settings': {
                            'VCCLCompilerTool': {
                                'ExceptionHandling': 1,
                                'AdditionalOptions': ['-std:c++17'],
                                'WarningLevel': '4',
                                'DisableSpecificWarnings': ['4127'],
                            },
                        },
                        'include_dirs': ['<!(echo %SDL_INC%)'],
                        'libraries': ['-l<!(echo %SDL_LIB%)\\SDL3.lib'],
                    }
                ],
            ],
        }
    ],
}
