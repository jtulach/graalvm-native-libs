window.BENCHMARK_DATA = {
  "lastUpdate": 1798883482604,
  "repoUrl": "https://github.com/jtulach/graalvm-native-libs",
  "entries": {
    "jvm-interop JMH": [
      {
        "commit": {
          "author": {
            "email": "jaroslav.tulach@apidesign.org",
            "name": "Jaroslav Tulach",
            "username": "jtulach"
          },
          "committer": {
            "email": "jaroslav.tulach@apidesign.org",
            "name": "Jaroslav Tulach",
            "username": "jtulach"
          },
          "distinct": true,
          "id": "089eda9af48578edf9b1f8452ec0ea3ea547bc90",
          "message": "TEMPORARY: run full benchmarks on push to seed gh-pages (drop before merge)\n\nCo-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-25T18:16:50+02:00",
          "tree_id": "edd1bacbf5780bcdc8afd85ec1a6179833a9c2df",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/089eda9af48578edf9b1f8452ec0ea3ea547bc90"
        },
        "date": 1790355527474,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 86375.231143848,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 296875.54795597406,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14334061.82379946,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25490628.661348496,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790408472845,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 85615.57309353664,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 302150.2515512042,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14526524.658255145,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25529407.999708086,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790498962955,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 83788.30751871479,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 309712.8839216407,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14624641.799588276,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25445194.987973377,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790586610035,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 97373.36385652593,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 307904.95873996336,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14935243.664647726,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25565038.422733467,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790673684003,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 83909.46701650671,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 299556.86249719566,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14360114.716817744,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25571035.228601027,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790759757311,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 88461.70855075664,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 295394.86028526485,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14487727.482875424,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24332641.621968474,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790847727258,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 87417.72949352447,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 303859.79879820155,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14572090.719968744,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25660671.502314504,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1790932589921,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 90285.44368821285,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 300833.5168496245,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14578946.113725094,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25592631.763283025,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791017158024,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 126473.31977027743,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 405188.307195629,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 22957736.775378183,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 40665968.44919839,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791104494124,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 111032.79822650977,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 391243.7035933565,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 22597270.419249784,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 40045643.73520854,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791193794493,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 109997.79574659123,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 403364.76537362864,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 22650504.245605517,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 39427240.63640951,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791279664597,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 79734.01558249343,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 276529.7503472166,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14468886.128829563,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 23919685.476900924,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791365885840,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 82887.78671393845,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 304744.84001443646,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14562923.404324079,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25519062.99476485,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791452731906,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 94684.23905091577,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 348993.59079691605,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18688849.434486363,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31039897.655670222,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791539670087,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 86164.01923396555,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 295007.5308144467,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14593130.218883023,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25213718.946216997,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791624054559,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 85810.97724567943,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 300631.37214151194,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14540461.53174687,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25665165.4266876,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791711137041,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 81166.63173161806,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 343906.8605464061,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18288519.984353874,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31089795.241511077,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791799475728,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 69528.34597183704,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 220570.93552071854,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 10586873.135279147,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 18650978.76966226,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "fb15d1d16c1a891fcfb1d64d4f667df7e4713715",
          "message": "Initial benchmarking infrastructure (#8)",
          "timestamp": "2026-09-26T07:29:05Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/fb15d1d16c1a891fcfb1d64d4f667df7e4713715"
        },
        "date": 1791885368959,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 112495.30947099433,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 385079.16793955344,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 22466063.482722085,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 37671424.07567964,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "a889f0ee61168af1fc94e0b6047d2490130e9f41",
          "message": "Updating to GraalVM 25.4.4.1.1 (#10)",
          "timestamp": "2026-10-28T20:12:37Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/a889f0ee61168af1fc94e0b6047d2490130e9f41"
        },
        "date": 1793222314531,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 93117.00447847281,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 290614.2690394942,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14906718.949926034,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25499405.213774335,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "789a7f43c6193ede818992615ca46f376df41273",
          "message": "Speeding up by avoiding toByteArray() copy",
          "timestamp": "2026-10-29T06:22:01Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/789a7f43c6193ede818992615ca46f376df41273"
        },
        "date": 1793255748416,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 115868.83835593809,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 372338.06022468564,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 21858670.297433764,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 38631332.18303511,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "d6c145a78790c3b095b00b8b6ad27ff46138d537",
          "message": "Adding Kryo I/O benchmark as a baseline",
          "timestamp": "2026-10-29T07:06:43Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/d6c145a78790c3b095b00b8b6ad27ff46138d537"
        },
        "date": 1793258355861,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 86357.40634958686,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 289533.1226979987,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14925402.33592053,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25222490.468231928,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "d6c145a78790c3b095b00b8b6ad27ff46138d537",
          "message": "Adding Kryo I/O benchmark as a baseline",
          "timestamp": "2026-10-29T07:06:43Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/d6c145a78790c3b095b00b8b6ad27ff46138d537"
        },
        "date": 1793264940283,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 114881.62159387323,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 382301.33644762513,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 22862396.33903447,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 40211026.673842795,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "5db49d793dfb88e904ba59ba834e7f656b1774ac",
          "message": "Speed up bench/channel by reusing allocated memory segments",
          "timestamp": "2026-10-30T06:05:35Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/5db49d793dfb88e904ba59ba834e7f656b1774ac"
        },
        "date": 1793341655791,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 127474.47981903981,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 408063.11157176434,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14857877.402459592,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25229999.310481835,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "4ba69bed7065129709dbbbd381e78e0c9e33e0ea",
          "message": "Avoid realloc when the size matches",
          "timestamp": "2026-10-30T06:33:46Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/4ba69bed7065129709dbbbd381e78e0c9e33e0ea"
        },
        "date": 1793343855778,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 130004.18141051511,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 451724.76482296805,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14447988.538662652,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25253121.129266147,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "4ba69bed7065129709dbbbd381e78e0c9e33e0ea",
          "message": "Avoid realloc when the size matches",
          "timestamp": "2026-10-30T06:33:46Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/4ba69bed7065129709dbbbd381e78e0c9e33e0ea"
        },
        "date": 1793344960966,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 100703.06644625422,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 326473.95319112117,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14065263.964931523,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24337354.534022033,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "d6c145a78790c3b095b00b8b6ad27ff46138d537",
          "message": "Adding Kryo I/O benchmark as a baseline",
          "timestamp": "2026-10-29T07:06:43Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/d6c145a78790c3b095b00b8b6ad27ff46138d537"
        },
        "date": 1793352118149,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 84082.9927015427,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 278578.4386062486,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14844963.530995356,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25573610.715117205,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "efa58e7272d538c0541a405573395f3f4de6b64e",
          "message": "Increase the default number of iterations otherwise JVM initialization dominates the wall clock time",
          "timestamp": "2026-10-30T15:58:24Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/efa58e7272d538c0541a405573395f3f4de6b64e"
        },
        "date": 1793376451098,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 150838.2937169804,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 515240.6354447237,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 21787783.12971795,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 38535383.20568787,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "673695ac5d3832fdcb7eed1078ce8152fa6d846c",
          "message": "Measure mean, not median",
          "timestamp": "2026-10-30T21:05:27Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/673695ac5d3832fdcb7eed1078ce8152fa6d846c"
        },
        "date": 1793395124522,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 128443.67705909784,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 413375.0429013017,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14833043.98076926,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25436692.334308088,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793423451286,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 172502.74200200394,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 549383.1502668554,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 22897637.189128514,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 39398489.47054809,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793437881664,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 125978.31060085866,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 395713.5820871659,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14904748.52001209,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25433507.023238257,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793527185338,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 143679.18715342428,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 467078.18407161674,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18703126.721223462,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 29470010.634669412,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793614948296,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 127326.86655918237,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 403922.74377146753,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14917690.509171521,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25471637.807922643,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793701449093,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 128612.81485268335,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 401088.9914736314,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14797178.813121194,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25566085.292652454,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "3906f98081516e502a54635ca1101e126c52804f",
          "message": "Speed up bench/channel by reusing allocated memory segments (#11)",
          "timestamp": "2026-10-31T04:08:00Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/3906f98081516e502a54635ca1101e126c52804f"
        },
        "date": 1793787138253,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 151416.4402913103,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 338130.83921935095,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18439099.126946054,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31542324.78134188,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1793877627300,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 151403.7510605215,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 478027.88649724284,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 16957426.140123714,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31281743.554547768,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "379abeb43413a3cc48c211e772a0e0ed9d392f9a",
          "message": "Vue.js app to display the graphs",
          "timestamp": "2026-11-05T17:26:28Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/379abeb43413a3cc48c211e772a0e0ed9d392f9a"
        },
        "date": 1793900387577,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 144314.98720366208,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 471166.6732905614,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18717459.930429,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 30413471.782217875,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
          "id": "379abeb43413a3cc48c211e772a0e0ed9d392f9a",
          "message": "Vue.js app to display the graphs",
          "timestamp": "2026-11-05T17:26:28Z",
          "url": "https://github.com/jtulach/graalvm-native-libs/commit/379abeb43413a3cc48c211e772a0e0ed9d392f9a"
        },
        "date": 1793901787202,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 122448.71051941441,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 398124.87982758816,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14863402.598791113,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25443946.203570258,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1793959902731,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 129228.81818503518,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 404231.02695690026,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14873221.430933736,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25318544.436559085,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794043835438,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 147022.35079118193,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 471964.0718940613,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18778886.51918492,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31023195.872354046,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794131353424,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 112170.09201450621,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 311314.00658329943,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 10799877.07844506,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 18848505.451288376,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794220751865,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 142901.8845357716,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 465894.69266177295,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18804692.101473916,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31318922.84128584,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794307332739,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 144802.01211688868,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 487026.2941534435,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18610439.32604881,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 30492290.77478999,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794391542366,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 147774.47256239547,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 469131.912759833,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18611292.052232817,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 30871515.37764621,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794479781040,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 133700.20822300366,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 406877.71392331755,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14782350.157761065,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25421960.9244616,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794565410407,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 122824.38874356123,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 392583.3065621765,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14667481.127309794,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25332659.805394497,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794649589950,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 132138.68361239866,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 402706.7100067835,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14870262.129201667,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25334480.765684713,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794737469650,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 129046.55960236977,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 452731.16952760454,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14233667.834283749,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24824428.88603505,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794824862391,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 129643.66429413114,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 389496.33418704645,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14787894.90989934,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25736720.7558101,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794914722861,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 137720.71420124403,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 457583.2672843775,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14292192.86691772,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24966743.86761437,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1794999488618,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 134331.38874999288,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 455997.1770988715,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14364068.474264288,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24975665.69685903,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1795085975493,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 136702.8459726027,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 473381.55766738654,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18682551.51989991,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31203745.40854237,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1795257063389,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 136274.47073285325,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 448066.268933076,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14205704.801063268,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24863100.47314875,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1795343742911,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 149788.5567888371,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 464877.3241763508,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18637549.685905684,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31366074.898855668,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1795433719888,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 116817.16229928331,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 373701.9410663815,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 12575763.117029669,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 21706700.178432096,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1795525721049,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 165406.11323900425,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 558789.6788130483,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 23948694.0215605,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 41670983.168703645,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1795607876866,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 143489.9098878925,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 507761.0099017184,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 21845964.921397414,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 37355305.02349272,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1795693837162,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 138932.0420641652,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 452254.45263616316,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14353330.06177023,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24760737.46081784,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1795779682406,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 105057.98673803454,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 311658.34627972665,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 10591097.652182274,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 18821804.352172498,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1795864267833,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 127505.07586003054,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 401852.18170670426,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14937320.855186244,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25678473.318186477,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1795951236376,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 132513.66586893343,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 400772.789950507,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14822995.277458847,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25264284.03353938,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1796042428611,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 138124.78157639367,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 452137.35836325755,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14333349.150768267,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24906051.05810832,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1796156003021,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 102313.9410464783,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 304686.46329233167,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 10594235.196957143,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 18560858.41275938,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1796260982006,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 101118.2345953732,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 320928.40337888984,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14206727.64151185,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24547278.222000245,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1796356131715,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 139538.85082900635,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 462771.3461375804,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14359806.13936274,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24960548.97409518,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1796469909974,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 139062.2518698464,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 457480.1013626161,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14509151.581826894,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25103577.980741978,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1796555469364,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 158958.33657826434,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 506878.36255123414,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 22395481.94850957,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 38888367.989719726,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1796646349060,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 144347.72671302283,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 460490.84096357104,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14439779.479194948,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25108057.371496815,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1796738048161,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 137383.2824037974,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 445115.3904779221,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 13958293.309899636,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 23440558.99933983,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1796923988120,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 136916.9739587652,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 457654.26905388007,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 13922539.187221354,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24927112.798095196,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797015530587,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 129196.04557177157,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 405736.50220839493,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14731162.789142666,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25468109.50132027,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797097083998,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 147082.2962146172,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 470877.65936602064,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18606156.886926617,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31146351.40017268,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797180946205,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 136486.699954991,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 456756.6125836247,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14182851.947099315,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24796592.82867442,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797272134089,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 140685.80352088562,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 479646.6744878116,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18308934.64154753,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 30062205.773073494,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797373590055,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 153162.08057712726,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 536679.1151238132,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 23347317.62106691,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 38157117.00015437,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797429371031,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 158339.52666871823,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 495651.6643585472,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 21987386.820045706,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 37886388.53379497,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797498638233,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 129719.07344101014,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 398440.6159688185,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14777704.738277776,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25148042.858451027,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797584777288,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 145198.28549820956,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 468204.042824592,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18768787.188176084,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31310236.167888537,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797670488859,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 107016.78751310163,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 312038.1013099801,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 10856239.524771092,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 19133038.38969556,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797757214451,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 130760.28196024109,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 400785.0090860899,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14890810.52938442,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25139088.556230884,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797847194079,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 143054.29385131635,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 484337.1653478367,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18585351.325401757,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31157713.873827934,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1797933039385,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 127354.22130894741,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 400388.39122031466,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14808401.559014117,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25541686.610397104,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1798018004411,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 137216.51741259146,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 414021.5573920325,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 16598785.95502384,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 29941190.035832774,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1798105555415,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 132501.7374498752,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 400832.8133529967,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14825939.953959694,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25558540.81152525,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1798192166688,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 133086.5419013603,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 401552.2417799218,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14914815.682298556,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25521696.38773193,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1798276965073,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 129674.4138262528,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 405934.97276384174,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14997032.589458471,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25180364.527976096,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1798364534945,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 158346.950914977,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 525671.869561499,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 22873278.0821479,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 41300795.62793555,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1798454405216,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 127411.03449036954,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 396629.5619596139,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 12904918.8195533,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 23559830.700326473,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1798539653477,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 106625.13754627811,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 307806.296262085,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 10551347.359160999,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 18401837.829024408,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1798625562739,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 128513.5522648961,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 404136.4027832658,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14731333.179917173,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25470178.452060115,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1798711619227,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 130317.20403608911,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 397897.4638784616,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14826184.306957759,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 25484593.101079583,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1798799612681,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 128971.02753115684,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 440755.73149394966,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 14371652.132853819,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 24818925.58313184,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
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
        "date": 1798883482024,
        "tool": "jmh",
        "benches": [
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelArrayAccess",
            "value": 144988.15566072744,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.channelInvokeString",
            "value": 458568.29046083736,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localArrayAccess",
            "value": 18295639.246600255,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          },
          {
            "name": "org.apidesign.bench.interop.InteropBenchmark.localInvokeString",
            "value": 31081913.427030254,
            "unit": "ops/s",
            "extra": "iterations: 3\nforks: 1\nthreads: 1"
          }
        ]
      }
    ]
  }
}