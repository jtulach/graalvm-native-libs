window.BENCHMARK_DATA = {
  "lastUpdate": 1798883480067,
  "repoUrl": "https://github.com/jtulach/graalvm-native-libs",
  "entries": {
    "jvm-channel ratios": [
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "379abeb43413a3cc48c211e772a0e0ed9d392f9a",
          "message": "Vue.js app to display the graphs",
          "timestamp": "2026-11-05T17:26:28Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/379abeb43413a3cc48c211e772a0e0ed9d392f9a"
        },
        "date": 1793901784614,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 298,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 8.054054054054054,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.612903225806452,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 63.909460304487894,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 121.38472129058884,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1793959900771,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 292,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.891891891891892,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.419354838709678,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 62.63384735001697,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 115.09214151937566,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794043833130,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 30,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.2,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 216,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.2,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.64,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 65.73211335314868,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 127.72810676831618,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794131350586,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 35,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 26,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.3461538461538463,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 216,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.171428571428572,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.307692307692308,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 60.54499653951488,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 96.28125362550638,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794220749267,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.24,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 210,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.774193548387097,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.4,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 67.22318011899426,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 131.59163129697336,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794307329891,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.24,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 214,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.903225806451613,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.56,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 62.60912632610967,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 128.52334752797415,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794391540306,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.24,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 208,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.709677419354839,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.32,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 65.80561786136802,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 125.94389091373334,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794479778040,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 283,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.648648648648648,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.129032258064516,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 62.480593196738134,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 110.56340415794283,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794565407886,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 288,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.783783783783784,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.290322580645162,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 64.5281125864234,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 119.41831160204899,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794649586780,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 290,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.837837837837838,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.35483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 62.91050070970498,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 112.53526766484589,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794737465631,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 33,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.32,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 180,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.454545454545454,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7.2,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 54.83260388706553,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 110.2987005476306,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "id": "c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2",
          "message": "Setting up GraalVM the most modern way",
          "timestamp": "2026-11-05T11:08:55Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c8ddf458d4d8695e9f9bfc01cce7ca46f3720cd2"
        },
        "date": 1794824858897,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 282,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.621621621621622,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.096774193548388,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 66.07692678167966,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 114.06569685001394,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1794914720946,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 33,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.32,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 176,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.333333333333333,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7.04,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 54.562187152919016,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 103.77663919193223,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1794999486532,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 33,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.32,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 176,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.333333333333333,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7.04,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 54.77153577080957,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 106.93009733560913,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795085972958,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 30,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.2,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 210,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.4,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 65.91669004238469,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 136.66541751182103,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795257060675,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 33,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.32,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 175,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.303030303030303,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 55.489783982963345,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 104.24333130532963,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795343740978,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 30,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.2,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 214,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.133333333333334,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.56,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 67.47172483499534,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 124.42572440416647,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795433717231,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 23,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.3478260869565217,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 193,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.225806451612903,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.391304347826088,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 58.08559654919289,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 107.65338645027866,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795525718205,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 21,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1904761904761905,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 145,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.8,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 6.904761904761905,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 74.57364505589824,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 144.7872364122101,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795607874125,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 28,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 24,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1666666666666667,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 168,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 73.56867560729637,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 152.24739452736074,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795693833876,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 33,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.32,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 178,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.393939393939394,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7.12,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 54.749571433711786,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 103.31187714883801,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795779680039,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 27,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.3703703703703705,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 228,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.162162162162162,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.444444444444445,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 60.392428365384205,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 100.8119228344963,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795864265615,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 278,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.513513513513513,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.96774193548387,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 63.90029589767951,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 117.15079383650402,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1795951233566,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 278,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.513513513513513,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.96774193548387,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 63.038920473267076,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 111.86012537091811,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796042426239,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 33,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.32,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 180,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.454545454545454,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7.2,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 55.08514303765676,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 103.77101767824928,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796156000734,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 28,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.3214285714285714,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 233,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.297297297297297,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.321428571428571,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 60.9178964244012,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 103.54635046405342,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796260978935,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 30,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 20,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.5,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 262,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 8.733333333333333,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 13.1,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 76.48833186328974,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 140.4961993092579,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796356129770,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 33,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.32,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 181,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.484848484848484,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7.24,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 53.93710994084429,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 102.90901819851969,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796469906980,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 33,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.32,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 175,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.303030303030303,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 54.87359538911164,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 104.33565821590862,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796555466221,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 26,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 22,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1818181818181819,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 155,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.961538461538462,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7.045454545454546,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 76.72130211671637,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 140.88900545007266,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796646346853,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 32,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.28,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 175,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.46875,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 54.52455323315125,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 100.03468574120755,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796738045965,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 33,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.32,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 178,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.393939393939394,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7.12,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 52.66175805372987,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 101.60110506657843,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1796923984894,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 33,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.32,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 178,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.393939393939394,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7.12,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 54.46712613350604,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 101.68599834388947,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797015527177,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 38,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.2258064516129032,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 287,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.552631578947368,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.258064516129032,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 62.770072110098944,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 114.02177770959054,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797097080895,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.24,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 210,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.774193548387097,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.4,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 66.14531562637193,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 126.50167535987595,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797180943752,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 33,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.32,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 179,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.424242424242424,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 7.16,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 54.28841563653239,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 103.91380223696794,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797272131733,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.24,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 211,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.806451612903226,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.44,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 62.67573064105006,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 130.14059829305708,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797373587242,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 22,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1363636363636365,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 149,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.96,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 6.7727272727272725,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 71.09856881863463,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 152.43536476582392,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797429368253,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 26,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 22,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1818181818181819,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 152,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.846153846153846,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 6.909090909090909,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 76.4375291321296,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 138.86227452257228,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797498636124,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 292,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.891891891891892,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.419354838709678,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 63.11616298780917,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 113.92083173487937,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797584774048,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.24,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 207,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.67741935483871,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.28,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 66.87305812012949,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 129.26314607487237,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797670486466,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 36,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 27,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.3333333333333333,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 225,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.25,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.333333333333334,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 61.31635306513005,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 101.44426661510472,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797757212515,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 274,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.405405405405405,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.838709677419354,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 62.72462289334511,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 113.87869700305565,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797847191919,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.24,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 208,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.709677419354839,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.32,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 64.33062771767965,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 129.91816481033743,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1797933037131,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 38,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.2258064516129032,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 284,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.473684210526316,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.161290322580646,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 63.792275626549646,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 116.27727300134445,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798018002476,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.24,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 219,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.064516129032258,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.76,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 72.31794939479875,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 120.96784168565904,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798105552833,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 275,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.4324324324324325,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.870967741935484,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 63.763594097314865,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 111.8924192187916,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798192164379,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 38,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.2258064516129032,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 280,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.368421052631579,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.03225806451613,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 63.55759906756932,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 112.06854930044666,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798276961902,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 286,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.72972972972973,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.225806451612904,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 62.03053744429436,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 115.65143922341214,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798364532493,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 22,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1363636363636365,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 143,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 5.72,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 6.5,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 78.5676350959916,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 144.45038537198928,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798454402887,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 30,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 22,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.3636363636363635,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 188,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.266666666666667,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.545454545454545,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 59.400087537412084,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 101.28572357309233,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798539651298,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 38,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 28,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.3571428571428572,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 232,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.105263157894737,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.285714285714286,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 59.78382525793418,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 98.95740912485516,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798625560708,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 290,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.837837837837838,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.35483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 63.023717429680566,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 114.62863581540797,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798711617253,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.1935483870967742,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 286,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7.72972972972973,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 9.225806451612904,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 64.04814158067589,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 113.76996933460836,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798799610198,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 27,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 20,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.35,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 166,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 6.148148148148148,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.3,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 56.30993271263345,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 111.43318315721656,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jaroslav Tulach",
            "username": "jtulach",
            "email": "jaroslav.tulach@apidesign.org"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c9d06bf758f92776148aa9fd3a7d776c964a0a98",
          "message": "#12: Vue.js app to display the graphs",
          "timestamp": "2026-11-16T20:23:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/c9d06bf758f92776148aa9fd3a7d776c964a0a98"
        },
        "date": 1798883479008,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "jvm-channel: mock round trip",
            "value": 30,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: hotspot baseline",
            "value": 25,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: mock/hotspot ratio",
            "value": 1.2,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native (NI+HotSpot) round trip",
            "value": 210,
            "unit": "ns"
          },
          {
            "name": "jvm-channel: native/mock ratio",
            "value": 7,
            "unit": "x"
          },
          {
            "name": "jvm-channel: native/hotspot ratio",
            "value": 8.4,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (invokeString)",
            "value": 67.78033735344967,
            "unit": "x"
          },
          {
            "name": "jvm-interop: channel/local ratio (arrayAccess)",
            "value": 126.1871299984813,
            "unit": "x"
          },
          {
            "name": "image size: bench-channel",
            "value": 22415928,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmlauncher",
            "value": 21301816,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvmchannel",
            "value": 22284856,
            "unit": "bytes"
          },
          {
            "name": "image size: demo-jvminterop",
            "value": 34933304,
            "unit": "bytes"
          }
        ]
      }
    ]
  }
}